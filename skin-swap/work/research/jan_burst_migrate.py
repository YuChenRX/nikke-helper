from pathlib import Path
import json,hashlib,sys
import UnityPy
from tools.object_graph_migration import migrate,cabinet
root=Path('work/research/jan_burst').resolve();rows=json.loads((root/'audit.json').read_text());sha=lambda b:hashlib.sha256(b).hexdigest()
for r in rows:
 if r.get('error'):continue
 w=root/r['character'];cand=w/'candidate.bundle'
 if cand.exists():continue
 try:
  migrate(w/'default.bundle',w/'paid.bundle',w/'migrated.bundle',skin=r['skin'])
  env=UnityPy.load(str(w/'migrated.bundle'));cab=cabinet(env);sf=env.file.files[cab];names=[n for n in env.file.files if n.endswith('.resS')];stream=b''.join(env.file.files[n].bytes for n in names)
  name=f'nikke_helper_{r["character"]}_burst_{sha(stream)[:20]}.resS';(w/name).write_bytes(stream)
  for o in sf.objects.values():
   if o.type.name=='Texture2D':
    t=o.read();s=t.m_StreamData
    if s.size:assert s.offset+s.size<=len(stream);s.path=name;t.save()
  for n in names:env.file.files.pop(n)
  cand.write_bytes(env.file.save(packer='lzma'));p=UnityPy.load(str(cand))
  r.update(status='built',candidate=str(cand),cab=cab,stream=name,digest=sha(stream),payload=len(p.file.files[cab].reader.bytes))
 except Exception as e:r.update(status='failed',detail=f'{type(e).__name__}: {e}'[:140])
 print(r['character'],r.get('status'),r.get('payload'),r.get('detail',''),flush=True)
(root/'audit.json').write_text(json.dumps(rows,indent=2))
