from pathlib import Path
import json,hashlib
from tools.check_current import PATCH,Idx,load_catalog,bundle_chunks,decode_frame
from tools.object_graph_migration import cabinet
import UnityPy
root=Path('work/research/jan_burst').resolve();root.mkdir(exist_ok=True);snap=Path('E:/game-backups/nikke/lobby_20270101_145817');idx=Idx(str(snap/'core/chunk/store.cdb.idx'));c=load_catalog('core');f=(snap/'core/chunk/store.cdb').open('rb')
def extract(k):
 _,ch=bundle_chunks(c,k);out=[]
 for _,h,n,_ in ch:
  e=idx.by_hash[h];f.seek(e['offset']);out.append(decode_frame(f.read(e['size']),n))
 tags=[(h,n) for _,h,n,_ in ch];return b''.join(out),tags
rows=[]
for t in json.load(open('skin-targets.json',encoding='utf8'))['targets']:
 char,skin=t['character'],t['skin'];pre=f'spotskillcutscene_assets_{char}_'
 keys=[k for k, in c.execute('select key from files_chunktype where key like ?',(pre+'00_cut_scene_%',))]
 r=dict(character=char,skin=skin)
 try:
  assert len(keys)==1,keys
  r['key']=keys[0];src,tags=extract(keys[0]);w=root/char;w.mkdir(exist_ok=True);(w/'default.bundle').write_bytes(src)
  paid,=[x for x, in c.execute('select key from files_chunktype where key like ?',(f'spotskillcutscene_assets_{char}_{skin}_cut_scene_%',))]
  r['paid_key']=paid;data,_=extract(paid);(w/'paid.bundle').write_bytes(data)
  r.update(src_bytes=len(src),paid_bytes=len(data),slots=len(tags),cab=cabinet(UnityPy.load(src)))
 except Exception as e:r['error']=f'{type(e).__name__}: {e}'[:120]
 rows.append(r);print(r['character'],r.get('src_bytes'),r.get('paid_bytes'),r.get('slots'),r.get('error',''),flush=True)
(root/'audit.json').write_text(json.dumps(rows,indent=2));f.close();c.close()
