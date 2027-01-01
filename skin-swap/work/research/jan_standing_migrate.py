from pathlib import Path
import json,os,subprocess,sys,hashlib,shutil,runpy
import UnityPy
from tools.object_graph_migration import cabinet
root=Path('work/research/jan_standing').resolve();rows=json.loads((root/'audit.json').read_text());sha=lambda b:hashlib.sha256(b).hexdigest()
for r in rows:
 char,skin,part=r['character'],r['skin'],r['role'].split('_')[1];w=root/char;w.mkdir(exist_ok=True)
 src=w/f'{part}_00.bundle';paid=w/f'{part}_{skin}.bundle';cand=w/f'{part}_migrated.bundle'
 if cand.exists():continue
 env=os.environ.copy();env.update(CHAR=char,SKIN=skin,BUNDLE_DIR=str(w),CANDIDATE_DIR=str(w))
 (w/f'standing_{part}_00.bundle').write_bytes(src.read_bytes());(w/f'standing_{part}_{skin}.bundle').write_bytes(paid.read_bytes())
 try:
  p=subprocess.run([sys.executable,'-X','utf8','-m','work.research.migrate_standing',f'standing/{part}'],env=env,capture_output=True,text=True,encoding='utf8',errors='replace');(w/f'migrate_{part}.log').write_text(p.stdout+p.stderr,encoding='utf8')
  produced=w/f'standing_{part}_migrated_lzma.bundle';assert p.returncode==0 and produced.is_file(),(p.returncode,(p.stdout+p.stderr)[-200:])
  shutil.copy2(produced,cand)
  e=UnityPy.load(str(cand));cab=cabinet(e);sf=e.file.files[cab];names=[n for n in e.file.files if n.endswith('.resS')];stream=b''.join(e.file.files[n].bytes for n in names)
  tex=[]
  for o in sf.objects.values():
   if o.type.name!='Texture2D':continue
   t=o.read();s=t.m_StreamData
   if not s.size:continue
   assert s.offset+s.size<=len(stream);tex.append((o.path_id,t.m_Width,t.m_Height,int(t.m_TextureFormat),sha(stream[s.offset:s.offset+s.size])))
  name=f'nikke_helper_{char}_{part}_{sha(stream)[:20]}.resS';(w/name).write_bytes(stream)
  for o in sf.objects.values():
   if o.type.name!='Texture2D':continue
   t=o.read();s=t.m_StreamData
   if s.size:s.path=name;t.save()
  for n in names:e.file.files.pop(n)
  cand.write_bytes(e.file.save(packer='lzma'));probe=UnityPy.load(str(cand));assert cabinet(probe)==cab
  r.update(status='migrated',candidate=str(cand),cab=cab,stream=name,digest=sha(stream),textures=len(tex),payload=len(probe.file.files[cab].reader.bytes))
 except Exception as ex:r.update(status='failed',detail=f'{type(ex).__name__}: {ex}'[:160])
 print(r['character'],r['role'],r.get('status'),r.get('payload'),flush=True)
(root/'audit.json').write_text(json.dumps(rows,indent=2))
