"""Build the remaining combat replacements from local patch assets, without installing them."""
import hashlib
import json
import os
from pathlib import Path
import runpy
import sqlite3
import sys

import UnityPy
from tools.bundle_cache import _read_bundle
from tools.nikke_catalog import decrypt_nkdb
from tools.standing_preserve import PATCH, prepare_writes, validate_offline
from tools.store_redirect import Idx, bundle_chunks, load_catalog


def asset_info(env):
    return next(o for o in env.objects if o.type.name == 'AssetBundle')


def main():
    root = Path('work/research/jan_combat').resolve()
    snap=Path('E:/game-backups/nikke/lobby_20270101_145817')
    hashes=json.loads((snap/'verified.json').read_text())
    for p in ['dp/catalog.ndb','dp/chunk/store.cdb.idx']:
        assert hashlib.sha256((PATCH/p).read_bytes()).hexdigest()==hashes[str(Path(p))]
    root.mkdir(exist_ok=True)
    store = snap / 'dp/chunk/store.cdb'
    idx = Idx(str(store) + '.idx')
    catalog = load_catalog('dp')
    digest, extension = catalog.execute("select hash, extension from files_rawtype where key='catalog.db'").fetchone()
    addresses = sqlite3.connect(':memory:')
    addresses.deserialize(decrypt_nkdb((PATCH / 'dp/raw' / (digest.hex() + extension)).read_bytes()))
    dependency_query = '''select i.internal_id, e.dependency_key_rowid from key_entries k
        join entries e on e.rowid=k.entry_rowid join internal_ids i on i.rowid=e.internal_id_rowid
        where k.key_rowid=?'''

    def dependencies(address):
        row = addresses.execute('select rowid from keys where key=?', (address,)).fetchone()
        if row is None:
            raise RuntimeError(f'地址不存在 {address}')
        pending = [row[0]]
        seen = set()
        result = set()
        while pending:
            key = pending.pop()
            if key in seen:
                continue
            seen.add(key)
            for internal, dependency in addresses.execute(dependency_query, (key,)):
                if internal.endswith('.bundle'):
                    result.add(internal)
                if dependency:
                    pending.append(dependency)
        return result

    shader_assets = {}
    report_path = root / 'preflight.json'
    report = json.loads(report_path.read_text(encoding='utf8')) if report_path.is_file() else []
    completed = {(row['character'], row['role']) for row in report}
    targets = json.loads(Path('skin-targets.json').read_text(encoding='utf8'))['targets']
    for target in targets:
        char, skin = target['character'], target['skin']
        if char=='c513':skin='03'
        folder = root / char
        folder.mkdir(exist_ok=True)
        os.environ.update(CHAR=char, SKIN=skin, BUNDLE_DIR=str(folder), CANDIDATE_DIR=str(folder))
        for side in ('aim', 'cover'):
            role = f'combat/{side}_hd'
            stem = role.replace('/', '_')
            if (char, role) in completed:
                continue
            row = dict(character=char, skin=skin, role=role)
            try:
                routes = []
                for source_skin in ('00', skin):
                    deps = dependencies(f'spine/combat/{char}/{source_skin}/{side}_HD')
                    key, = [k for k in deps if f'/combat/{char}/{source_skin}/' in k]
                    _, chunks = bundle_chunks(catalog, key)
                    current = _read_bundle(store, idx, chunks)
                    if current is None:
                        raise RuntimeError('本地分片不完整')
                    routes.append((key, chunks, current, deps - {key}))
                    (folder / f'{stem}_{source_skin}.bundle').write_bytes(current)
                key, _, current, deps = routes[0]
                row.update(key=key, before_sha256=hashlib.sha256(current).hexdigest())
                paid = UnityPy.load(routes[1][2]); paid_file = asset_info(paid).assets_file
                if not deps:
                    raise RuntimeError('当前地址没有外部依赖')
                for dep in deps:
                    if dep not in shader_assets:
                        _, chunks = bundle_chunks(catalog, dep)
                        data = _read_bundle(store, idx, chunks)
                        shader_assets[dep] = {} if data is None else {n.lower(): f for n, f in UnityPy.load(data).file.files.items() if hasattr(f, 'objects')}
                mounted = {cab: file for dep in deps for cab, file in shader_assets[dep].items()}
                sys.argv = ['migrate', role]
                runpy.run_module('work.research.migrate_standing', run_name='__main__')
                candidate = folder / f'{stem}_migrated_lzma.bundle'
                env = UnityPy.load(candidate.read_bytes()); bundle = asset_info(env); sf = bundle.assets_file
                if len(sf.externals) != len(paid_file.externals):
                    raise RuntimeError('外部引用表长度不同')
                for old, new in zip(sf.externals, paid_file.externals):
                    if old.path == new.path == 'Library/unity default resources':
                        continue
                    if new.path.rsplit('/', 1)[-1].lower() not in mounted:
                        raise RuntimeError('付费依赖未在默认地址的加载列表中')
                    old.path = new.path
                meta = bundle.read_typetree(); meta['m_Dependencies'] = asset_info(paid).read_typetree()['m_Dependencies']; bundle.save_typetree(meta)
                for obj in env.objects:
                    if obj.type.name != 'Material':
                        continue
                    shader = obj.read_typetree()['m_Shader']; fid = shader['m_FileID']
                    if fid:
                        dep = mounted[sf.externals[fid - 1].path.rsplit('/', 1)[-1].lower()]
                        if dep.objects[shader['m_PathID']].type.name != 'Shader':
                            raise RuntimeError('着色器引用未解析')
                streams = {}
                for obj in env.objects:
                    if obj.type.name != 'Texture2D':
                        continue
                    texture = obj.read(); stream = texture.m_StreamData
                    if not stream.size or int(texture.m_TextureFormat) != 25:
                        raise RuntimeError('候选并非外置原始 BC7')
                    internal = stream.path.rsplit('/', 1)[-1]
                    if internal not in streams:
                        data = env.file.files.pop(internal).bytes
                        name = f'nikke_helper_{char}_{skin}_{side}_{hashlib.sha256(data).hexdigest()[:20]}.resS'
                        (folder / name).write_bytes(data)
                        streams[internal] = name
                    stream.path = streams[internal]; texture.save()
                candidate.write_bytes(env.file.save(packer='lzma'))
                row.update(status='built',streams=list(streams.values()),paid_key=routes[1][0],paid_sha=hashlib.sha256(routes[1][2]).hexdigest())
            except (Exception, SystemExit) as exc:
                row.update(status='blocked', detail=str(exc) or type(exc).__name__)
            report.append(row)
            print(row, flush=True)
            (root / 'preflight.json').write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf8')


if __name__ == '__main__':
    main()
