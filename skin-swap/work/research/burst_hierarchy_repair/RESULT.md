# 大招包层级修复（2026-12-17）

## 触发

测试红莲：暗影、灰姑娘的大招演出后，游戏在切场景加载期间崩溃。崩溃转储：

```text
EXCEPTION_ACCESS_VIOLATION_READ 0x40
TransformChangeDispatch::QueueTransformHasChanged
Transform::RebuildTransformHierarchy
Transform::AwakeFromLoad
LoadOperation::IntegrateTimeSliced
```

与玛丽安女王此前的大厅崩溃同一类：加载期重建 Transform 层级时读到空指针。

## 现场诊断

两个已投放的大招包里，都有一批 Transform 声明了父节点，但父节点的 `m_Children` 里没有对应条目。

| 角色       | Transform 总数 | 从根可达 | 父子不一致 | 付费原包 Transform |
| ---------- | -------------: | -------: | ---------: | -----------------: |
| 红莲：暗影 |            206 |      105 |          9 |      105（0 异常） |
| 灰姑娘     |            124 |       61 |          6 |       61（0 异常） |

付费原包层级自洽且数量等于可达数量，说明多出来的是迁移时新增、但没写回父节点子表的分支。

## 为什么不能删

对被删候选做原始字节扫描，保留对象里仍有 31（红莲：暗影）/ 28（灰姑娘）处引用它们，另有 3 组完全相同的 MonoBehaviour 无法解析类型树。删掉会留下悬空引用，因此改为**接回父节点**：把 Transform 追加进其声明父节点的 `m_Children`。

修复后校验：父子双向一致、组件与所属对象双向一致、单一根节点、预加载表覆盖全部保留对象。

## 容量

| 角色       |                修复后序列化载荷 | 私有槽容量 | 结果                                     |
| ---------- | ------------------------------: | ---------: | ---------------------------------------- |
| 灰姑娘     |                       1,347,600 |  1,347,600 | 装入、整包读回一致、实机演出正常         |
| 红莲：暗影 | 旧包 2,048,256 / 重建 1,206,608 |  1,862,001 | 旧包超 186,255；已改为按付费包重建并投放 |

红莲：暗影的贴图与网格都已外置，载荷只剩序列化元数据；剩余对象都有引用（零入度为 0），没有可删对象。尝试 `float4`、`float16` 两组 LZMA 属性只回收约 2.4KB，仍不足。

## 产物

- 修复脚本：`work/research/repair_burst_orphans.py`（`--mode link` 接回、`--mode prune` 清理、`--mode drop` 旧路径）
- 灰姑娘：`work/research/burst_c511/repaired/applied.json`（已安装，备份 `work/backups/c511_burst_hierarchy_repair_20261217_225928_925807.json`）
- 红莲：暗影：`work/research/burst_c225/repaired/layout/build_float16.log`（离线失败记录）
- 诊断：`work/research/burst_hierarchy_health.json`、`work/research/burst_entry_health.json`、`work/research/burst_crash_20261217.json`

## 待办

红莲：暗影需要约 186KB 空间才能装下修复版。可选方向：把这批新增分支的对象数据整体外置（目前只外置纹理与网格），或确认这些分支能否改用共用槽尾部余量。在解决前该角色的大招演出仍有崩溃风险。

## 实机结果

- 灰姑娘：用户确认大招演出正常，崩溃消除。说明「接回父节点」这一定性是对的。
- 红莲：暗影：待解决容量后才可投放并复测。

## 红莲：暗影 重建（2026-12-19）

旧包 = 付费图层（105 个可达节点）+ 旧默认图层（101 个残留节点），两套都被引用，既不能删也装不下。改为直接按付费包结构重建：

- 以 `burst_01.bundle` 为基座，层级 105 节点、父子异常 0、悬空引用 0（付费包本身自洽）。
- 37 张纹理重新指向独立外置流 `nikke_helper_c225_paid_de892f539020c71bc744.resS`（11.8MB，放在 `NIKKE_Data`）。
- 容器键对齐默认包 `dc462ecbcee7ea042aef70162e61f2e8`，否则客户端按默认资源路径取不到。
- 载荷 1,206,608 字节，私有槽容量 1,862,001，余量充足。
- 只写 12 个槽，SD 共享槽与目录/索引未变动，整包读回哈希一致。
- 记录：`work/research/burst_c225/rebuild/applied.json`，备份 `work/backups/c225_burst_clean_rebuild_20261219_175733_564340.json`。

结论：迁移把付费图层叠加到默认骨架上会留下引用未断的旧图层，容量一旦吃紧就无法修补。按付费包整体重建更稳，后续新角色优先用这条路径。
