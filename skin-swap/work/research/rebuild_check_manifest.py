"""从各 layout 的 applied.json 重建 check-manifest.json（按角色/角色维度取最新一次投放）。"""
import json
from pathlib import Path

BASE = Path(__file__).resolve().parents[2]
SKIN = {"c019": "01", "c162": "01", "c222": "01", "c223": "01", "c225": "01", "c262": "01",
        "c270": "03", "c271": "01", "c321": "01", "c330": "01", "c352": "02", "c354": "01",
        "c511": "01", "c513": "03", "c017": "01", "c281": "02"}
names = {r["character"]: r["name"] for r in json.loads((BASE / "skin-targets.json").read_text(encoding="utf-8"))["targets"]}

latest = {}
CUTOFF = (BASE / "work/backups/c511_burst_fixed_20261127_224752_031267.json").stat().st_mtime
evidence_paths = list(BASE.glob("work/research/**/applied.json"))
evidence_paths.extend(BASE.glob("work/post-update-standing-sources/c*/joint_layout/layout/applied.json"))
for path in sorted(evidence_paths):
    if path.stat().st_mtime < CUTOFF:  # 只认回滚之后真正写入过的记录
        continue
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        continue
    if not isinstance(data, dict) or not data.get("written") or not data.get("bundles"):
        continue
    relative = path.relative_to(BASE)
    parts = path.relative_to(BASE / "work/research").parts if relative.parts[:2] == ("work", "research") else ()
    if relative.as_posix() in ("work/post-update-standing-sources/c223/joint_layout/layout/applied.json", "work/post-update-standing-sources/c019/joint_layout/layout/applied.json"):
        char, role = relative.parts[2], None
    elif parts[:3] in (('current_remaining_audit', 'c019_self_contained', 'layout'),
                       ('c019_crash_rebuild', 'hierarchy', 'layout'),
                       ('c019_crash_rebuild', 'full_preload', 'layout'),
                       ('c019_crash_rebuild', 'remove_orphan', 'layout')) or parts[:2] == ('c019_crash_rebuild', 'layout'):
        char, role = 'c019', None
    elif parts[:2] == ('c162_paid_rebuild', 'layout'):
        char, role = 'c162', None
    elif len(parts) > 1 and (parts[0].endswith('_paid_standing') or parts[0].endswith('_paid_final')) and parts[1] == 'layout':
        char, role = parts[0].split('_')[0], None
    elif parts[:2] == ('c271_combat_final', 'aim') or parts[:2] == ('c271_combat_final', 'cover'):
        # 战斗包按目录区分角色，角色名从目录首段取不到，单独标注
        char, role = 'c271', 'combat_' + parts[1] + '_hd'
    elif parts[:2] == ('c270_cover_recovery', 'single_block'):
        char, role = 'c270', 'combat_cover_hd'
    elif parts[:2] in (('combat_single_block_trial', 'install'), ('jan_combat', 'layout'), ('jan_combat', 'install'), ('jan_standing', 'install')):
        for bundle in data['bundles']:
            key = bundle['key']
            char = (key.split('/combat/', 1)[1] if '/combat/' in key else key.split('/standing/', 1)[1]).split('/', 1)[0]
            if char not in names:
                continue
            role = 'combat_aim_hd' if '/aim_hd_' in key else 'combat_cover_hd'
            if '/standing/' in key:
                role = 'standing_action' if '/00_action_' in key else 'standing_hd'
            entry = dict(character=char, name=names[char], skin=SKIN[char], role=role,
                         group='dp', bundle_key=key, sha256=bundle['sha256'], source=relative.as_posix())
            recorded_at = path.stat().st_mtime
            if (char, role) not in latest or recorded_at > latest[char, role][0]:
                latest[char, role] = (recorded_at, entry)
        continue
    elif parts[0] in ('c019_action_restore', 'c019_hd_restore'):
        char = 'c019'
        role = 'standing_action' if parts[0] == 'c019_action_restore' else 'standing_hd'
        entry = dict(character=char, name=names[char], skin=SKIN[char], role=role,
                     group='dp', bundle_key=data['bundles'][0]['key'], sha256=data['bundles'][0]['sha256'],
                     source=relative.as_posix())
        recorded_at = path.stat().st_mtime
        if (char, role) not in latest or recorded_at > latest[char, role][0]:
            latest[char, role] = (recorded_at, entry)
        continue
    elif parts[0] == "external_roles" or (parts[0] == 'lobby_jan_icons' and len(parts)==4 and parts[1] in names):
        char, role = parts[1], parts[2]
    elif parts[0] in ("burst_c511", "burst_c225"):
        char, role = parts[0].removeprefix("burst_"), "burst"
    elif parts[:2] == ("c223_lobby_hd_joint", "joint_current") or parts[:2] == ("c223_lobby_hd_joint", "post_update_joint"):
        char, role = "c223", None
    elif parts[:2] in (("c019_lobby_hd_joint", "preview_decadent"), ("c019_lobby_hd_joint", "preview_normal_controller")):
        char, role = "c019", "standing_normal"
    elif parts[:2] in (("c019_lobby_hd_joint", "hd_pair_current"), ("c019_lobby_hd_joint", "decadent_loose")):
        char, role = "c019", None
    else:
        continue
    if char not in names:
        continue
    group = "dp"
    manifest = data.get("backup_manifest")
    if manifest and Path(manifest).is_file():
        store = Path(json.loads(Path(manifest).read_text(encoding="utf-8"))["store"])
        group = store.parent.parent.name
    for bundle in data["bundles"] if role is None else data["bundles"][:1]:
        key = bundle["key"]
        if role:
            bundle_role = role
        elif "_action_" in key:
            bundle_role = "standing_action"
        elif "/aim_hd_" in key:
            bundle_role = "combat_aim_hd"
        elif "/cover_hd_" in key:
            bundle_role = "combat_cover_hd"
        elif "icon-full" in key:
            bundle_role = "icon-full_hd"
        elif "icon-mini" in key:
            bundle_role = "icon-mini_hd"
        else:
            bundle_role = "standing_hd"
        entry = dict(character=char, name=names[char], skin=SKIN[char], role=bundle_role,
                     group=group, bundle_key=bundle["key"], sha256=bundle["sha256"],
                     source=str(path.relative_to(BASE)).replace("\\", "/"))
        key = (char, bundle_role)
        if key not in latest or path.stat().st_mtime > latest[key][0]:
            latest[key] = (path.stat().st_mtime, entry)

for source in ('c271_recovery', 'c270_cover_recovery', 'c019_action_restore', 'c019_hd_restore', 'c019_crash_rebuild/rollback', 'c019_crash_rebuild/remove_orphan/rollback'):
    recovery_path = BASE / f'work/research/{source}/applied.json'
    if not recovery_path.is_file():
        continue
    recovery = json.loads(recovery_path.read_text(encoding='utf-8'))
    if recovery.get('restored_default') and recovery.get('complete_bundle_readback'):
        restored = {bundle['key']: bundle['sha256'] for bundle in recovery['bundles']}
        recovered_at = recovery_path.stat().st_mtime
        for recorded_at, entry in latest.values():
            if recorded_at <= recovered_at and entry['bundle_key'] in restored:
                value = restored[entry['bundle_key']]
                if value != entry['sha256']:
                    entry['rollback_sha256'] = value

rows = [entry for _, entry in latest.values()]
rows.sort(key=lambda r: (r["character"], r["role"]))
out = dict(scope="当前已投放项（按最新一次写入的 applied.json 重建）", targets=rows)
(BASE / "check-manifest.json").write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
print("清单项", len(rows))
for r in rows:
    print("  ", r["character"], r["role"], r["group"])