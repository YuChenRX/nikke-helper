from pathlib import Path
import json,hashlib,struct,collections,UnityPy,zstandard as z
from tools.check_current import PATCH,Idx,load_catalog,bundle_chunks,decode_frame
from tools.object_graph_migration import pointers,cabinet
from tools.audit_bundle_references import other_chunk_owners
root=Path('work/research/jan_combat').resolve();snap=Path('E:/game-backups/nikke/lobby_20270101_145817');d=root/'layout';d.mkdir(exist_ok=True);sha=lambda x:hashlib.sha256(x).hexdigest()
idx=Idx(str(snap/'dp/chunk/store.cdb.idx'));c=load_catalog('dp');f=(snap/'dp/chunk/store.cdb').open('rb');report=dict(idx_sha256=sha(idx.data),bundles=[],before={},snapshot_only=True,streams={});assert sha((PATCH/'dp/catalog.ndb').read_bytes())==sha((snap/'dp/catalog.ndb').read_bytes())
def encode(x,cap):
 for level in (6,15,19,22,3,1,9,12,18):
  for cs in (True,False):
   for checksum in (False,True):
    frame=z.ZstdCompressor(level=level,write_content_size=cs,write_checksum=checksum).compress(x);delta=cap-len(frame)
    if delta<0 or delta%3:continue
    if not delta:return frame
    q=z.frame_header_size(frame)
    while True:
     v=int.from_bytes(frame[q:q+3],'little');end=q+3+(1 if (v>>1)&3==1 else v>>3)
     if v&1:break
     q=end
    buf=bytearray(frame[:end]);buf[q]&=254;return bytes(buf)+bytes(delta-3)+bytes([1,0,0])+frame[end:]
 raise ValueError(('capacity',cap,len(z.ZstdCompressor(level=22).compress(x))))
def make(a):
 w=root/a['character'];stem=a['role'].replace('/','_');src=UnityPy.load(str(w/(stem+'_00.bundle')));paid=UnityPy.load(str(w/(stem+'_'+a['skin']+'.bundle')));env=UnityPy.load(str(w/(stem+'_migrated_lzma.bundle')));cab=cabinet(env);sf=env.file.files[cab];raw=sf.reader.bytes
 assert cab==cabinet(src) and {k:v.path_id for k,v in env.container.items()}=={k:v.path_id for k,v in src.container.items()}
 def textures(e):
  result=[]
  for o in e.objects:
   if o.type.name!='Texture2D':continue
   t=o.read();s=t.m_StreamData;name=s.path.split('/')[-1];data=e.file.files[name].bytes if name in e.file.files else (w/name).read_bytes();assert 0<=s.offset<s.offset+s.size<=len(data);result.append((t.m_Width,t.m_Height,t.m_TextureFormat,sha(data[s.offset:s.offset+s.size])))
  return collections.Counter(result)
 assert not textures(paid)-textures(env),'texture'
 for o in env.objects:
  for p in pointers(o.read_typetree()):
   if p['m_PathID'] and not p['m_FileID']:assert p['m_PathID'] in sf.objects,'pointer'
 for name in a['streams']:report['streams'][str(w/name)]=sha((w/name).read_bytes())
 fid,ch=bundle_chunks(c,a['key']);size=sum(n for _,_,n,_ in ch);info=bytes(16)+struct.pack('>IIIHIqqI',1,len(raw),len(raw),0,1,0,len(raw),sf.flags)+cab.encode()+b'\0';head=(b'UnityFS\0'+struct.pack('>I',8)+b'5.x.x\x002021.3.56f2\0'+struct.pack('>qIII',size,len(info),len(info),0x40)).ljust(64,b'\0');payload=head+info+raw;assert len(payload)<=size
 start=len(head)+len(info);limits=[0];private=[]
 for cid,h,n,_ in ch:
  limits.append(limits[-1]+n);private.append(not other_chunk_owners(c,cid,fid))
 assert private[0];options=[]
 for off in sorted({start,*limits,*(v-len(raw) for v in limits)}):
  if off<start or off+len(raw)>size:continue
  touched=[i for i in range(len(ch)) if limits[i]<off+len(raw) and limits[i+1]>off]
  if not all(private[i] for i in touched):continue
  margin=min(idx.by_hash[ch[i][1]]['size']-len(z.ZstdCompressor(level=6).compress(raw[max(0,limits[i]-off):limits[i+1]-off]))-(200 if i==0 else 30) for i in touched);options.append((margin,off))
 assert options,'no run';off=max(options)[1];info=bytes(16)+struct.pack('>IIIHIqqI',1,size-start,size-start,0,1,off-start,len(raw),sf.flags)+cab.encode()+b'\0';payload=(head+info).ljust(off,b'\0')+raw
 parts=[];plan=[];pos=0;original=[]
 for cid,h,n,_ in ch:
  e=idx.by_hash[h];cap=e['size'];f.seek(e['offset']);before=f.read(cap);plain=decode_frame(before,n);original.append(plain);report['before'][h.hex()]=dict(offset=e['offset'],size=cap,sha256=sha(before));keep=bool(other_chunk_owners(c,cid,fid));piece=payload[pos:pos+n];assert not (keep and pos<off+len(raw) and pos+n>off),'shared';x=plain if keep else piece.ljust(n,b'\0');s=dict(hash=h.hex(),offset=e['offset'],size=cap,orig=n,preserve=keep,sha256=sha(x))
  if not keep:
   blob=encode(x,cap);assert len(blob)==cap and decode_frame(blob,n)==x;path=d/(sha(blob)+'.bin');assert not path.exists() or path.read_bytes()==blob;path.write_bytes(blob);s['body']=str(path)
  pos+=n;parts.append(x);plan.append(s)
 assert sha(b''.join(original))==a['before_sha256'];bundle=b''.join(parts);assert UnityPy.load(bundle).file.files[cab].reader.bytes==raw;dest=d/(a['character']+'_'+stem+'.bundle');dest.write_bytes(bundle);report['bundles'].append(dict(key=a['key'],candidate=str(dest),candidate_sha256=sha(bundle),plan=plan,source_sha256=a['before_sha256']))
for a in json.loads((root/'preflight.json').read_text()):
 try:make(a)
 except Exception as e:print(a['character'],a['role'],type(e).__name__,str(e)[:90],e.__traceback__.tb_next.tb_lineno)
print(len(report['bundles']),len(report['streams']));(d/'report.json').write_text(json.dumps(report,indent=2))
