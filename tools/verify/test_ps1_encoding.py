"""守住 PowerShell 脚本的 UTF-8 BOM。

Windows PowerShell 5.1 没有 BOM 时按 ANSI 解析脚本，含中文的脚本会直接语法报错，
表现为脚本一运行就失败（更新启动器曾因此长期无法更新）。这里对仓库内所有含
非 ASCII 字符的 `.ps1` 检查是否以 UTF-8 BOM 开头。
"""

from __future__ import annotations

import subprocess
import unittest
from pathlib import Path

BOM = b"\xef\xbb\xbf"


def tracked_scripts() -> list[Path]:
    out = subprocess.run(
        ["git", "ls-files", "*.ps1"],
        cwd=Path(__file__).resolve().parents[2],
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    ).stdout
    root = Path(__file__).resolve().parents[2]
    return [root / line for line in out.splitlines() if line.strip()]


class Ps1EncodingTest(unittest.TestCase):
    def test_non_ascii_scripts_have_bom(self):
        missing = []
        for path in tracked_scripts():
            data = path.read_bytes()
            if not any(byte > 127 for byte in data):
                continue
            if not data.startswith(BOM):
                missing.append(str(path.relative_to(Path(__file__).resolve().parents[2])))
        self.assertEqual([], missing, f"缺少 UTF-8 BOM：{missing}")


if __name__ == "__main__":
    unittest.main()
