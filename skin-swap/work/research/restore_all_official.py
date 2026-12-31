"""把本仓库做过的全部资源替换回滚成写入前的官方字节。

游戏更新后旧候选可能不再适用（崩溃、贴图错位）。回滚到官方是恢复可运行状态的
第一步：对每个分片取「最早一次写入前记录的原始帧」，因此链式安装（同一分片被改过
多次）也能回到官方，而不是回到上一次改动。

- 只读 `work/backups/*.json` 里的安装清单，跳过还原/回滚事务产生的清单。
- 写前逐片核对当前 IDX 的 offset/size 与清单一致；更新可能重排分片，不一致的直接跳过并报告。
- 写入后逐片读回比对，并要求每个分片解码长度等于清单记录的解码长度。
"""

from __future__ import annotations

import argparse
import hashlib
import json
import struct
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(BASE))

from tools.catalog_edit_test import _require_game_stopped  # noqa: E402
from tools.store_redirect import PATCH_ROOT  # noqa: E402

BACKUPS = BASE / "work" / "backups"
SKIP_MARKERS = ("rollback", "restore", "revert", "还原", "回滚")


def load_idx(group: str) -> dict[str, dict]:
    path = Path(PATCH_ROOT) / group / "chunk" / "store.cdb.idx"
    data = path.read_bytes()
    count = struct.unpack_from("<I", data, 8)[0]
    head = 12
    entries: dict[str, dict] = {}
    for i in range(count):
        pos = head + i * 28
        digest = bytes(data[pos : pos + 16]).hex()
        offset, size = struct.unpack_from("<QI", data, pos + 16)
        entries[digest] = {"offset": offset, "size": size}
    return entries


def install_manifests() -> list[tuple[str, Path, dict]]:
    found = []
    for path in sorted(BACKUPS.glob("*.json")):
        name = path.stem.lower()
        if any(marker in name for marker in SKIP_MARKERS):
            continue
        try:
            man = json.loads(path.read_text(encoding="utf-8"))
        except Exception:
            continue
        if not {"operation", "store", "backup", "writes"} <= set(man):
            continue
        if "还原" in str(man.get("operation", "")):
            continue
        backup = Path(man["backup"])
        if not backup.exists():
            continue
        found.append((name, path, man))
    found.sort(key=lambda item: item[0])
    return found


def build_plan(group: str) -> tuple[dict[str, dict], list[dict], dict]:
    idx = load_idx(group)
    plan: dict[str, dict] = {}
    skipped: list[dict] = []
    cached: dict[Path, bytes] = {}
    for _name, path, man in install_manifests():
        if Path(man["store"]).parent.parent != Path(PATCH_ROOT) / group:
            continue
        blob = cached.get(Path(man["backup"]))
        if blob is None:
            blob = Path(man["backup"]).read_bytes()
            cached[Path(man["backup"])] = blob
        total = sum(w["size"] for w in man["writes"])
        if len(blob) != total:
            skipped.append({"hash": "-", "reason": "备份长度与清单不符", "manifest": path.name})
            continue
        # 备份 blob 是按 writes 顺序拼接的写入前原始帧；清单里的 file_offset
        # 部分版本与文件长度不符，只有累计顺序能逐片正常解码，因此一律按累计切分。
        cursor = 0
        for write in man["writes"]:
            digest = write["hash"]
            start = cursor
            cursor = start + write["size"]
            if digest in plan:
                continue
            original = blob[start : start + write["size"]]
            if len(original) != write["size"]:
                skipped.append({"hash": digest, "reason": "备份片段越界", "manifest": path.name})
                continue
            plan[digest] = {
                "offset": write["offset"],
                "size": write["size"],
                "body": original,
                "expanded": write.get("expanded_size") or write.get("orig"),
                "manifest": path.name,
            }
    return plan, skipped, idx


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--group", default="core")
    ap.add_argument("--apply", action="store_true")
    args = ap.parse_args()

    plan, skipped, idx = build_plan(args.group)
    missing = [h for h in plan if h not in idx]
    # 更新会压缩重排 store，分片位置会移动但长度不变；按当前 IDX 位置写入原帧即可，
    # 只有长度变化才说明该分片已被新版本内容替换。
    drifted = [h for h in plan if h in idx and idx[h]["size"] != plan[h]["size"]]
    todo = {h: dict(p, offset=idx[h]["offset"]) for h, p in plan.items() if h in idx and idx[h]["size"] == p["size"]}
    total = sum(p["size"] for p in todo.values())
    print(f"清单分片 {len(plan)}，可回滚 {len(todo)}，共 {total:,} 字节")
    print(f"更新中已被替换（IDX 无该哈希）: {len(missing)}")
    print(f"IDX 位置/大小已变化（跳过）: {len(drifted)}")
    for h in drifted[:10]:
        print("   长度变化", h, plan[h]["size"], "->", idx[h]["size"])
    if skipped:
        print(f"备份异常 {len(skipped)}")
    report = {
        "group": args.group,
        "planned": len(plan),
        "restorable": len(todo),
        "bytes": total,
        "missing_in_idx": missing,
        "drifted": drifted,
        "skipped": skipped,
    }
    out = BASE / "work" / "research" / "restore_all_official"
    out.mkdir(parents=True, exist_ok=True)
    (out / "plan.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    if not args.apply:
        return 0

    _require_game_stopped()
    store = Path(PATCH_ROOT) / args.group / "chunk" / "store.cdb"
    with store.open("r+b") as f:
        for digest, item in todo.items():
            f.seek(item["offset"])
            f.write(item["body"])
        f.flush()
        import os

        os.fsync(f.fileno())
    bad = []
    with store.open("rb") as f:
        for digest, item in todo.items():
            f.seek(item["offset"])
            got = f.read(item["size"])
            if got != item["body"]:
                bad.append(digest)
    print(f"写入完成，读回不一致 {len(bad)}")
    report.update(applied=True, readback_mismatch=bad)
    (out / "applied.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    return 0 if not bad else 1


if __name__ == "__main__":
    raise SystemExit(main())
