<!-- fork-agents:start -->

## 本 fork 的额外约定

以下内容由本 fork 维护，上游 MDA 不涉及。同步脚本会把它追加到上游 `AGENTS.md` 末尾，所以请改这里，不要直接改根目录 `AGENTS.md`。

- 提及妮姬角色时，所有面向用户的说明、进度、表格和测试请求都只用角色中文名，区分不同版本时写完整称号，禁止附带或单独使用内部角色编号。
- 与用户对话、生成文件内容、生成 commit 信息时优先使用中文。
- commit 后直接 `git push origin main`，不要停下来询问是否推送；用户已授权自动推送（2026-11-15 更新，覆盖上游「由用户决定何时推送」）。
- 本机 SSH 到 GitHub 会被代理挡掉（`Connection closed by 198.18.0.77:22`）；`origin` 已改为 HTTPS，凭据由 `gh auth setup-git` 提供，推送失败先试 `git push origin main`，不要回退到 SSH。
- 远端定时同步失败时：先看 `gh run view <id> -R YuChenRX/nikke-helper --log-failed`，修好白名单/冲突后在本地合并验证并推送，必要时 `gh workflow run "sync upstream release"` 立即验证，不必等下一个整点。

<!-- fork-agents:end -->
