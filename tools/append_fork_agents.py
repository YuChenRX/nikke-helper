"""把 fork 专属约定追加到根目录 AGENTS.md，供上游同步脚本自动执行。

上游把 `AGENTS.md` 当作自有文档维护，而本 fork 需要保留若干额外约定。直接写在
上游被修改的段落里，每次上游编辑都会冲突；改为单独的 `docs/fork-agents.md`，
同步时丢弃本地 `AGENTS.md`、取上游版本，再用本脚本把 fork 段落追加到末尾。
脚本是幂等的：先剔除已有的 fork 段落，再按文件内容追加。
"""

from __future__ import annotations

import sys
from pathlib import Path

START = "<!-- fork-agents:start -->"
END = "<!-- fork-agents:end -->"


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    doc = root / "docs" / "fork-agents.md"
    target = root / "AGENTS.md"
    block = doc.read_text(encoding="utf-8").strip()
    if START not in block or END not in block:
        print(f"::error::{doc} 缺少 fork 段落标记", file=sys.stderr)
        return 1
    text = target.read_text(encoding="utf-8") if target.exists() else ""
    if START in text and END in text:
        head = text.split(START)[0].rstrip()
    else:
        head = text.rstrip()
    merged = f"{head}\n\n{block}\n" if head else f"{block}\n"
    target.write_text(merged, encoding="utf-8")
    print(f"已写入 fork 段落：{target}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
