from pathlib import Path
import json,os,subprocess,sys,hashlib,shutil
import UnityPy
from tools.object_graph_migration import cabinet
root=Path('work/research/jan_standing').resolve();rows=json.loads((root/'audit.json').read_text());sha=lambda b:hashlib.sha256(b).hexdigest()
for r in rows:
 if r['status']!='failed':continue
 char,skin,part=r['character'],r['skin'],r['role'].split('_')[1];w=root/char;cand=w/f'{part}_migrated.bundle'
 env=os.environ.copy();env.update(CHAR=char,SKIN=skin,BUNDLE_DIR=str(w),CANDIDATE_DIR=str(w))
 p=subprocess.run([sys.executable,'-X','utf8','-m','work.research.migrate_standing',f'standing/{part}','--add-objects'],env=env,capture_output=True,text=True,encoding='utf8',errors='replace');(w/f'migrate_{part}.log').write_text(p.stdout+p.stderr,encoding='utf8')
 try:
  produced=w/f'standing_{part}_migrated_lzma.bundle';assert p.returncode==0 and produced.is_file(),(p.stdout+p.stderr)[-180:]
  shutil.copy2(produced,cand);e=UnityPy.load(str(cand));cab=cabinet(e);sf=e.file.files[cab];names=[n for n in e.file.files if n.endswith('.resS')];stream=b''.join(e.file.files[n].bytes for n in names)
  for o in sf.objects.values():
   if o.type.name=='Texture2D':
    s=o.read().m_StreamData
    if s.size:assert s.offset+s.size<=len(stream)
  name=f'nikke_helper_{char}_{part}_{sha(stream)[:20]}.resS';(w/name).write_bytes(stream)
  for o in sf.objects.values():
   if o.type.name=='Texture2D':
    t=o.read();s=t.m_StreamData
    if s.size:s.path=name;t.save()
  for n in names:e.file.files.pop(n)
  cand.write_bytes(e.file.save(packer='lzma'));r.update(status='migrated',candidate=str(cand),cab=cab,stream=name,digest=sha(stream),payload=len(UnityPy.load(str(cand)).file.files[cab].reader.bytes))
 except Exception as ex:r['detail']=str(ex)[:160]
 print(r['character'],r['role'],r['status'],r.get('payload'),flush=True)
(root/'audit.json').write_text(json.dumps(rows,indent=2))
