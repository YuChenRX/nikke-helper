import json,os,hashlib,subprocess,sys,re,traceback
from pathlib import Path
import UnityPy
from tools.check_current import PATCH,Idx,bundle_chunks,load_catalog,decode_frame
from tools.object_graph_migration import migrate,cabinet,pointers
from tools.catalog_edit_test import _require_game_stopped
_require_game_stopped()
base=Path('E:/game-backups/nikke/lobby_20270101_145817'); out=Path('work/research/lobby_jan_icons').resolve();out.mkdir(exist_ok=True)
sha=lambda b:hashlib.sha256(b).hexdigest()
manifest=json.loads((base/'verified.json').read_text());targets={t['character']:t['skin'] for t in json.load(open('skin-targets.json',encoding='utf8'))['targets']};records=[]
for group in ['dp','core']:
 for key in ('catalog.ndb','chunk/store.cdb.idx'):
  p=Path(group)/key;assert sha((PATCH/p).read_bytes())==manifest[str(p)]
 c=load_catalog(group);idx=Idx(str(base/group/'chunk/store.cdb.idx'));f=(base/group/'chunk/store.cdb').open('rb')
 def extract(k):
  _,chunks=bundle_chunks(c,k);parts=[]
  for _,h,n,_ in chunks:
   e=idx.by_hash[h];f.seek(e['offset']);parts.append(decode_frame(f.read(e['size']),n))
  data=b''.join(parts);assert data.startswith(b'UnityFS');return data
 for r in json.load(open('check-manifest.json',encoding='utf8'))['targets']:
  if r['group']!=group:continue
  char=r['character'];skin=targets[char];role=r['role'];k=r['bundle_key'];a=dict(character=char,role=role,old_key=k);records.append(a)
  try:
   pre=k[:-39];keys=[x[0] for x in c.execute('select key from files_chunktype where substr(key,1,?)=?',(len(pre),pre))];assert len(keys)==1,keys
   k=keys[0];raw=extract(k);a.update(key=k,baseline=sha(raw));env=UnityPy.load(raw);cab=cabinet(env);sf=env.file.files[cab];a.update(cab=cab,objects=len(sf.objects));assert len(sf.objects)>0
   if not role.startswith('icon'):continue
   if char=='c513':skin=r['skin']
   assert r['skin']==skin
   prefix=pre.replace(char+'_00_',char+'_'+skin+'_');assert prefix!=pre
   paid,=[x[0] for x in c.execute('select key from files_chunktype where substr(key,1,?)=?',(len(prefix),prefix))];data=extract(paid);w=out/char/role;w.mkdir(exist_ok=True,parents=True);a.update(paid=paid,paid_sha=sha(data));src=w/'default.bundle';dst=w/'target.bundle';cand=w/'candidate.bundle';src.write_bytes(raw);dst.write_bytes(data);migrate(src,dst,cand,skin=skin)
   obj=UnityPy.load(str(cand));assert cabinet(obj)==cab;new=obj.file.files[cab];stream=obj.file.files[cab+'.resS'].bytes;assert stream==UnityPy.load(data).file.files[cabinet(UnityPy.load(data))+'.resS'].bytes
   name='nikke_helper_'+char+'_'+role+'_'+sha(stream)[:20]+'.resS';(w/name).write_bytes(stream)
   for o in new.objects.values():
    if o.type.name=='Texture2D':
     tex=o.read();s=tex.m_StreamData;assert s.size and s.offset+s.size<=len(stream);s.path=name;tex.save()
   obj.file.files.pop(cab+'.resS');cand.write_bytes(obj.file.save(packer='lzma'));check=UnityPy.load(str(cand));assert set(env.container)==set(check.container)
   for o in check.objects:
    for ptr in pointers(o.read_typetree()):
     if not ptr['m_FileID'] and ptr['m_PathID']:assert ptr['m_PathID'] in new.objects
   a.update(stream=name,digest=sha(stream));(w/'sources.json').write_text(json.dumps([dict(side='default',role='default_icon',key=k,path=str(src),candidate_path=str(cand))]))
  except Exception as ex:a['error']=traceback.format_exc()[-250:];print(char,role,a['error'])
 f.close();c.close()
(out/'audit.json').write_text(json.dumps(records,indent=2));print(len(records),sum('stream' in a for a in records))
