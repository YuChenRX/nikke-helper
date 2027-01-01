from pathlib import Path
import json,hashlib,sys,os
import UnityPy
from tools.check_current import PATCH,Idx,load_catalog,bundle_chunks,decode_frame
from tools.object_graph_migration import cabinet
root=Path('work/research/jan_standing').resolve();root.mkdir(exist_ok=True);snap=Path('E:/game-backups/nikke/lobby_20270101_145817');idx=Idx(str(snap/'dp/chunk/store.cdb.idx'));c=load_catalog('dp');f=(snap/'dp/chunk/store.cdb').open('rb')
def extract(k):
 _,ch=bundle_chunks(c,k);parts=[]
 for _,h,n,_ in ch:
  e=idx.by_hash[h];f.seek(e['offset']);parts.append(decode_frame(f.read(e['size']),n))
 return b''.join(parts)
def keys(prefix):
 return [k for k, in c.execute("select key from files_chunktype where key like ?",(prefix,))]
rows=[]
for t in json.load(open('skin-targets.json',encoding='utf8'))['targets']:
 char,skin=t['character'],t['skin']
 for part in ('hd','action'):
  group='charactergroup' if part=='hd' else 'prefabgroup'
  pre=f'spinestanding{group}(hd)_assets_spine/standing/{char}/00_{part}_'
  found=[k for k in keys(pre+'%') if '_normal_' not in k]
  if part=='action' and not found:continue
  row=dict(character=char,skin=skin,role='standing_'+part)
  try:
   assert len(found)==1,found
   row['key']=found[0];src=extract(found[0]);paid,=[k for k in keys(pre.replace(f'/00_{part}_',f'/{skin}_{part}_')+'%')];row['paid_key']=paid;dst=extract(paid)
   w=root/char;w.mkdir(exist_ok=True);(w/f'{part}_00.bundle').write_bytes(src);(w/f'{part}_{skin}.bundle').write_bytes(dst)
   fs=next(o for o in UnityPy.load(src).file.files.values() if hasattr(o,'objects'))
   row.update(src_bytes=len(src),paid_bytes=len(dst),cab=cabinet(UnityPy.load(src)),objects=len(fs.objects),externals=len(fs.externals))
  except Exception as e:row['error']=f'{type(e).__name__}: {e}'[:120]
  rows.append(row);print(row,flush=True)
(root/'audit.json').write_text(json.dumps(rows,indent=2));f.close();c.close()
