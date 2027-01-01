from pathlib import Path
import json
from tools.check_current import PATCH,Idx,load_catalog,bundle_chunks
from tools.audit_bundle_references import other_chunk_owners
idx=Idx(str(PATCH/'dp/chunk/store.cdb.idx'));c=load_catalog('dp')
rows=json.loads(Path('work/research/jan_standing/audit.json').read_text())
for r in rows:
 if r.get('fixed'):continue
 fid,ch=bundle_chunks(c,r['key']);own=[bool(other_chunk_owners(c,cid,fid)) for cid,h,n,_ in ch]
 print(r['character'],r['role'],'chunks',len(ch),'shared',sum(own),'private',len(own)-sum(own),'cap_private',sum(idx.by_hash[h]['size'] for (cid,h,n,_),s in zip(ch,own) if not s),'payload',r.get('payload'))
