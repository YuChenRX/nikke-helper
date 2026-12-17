"""修复大招包内父子不一致的层级：把声明了父节点、却不在父节点子表里的
Transform 接回父节点。

迁移时新增的付费对象沿用旧父节点路径，但旧父节点的子表没有对应条目，
加载时 Transform::RebuildTransformHierarchy 会读取空指针崩溃。这些对象被
迁移后的脚本引用（字节扫描可证），不能删除，只能补回子表条目。

`--mode drop` 保留旧的无引用清理路径，仅在字节扫描确认无引用时使用。
"""

from __future__ import annotations

import json
import struct
from pathlib import Path

import UnityPy

from tools.object_graph_migration import pointers


def _trees(env):
    trees = {}
    for obj in env.objects:
        try:
            trees[obj.path_id] = obj.read_typetree()
        except Exception:
            trees[obj.path_id] = None
    return trees


def analyze(blob: bytes) -> dict:
    env = UnityPy.load(blob)
    objs = {o.path_id: o for o in env.objects}
    trees = _trees(env)
    roots = []
    for comp in env.container.values():
        roots.append(comp.deref().path_id)
    seen, todo = set(), list(roots)
    while todo:
        pid = todo.pop()
        if pid in seen or pid not in trees:
            continue
        seen.add(pid)
        tree = trees[pid]
        if tree is None:
            continue
        for ptr in pointers(tree):
            if not ptr["m_FileID"] and ptr["m_PathID"]:
                todo.append(ptr["m_PathID"])
    dropped = {pid for pid in objs if pid not in seen and objs[pid].type.name != "AssetBundle"}
    return {
        "env": env,
        "objects": objs,
        "trees": trees,
        "keep": seen,
        "dropped": dropped,
    }


def byte_refs(info: dict) -> dict:
    """在保留对象原始字节里查找被删对象引用。"""
    pat = {pid: struct.pack("<q", pid) for pid in info["dropped"]}
    hits = {}
    for pid in info["keep"]:
        obj = info["objects"].get(pid)
        if obj is None or info["trees"].get(pid) is not None:
            continue
        raw = obj.get_raw_data()
        for target, needle in pat.items():
            if needle in raw:
                hits.setdefault(target, []).append(pid)
    return hits


def prune_and_link(blob: bytes) -> tuple[bytes, dict]:
    """只保留入口可达对象及被引用对象，再把声明了父节点的 Transform 接回父节点。"""
    env = UnityPy.load(blob)
    objs = {o.path_id: o for o in env.objects}
    trees = _trees(env)
    bundle = next(t for t in trees.values() if t and "m_PreloadTable" in t)
    roots = [c.deref().path_id for c in env.container.values()]
    keep, todo = set(), list(roots)
    while todo:
        pid = todo.pop()
        if not pid or pid in keep or pid not in trees:
            continue
        keep.add(pid)
        for ptr in pointers(trees[pid]) if trees[pid] else []:
            if not ptr["m_FileID"] and ptr["m_PathID"]:
                todo.append(ptr["m_PathID"])
    # 无法解析类型树的对象按原始字节补齐被引用对象，直到不再变化
    while True:
        need = set()
        for pid in keep:
            if trees.get(pid) is not None:
                continue
            raw = objs[pid].get_raw_data()
            for cand in set(objs) - keep:
                if struct.pack("<q", cand) in raw:
                    need.add(cand)
        if not need:
            break
        keep |= need
        for pid in need:
            for ptr in pointers(trees[pid]) if trees[pid] else []:
                if not ptr["m_FileID"] and ptr["m_PathID"] and ptr["m_PathID"] not in keep:
                    keep.add(ptr["m_PathID"])
    # 接回父节点
    tr = {k: v for k, v in trees.items() if v and "m_Father" in v}
    linked = []
    for pid in list(tr):
        if pid not in keep:
            continue
        father = tr[pid]["m_Father"]["m_PathID"]
        if father and pid not in [c["m_PathID"] for c in tr[father]["m_Children"]]:
            tr[father]["m_Children"].append({"m_FileID": 0, "m_PathID": pid})
            linked.append(pid)
    for pid in set(linked) | {tr[p]["m_Father"]["m_PathID"] for p in linked}:
        objs[pid].save_typetree(tr[pid])
    children_added = len(linked)
    # 重建预加载表与容器切片
    table = bundle["m_PreloadTable"]
    kept_table = [x for x in table if x["m_FileID"] or x["m_PathID"] in keep]
    scripts = [x for x in kept_table if not x["m_FileID"] and objs[x["m_PathID"]].type.name == "MonoScript"]
    others = [x for x in kept_table if x not in scripts]
    bundle["m_PreloadTable"] = scripts + others
    pos = {x["m_PathID"]: i for i, x in enumerate(bundle["m_PreloadTable"]) if not x["m_FileID"]}
    for _, entry in bundle["m_Container"]:
        idxs = sorted(pos.values())
        entry["preloadIndex"] = idxs[0] if idxs else 0
        entry["preloadSize"] = (idxs[-1] - idxs[0] + 1) if idxs else 0
    ab = next(o for o in env.objects if o.type.name == "AssetBundle")
    ab.save_typetree(bundle)
    for pid in set(objs) - keep:
        if objs[pid].type.name != "AssetBundle":
            del objs[pid]
    data = env.file.save(packer="lzma")
    report = {
        "kept": len(keep),
        "pruned": len(objs) - len(keep),
        "children_added": children_added,
        "preload": len(bundle["m_PreloadTable"]),
    }
    return data, report


def link_orphans(blob: bytes) -> tuple[bytes, dict]:
    env = UnityPy.load(blob)
    trees = _trees(env)
    tr = {k: v for k, v in trees.items() if v and "m_Father" in v}
    added = []
    for pid, tree in tr.items():
        father = tree["m_Father"]["m_PathID"]
        if not father:
            continue
        children = tr[father]["m_Children"]
        if pid not in [c["m_PathID"] for c in children]:
            children.append({"m_FileID": 0, "m_PathID": pid})
            added.append((pid, father))
    for pid, _ in added:
        obj = next(o for o in env.objects if o.path_id == pid)
        obj.save_typetree(tr[pid])
    for pid, father in added:
        obj = next(o for o in env.objects if o.path_id == father)
        obj.save_typetree(tr[father])
    data = env.file.save(packer="lzma")
    return data, {"linked": len(added), "transforms": len(tr)}


def rebuild(info: dict) -> tuple[bytes, dict]:
    env, objs, trees = info["env"], info["objects"], info["trees"]
    bundle = next(o.read_typetree() for o in env.objects if o.type.name == "AssetBundle")
    keep = info["keep"]
    scripts, others = [], []
    for pid in bundle["m_PreloadTable"]:
        if pid["m_FileID"] or pid["m_PathID"] not in keep:
            others.append(pid)
            continue
        obj = objs[pid["m_PathID"]]
        (scripts if obj.type.name in ("MonoScript", "AssetBundle") else others).append(pid)
    table = scripts + others
    pos = {p["m_PathID"]: i for i, p in enumerate(table) if not p["m_FileID"]}
    for _, entry in bundle["m_Container"]:
        targets = [pos[p] for p in pos if p in keep]
        entry["preloadIndex"] = min(targets) if targets else 0
        entry["preloadSize"] = (max(targets) - entry["preloadIndex"] + 1) if targets else 0
    bundle["m_PreloadTable"] = table
    for pid in list(objs):
        if pid not in keep and objs[pid].type.name != "AssetBundle":
            del objs[pid]
    for obj in env.objects:
        if obj.type.name == "AssetBundle":
            obj.save_typetree(bundle)
            break
    data = env.file.save(packer="lzma")
    report = {
        "objects_before": len(info["objects"]),
        "objects_after": len(keep),
        "dropped": len(info["dropped"]),
        "preload": len(table),
    }
    return data, report


def verify(blob: bytes) -> dict:
    env = UnityPy.load(blob)
    objs = {o.path_id: o for o in env.objects}
    tr = {k: o.read_typetree() for k, o in objs.items() if o.type.name in ("Transform", "RectTransform")}
    go = {k: o.read_typetree() for k, o in objs.items() if o.type.name == "GameObject"}
    bad = [k for k, v in tr.items() if v["m_Father"]["m_PathID"] and k not in [c["m_PathID"] for c in tr[v["m_Father"]["m_PathID"]]["m_Children"]]]
    roots = [k for k, v in tr.items() if not v["m_Father"]["m_PathID"]]
    owners = [
        k
        for k, v in tr.items()
        if not v["m_GameObject"]["m_PathID"] or k not in [c["component"]["m_PathID"] for c in go[v["m_GameObject"]["m_PathID"]]["m_Component"]]
    ]
    bundle = next(o.read_typetree() for o in env.objects if o.type.name == "AssetBundle")
    assigned = [
        (e["preloadIndex"], e["preloadSize"], len(p["m_Container"]))
        for p in [bundle]
        for e in [x[1] for x in p["m_Container"]]
    ]
    return {
        "objects": len(objs),
        "transforms": len(tr),
        "roots": len(roots),
        "orphan_parent": bad,
        "owner_mismatch": owners,
        "entries": assigned,
        "parse_ok": True,
    }


def main():
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("bundle", type=Path)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--mode", choices=("link", "prune", "drop"), default="link")
    args = parser.parse_args()
    info = analyze(args.bundle.read_bytes())
    if args.mode == "prune":
        info0 = analyze(args.bundle.read_bytes())
        data, report = prune_and_link(args.bundle.read_bytes())
        result = {"source": str(args.bundle), **report, "verify": verify(data)}
        assert not result["verify"]["orphan_parent"] and not result["verify"]["owner_mismatch"]
        args.out.write_bytes(data)
        result["out"] = str(args.out)
        result["out_sha256"] = __import__("hashlib").sha256(data).hexdigest()
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return
    if args.mode == "link":
        data, report = link_orphans(args.bundle.read_bytes())
        result = {"source": str(args.bundle), **report, "verify": verify(data)}
        assert not result["verify"]["orphan_parent"] and not result["verify"]["owner_mismatch"]
        assert result["verify"]["roots"] == 1
        args.out.write_bytes(data)
        result["out"] = str(args.out)
        result["out_sha256"] = __import__("hashlib").sha256(data).hexdigest()
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return
    hits = byte_refs(info)
    result = {"source": str(args.bundle), "dropped": len(info["dropped"]), "byte_refs": len(hits)}
    if hits:
        result["blocked"] = {str(k): v[:3] for k, v in list(hits.items())[:10]}
        print(json.dumps(result, ensure_ascii=False, indent=2))
        raise SystemExit("保留对象仍引用被删对象，停止")
    data, report = rebuild(info)
    result.update(report)
    result["verify"] = verify(data)
    assert not result["verify"]["orphan_parent"] and not result["verify"]["owner_mismatch"]
    assert result["verify"]["roots"] == 1
    args.out.write_bytes(data)
    result["out"] = str(args.out)
    result["out_sha256"] = __import__("hashlib").sha256(data).hexdigest()
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
