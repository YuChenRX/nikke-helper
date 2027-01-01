"""无为HD立绘/动作联合布局：共用可写槽承载同一流，SD共享槽只作LZMA EOS尾部。仅离线。"""
from pathlib import Path
import json,struct,hashlib,time,os,contextlib
import UnityPy,zstandard as z
from UnityPy.helpers.CompressionHelper import compress_lzma
from tools.store_redirect import load_catalog,Idx,bundle_chunks
from tools.audit_bundle_references import other_chunk_owners
from tools.standing_preserve import decode_frame
BASE=Path(__file__).resolve().parents[2];OUT=Path(os.environ.get('JOINT_SOURCE_DIR',str(BASE/'work/research/c223_lobby_hd_joint')));INPUT=Path(os.environ.get('JOINT_CANDIDATE_DIR',str(OUT/'candidate')));DEST=Path(os.environ.get('JOINT_OUTPUT_DIR',str(OUT/'joint')));DEST.mkdir(exist_ok=True)
GROUP=os.environ.get('JOINT_RESOURCE_GROUP','dp')
assert GROUP in ('dp','core'), '不支持的资源组'
PATCH=Path(r'E:\game\nikke\Unity\com_proximabeta_NIKKE\com.shiftup.patch')/GROUP
header_pad=int(os.environ.get('JOINT_HEADER_PAD','0'))
info_at_end=os.environ.get('JOINT_INFO_AT_END')=='1'
assert 0<=header_pad<4096 and header_pad%16==0,'填充量需 16 字节对齐'
sources=json.loads((OUT/'sources.json').read_text(encoding='utf-8'));targets=[x for x in sources if x['side']=='default'];allowed={x['key'] for x in targets}
c=load_catalog(GROUP);idx=Idx(str(PATCH/'chunk/store.cdb.idx'));environments={};raw=bytearray();nodes={};resource=None
expand_idx=os.environ.get('JOINT_EXPAND_IDX')=='1'
assert not expand_idx or GROUP=='core', 'IDX扩展试验仅用于core离线候选'
snapshot_only=os.environ.get('JOINT_SNAPSHOT_ONLY')=='1'
frozen_path=os.environ.get('FROZEN_SOURCE_REPORT');frozen=json.loads(Path(frozen_path).read_text(encoding='utf-8')) if frozen_path else None
if frozen:assert hashlib.sha256(idx.data).hexdigest()==frozen['idx_sha256'],'冻结快照的索引版本已变化'
frozen_bundles={b['key']:b for b in frozen['bundles']} if frozen else {}
frozen_sizes={p['hash']:p['orig'] for b in frozen['bundles'] for p in b['plan']} if frozen else {}
for row in targets:
 label=row['role'];stem='standing_hd' if label.endswith('standing') else 'standing_action';candidate=Path(row['candidate_path']) if row.get('candidate_path') else INPUT/f'{stem}_migrated_lzma.bundle';environments[label]=UnityPy.load(str(candidate))
texture_union=None
if os.environ.get('JOINT_UNIFY_TEXTURES')=='1':
 from tools.joint_texture_streams import unify_texture_streams
 texture_union=unify_texture_streams(environments)
 print('Texture union',texture_union['resource_bytes'],'bytes,',texture_union['unique_regions'],'unique regions',flush=True)
for row in targets:
 label=row['role'];env=environments[label];nodes[label]=[]
 for name,f in env.file.files.items():
  if name.endswith('.resS'):
   if resource is None:resource=f.bytes
   assert resource==f.bytes,'两个HD包纹理数据不相同'
   continue
  blob=f.reader.bytes if os.environ.get('JOINT_KEEP_SERIALIZED_BYTES')=='1' else f.save();raw.extend(bytes((-len(raw))%16));nodes[label].append((name,len(raw),len(blob),f.flags));raw.extend(blob)
raw.extend(bytes((-len(raw))%16));resource_offset=len(raw);raw.extend(resource or b'')
for label,env in environments.items():
 for name,f in env.file.files.items():
  if name.endswith('.resS'):nodes[label].append((name,resource_offset,len(resource),f.flags))
raw=bytes(raw)
if os.environ.get('JOINT_DUMP_RAW'):Path(os.environ['JOINT_DUMP_RAW']).write_bytes(raw)
all_slots={};groups={};first_prefix={};sequences=[];snapshot={}
with (contextlib.nullcontext(None) if frozen or snapshot_only else (PATCH/'chunk/store.cdb').open('rb')) as stream:
 for row in targets:
  label=row['role'];fid,ch=bundle_chunks(c,row['key']);source=(BASE/row['path']).read_bytes();off=0;slots=[];gs=[];seq=[]
  if frozen:assert hashlib.sha256(source).hexdigest()==frozen_bundles[row['key']]['source_sha256'],'冻结原始包内容已变化'
  for cid,h,n,_ in ch:
   e=idx.by_hash[h];owners=set(other_chunk_owners(c,cid,fid));preserve=bool(owners-allowed);common=bool(owners) and not preserve
   slot=dict(hash=h.hex(),offset=e['offset'],size=e['size'],orig=n,file_offset=off,preserve=preserve,common=common);slots.append(slot)
   if snapshot_only:
    plain=source[off:off+n];assert len(plain)==n;snapshot[h.hex()]=dict(sha256=None,offset=e['offset'],size=e['size'])
   elif frozen:
    record=frozen['before'][h.hex()];assert (record['offset'],record['size'],frozen_sizes[h.hex()])==(e['offset'],e['size'],n);plain=source[off:off+n];assert len(plain)==n;snapshot[h.hex()]=dict(record)
   else:
    stream.seek(e['offset']);body=stream.read(e['size']);plain=decode_frame(body,n);assert plain==source[off:off+n],'源快照已变化';snapshot[h.hex()]=dict(sha256=hashlib.sha256(body).hexdigest(),offset=e['offset'],size=e['size'])
   slot['original']=plain;off+=n
   if preserve:assert gs;gs[-1].append(slot)
   else:gs.append([slot])
   if common:seq.append(h.hex())
  assert off==len(source);sequences.append(seq);all_slots[label]=slots;groups[label]=gs
  node=struct.pack('>I',len(nodes[label]))+b''.join(struct.pack('>qqI',o,n,flags)+name.encode()+b'\0' for name,o,n,flags in nodes[label]);first_prefix[label]=(64+header_pad) if info_at_end else ((64+20+10*int(os.environ.get('JOINT_LZMA_BLOCKS','1'))+len(node)+header_pad) if os.environ.get('JOINT_SINGLE_BLOCK')=='1' else (64+20+10*len(gs)+len(node)+header_pad))
c.close();assert sequences and all(seq==sequences[0] for seq in sequences) and len(sequences[0])==len(set(sequences[0]));common_sequence=sequences[0]
common_slots={s['hash']:s for s in all_slots[targets[0]['role']] if s['common']};payloads={};consumed={};position=0;ratio=4;start=time.time()
# 两个包的独占槽均位于公共槽之前。分别编码相同的raw前缀，
# 可以利用原先闲置的独占容量，而不在共享流中间插入任何字节。
def encode_private_prefix(label,limit):
 pos=0;pieces={};counts={};seen_common=False
 for i,g in enumerate(groups[label]):
  s=g[0]
  if s['common']:seen_common=True;continue
  assert not seen_common,'独占槽出现在公共流中间'
  first_reserve=int(os.environ.get('JOINT_FIRST_RESERVE','1800'));assert first_reserve>=128
  area=s['orig']-(first_prefix[label] if i==0 else 0);cap=(s['orig']+4096 if expand_idx else s['size']-(max(first_reserve,first_prefix[label]+8) if i==0 else 180))  # 首块必须给包头+块表留够位置
  def evaluate(n):
   compressed=compress_lzma(raw[pos:pos+n])
   if len(compressed)>area-64:return None
   piece=compressed+bytes(area-len(compressed))
   return piece if len(z.ZstdCompressor(level=19).compress(piece))<=cap else None
  lo=0;hi=limit-pos+1;best=evaluate(0);assert best is not None
  for _ in range(24):
   if hi-lo<=1:break
   n=(lo+hi)//2;trial=evaluate(n)
   if trial is None:hi=n
   else:lo=n;best=trial
  pieces[s['hash']]=best;counts[s['hash']]=lo;pos+=lo
 return pos,pieces,counts
private_results={row['role']:encode_private_prefix(row['role'],len(raw)) for row in targets};limits=[private_results[row['role']][0] for row in targets];prefix_length=min(limits);private_pieces={};private_counts={}
for row in targets:
 label=row['role'];n,pieces,counts=private_results[label] if private_results[label][0]==prefix_length else encode_private_prefix(label,prefix_length);assert n==prefix_length;private_pieces[label]=pieces;private_counts[label]=counts
position=prefix_length;print('Private prefix',prefix_length,'available',limits,flush=True)
for i,h in enumerate(common_sequence):
 s=common_slots[h];area=s['orig'];cap=s['size']-min(180,s['size']//10)
 def evaluate(n):
  data=compress_lzma(raw[position:position+n])
  if len(data)>area-64:return None
  piece=data+bytes(area-len(data))
  if len(z.ZstdCompressor(level=19).compress(piece))>cap:return None
  return piece
 lo=0;best=evaluate(0);assert best is not None;limit=min(len(raw)-position-(len(common_sequence)-i-1)*32,area*100);assert limit>=32;hi=limit+1;k=min(limit,max(1,int(cap*ratio))) if limit else 0
 while k:
  trial=evaluate(k)
  if trial is None:hi=k;break
  lo=k;best=trial
  if k==limit:break
  k=min(limit,max(k+1,int(k*1.4)))
 for _ in range(7):
  if hi-lo<=1:break
  k=(lo+hi)//2;trial=evaluate(k)
  if trial is None:hi=k
  else:lo=k;best=trial
 payloads[h]=best;consumed[h]=lo;position+=lo
 if lo:ratio=max(.5,min(50,lo/max(1,len(compress_lzma(raw[position-lo:position])))))
 if i%10==0 or i==len(common_sequence)-1:print('Common',i,'raw',position,'/',len(raw),'seconds',round(time.time()-start,1),flush=True)
assert position==len(raw),f'共同槽容量不足 {position}/{len(raw)}'

def pad(frame,cap):
 delta=cap-len(frame);assert delta>=0 and delta%3==0
 if not delta:return frame
 q=z.frame_header_size(frame)
 while True:
  v=int.from_bytes(frame[q:q+3],'little');typ=(v>>1)&3;n=v>>3
  end=q+3+(1 if typ==1 else n)
  if v&1:break
  q=end
 trailer=len(frame)-end;assert trailer in (0,4),'帧尾长度异常'
 out=bytearray(frame[:end]);out[q]&=254
 out.extend(bytes(3)*(delta//3-1)+bytes([1,0,0]))
 return bytes(out)+frame[end:]

frame_cache={}
def fixed_frame(piece,slot):
 h=slot['hash']
 if h in frame_cache:
  body,actual=frame_cache[h];assert actual[:-64]==piece[:-64] and piece[-64:]==bytes(64);return body,actual
 assert piece[-64:]==bytes(64),'EOS调节区不是零填充'
 # 需要在 len(frame) % 3 == cap % 3 时才能用空块补齐；
 # 同时变化 padding 内容与压缩参数来撞这个余数。
 # 先量一次最小帧，容量本身不够就不做全量搜索。
 smallest=len(z.ZstdCompressor(level=22).compress(piece))
 if smallest>slot['size']:
  Path(os.environ.get('JOINT_DUMP_PIECE',str(BASE/'work/research/fail_piece.bin'))).write_bytes(piece)
  raise RuntimeError(f'外层帧容量不足 {h} 最小{smallest} 槽{slot["size"]}')
 for seed in range(32):
  for tailn in range(65):
   filler=bytes(64-tailn)+bytes(((j*73+19+seed*151)%256) for j in range(tailn))
   trial=piece[:-64]+filler
   for level in (19,15,9,6,3,22,1):
    for cs in (True,False):
     for checksum in (False,True):
      frame=z.ZstdCompressor(level=level,write_content_size=cs,write_checksum=checksum).compress(trial);delta=slot['size']-len(frame)
      if delta>=0 and delta%3==0:
       body=pad(frame,slot['size']);assert decode_frame(body,slot['orig'])==trial;frame_cache[h]=(body,trial);return body,trial
 # 再试更激进的压缩参数：容量缺口只有百来字节，参数微调常能吃掉。
 from zstandard import ZstdCompressionParameters
 for seed in range(4):
  for tailn in (0,16,32,48,64):
   filler=bytes(64-tailn)+bytes(((j*73+19+seed*151)%256) for j in range(tailn))
   trial=piece[:-64]+filler
   for sl in (16,20,24,27,31):
    for tl in (0,256,1024,4096):
     for ldm in (False,True):
      try:
       params=ZstdCompressionParameters.from_level(22,source_size=len(trial),search_log=sl,target_length=tl,enable_ldm=ldm)
       frame=z.ZstdCompressor(compression_params=params).compress(trial)
      except Exception:
       continue
      delta=slot['size']-len(frame)
      if delta>=0 and delta%3==0:
       body=pad(frame,slot['size']);assert decode_frame(body,slot['orig'])==trial;frame_cache[h]=(body,trial);return body,trial
 raise RuntimeError('外层帧容量/模3不符 '+h)

reports=[]
for row in targets:
 label=row['role'];gs=groups[label];prefix=first_prefix[label];blocks=[]
 for i,g in enumerate(gs):
  s=g[0];area=s['orig']-(prefix if i==0 else 0)
  if s['common']:assert i>0;piece=payloads[s['hash']];n=consumed[s['hash']]
  else:
   piece=private_pieces[label][s['hash']];n=private_counts[label][s['hash']]
  tail=b''.join(v['original'] for v in g[1:]);blocks.append((n,len(piece)+len(tail),piece+tail))
 node=struct.pack('>I',len(nodes[label]))+b''.join(struct.pack('>qqI',o,n,flags)+name.encode()+b'\0' for name,o,n,flags in nodes[label])
 size=sum(s['orig'] for s in all_slots[label])
 if os.environ.get('JOINT_SINGLE_BLOCK')=='1':
  # 只声明承载数据的连续压缩块，保留尾部槽位的物理布局。
  count=int(os.environ.get('JOINT_LZMA_BLOCKS','1'));assert count>0 and len(blocks)>=count
  assert all(n>0 for n,_,_ in blocks[:count]) and all(n==0 for n,_,_ in blocks[count:])
  n,_,piece=blocks[count-1];packed=compress_lzma(raw[-n:]);assert piece.startswith(packed)
  info=bytes(16)+struct.pack('>I',count)+b''.join(struct.pack('>IIH',m,area,1) for m,area,_ in blocks[:count-1])+struct.pack('>IIH',n,len(packed),1)+node
 else:
  info=bytes(16)+struct.pack('>I',len(blocks))+b''.join(struct.pack('>IIH',n,area,1) for n,area,_ in blocks)+node
 header=b'UnityFS\0'+struct.pack('>I',8)+b'5.x.x\0'+b'2021.3.56f2\0'+struct.pack('>qIII',size,len(info),len(info),0x240 if info_at_end else 0x40)
 header_bytes=header.ljust(64,b'\x00')
 if info_at_end:
  bundle=header_bytes+bytes(header_pad)+b''.join(payload for _,_,payload in blocks)+info
 else:
  bundle=header_bytes+info+bytes(header_pad)+b''.join(payload for _,_,payload in blocks)
 if len(bundle)<size and not info_at_end:
  # 块表变短后，用零点把首块之前的空闲补齐，保持总长与前缀布局不变。
  deficit=size-len(bundle)
  if os.environ.get('JOINT_SINGLE_BLOCK')=='1':
   bundle=bundle+bytes(deficit)  # 单块布局：富余留在文件末尾，块数据仍在块表之后开始
  else:
   cut=64+len(info)+header_pad
   bundle=bundle[:cut]+bytes(deficit)+bundle[cut:]
 assert len(bundle)==size,'长度不符 %d/%d'%(len(bundle),size);bundle=bytearray(bundle);plan=[]
 for i,s in enumerate(all_slots[label]):
  off=s['file_offset'];piece=bytes(bundle[off:off+s['orig']]);p={k:v for k,v in s.items() if k!='original'}
  if s['preserve']:assert piece==s['original'];p['sha256']=hashlib.sha256(piece).hexdigest()
  else:
   body,actual=fixed_frame(piece,s);bundle[off:off+s['orig']]=actual;path=DEST/(s['hash']+'.bin');path.write_bytes(body);p['body']=str(path);p['expanded_size']=len(body)
  plan.append(p)
 output=DEST/(label+'.bundle');output.write_bytes(bundle);probe=UnityPy.load(bytes(bundle));expected=environments[label]
 assert probe.file.files.keys()==expected.file.files.keys()
 for name,f in probe.file.files.items():
  actual=f.bytes if hasattr(f,'bytes') else f.reader.bytes if os.environ.get('JOINT_KEEP_SERIALIZED_BYTES')=='1' else f.save();original=expected.file.files[name];desired=original.bytes if hasattr(original,'bytes') else original.reader.bytes if os.environ.get('JOINT_KEEP_SERIALIZED_BYTES')=='1' else original.save();assert actual==desired,'内部资源不一致 '+name
 reports.append({'key':row['key'],'label':label,'candidate':str(output),'candidate_sha256':hashlib.sha256(bundle).hexdigest(),'source_sha256':hashlib.sha256((BASE/row['path']).read_bytes()).hexdigest(),'plan':plan,'verified_internal_files':True})
 print('VERIFIED',label,'slots',len(plan),'SD preserved',sum(s['preserve'] for s in plan),flush=True)
(DEST/'report.json').write_text(json.dumps({'bundles':reports,'before':snapshot,'idx_sha256':hashlib.sha256(idx.data).hexdigest(),'common_raw_bytes':len(raw),'common_slots':len(common_sequence),'texture_union':texture_union,'snapshot_only':snapshot_only,'written':False},ensure_ascii=False,indent=2),encoding='utf-8')
print('联合候选完成，尚未写入游戏',flush=True)
