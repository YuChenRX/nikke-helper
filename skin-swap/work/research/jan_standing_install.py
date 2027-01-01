from pathlib import Path
import json,hashlib,subprocess,sys
from tools.catalog_edit_test import _require_game_stopped
from tools.check_current import PATCH,Idx,load_catalog,bundle_chunks,decode_frame
from tools.audit_bundle_references import other_chunk_owners
sha=lambda b:hashlib.sha256(b).hexdigest()
_require_game_stopped();root=Path('work/research/jan_standing').resolve();rows=[r for r in json.loads((root/'audit.json').read_text()) if r.get('fixed')]
idx=Idx(str(PATCH/'dp/chunk/store.cdb.idx'));c=load_catalog('dp');report=dict(idx_sha256=sha(idx.data),bundles=[],before={},snapshot_only=False,streams={})
with (PATCH/'dp/chunk/store.cdb').open('rb') as f:
 for r in rows:
  w=root/r['character'];part=r['role'].split('_')[1];sp=w/'preserve_shared';plan=json.loads((sp/f'standing_{part}_fixed_plan.json').read_text());bodies={p['hash']:p for p in plan};cand=(sp/f'standing_{part}_fixed_layout.bundle').read_bytes();fid,ch=bundle_chunks(c,r['key']);slots=[];decoded=[];current=[]
  for cid,h,n,_ in ch:
   e=idx.by_hash[h];f.seek(e['offset']);before=f.read(e['size']);report['before'].setdefault(h.hex(),dict(offset=e['offset'],size=e['size'],sha256=sha(before)));plain=decode_frame(before,n)
   if h.hex() in bodies and bodies[h.hex()].get('body'):
    b=bodies[h.hex()];assert (b['offset'],b['size'],b['orig'])==(e['offset'],e['size'],n) and not other_chunk_owners(c,cid,fid)
    assert Path(b['body']).read_bytes() and decode_frame(Path(b['body']).read_bytes(),n)==cand[len(b''.join(decoded)):len(b''.join(decoded))+n]
    slots.append(dict(hash=h.hex(),offset=e['offset'],size=e['size'],orig=n,preserve=False,body=b['body'],sha256=sha(Path(b['body']).read_bytes())))
   else:slots.append(dict(hash=h.hex(),offset=e['offset'],size=e['size'],orig=n,preserve=True,sha256=sha(plain)))
   current.append(plain)
   writable=h.hex() in bodies and bodies[h.hex()].get('body')
   decoded.append(cand[len(b''.join(decoded)):len(b''.join(decoded))+n] if writable else plain)
  assert b''.join(decoded)==cand,(r['character'],part)
  report['streams'][str(w/r['stream'])]=sha((w/r['stream']).read_bytes())
  report['bundles'].append(dict(key=r['key'],candidate=str(sp/f'standing_{part}_fixed_layout.bundle'),candidate_sha256=sha(cand),plan=slots,source_sha256=sha(b''.join(current))))
data=Path('E:/game/nikke/NIKKE/game/NIKKE_Data')
for src,digest in report['streams'].items():
 dest=data/Path(src).name
 if dest.exists():assert sha(dest.read_bytes())==digest
 else:__import__('shutil').copy2(src,dest);assert sha(dest.read_bytes())==digest
out=root/'install';out.mkdir(exist_ok=True);assert not (out/'applied.json').exists();(out/'report.json').write_text(json.dumps(report,indent=2));print(len(report['bundles']),len(report['streams']),len(report['before']))
cmd=[sys.executable,'-X','utf8','-m','work.research.apply_c223_hd_joint','--folder',str(out),'--operation','jan_standing_fixed']+sys.argv[1:]
subprocess.run(cmd,check=True)
