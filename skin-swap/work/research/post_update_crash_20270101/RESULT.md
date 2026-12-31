# 2027-01-01 游戏更新后启动崩溃与资源还原

## 现象

游戏更新（`[Patch] Cleanup 2.13GB / Download 1.37GB / Insert 976MB`）后，登录成功后进入大厅即崩溃，连续两次同一位置。

```text
Application Error: nikke.exe, unityplayer.dll
异常代码: 0x80000003 (STATUS_BREAKPOINT)
偏移: unityplayer.dll+0xdfb3d3
```

两次转储（`Crashes/Crash_2026-12-31_173102397`、`Crash_2026-12-31_173340079`）异常码与崩溃地址完全一致，崩溃线程不同（`0x52cc` / `0x4274`）。`Player-prev.log` 在 `LoadSynchronously done : FavoriteItemQuestTable` 之后约 2~3 秒直接 `Crash!!!`，栈顶全在 `unityplayer`，没有资源加载报错，也没有 `Failed to load` / `Invalid path` 之类的 Addressables 记录。

## 判断

- 索引表结构完好：`core` 270,791 条、`dp` 261,483 条，无重叠、无越界、尾部无空洞。
- 更新把分片搬了位置（压缩重排），长度不变；本仓库写入的内容仍在其中。
- 崩溃点在进入大厅的资源加载阶段，与「旧版本资源挂在当前版本」的可能性一致，需要把仓库做过的替换整体还原成官方内容，才能区分是替换导致还是更新本身有 bug。

## 还原实现

`work/research/restore_all_official.py`：

- 只用 `work/backups/*.json` 里的安装清单，跳过还原/回滚事务清单。
- 每个分片取「最早一次写入前」的原始帧，链式安装也能回到官方，而不是回到上一次改动。
- 备份 blob 按 `writes` 顺序累计切分（清单里的 `file_offset` 在部分版本与文件长度不符，累计顺序能逐片正常解码，字段 `orig` 是解码后长度）。
- 按**当前** IDX 的 offset 写入：更新重排过位置，只要求长度一致；长度变化说明该分片已被新版本替换，跳过并记录。
- 写后逐片读回比对。

## 结果

| 组 | 分片 | 字节 | 说明 |
| --- | ---: | ---: | --- |
| dp | 3,692 | 167,156,617 | 全部写入并读回一致 |
| dp（跳过） | 432 | — | 更新中已被替换，当前 IDX 无此哈希 |
| core | 26 | 537,927 | 全部写入并读回一致 |

还原后 `tools.check_current`：83 条记录中 74 条内容已变化（不再是替换内容）、9 条无法核验、0 条仍是替换内容。记录里的「投放前内容」取自更新前的官方字节，更新后的官方内容与其不同属正常。

## 待验证

游戏能否正常进入大厅。若能进入，说明本次崩溃由旧版本替换资源引起，后续按 `POST-UPDATE-RUNBOOK.md` 用当前版本源重新构建再投放；若仍崩溃，则问题在更新本身，先走启动器自检/重新校验。

## 顺带记录

- 更新后 `catalog.ndb`、`store.cdb(.idx)` 都被重写；`core` 组的 burst 替换仍在（还原前 check_current 仍能读到候选字节），说明重写保留内容、只改位置。
- `restore_baseline_safe.py` 的写入口仍保持禁用，本次未使用。
