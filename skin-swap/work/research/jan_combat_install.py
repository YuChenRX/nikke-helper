from pathlib import Path
import json,hashlib,shutil,subprocess,sys
from tools.catalog_edit_test import _require_game_stopped
from tools.check_current import PATCH,Idx,load_catalog,bundle_chunks,decode_frame
_require_game_stopped();root=Path('work/research/jan_combat').resolve();lay=root/'layout';r=json.loads((lay/'report.json').read_text());snap=Path('E:/game-backups/nikke/lobby_20270101_145817');hashes=json.loads((snap/'verified.json').read_text());sha=lambda b:hashlib.sha256(b).hexdigest()
def guard():
 for p in ('dp/catalog.ndb','dp/chunk/store.cdb.idx'):assert sha((PATCH/p).read_bytes())==hashes[p.replace('/',chr(92))]
idx=Idx(str(PATCH/'dp/chunk/store.cdb.idx'));assert sha(idx.data)==r['idx_sha256'];c=load_catalog('dp');d=Path('E:/game/nikke/NIKKE/game/NIKKE_Data');guard()
for path,digest in r['streams'].items():
 dest=d/Path(path).name
 if dest.exists():assert sha(dest.read_bytes())==digest
 else:
  assert dest.parent==d;shutil.copy2(path,dest);assert sha(dest.read_bytes())==digest
with (PATCH/'dp/chunk/store.cdb').open('rb') as f:
 for b in r['bundles']:
  fid,ch=bundle_chunks(c,b['key']);assert len(ch)==len(b['plan']) and sum(n for _,_,n,_ in ch)==sum(p['orig'] for p in b['plan'])
  for (cid,h,n,_),p in zip(ch,b['plan']):
   e=idx.by_hash[h];assert (e['offset'],e['size'])==(p['offset'],p['size']);f.seek(e['offset']);assert sha(f.read(e['size']))==r['before'][h.hex()]['sha256']
r.update(snapshot_only=False,live_source_verified=True)
out=root/'install';out.mkdir(exist_ok=True);assert not (out/'applied.json').exists();(out/'report.json').write_text(json.dumps(r,indent=2))
cmd=[sys.executable,'-X','utf8','-m','work.research.apply_c223_hd_joint','--folder',str(out),'--operation','jan_combat_batch']
subprocess.run(cmd,check=True);subprocess.run(cmd+['--apply'],check=True);guard()
result=json.loads((out/'applied.json').read_text());assert result['written'] and result['changed_chunks']==len({p['hash'] for b in r['bundles'] for p in b['plan'] if not p['preserve']})
assert all(sha((d/Path(k).name).read_bytes())==v for k,v in r['streams'].items())
for b in result['bundles']:
 char=b['key'].split('/combat/',1)[1].split('/',1)[0];role='aim' if '/aim_hd_' in b['key'] else 'cover'
 (root/char).mkdir(exist_ok=True);(root/char/f'applied_{role}.json').write_text(json.dumps(dict(result,bundles=[b],runtime_verified=False),indent=2))
print('installed',result['changed_chunks'])
