from pathlib import Path
import json,os,subprocess,sys,hashlib
from tools.catalog_edit_test import _require_game_stopped
from tools.check_current import PATCH,Idx,load_catalog,bundle_chunks,decode_frame
from tools.audit_bundle_references import other_chunk_owners
sha=lambda b:hashlib.sha256(b).hexdigest()
_require_game_stopped();root=Path('work/research/jan_burst').resolve();rows=[r for r in json.loads((root/'audit.json').read_text()) if r.get('status')=='built']
idx=Idx(str(PATCH/'core/chunk/store.cdb.idx'));c=load_catalog('core');report=dict(idx_sha256=sha(idx.data),bundles=[],before={},snapshot_only=False,streams={})
with (PATCH/'core/chunk/store.cdb').open('rb') as f:
 for r in rows:
  w=root/r['character'];lay=w/'layout';lay.mkdir(exist_ok=True)
  (w/'sources.json').write_text(json.dumps([dict(side='default',role='burst',key=r['key'],path=str(w/'default.bundle'),candidate_path=str(w/'candidate.bundle'))]))
  ok=False
  for blocks in (1,2,3,4,6,8):
   env={k:v for k,v in os.environ.items() if not k.startswith(('JOINT_','FROZEN_'))}
   env.update(JOINT_SOURCE_DIR=str(w),JOINT_OUTPUT_DIR=str(lay),JOINT_RESOURCE_GROUP='core',JOINT_SINGLE_BLOCK='1',JOINT_LZMA_BLOCKS=str(blocks),JOINT_FIRST_RESERVE='256',JOINT_KEEP_SERIALIZED_BYTES='1')
   p=subprocess.run([sys.executable,'-X','utf8','-m','work.research.build_c223_hd_joint'],env=env,capture_output=True,text=True,encoding='utf8',errors='replace');(lay/f'build_{blocks}.log').write_text(p.stdout+p.stderr,encoding='utf8')
   if p.returncode==0:ok=True;break
  if not ok:print(r['character'],'layout failed',(p.stdout+p.stderr).strip().splitlines()[-1][:80],flush=True);continue
  rep=json.loads((lay/'report.json').read_text());b=rep['bundles'][0]
  for k,v in rep['before'].items():report['before'].setdefault(k,v)
  report['streams'][str(w/r['stream'])]=sha((w/r['stream']).read_bytes())
  report['bundles'].append(b);print(r['character'],'ok blocks',blocks,len(b['plan']),flush=True)
c.close()
out=root/'install';out.mkdir(exist_ok=True)
if (out/'report.json').exists():print('已存在报告，跳过生成');sys.exit(0)
(out/'report.json').write_text(json.dumps(report,indent=2));print('bundles',len(report['bundles']))
cmd=[sys.executable,'-X','utf8','-m','work.research.apply_c223_hd_joint','--group','core','--folder',str(out),'--operation','jan_burst_batch']+sys.argv[1:]
subprocess.run(cmd,check=True)
