# fork 上游同步与工作流权限

`sync-upstream-release.yml` 合并 `1204244136/MDA` 的 `main`，保留已登记的 fork 定制，然后推送分支与发布标签。

## 2026-10-15 失败原因

[失败运行 38699351645](https://github.com/YuChenRX/nikke-helper/actions/runs/38699351645) 已成功合并，但上游新增了 `.github/workflows/android.yml`，默认 `GITHUB_TOKEN` 在推送时被 GitHub 拒绝：

```text
refusing to allow a GitHub App to create or update workflow
without workflows permission
```

这不是合并冲突或上游服务故障。`permissions: contents: write` 和 `actions: write` 不包含修改工作流文件的权限；给 `GITHUB_TOKEN` 增加这两项也不能解决。

## 持续自动同步

`.github/workflows/` 由本仓库独立维护。同步使用 `git merge --no-ff --no-commit`，提交前从合并前的本仓库版本还原整个工作流目录。上游新增、修改、删除的工作流均不会进入最终文件树。需要引入上游构建变化时单独审查。

只有工作流发生变化时，推送合并记录以保留祖先关系，跳过发布标签和打包。其他代码或资源发生变化时照常发布。默认令牌即可执行日常同步，仍保留推送前的工作流差异检查。

本地可运行权限检查的回归测试：

```powershell
python -m unittest tools.verify.test_sync_permissions -v
```

## 冲突自动处置清单

`Merge upstream` 步骤在合并冲突时按三类处理，处理完仍有未解决文件才报错退出：

| 类别               | 文件                                                        | 处理方式                       | 原因                                                               |
| ------------------ | ----------------------------------------------------------- | ------------------------------ | ------------------------------------------------------------------ |
| fork 自有          | `agent/go-service/taskersink/membership/memberdata_test.go` | 保留 fork 版本                 | 测试约束的是离线会员行为，上游没有这条路径                         |
| 结构文件           | `assets/interface.json`                                     | 取上游后回写                   | 需要 fork 的 `github` 地址，且不能带回 `mirrorchyan_rid`           |
| 工作流             | `.github/workflows/`                                        | 保留本仓库版本                 | 包含无冲突的变更                                                   |
| 结构文件           | `agent/go-service/taskersink/membership/memberdata.go`      | 取上游后回写 `checkMembership` | 上游的超时预算、缓存回退、新增字段要保留，只把会员校验换回离线实现 |
| 结构文件           | `scripts/check-desc.mjs`                                    | 直接取上游                     | desc 护栏由上游持续加规则，fork 不保留旧版                         |
| 上游所有的资源路径 | `assets/resource/pipeline/**`、`assets/resource/model/**`   | 直接取上游                     | fork 在这两处没有定制；不兜底会让整点同步小时级反复失败            |
| 结构文件           | `AGENTS.md`                                                 | 取上游后追加 fork 段落         | 上游持续重构该文档，fork 约定改存 `docs/fork-agents.md`            |

回写脚本：

- `tools/apply_fork_overrides.py`：`interface.json` 的 `github`、`install.yml` 的 `permissions`、去 `android` 作业、单桌面包打包。
- `tools/apply_membership_offline.py`：只替换 `checkMembership` 函数体为离线实现，其余上游改动原样保留。

`memberdata_test.go` 同时登记在 `.gitattributes` 的 `merge=ours`，所以本地直接 `git merge upstream/main` 也会自动保留 fork 版本，无需手工解冲突。`merge=ours` 依赖驱动生效：

```bash
git config merge.ours.driver true
```

工作流在合并前已执行该配置；本机首次使用也需执行一次。注意 `merge=ours` 会让该文件的上游改动整体被丢弃，这是有意的取舍——该测试文件由 fork 拥有。

## 2026-11-15 合并验证与资源目录兜底

上游新增 cash shop 自动奖励弹窗、免费招募兜底、公告红点流程等修复（共 83 个文件）。本地合并只有 `assets/resource/pipeline/Arena/Arena.json` 一处冲突：上游同样按 C6 改写了累积奖励观察窗口的注释，采用上游版本，本地等价改动废弃。

验证：`check:desc` 0 警告、`check:theme` / `test:theme` 通过、`go build ./...` 与 `go test ./...`（767 passed）。

为防止同类冲突每小时重跑失败，`Merge upstream` 新增 `UPSTREAM_OWNED_PREFIXES`：`assets/resource/pipeline/` 与 `assets/resource/model/` 下的冲突一律取上游。fork 自有改动必须登记到 `KNOWN_FORK_FILES` 或 `STRUCTURAL_FILES`，否则会被上游覆盖。

## 2026-11-14 `scripts/check-desc.mjs` 冲突

三次定时同步（`43528662973`、`43567340333`、`43603863846`）都在同一处失败：

```text
CONFLICT (content): Merge conflict in scripts/check-desc.mjs
```

原因不是上游故障：上游给 desc 护栏加了新规则（C6：`//` 注释不许用日期给实测结论背书，另含 `collectComments` 等实现），fork 早先只做过 prettier 格式化，两边都改过同一文件。该文件属于结构文件，已加入 `STRUCTURAL_FILES` 直接取上游；同步时若再冲突会自动采用上游版本。

采用上游版本后 `npm run check:desc` 会在注释含日期时给出 C6 警告，已按规则改写 `assets/resource/pipeline/Arena/Arena.json` 里 `ArenaWaitSpecialRewardResult` 的注释为纯结论与数值，当前为 0 警告。

本地验证顺序：

```bash
npm run check:desc        # desc/注释护栏
npm run check:theme       # 活动主题路由
npm run test:theme
npx --no-install maa-tools check
```

## 2026-12-20 `AGENTS.md` 反复冲突

连续 5 次定时同步（`50497852499`、`50546668055`、`50563281003`、`50591602098`、`50631439695`）都在同一处失败：

```text
CONFLICT (content): Merge conflict in AGENTS.md
```

原因：上游近期在重构 `AGENTS.md`（拆分 `docs/commit-spec.md`、`docs/event-theme-routing.md`、补充大活动扫荡约定），而 fork 的几条额外约定正好写在「项目约定」这段被改的区域里，两边都动同一批行就必然冲突。

处置：fork 约定迁移到 `docs/fork-agents.md`（上游不会碰），根目录 `AGENTS.md` 当作上游自有文件——冲突时取上游整份版本，再用 `tools/append_fork_agents.py` 把 fork 段落追加到末尾（带 `<!-- fork-agents:start -->` 标记，脚本幂等）。上游在没有改动该段落时仍可正常自动合并，`AGENTS.md` 内容始终等于上游版本加末尾 fork 段落。

要改 fork 约定请改 `docs/fork-agents.md`，再本地跑一次 `python tools/append_fork_agents.py` 刷新根 `AGENTS.md`。

## 2026-12-20 发布矩阵瘦身

`install (macos, aarch64)` 连续多轮因 GitHub 托管 macOS arm64 Runner 容量不足被取消：

```text
The job was not acquired by Runner of type hosted even after multiple attempts
Due to capacity constraints, jobs targeting macOS arm64 runners may experience longer queue times.
```

该作业失败会让 `release` 整轮跳过，导致上游同步成功却迟迟没有新版本。fork 的打包脚本 `tools/apply_fork_overrides.py` 只产出 `MDA-win-x86_64-$tag.zip`，其余平台产物根本不会被使用；NIKKE PC 客户端也只有 Windows。因此 `install` 矩阵改为仅 `win` / `x86_64`，构建时间从 8 份降到 1 份，也不再受 macOS 队列影响。

## 2026-12-31 移除 `logo-pages`

`logo-pages` 定时任务间歇性报：

```text
Get Pages site failed. Please verify that the repository has Pages enabled...
Error: Not Found - https://docs.github.com/rest/pages/pages#get-a-apiname-pages-site
```

fork 没有启用 GitHub Pages（`gh api repos/YuChenRX/nikke-helper/pages` 为 404），logo 内容未变时任务会提前跳过、看起来是成功，一旦 logo 需要更新就必然失败，于是表现为“隔几天挂一次”。

该工作流发布的是上游 MDA 的 logo 预览站，`README.md` / `README_en.md` 引用的是 `1204244136.github.io/MDA/logo.svg`，与 fork 无关。`.github/workflows/` 由 fork 独立维护，直接删除该工作流即可，同步上游时也不会被带回。若将来需要自己的 logo 站，再按 Pages 要求启用并恢复工作流。
