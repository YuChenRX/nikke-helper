from pathlib import Path
import json,os,subprocess,sys
root=Path('work/research/jan_standing').resolve();rows=json.loads((root/'audit.json').read_text())
for r in rows:
 if r['status']!='migrated':continue
 char,skin=r['character'],r['skin'];w=root/char;part=r['role'].split('_')[1];stem=f'standing_{part}'
 env={k:v for k,v in os.environ.items() if not k.startswith(('CHAR','SKIN','GROUP','BUNDLE','INPUT','CANDIDATE','JOINT','FROZEN'))}
 env.update(CHAR=char,SKIN=skin,GROUP='dp',BUNDLE_DIR=str(w),CANDIDATE_DIR=str(w),BUNDLE_KEY=r['key'],INPUT_BUNDLE=str(w/f'{part}_migrated.bundle'),PYTHONUTF8='1')
 p=subprocess.run([sys.executable,'-X','utf8','-m','work.research.build_fixed_standing',f'standing/{part}','--preserve-shared'],env=env,capture_output=True,text=True,encoding='utf8',errors='replace')
 log=(w/f'fixed_{part}.log');log.write_text(p.stdout+p.stderr,encoding='utf8')
 ok=p.returncode==0 and 'All serialized and streamed files byte-identical' in p.stdout
 r['fixed']=ok;r['fixed_log']=str(log)
 if not ok:r['fixed_error']=(p.stdout+p.stderr).strip().splitlines()[-1][:120]
 print(char,r['role'],ok,r.get('fixed_error',''),flush=True)
(root/'audit.json').write_text(json.dumps(rows,indent=2))
print('built',sum(1 for r in rows if r.get('fixed')))
