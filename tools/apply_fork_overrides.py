"""把 fork 定制回写到会被上游覆盖的结构文件，供同步工作流在合并后调用。

只做确定性、幂等的改写：
- assets/interface.json：github 指向 fork 仓库（上游会写回自己的地址）
- .github/workflows/install.yml：确保存在 contents/actions 写权限（同步工作流需要）
- .gitattributes：在上游版本后补回 fork 的 merge=ours 规则（会员测试文件）
"""
from __future__ import annotations

import json
import re
from pathlib import Path

FORK_GITHUB = "https://github.com/YuChenRX/nikke-helper"
PERMISSIONS = "permissions:\n  contents: write\n  actions: write\n"
MERGE_OURS = (
    "# fork 自有的会员离线测试：同步上游时自动保留本地版本，避免每次手工解冲突\n"
    "agent/go-service/taskersink/membership/memberdata_test.go merge=ours\n"
)

ROOT = Path(__file__).resolve().parents[1]


def patch_interface(path: Path) -> bool:
    data = json.loads(path.read_text(encoding="utf-8"))
    if data.get("github") == FORK_GITHUB:
        return False
    data["github"] = FORK_GITHUB
    path.write_text(json.dumps(data, ensure_ascii=False, indent=4) + "\n", encoding="utf-8")
    return True


def patch_workflow(path: Path) -> bool:
    text = path.read_text(encoding="utf-8")
    changed = False
    if not re.search(r"^permissions:", text, re.MULTILINE):
        lines = text.splitlines(keepends=True)
        insert_at = next((i + 1 for i, line in enumerate(lines) if line.strip() == "name: install"), 0)
        lines.insert(insert_at, "\n" + PERMISSIONS)
        text = "".join(lines)
        changed = True
    # fork 没有安卓签名密钥，Release 不跑 android 作业，只发桌面包。
    if re.search(r"^  android:", text, re.MULTILINE):
        lines = text.splitlines(keepends=True)
        start = next(i for i, line in enumerate(lines) if line.rstrip() == "  android:")
        while start > 0 and lines[start - 1].lstrip().startswith("#"):
            start -= 1
        end = next(i for i in range(start + 1, len(lines)) if lines[i].startswith("  release:"))
        del lines[start:end]
        text = "".join(lines)
        text = text.replace("needs: [ meta, install, changelog, android ]", "needs: [ meta, install, changelog ]")
        changed = True
    if changed:
        path.write_text(text, encoding="utf-8")
    return changed


PACKAGING = """      - name: Prepare release assets
        shell: bash
        run: |
          # fork: 只去除产物外层目录，保留安装目录结构
          set -euo pipefail
          tag="${{ needs.meta.outputs.tag }}"
          root=assets
          if [[ ! -f "$root/interface.json" ]]; then root="assets/MDA-win-x86_64-$tag"; fi
          for file in interface.json MDA.exe agent/go-service.exe maafw/MaaFramework.dll tasks/EnterHall.json resource/model/ocr/README.md locales/interface/zh_cn.json; do
            test -s "$root/$file" || { echo "::error::缺少 $file"; exit 1; }
          done
          (cd "$root" && zip -qr "$GITHUB_WORKSPACE/MDA-win-x86_64-$tag.zip" .)
"""


def patch_packaging(path: Path) -> bool:
    text = path.read_text(encoding="utf-8")
    if "# fork: 只去除产物外层目录" in text:
        return False
    lines = text.splitlines(keepends=True)
    start = next((i for i, line in enumerate(lines) if line.startswith("      - name: Prepare release assets")), None)
    if start is None:
        return False
    end = next((i for i in range(start + 1, len(lines)) if lines[i].startswith("      - ")), len(lines))
    lines[start:end] = [PACKAGING]
    path.write_text("".join(lines).replace('files: assets/*', 'files: MDA-win-x86_64-*.zip'), encoding="utf-8")
    return True


def patch_gitattributes(path: Path) -> bool:
    """上游与 fork 都改过此文件；取上游后补回 merge=ours，避免整点同步再冲突。"""
    text = path.read_text(encoding="utf-8")
    if "memberdata_test.go merge=ours" in text:
        return False
    path.write_text(text.rstrip("\n") + "\n\n" + MERGE_OURS, encoding="utf-8")
    return True


def main() -> int:
    changed = []
    attributes = ROOT / ".gitattributes"
    if attributes.exists() and patch_gitattributes(attributes):
        changed.append(".gitattributes")
    interface = ROOT / "assets" / "interface.json"
    if interface.exists() and patch_interface(interface):
        changed.append(str(interface.relative_to(ROOT)))
    workflow = ROOT / ".github" / "workflows" / "install.yml"
    if workflow.exists() and patch_workflow(workflow):
        changed.append(str(workflow.relative_to(ROOT)))
    if workflow.exists() and patch_packaging(workflow):
        changed.append(str(workflow.relative_to(ROOT)) + " (packaging)")
    print("fork 定制回写：" + (", ".join(changed) if changed else "无需改动"))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
