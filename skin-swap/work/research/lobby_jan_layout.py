from pathlib import Path
import subprocess,os,json,sys,hashlib,concurrent.futures
from tools.catalog_edit_test import _require_game_stopped
from tools.standing_preserve import PATCH
import UnityPy
out=Path('work/research/lobby_jan_icons').resolve();rows=json.loads((out/'audit.json').read_text());data=Path('E:/game/nikke/NIKKE/game/NIKKE_Data');sha=lambda b:hashlib.sha256(b).hexdigest()
def build(a):
 w=out/a['character']/a['role'];d=w/'layout';d.mkdir(exist_ok=True);env={k:v for k,v in os.environ.items() if not k.startswith(('JOINT_','FROZEN_'))};env.update(JOINT_SOURCE_DIR=str(w),JOINT_OUTPUT_DIR=str(d),JOINT_SINGLE_BLOCK='1',JOINT_FIRST_RESERVE='256',JOINT_KEEP_SERIALIZED_BYTES='1',JOINT_DUMP_PIECE=str(w/'fail.bin'))
 if a['character']=='c162' and a['role']=='icon-full_hd':env['JOINT_LZMA_BLOCKS']='2'
 with (w/'build.log').open('w') as log:
  p=subprocess.run([sys.executable,'-X','utf8','-m','work.research.build_c223_hd_joint'],env=env,stdout=log,stderr=subprocess.STDOUT)
 if p.returncode:print(a['character'],a['role'],(w/'build.log').read_text(encoding='utf8').splitlines()[-1]);return None
 return d
items=[a for a in rows if 'stream' in a];assert len(items)==32
if __name__=='__main__':
 _require_game_stopped()
 with concurrent.futures.ThreadPoolExecutor(4) as pool:print('passed',sum(bool(x) for x in pool.map(build,items)))
