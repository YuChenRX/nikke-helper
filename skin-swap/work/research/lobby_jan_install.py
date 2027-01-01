from work.research.lobby_jan_layout import *
from tools.catalog_edit_test import _require_game_stopped
from tools.check_current import load_catalog,bundle_chunks,Idx,decode_frame
from tools.audit_bundle_references import other_chunk_owners
from tools.object_graph_migration import cabinet
_require_game_stopped();base=Path('E:/game-backups/nikke/lobby_20270101_145817');manifest=json.loads((base/'verified.json').read_text());d=out/'install';d.mkdir(exist_ok=True);assert not (d/'applied.json').exists()
def guard():
 for p in (Path('dp/catalog.ndb'),Path('dp/chunk/store.cdb.idx')):assert sha((PATCH/p).read_bytes())==manifest[str(p)]
guard();c=load_catalog('dp');idx=Idx(str(PATCH/'dp/chunk/store.cdb.idx'));joint=dict(before={},bundles=[],idx_sha256=sha(idx.data));streams={}
with (PATCH/'dp/chunk/store.cdb').open('rb') as f:
 for a in items:
  w=out/a['character']/a['role'];r=json.loads((w/'layout/report.json').read_text());b,=r['bundles'];assert r['idx_sha256']==joint['idx_sha256'] and b['key']==a['key'] and b['source_sha256']==a['baseline'];fid,ch=bundle_chunks(c,a['key']);assert len(ch)==len(b['plan'])
  for (cid,h,n,_),s in zip(ch,b['plan']):
   if not s['preserve']:assert not set(other_chunk_owners(c,cid,fid))
  parts=[]
  for _,h,n,_ in bundle_chunks(c,a['paid'])[1]:
   e=idx.by_hash[h];f.seek(e['offset']);parts.append(decode_frame(f.read(e['size']),n))
  assert sha(b''.join(parts))==a['paid_sha'];env=UnityPy.load(b['candidate']);old=UnityPy.load(str(w/'default.bundle'));assert cabinet(env)==a['cab'];assert {k:v.path_id for k,v in env.container.items()}=={k:v.path_id for k,v in old.container.items()}
  stream=w/a['stream'];assert sha(stream.read_bytes())==a['digest'];streams[data/stream.name]=stream
  for k,v in r['before'].items():assert joint['before'].setdefault(k,v)==v
  joint['bundles'].append(b)
c.close();(d/'report.json').write_text(json.dumps(joint,indent=2));cmd=[sys.executable,'-X','utf8','-m','work.research.apply_c223_hd_joint','--folder',str(d),'--operation','jan_lobby_icons'];subprocess.run(cmd,check=True);_require_game_stopped();guard()
for dest,src in streams.items():
 if not dest.exists():
  with dest.open('xb') as f:f.write(src.read_bytes())
 assert dest.read_bytes()==src.read_bytes()
subprocess.run(cmd+['--apply'],check=True);guard();result=json.loads((d/'applied.json').read_text());assert all(dest.read_bytes()==src.read_bytes() for dest,src in streams.items())
for a,b in zip(items,result['bundles']):
 w=out/a['character']/a['role'];assert b['key']==a['key'];(w/'applied.json').write_text(json.dumps(dict(result,bundles=[b],external_stream=str(data/a['stream']),external_sha256=a['digest'],baseline=a['baseline']),indent=2))
print('streams verified',len(streams))
