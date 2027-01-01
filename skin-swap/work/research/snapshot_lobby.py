from pathlib import Path
import hashlib,json,shutil,datetime
from tools.catalog_edit_test import _require_game_stopped
from tools.standing_preserve import PATCH
_require_game_stopped()
out=Path('E:/game-backups/nikke/lobby_20270101_145817');print(out,flush=True)
data=Path('E:/game/nikke/NIKKE/game/NIKKE_Data');files={p:out/p.relative_to(PATCH) for g in ('dp','core','ja') for pattern in ('catalog.ndb*','chunk/store.cdb*') for p in (PATCH/g).glob(pattern)}
files.update({p:out/'streams'/p.name for p in data.glob('*.resS')});stats={p:p.stat() for p in files}; hashes={}
for p,q in files.items():
 q.parent.mkdir(exist_ok=True,parents=True);h=hashlib.sha256()
 with p.open('rb') as f,q.open('ab') as w:
  size=w.tell()
  while size:
   b=f.read(min(size,8388608));assert b;h.update(b);size-=len(b)
  while b:=f.read(8388608):h.update(b);w.write(b)
 with q.open('rb') as f:assert hashlib.file_digest(f,'sha256').digest()==h.digest()
 hashes[str(q.relative_to(out))]=h.hexdigest()
_require_game_stopped();assert all(p.stat().st_mtime_ns==s.st_mtime_ns and p.stat().st_size==s.st_size for p,s in stats.items());(out/'verified.json').write_text(json.dumps(hashes,indent=2));print(len(hashes),sum(s.st_size for s in stats.values()),flush=True)
