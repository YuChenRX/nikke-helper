// 直接编辑本文件后刷新页面；显式运行生成器会重建此文件
window.columns = [
  [
    "skin",
    "目标皮肤"
  ],
  [
    "standing",
    "立绘"
  ],
  [
    "type",
    "Type（替换分类）"
  ],
  [
    "standing/action",
    "立绘动作"
  ],
  [
    "combat/aim_hd",
    "攻击动画·瞄准"
  ],
  [
    "combat/cover_hd",
    "攻击动画·掩体"
  ],
  [
    "burst",
    "大招动画"
  ],
  [
    "sd-character",
    "SD小人模型"
  ],
  [
    "sd-animations",
    "SD小人动画"
  ],
  [
    "icon-mini/hd",
    "小头像"
  ],
  [
    "icon-full/hd",
    "大头像"
  ],
  [
    "si",
    "编队SI头像"
  ],
  [
    "voice_ja",
    "语音（日语）"
  ],
  [
    "subtitle",
    "字幕（日语）"
  ]
];

window.data = [
  {
    "character": "c162",
    "name": "米哈拉：羁绊锁链",
    "column": "skin",
    "label": "目标皮肤",
    "target_skin": "Pain Eater",
    "operation": "目标信息",
    "current_file": "不适用",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "不适用",
    "replacement_recorded": false
  },
  {
    "character": "c162",
    "name": "米哈拉：羁绊锁链",
    "column": "standing",
    "label": "立绘",
    "target_skin": "Pain Eater",
    "standing_state": "partial",
    "components": [
      {
        "character": "c162",
        "name": "米哈拉：羁绊锁链",
        "column": "standing/hd",
        "label": "立绘素材",
        "target_skin": "Pain Eater",
        "operation": "已写入并读回校验",
        "current_file": "文件与候选一致",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "待实机确认",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c162",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 4826720,
          "paid_bundle_bytes": 5045872,
          "private_unique_capacity_bytes": 2037734,
          "shared_unique_chunks": 5,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片",
            "包内重复：同物理片内容必须一致"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": true,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c162",
              "name": "米哈拉：羁绊锁链",
              "skin": "01",
              "role": "standing/hd",
              "runtime_verified": false,
              "status": "本轮已写入并读回",
              "pending_chunks": 40,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\candidates\\automatic\\20261029_224854_417883\\c162_01",
              "sha256": "5c4285f8589b54c54bf0307cb96efe6dc438c7a24a15dcd6b4b028bae0569162",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c162_standing_hd_preserve_20261110_225906_759679.json",
              "complete_bundle_readback": true
            }
          }
        ],
        "type": "T2 大于默认 / S 共享",
        "expected_sha256": "78ce587d2433ec9bd2c6c3a1315d8e80d4b35b53cd75b85720875eab44646b58",
        "actual_sha256": "78ce587d2433ec9bd2c6c3a1315d8e80d4b35b53cd75b85720875eab44646b58",
        "target_record": {
          "character": "c162",
          "name": "米哈拉：羁绊锁链",
          "skin": "01",
          "role": "standing_hd",
          "group": "dp",
          "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c162/00_hd_6cde93bb1cbfed1db6b31ae3fff8378a.bundle",
          "sha256": "78ce587d2433ec9bd2c6c3a1315d8e80d4b35b53cd75b85720875eab44646b58",
          "source": "work/research/c162_paid_rebuild/layout/applied.json",
          "runtime_status": "待实机确认",
          "runtime_verified": false,
          "actual_sha256": "78ce587d2433ec9bd2c6c3a1315d8e80d4b35b53cd75b85720875eab44646b58",
          "status": "文件与候选一致"
        },
        "runtime_feedback": null,
        "runtime_evidence": null,
        "next_step": null,
        "replacement_active": true,
        "rollback_recorded": false
      },
      {
        "character": "c162",
        "name": "米哈拉：羁绊锁链",
        "column": "standing/normal",
        "label": "立绘预制体",
        "target_skin": "Pain Eater",
        "operation": "已回退到更新后的官方基线（大厅加载异常）",
        "current_file": "未覆盖当前检查",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "实机失败（大厅卡住），已回退",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c162",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3679,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c162",
              "name": "米哈拉：羁绊锁链",
              "skin": "01",
              "role": "standing/normal",
              "runtime_verified": false,
              "status": "本轮已写入并读回",
              "pending_chunks": 1,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c162_01",
              "sha256": "0f136ade78d78bef21d9cbad746d6fdf2a1723a5e2a755f24e24f758cb49e9e0",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c162_standing_normal_preserve_20261110_225908_281859.json",
              "complete_bundle_readback": true
            }
          },
          {
            "source": "work/research/preview_sd_20261101/applied.json",
            "record": {
              "character": "c162",
              "skin": "01",
              "role": "standing/normal",
              "encoding": "native",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c162_standing_normal_preserve_20261101_234009_985328.json",
              "complete_bundle_readback": true,
              "candidate_sha256": "0f136ade78d78bef21d9cbad746d6fdf2a1723a5e2a755f24e24f758cb49e9e0",
              "runtime_verified": false
            }
          }
        ],
        "type": "T1 等于默认",
        "target_record": {
          "operation": "已回退到更新后的官方基线（大厅加载异常）",
          "sha256": "f88cc9b809af2e1f73ee6fe74a294205ac11fa4b6016b513a6e923c3249b05b3",
          "bundle_key": "spinestandingprefabgroup(hd)_assets_spine/standing/c162/00_normal_7b22d8efffdb814f49c97f08cf42e19d.bundle",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c162_standing_normal_ext_20261125_231630_215005.json",
          "runtime_verified": false,
          "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
          "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c162\\standing_normal\\nikke_helper_c162_01_standing_normal_e3b0c44298fc1c149afb.resS",
          "rollback_recorded": true
        },
        "replacement_active": false,
        "rollback_recorded": true,
        "runtime_feedback": "立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
        "runtime_evidence": null,
        "next_step": null
      }
    ],
    "complete_pairing": false,
    "replacement_recorded": true,
    "historical_operation_recorded": true,
    "operation": "已处理 1/2 项，立绘尚未全部配套",
    "current_file": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查",
    "runtime": "待配套",
    "runtime_feedback": "立绘预制体：立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
    "content_check": "素材、预制体和相互引用一起核对；两个包不一定都要改，但复用必须有兼容证据",
    "next_step": "按一项立绘任务处理素材与预制体，配套完成后统一验收",
    "pending_components": [
      "立绘预制体"
    ],
    "component_classifications": [
      {
        "role": "standing/hd",
        "label": "立绘素材",
        "classification": {
          "character": "c162",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 4826720,
          "paid_bundle_bytes": 5045872,
          "private_unique_capacity_bytes": 2037734,
          "shared_unique_chunks": 5,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片",
            "包内重复：同物理片内容必须一致"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      },
      {
        "role": "standing/normal",
        "label": "立绘预制体",
        "classification": {
          "character": "c162",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3679,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      }
    ],
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c162",
          "name": "米哈拉：羁绊锁链",
          "skin": "01",
          "role": "standing/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 40,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\candidates\\automatic\\20261029_224854_417883\\c162_01",
          "sha256": "5c4285f8589b54c54bf0307cb96efe6dc438c7a24a15dcd6b4b028bae0569162",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c162_standing_hd_preserve_20261110_225906_759679.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c162",
          "name": "米哈拉：羁绊锁链",
          "skin": "01",
          "role": "standing/normal",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 1,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c162_01",
          "sha256": "0f136ade78d78bef21d9cbad746d6fdf2a1723a5e2a755f24e24f758cb49e9e0",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c162_standing_normal_preserve_20261110_225908_281859.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c162",
          "skin": "01",
          "role": "standing/normal",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c162_standing_normal_preserve_20261101_234009_985328.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "0f136ade78d78bef21d9cbad746d6fdf2a1723a5e2a755f24e24f758cb49e9e0",
          "runtime_verified": false
        }
      }
    ]
  },
  {
    "character": "c162",
    "name": "米哈拉：羁绊锁链",
    "column": "standing/action",
    "label": "立绘动作",
    "target_skin": "Pain Eater",
    "operation": "没有独立动作包，动作随立绘骨架及普通立绘控制器",
    "current_file": "随立绘资源",
    "content_check": "关联项目的投放与检查分别记录，不另行判定动作成功",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "action_inventory": {
      "默认独立动作包": [],
      "目标独立动作包": [],
      "目标独立演出包": []
    },
    "action_mode": "embedded",
    "linked_roles": [
      "standing"
    ],
    "related_resources": [
      {
        "项目": "立绘",
        "操作": "已处理 1/2 项，立绘尚未全部配套",
        "当前检查": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查"
      }
    ]
  },
  {
    "character": "c162",
    "name": "米哈拉：羁绊锁链",
    "column": "combat/aim_hd",
    "label": "攻击动画·瞄准",
    "target_skin": "Pain Eater",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c162",
      "role": "combat/aim_hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 4299376,
      "paid_bundle_bytes": 4322448,
      "private_unique_capacity_bytes": 1752109,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c162",
          "name": "米哈拉：羁绊锁链",
          "skin": "01",
          "role": "combat/aim_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 49,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c162_aim_candidate_01",
          "sha256": "b0991580710146a644408e095595905887c13c00e9396a09b7f7ed15bae10b3b",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c162_combat_aim_hd_preserve_20261110_225910_120947.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c162_combat_aim_hd_preserve_20261103_224453_439283.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c162_combat_aim_hd_preserve_20261103_224634_584134.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c162_combat_aim_hd_preserve_20261110_225910_120947.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c162_combat_aim_hd_preserve_20261201_220546_808505.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": {
      "installed_skin": "01",
      "aim_hd": "written_readback_verified",
      "cover_hd": "written_readback_verified",
      "runtime_verified": false
    },
    "type": "T2 大于默认",
    "expected_sha256": "79968d94b862dfdf107c7227155fd35f5cbb17d49c462ed63b3d34602ad3cf21",
    "actual_sha256": "79968d94b862dfdf107c7227155fd35f5cbb17d49c462ed63b3d34602ad3cf21",
    "target_record": {
      "character": "c162",
      "name": "米哈拉：羁绊锁链",
      "skin": "01",
      "role": "combat_aim_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c162/00/aim_hd_f4d6de1ce6b1458b82c9d83a19d5cdb5.bundle",
      "sha256": "79968d94b862dfdf107c7227155fd35f5cbb17d49c462ed63b3d34602ad3cf21",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "79968d94b862dfdf107c7227155fd35f5cbb17d49c462ed63b3d34602ad3cf21",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim(合并)、cover；未覆盖 aim-shooting: 目标配置最长排版仍超出默认长度，不能等长替换",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c162",
    "name": "米哈拉：羁绊锁链",
    "column": "combat/cover_hd",
    "label": "攻击动画·掩体",
    "target_skin": "Pain Eater",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c162",
      "role": "combat/cover_hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 4372624,
      "paid_bundle_bytes": 4423472,
      "private_unique_capacity_bytes": 2152913,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c162",
          "name": "米哈拉：羁绊锁链",
          "skin": "01",
          "role": "combat/cover_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 44,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c162_cover_candidate_01",
          "sha256": "c5930f8a9c6da4dffc9778e37f22a39b7b0ad11f96f17438917f5d78a5a6cba0",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c162_combat_cover_hd_preserve_20261110_225912_331196.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c162_combat_cover_hd_preserve_20261103_224638_861403.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c162_combat_cover_hd_preserve_20261110_225912_331196.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c162_combat_cover_hd_preserve_20261201_220550_461737.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": {
      "installed_skin": "01",
      "aim_hd": "written_readback_verified",
      "cover_hd": "written_readback_verified",
      "runtime_verified": false
    },
    "type": "T2 大于默认",
    "expected_sha256": "1d8edc1aa08ac9cba40f4ead30019a9998e0ad047a68dee5e71c894285fa2866",
    "actual_sha256": "1d8edc1aa08ac9cba40f4ead30019a9998e0ad047a68dee5e71c894285fa2866",
    "target_record": {
      "character": "c162",
      "name": "米哈拉：羁绊锁链",
      "skin": "01",
      "role": "combat_cover_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c162/00/cover_hd_8ffd46c0831fac0480f9f04b4a60d86c.bundle",
      "sha256": "1d8edc1aa08ac9cba40f4ead30019a9998e0ad047a68dee5e71c894285fa2866",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "1d8edc1aa08ac9cba40f4ead30019a9998e0ad047a68dee5e71c894285fa2866",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim(合并)、cover；未覆盖 aim-shooting: 目标配置最长排版仍超出默认长度，不能等长替换",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c162",
    "name": "米哈拉：羁绊锁链",
    "column": "burst",
    "label": "大招动画",
    "target_skin": "Pain Eater",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "not_replaced_reason": "尚未建立大招动画迁移路径",
    "next_step": "定位大招资源及入口，按大小、共享、格式及结构分类后构建",
    "blocked_reason": "尚未建立大招动画迁移路径"
  },
  {
    "character": "c162",
    "name": "米哈拉：羁绊锁链",
    "column": "sd-character",
    "label": "SD小人模型",
    "target_skin": "Pain Eater",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "实机失败（小人不动），已回退",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c162",
      "role": "sd-character",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较大",
      "default_bundle_bytes": 502432,
      "paid_bundle_bytes": 836064,
      "private_unique_capacity_bytes": 162814,
      "shared_unique_chunks": 4,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "blocked_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "not_replaced_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "next_step": null,
    "type": "T2 大于默认 / S 共享",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "91ed4e694969efdd18bc00da2398232c45365eb68b440be5e67c53343758258b",
      "bundle_key": "sdcharacters_assets_c162_00_var_b359216b2b19e069ea7d2a940f20c040.bundle",
      "external_stream": "E:\\game\\nikke\\NIKKE\\game\\NIKKE_Data\\nikke_helper_c162_01_sdm_ac434644b774848ae9a8.resS",
      "external_sha256": "ac434644b774848ae9a8ebb1041f41312be891f9e40721006b2c70a8af4f022b",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c162_sd_model_external_20261116_221846_282784.json",
      "source": "work/research/sd_model_external/c162_01/layout/applied.json",
      "runtime_verified": false,
      "note": "仅模型；SD动画未替换（容量不足），动作仍为默认",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "只换模型不换动画会导致小人完全不动，模型与动画必须成套替换",
    "runtime_evidence": null
  },
  {
    "character": "c162",
    "name": "米哈拉：羁绊锁链",
    "column": "sd-animations",
    "label": "SD小人动画",
    "target_skin": "Pain Eater",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c162",
      "role": "sd-animations",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1689920,
      "paid_bundle_bytes": 2167168,
      "private_unique_capacity_bytes": 1034446,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c162",
    "name": "米哈拉：羁绊锁链",
    "column": "icon-mini/hd",
    "label": "小头像",
    "target_skin": "Pain Eater",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c162",
      "role": "icon-mini/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 144144,
      "paid_bundle_bytes": 144592,
      "private_unique_capacity_bytes": 104748,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c162",
          "name": "米哈拉：羁绊锁链",
          "skin": "01",
          "role": "icon-mini/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 3,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c162_01",
          "sha256": "41f86262011eb8402f9cb7e5691de3436d07c270e893c1679036dda1cd19c43d",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c162_icon-mini_hd_preserve_20261110_225913_831104.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c162",
          "skin": "01",
          "role": "icon-mini/hd",
          "encoding": "dxt5",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c162_icon-mini_hd_preserve_20261101_234007_168538.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "41f86262011eb8402f9cb7e5691de3436d07c270e893c1679036dda1cd19c43d",
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c162_icon-mini_hd_preserve_20261101_234007_168538.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c162_icon-mini_hd_preserve_20261110_225913_831104.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "353ef5147cb2c2b3cf0bc0f2fdf2475c9ec9eb033805c64c38aab4b67c1c8223",
    "actual_sha256": "353ef5147cb2c2b3cf0bc0f2fdf2475c9ec9eb033805c64c38aab4b67c1c8223",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "353ef5147cb2c2b3cf0bc0f2fdf2475c9ec9eb033805c64c38aab4b67c1c8223",
      "bundle_key": "icons-char-mi(hd)_assets_mi_c162_00_s_634fee113b19ef7c81c6b530221e6aa2.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c162_icon_mini_hd_ext_20261125_223952_184815.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c162\\icon-mini_hd\\nikke_helper_c162_01_icon-mini_hd_d394203927904a64a9b8.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c162",
    "name": "米哈拉：羁绊锁链",
    "column": "icon-full/hd",
    "label": "大头像",
    "target_skin": "Pain Eater",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c162",
      "role": "icon-full/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1066832,
      "paid_bundle_bytes": 1079888,
      "private_unique_capacity_bytes": 204558,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "需构建或补齐来源，不推断无法替换",
    "type": "T2 大于默认",
    "expected_sha256": "6bddabae2331c552e53fc20dc012d10b745bd5154ecf3c2a2d0114d5edfd564b",
    "actual_sha256": "6bddabae2331c552e53fc20dc012d10b745bd5154ecf3c2a2d0114d5edfd564b",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "c82e1c3eba7c3ed7a918f302a3e0c91296e648661544ff079fe9a4183cfe33b6",
      "bundle_key": "icons-char-full(hd)_assets_c162_00_d989420e9d07bc92351262b133da8488.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c162_icon_full_hd_ext_20261125_225503_318063.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c162\\icon-full_hd\\nikke_helper_c162_01_icon-full_hd_f9f24ad048d453bab6de.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null,
    "blocked_reason": "需构建或补齐来源，不推断无法替换"
  },
  {
    "character": "c162",
    "name": "米哈拉：羁绊锁链",
    "column": "si",
    "label": "编队SI头像",
    "target_skin": "Pain Eater",
    "operation": "已投放并整包读回",
    "current_file": "投放时读回一致",
    "content_check": "Sprite像素与付费源一致，非目标对象和纹理保持",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "evidence_file": "work/research/fill_available/si_applied.json"
  },
  {
    "character": "c162",
    "name": "米哈拉：羁绊锁链",
    "column": "voice_ja",
    "label": "语音（日语）",
    "target_skin": "Pain Eater",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": "已换"
  },
  {
    "character": "c162",
    "name": "米哈拉：羁绊锁链",
    "column": "subtitle",
    "label": "字幕（日语）",
    "target_skin": "Pain Eater",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": {
      "rows": 8
    },
    "target_record": "字幕已指向皮肤键 8/8 行，日文文本齐全"
  },
  {
    "character": "c162",
    "name": "米哈拉：羁绊锁链",
    "column": "type",
    "label": "Type（替换分类）",
    "target_skin": "Pain Eater",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "T2 大于默认",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "details": [
      {
        "项目": "攻击动画·瞄准",
        "Type": "T2 大于默认",
        "默认字节": 4299376,
        "付费字节": 4322448,
        "私有压缩槽容量": 1752109
      },
      {
        "项目": "攻击动画·掩体",
        "Type": "T2 大于默认",
        "默认字节": 4372624,
        "付费字节": 4423472,
        "私有压缩槽容量": 2152913
      },
      {
        "项目": "SD小人模型",
        "Type": "T2 大于默认 / S 共享",
        "默认字节": 502432,
        "付费字节": 836064,
        "私有压缩槽容量": 162814
      },
      {
        "项目": "SD小人动画",
        "Type": "T2 大于默认",
        "默认字节": 1689920,
        "付费字节": 2167168,
        "私有压缩槽容量": 1034446
      },
      {
        "项目": "小头像",
        "Type": "T2 大于默认",
        "默认字节": 144144,
        "付费字节": 144592,
        "私有压缩槽容量": 104748
      },
      {
        "项目": "大头像",
        "Type": "T2 大于默认",
        "默认字节": 1066832,
        "付费字节": 1079888,
        "私有压缩槽容量": 204558
      },
      {
        "项目": "立绘素材",
        "Type": "立绘单项",
        "默认字节": 4826720,
        "付费字节": 5045872,
        "私有压缩槽容量": 2037734
      },
      {
        "项目": "立绘预制体",
        "Type": "立绘单项",
        "默认字节": 15072,
        "付费字节": 15072,
        "私有压缩槽容量": 3679
      }
    ]
  },
  {
    "character": "c222",
    "name": "红莲",
    "column": "skin",
    "label": "目标皮肤",
    "target_skin": "Racer’s High",
    "operation": "目标信息",
    "current_file": "不适用",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "不适用",
    "replacement_recorded": false
  },
  {
    "character": "c222",
    "name": "红莲",
    "column": "standing",
    "label": "立绘",
    "target_skin": "Racer’s High",
    "standing_state": "partial",
    "components": [
      {
        "character": "c222",
        "name": "红莲",
        "column": "standing/hd",
        "label": "立绘素材",
        "target_skin": "Racer’s High",
        "operation": "已写入并读回校验",
        "current_file": "文件与候选一致",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "待实机确认",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c222",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 4751616,
          "paid_bundle_bytes": 4865504,
          "private_unique_capacity_bytes": 2010273,
          "shared_unique_chunks": 2,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": true,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c222",
              "name": "红莲",
              "skin": "01",
              "role": "standing/hd",
              "runtime_verified": false,
              "status": "本轮已写入并读回",
              "pending_chunks": 43,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\candidates\\automatic\\20261029_224854_417883\\c222_01",
              "sha256": "731372195e9485374aceed276376d3dfa71b2495e3179a94af59808ea149896a",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c222_standing_hd_preserve_20261110_225915_519104.json",
              "complete_bundle_readback": true
            }
          }
        ],
        "type": "T2 大于默认 / S 共享",
        "expected_sha256": "58f7283a7692ca48de130b89c01955a6e25798fbeaa62f4f1153c1899a579d0e",
        "actual_sha256": "58f7283a7692ca48de130b89c01955a6e25798fbeaa62f4f1153c1899a579d0e",
        "target_record": {
          "character": "c222",
          "name": "红莲",
          "skin": "01",
          "role": "standing_hd",
          "group": "dp",
          "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c222/00_hd_c3a77d851ed01d12fd2f11cc2123bc33.bundle",
          "sha256": "58f7283a7692ca48de130b89c01955a6e25798fbeaa62f4f1153c1899a579d0e",
          "source": "work/research/external_roles/c222/standing_hd/sda_fix/applied.json",
          "runtime_status": "待实机确认",
          "runtime_verified": false,
          "actual_sha256": "58f7283a7692ca48de130b89c01955a6e25798fbeaa62f4f1153c1899a579d0e",
          "status": "文件与候选一致"
        },
        "replacement_active": true,
        "rollback_recorded": false,
        "runtime_feedback": null,
        "runtime_evidence": null,
        "next_step": null
      },
      {
        "character": "c222",
        "name": "红莲",
        "column": "standing/normal",
        "label": "立绘预制体",
        "target_skin": "Racer’s High",
        "operation": "已回退到更新后的官方基线（大厅加载异常）",
        "current_file": "未覆盖当前检查",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "实机失败（大厅卡住），已回退",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c222",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3664,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c222",
              "name": "红莲",
              "skin": "01",
              "role": "standing/normal",
              "runtime_verified": false,
              "status": "本轮已写入并读回",
              "pending_chunks": 1,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c222_01",
              "sha256": "1649b854a88ad87fb6c120064c22f8758aefdbdba5fac9600036b47fd2d9a151",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c222_standing_normal_preserve_20261110_225917_249220.json",
              "complete_bundle_readback": true
            }
          },
          {
            "source": "work/research/preview_sd_20261101/applied.json",
            "record": {
              "character": "c222",
              "skin": "01",
              "role": "standing/normal",
              "encoding": "native",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c222_standing_normal_preserve_20261101_234017_539200.json",
              "complete_bundle_readback": true,
              "candidate_sha256": "1649b854a88ad87fb6c120064c22f8758aefdbdba5fac9600036b47fd2d9a151",
              "runtime_verified": false
            }
          }
        ],
        "type": "T1 等于默认",
        "target_record": {
          "operation": "已回退到更新后的官方基线（大厅加载异常）",
          "sha256": "bc4c749d01f967af43cd6dba4803548faf110ba479a4e7a911b55b6d1b52e600",
          "bundle_key": "spinestandingprefabgroup(hd)_assets_spine/standing/c222/00_normal_94b0b664df7245f5612d4135e4e78106.bundle",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c222_standing_normal_ext_20261125_231811_025809.json",
          "runtime_verified": false,
          "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
          "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c222\\standing_normal\\nikke_helper_c222_01_standing_normal_e3b0c44298fc1c149afb.resS",
          "rollback_recorded": true
        },
        "replacement_active": false,
        "rollback_recorded": true,
        "runtime_feedback": "立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
        "runtime_evidence": null,
        "next_step": null
      }
    ],
    "complete_pairing": false,
    "replacement_recorded": true,
    "historical_operation_recorded": true,
    "operation": "已处理 1/2 项，立绘尚未全部配套",
    "current_file": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查",
    "runtime": "待配套",
    "runtime_feedback": "立绘预制体：立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
    "content_check": "素材、预制体和相互引用一起核对；两个包不一定都要改，但复用必须有兼容证据",
    "next_step": "按一项立绘任务处理素材与预制体，配套完成后统一验收",
    "pending_components": [
      "立绘预制体"
    ],
    "component_classifications": [
      {
        "role": "standing/hd",
        "label": "立绘素材",
        "classification": {
          "character": "c222",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 4751616,
          "paid_bundle_bytes": 4865504,
          "private_unique_capacity_bytes": 2010273,
          "shared_unique_chunks": 2,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      },
      {
        "role": "standing/normal",
        "label": "立绘预制体",
        "classification": {
          "character": "c222",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3664,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      }
    ],
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c222",
          "name": "红莲",
          "skin": "01",
          "role": "standing/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 43,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\candidates\\automatic\\20261029_224854_417883\\c222_01",
          "sha256": "731372195e9485374aceed276376d3dfa71b2495e3179a94af59808ea149896a",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c222_standing_hd_preserve_20261110_225915_519104.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c222",
          "name": "红莲",
          "skin": "01",
          "role": "standing/normal",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 1,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c222_01",
          "sha256": "1649b854a88ad87fb6c120064c22f8758aefdbdba5fac9600036b47fd2d9a151",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c222_standing_normal_preserve_20261110_225917_249220.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c222",
          "skin": "01",
          "role": "standing/normal",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c222_standing_normal_preserve_20261101_234017_539200.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "1649b854a88ad87fb6c120064c22f8758aefdbdba5fac9600036b47fd2d9a151",
          "runtime_verified": false
        }
      }
    ]
  },
  {
    "character": "c222",
    "name": "红莲",
    "column": "standing/action",
    "label": "立绘动作",
    "target_skin": "Racer’s High",
    "operation": "没有独立动作包，动作随立绘骨架及普通立绘控制器",
    "current_file": "随立绘资源",
    "content_check": "关联项目的投放与检查分别记录，不另行判定动作成功",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "action_inventory": {
      "默认独立动作包": [],
      "目标独立动作包": [],
      "目标独立演出包": []
    },
    "action_mode": "embedded",
    "linked_roles": [
      "standing"
    ],
    "related_resources": [
      {
        "项目": "立绘",
        "操作": "已处理 1/2 项，立绘尚未全部配套",
        "当前检查": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查"
      }
    ]
  },
  {
    "character": "c222",
    "name": "红莲",
    "column": "combat/aim_hd",
    "label": "攻击动画·瞄准",
    "target_skin": "Racer’s High",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c222",
      "role": "combat/aim_hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较小",
      "default_bundle_bytes": 4342096,
      "paid_bundle_bytes": 4315104,
      "private_unique_capacity_bytes": 1930512,
      "shared_unique_chunks": 1,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c222",
          "name": "红莲",
          "skin": "01",
          "role": "combat/aim_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 42,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c222_aim_candidate_01",
          "sha256": "65ff1574c5ff0af44dc695d36543b63b12fcaa31450827ea3bb711bcff27dcdf",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c222_combat_aim_hd_preserve_20261110_225918_878629.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c222_combat_aim_hd_preserve_20261103_224645_022001.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c222_combat_aim_hd_preserve_20261110_225918_878629.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c222_combat_aim_hd_preserve_20261201_220659_661534.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": {
      "installed_skin": "01",
      "aim_hd": "written_readback_verified",
      "cover_hd": "written_readback_verified",
      "runtime_verified": false
    },
    "type": "T1 小于默认 / S 共享",
    "expected_sha256": "045671c559517288b6775dfb6bedb9dbff839775afe78f0b04373be54dddc43c",
    "actual_sha256": "045671c559517288b6775dfb6bedb9dbff839775afe78f0b04373be54dddc43c",
    "target_record": {
      "character": "c222",
      "name": "红莲",
      "skin": "01",
      "role": "combat_aim_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c222/00/aim_hd_39338238d766e4abf7d1e24cfd85d67e.bundle",
      "sha256": "045671c559517288b6775dfb6bedb9dbff839775afe78f0b04373be54dddc43c",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "045671c559517288b6775dfb6bedb9dbff839775afe78f0b04373be54dddc43c",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim；未覆盖 cover: 分片压缩容量不足，保留默认配置；aim-shooting: 分片压缩容量不足，保留默认配置",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c222",
    "name": "红莲",
    "column": "combat/cover_hd",
    "label": "攻击动画·掩体",
    "target_skin": "Racer’s High",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c222",
      "role": "combat/cover_hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较小",
      "default_bundle_bytes": 4325888,
      "paid_bundle_bytes": 4313776,
      "private_unique_capacity_bytes": 1742247,
      "shared_unique_chunks": 1,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c222",
          "name": "红莲",
          "skin": "01",
          "role": "combat/cover_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 40,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c222_cover_candidate_01",
          "sha256": "90f4712bba4eaa757f2122741c589ed97e9a2678766d91e13294c495848be8ec",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c222_combat_cover_hd_preserve_20261110_225920_900886.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c222_combat_cover_hd_preserve_20261103_224654_222713.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c222_combat_cover_hd_preserve_20261110_225920_900886.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c222_combat_cover_hd_preserve_20261201_220702_750540.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": {
      "installed_skin": "01",
      "aim_hd": "written_readback_verified",
      "cover_hd": "written_readback_verified",
      "runtime_verified": false
    },
    "type": "T1 小于默认 / S 共享",
    "expected_sha256": "3cd3899ae444b942564fe3a812ae3503658390a2a77e60dbc8cbec381cf9ecd8",
    "actual_sha256": "3cd3899ae444b942564fe3a812ae3503658390a2a77e60dbc8cbec381cf9ecd8",
    "target_record": {
      "character": "c222",
      "name": "红莲",
      "skin": "01",
      "role": "combat_cover_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c222/00/cover_hd_e0654f92704fc6692d026334a7e23029.bundle",
      "sha256": "3cd3899ae444b942564fe3a812ae3503658390a2a77e60dbc8cbec381cf9ecd8",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "3cd3899ae444b942564fe3a812ae3503658390a2a77e60dbc8cbec381cf9ecd8",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim；未覆盖 cover: 分片压缩容量不足，保留默认配置；aim-shooting: 分片压缩容量不足，保留默认配置",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c222",
    "name": "红莲",
    "column": "burst",
    "label": "大招动画",
    "target_skin": "Racer’s High",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "not_replaced_reason": "尚未建立大招动画迁移路径",
    "next_step": "定位大招资源及入口，按大小、共享、格式及结构分类后构建",
    "blocked_reason": "尚未建立大招动画迁移路径"
  },
  {
    "character": "c222",
    "name": "红莲",
    "column": "sd-character",
    "label": "SD小人模型",
    "target_skin": "Racer’s High",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "实机失败（小人不动），已回退",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c222",
      "role": "sd-character",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较大",
      "default_bundle_bytes": 490288,
      "paid_bundle_bytes": 783152,
      "private_unique_capacity_bytes": 137719,
      "shared_unique_chunks": 3,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "blocked_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "not_replaced_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "next_step": null,
    "type": "T2 大于默认 / S 共享",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "aedf1ff4c5d2e456a367d09fd072edc9dc5106cf794386db9af9858b607ee6bf",
      "bundle_key": "sdcharacters_assets_c222_00_var_e93bc721d4672fa7c54e1ab00c3f5970.bundle",
      "external_stream": "E:\\game\\nikke\\NIKKE\\game\\NIKKE_Data\\nikke_helper_c222_01_sdm_58431d8136293348b534.resS",
      "external_sha256": "58431d8136293348b5347dc6c26acc4733bb8db05b15fe631bfe47f191a78f57",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c222_sd_model_external_20261116_221852_168021.json",
      "source": "work/research/sd_model_external/c222_01/layout/applied.json",
      "runtime_verified": false,
      "note": "仅模型；SD动画未替换（容量不足），动作仍为默认",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "只换模型不换动画会导致小人完全不动，模型与动画必须成套替换",
    "runtime_evidence": null
  },
  {
    "character": "c222",
    "name": "红莲",
    "column": "sd-animations",
    "label": "SD小人动画",
    "target_skin": "Racer’s High",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c222",
      "role": "sd-animations",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1076880,
      "paid_bundle_bytes": 2205024,
      "private_unique_capacity_bytes": 744924,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c222",
    "name": "红莲",
    "column": "icon-mini/hd",
    "label": "小头像",
    "target_skin": "Racer’s High",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c222",
      "role": "icon-mini/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 143696,
      "paid_bundle_bytes": 143920,
      "private_unique_capacity_bytes": 115191,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c222",
          "name": "红莲",
          "skin": "01",
          "role": "icon-mini/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 3,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c222_01",
          "sha256": "fb4f4b5cc8f0a255e91a095f417c770b8f81caadf74179d679838a407bfae3ed",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c222_icon-mini_hd_preserve_20261110_225922_377221.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c222",
          "skin": "01",
          "role": "icon-mini/hd",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c222_icon-mini_hd_preserve_20261101_234013_288175.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "fb4f4b5cc8f0a255e91a095f417c770b8f81caadf74179d679838a407bfae3ed",
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c222_icon-mini_hd_preserve_20261101_234013_288175.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c222_icon-mini_hd_preserve_20261110_225922_377221.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "d85210383abe1d1a716e2eed8604782bb33a266a2a7d0ea6de526ad49302d1c9",
    "actual_sha256": "d85210383abe1d1a716e2eed8604782bb33a266a2a7d0ea6de526ad49302d1c9",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "d85210383abe1d1a716e2eed8604782bb33a266a2a7d0ea6de526ad49302d1c9",
      "bundle_key": "icons-char-mi(hd)_assets_mi_c222_00_s_229d2eb6fdf2d726ca11a37e7cb9fcaf.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c222_icon_mini_hd_ext_20261125_224026_923936.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c222\\icon-mini_hd\\nikke_helper_c222_01_icon-mini_hd_74faaab99813ee565b9d.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c222",
    "name": "红莲",
    "column": "icon-full/hd",
    "label": "大头像",
    "target_skin": "Racer’s High",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c222",
      "role": "icon-full/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1063664,
      "paid_bundle_bytes": 1066560,
      "private_unique_capacity_bytes": 319925,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c222",
          "name": "红莲",
          "skin": "01",
          "role": "icon-full/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 11,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c222_01",
          "sha256": "9e335044dc697b25d3826a1ccdd4d263977f2eaddb84a87b71091102eff13042",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c222_icon-full_hd_preserve_20261110_225923_619360.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c222",
          "skin": "01",
          "role": "icon-full/hd",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c222_icon-full_hd_preserve_20261101_234015_562466.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "9e335044dc697b25d3826a1ccdd4d263977f2eaddb84a87b71091102eff13042",
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c222_icon-full_hd_preserve_20261101_234015_562466.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c222_icon-full_hd_preserve_20261110_225923_619360.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "ab00f7a5d4acd3135e7f38808876e5241d94bb5908c522c082a0ae59d64efed5",
    "actual_sha256": "ab00f7a5d4acd3135e7f38808876e5241d94bb5908c522c082a0ae59d64efed5",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "ab00f7a5d4acd3135e7f38808876e5241d94bb5908c522c082a0ae59d64efed5",
      "bundle_key": "icons-char-full(hd)_assets_c222_00_da6286d2c794e30fd56299e331e846e6.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c222_icon_full_hd_ext_20261125_225521_099663.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c222\\icon-full_hd\\nikke_helper_c222_01_icon-full_hd_52da56a76bdb1e877a7c.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c222",
    "name": "红莲",
    "column": "si",
    "label": "编队SI头像",
    "target_skin": "Racer’s High",
    "operation": "已投放并整包读回",
    "current_file": "投放时读回一致",
    "content_check": "Sprite像素与付费源一致，非目标对象和纹理保持",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "evidence_file": "work/research/fill_available/si_applied.json"
  },
  {
    "character": "c222",
    "name": "红莲",
    "column": "voice_ja",
    "label": "语音（日语）",
    "target_skin": "Racer’s High",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": "已换"
  },
  {
    "character": "c222",
    "name": "红莲",
    "column": "subtitle",
    "label": "字幕（日语）",
    "target_skin": "Racer’s High",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": {
      "rows": 8
    },
    "target_record": "字幕已指向皮肤键 8/8 行，日文文本齐全"
  },
  {
    "character": "c222",
    "name": "红莲",
    "column": "type",
    "label": "Type（替换分类）",
    "target_skin": "Racer’s High",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "T1 小于默认 / T2 大于默认",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "details": [
      {
        "项目": "攻击动画·瞄准",
        "Type": "T1 小于默认 / S 共享",
        "默认字节": 4342096,
        "付费字节": 4315104,
        "私有压缩槽容量": 1930512
      },
      {
        "项目": "攻击动画·掩体",
        "Type": "T1 小于默认 / S 共享",
        "默认字节": 4325888,
        "付费字节": 4313776,
        "私有压缩槽容量": 1742247
      },
      {
        "项目": "SD小人模型",
        "Type": "T2 大于默认 / S 共享",
        "默认字节": 490288,
        "付费字节": 783152,
        "私有压缩槽容量": 137719
      },
      {
        "项目": "SD小人动画",
        "Type": "T2 大于默认",
        "默认字节": 1076880,
        "付费字节": 2205024,
        "私有压缩槽容量": 744924
      },
      {
        "项目": "小头像",
        "Type": "T2 大于默认",
        "默认字节": 143696,
        "付费字节": 143920,
        "私有压缩槽容量": 115191
      },
      {
        "项目": "大头像",
        "Type": "T2 大于默认",
        "默认字节": 1063664,
        "付费字节": 1066560,
        "私有压缩槽容量": 319925
      },
      {
        "项目": "立绘素材",
        "Type": "立绘单项",
        "默认字节": 4751616,
        "付费字节": 4865504,
        "私有压缩槽容量": 2010273
      },
      {
        "项目": "立绘预制体",
        "Type": "立绘单项",
        "默认字节": 15072,
        "付费字节": 15072,
        "私有压缩槽容量": 3664
      }
    ]
  },
  {
    "character": "c225",
    "name": "红莲：暗影",
    "column": "skin",
    "label": "目标皮肤",
    "target_skin": "Longing Flower",
    "operation": "目标信息",
    "current_file": "不适用",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "不适用",
    "replacement_recorded": false
  },
  {
    "character": "c225",
    "name": "红莲：暗影",
    "column": "standing",
    "label": "立绘",
    "target_skin": "Longing Flower",
    "standing_state": "partial",
    "components": [
      {
        "character": "c225",
        "name": "红莲：暗影",
        "column": "standing/hd",
        "label": "立绘素材",
        "target_skin": "Longing Flower",
        "operation": "已写入并读回校验",
        "current_file": "文件与候选一致",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "待实机确认",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c225",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较小",
          "default_bundle_bytes": 5256064,
          "paid_bundle_bytes": 4779472,
          "private_unique_capacity_bytes": 1795937,
          "shared_unique_chunks": 11,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": true,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c225",
              "name": "红莲：暗影",
              "skin": "01",
              "role": "standing/hd",
              "runtime_verified": false,
              "status": "本轮已写入并读回",
              "pending_chunks": 44,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\candidates\\automatic\\20261029_224854_417883\\c225_01",
              "sha256": "707717d69b0205ccb709edde0645bbce07f3fef1c04c226a1a87d313400b3c03",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c225_standing_hd_preserve_20261110_225925_349872.json",
              "complete_bundle_readback": true
            }
          }
        ],
        "type": "T1 小于默认 / S 共享",
        "expected_sha256": "f371eb2707bd199d58e7050cf79a536e70ae81938e18e2702ed3dc4b5e20c486",
        "actual_sha256": "f371eb2707bd199d58e7050cf79a536e70ae81938e18e2702ed3dc4b5e20c486",
        "target_record": {
          "character": "c225",
          "name": "红莲：暗影",
          "skin": "01",
          "role": "standing_hd",
          "group": "dp",
          "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c225/00_hd_b859cc94f1f261fe9aa79f5196ab690a.bundle",
          "sha256": "f371eb2707bd199d58e7050cf79a536e70ae81938e18e2702ed3dc4b5e20c486",
          "source": "work/research/external_roles/c225/standing_hd/sda_fix/applied.json",
          "runtime_status": "待实机确认",
          "runtime_verified": false,
          "actual_sha256": "f371eb2707bd199d58e7050cf79a536e70ae81938e18e2702ed3dc4b5e20c486",
          "status": "文件与候选一致"
        },
        "replacement_active": true,
        "rollback_recorded": false,
        "runtime_feedback": null,
        "runtime_evidence": null,
        "next_step": null
      },
      {
        "character": "c225",
        "name": "红莲：暗影",
        "column": "standing/normal",
        "label": "立绘预制体",
        "target_skin": "Longing Flower",
        "operation": "已回退到更新后的官方基线（大厅加载异常）",
        "current_file": "未覆盖当前检查",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "实机失败（大厅卡住），已回退",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c225",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3661,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c225",
              "name": "红莲：暗影",
              "skin": "01",
              "role": "standing/normal",
              "runtime_verified": false,
              "status": "本轮已写入并读回",
              "pending_chunks": 1,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c225_01",
              "sha256": "a13d7902a4e7c983942ae8f0c9671a002ff81a4fdabf02a5b44569801807f2be",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c225_standing_normal_preserve_20261110_225926_860972.json",
              "complete_bundle_readback": true
            }
          },
          {
            "source": "work/research/preview_sd_20261101/applied.json",
            "record": {
              "character": "c225",
              "skin": "01",
              "role": "standing/normal",
              "encoding": "native",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c225_standing_normal_preserve_20261101_234021_353839.json",
              "complete_bundle_readback": true,
              "candidate_sha256": "a13d7902a4e7c983942ae8f0c9671a002ff81a4fdabf02a5b44569801807f2be",
              "runtime_verified": false
            }
          }
        ],
        "type": "T1 等于默认",
        "target_record": {
          "operation": "已回退到更新后的官方基线（大厅加载异常）",
          "sha256": "45b63806e69725032c8d7120c24d9353a7f03f30ced095ad99c9bcdd9e63df23",
          "bundle_key": "spinestandingprefabgroup(hd)_assets_spine/standing/c225/00_normal_422ade385578369997b0672cfbec19db.bundle",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c225_standing_normal_ext_20261125_231938_527614.json",
          "runtime_verified": false,
          "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
          "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c225\\standing_normal\\nikke_helper_c225_01_standing_normal_e3b0c44298fc1c149afb.resS",
          "rollback_recorded": true
        },
        "replacement_active": false,
        "rollback_recorded": true,
        "runtime_feedback": "立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
        "runtime_evidence": null,
        "next_step": null
      }
    ],
    "complete_pairing": false,
    "replacement_recorded": true,
    "historical_operation_recorded": true,
    "operation": "已处理 1/2 项，立绘尚未全部配套",
    "current_file": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查",
    "runtime": "待配套",
    "runtime_feedback": "立绘预制体：立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
    "content_check": "素材、预制体和相互引用一起核对；两个包不一定都要改，但复用必须有兼容证据",
    "next_step": "按一项立绘任务处理素材与预制体，配套完成后统一验收",
    "pending_components": [
      "立绘预制体"
    ],
    "component_classifications": [
      {
        "role": "standing/hd",
        "label": "立绘素材",
        "classification": {
          "character": "c225",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较小",
          "default_bundle_bytes": 5256064,
          "paid_bundle_bytes": 4779472,
          "private_unique_capacity_bytes": 1795937,
          "shared_unique_chunks": 11,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      },
      {
        "role": "standing/normal",
        "label": "立绘预制体",
        "classification": {
          "character": "c225",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3661,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      }
    ],
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c225",
          "name": "红莲：暗影",
          "skin": "01",
          "role": "standing/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 44,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\candidates\\automatic\\20261029_224854_417883\\c225_01",
          "sha256": "707717d69b0205ccb709edde0645bbce07f3fef1c04c226a1a87d313400b3c03",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c225_standing_hd_preserve_20261110_225925_349872.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c225",
          "name": "红莲：暗影",
          "skin": "01",
          "role": "standing/normal",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 1,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c225_01",
          "sha256": "a13d7902a4e7c983942ae8f0c9671a002ff81a4fdabf02a5b44569801807f2be",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c225_standing_normal_preserve_20261110_225926_860972.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c225",
          "skin": "01",
          "role": "standing/normal",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c225_standing_normal_preserve_20261101_234021_353839.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "a13d7902a4e7c983942ae8f0c9671a002ff81a4fdabf02a5b44569801807f2be",
          "runtime_verified": false
        }
      }
    ]
  },
  {
    "character": "c225",
    "name": "红莲：暗影",
    "column": "standing/action",
    "label": "立绘动作",
    "target_skin": "Longing Flower",
    "operation": "没有独立动作包，动作随立绘骨架及普通立绘控制器",
    "current_file": "随立绘资源",
    "content_check": "关联项目的投放与检查分别记录，不另行判定动作成功",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "action_inventory": {
      "默认独立动作包": [],
      "目标独立动作包": [],
      "目标独立演出包": []
    },
    "action_mode": "embedded",
    "linked_roles": [
      "standing"
    ],
    "related_resources": [
      {
        "项目": "立绘",
        "操作": "已处理 1/2 项，立绘尚未全部配套",
        "当前检查": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查"
      }
    ]
  },
  {
    "character": "c225",
    "name": "红莲：暗影",
    "column": "combat/aim_hd",
    "label": "攻击动画·瞄准",
    "target_skin": "Longing Flower",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c225",
      "role": "combat/aim_hd",
      "category": "1：等大/较小，结构相容后固定布局重建",
      "size_relation": "较小",
      "default_bundle_bytes": 4306784,
      "paid_bundle_bytes": 4304032,
      "private_unique_capacity_bytes": 1639942,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c225",
          "name": "红莲：暗影",
          "skin": "01",
          "role": "combat/aim_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 36,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c225_aim_candidate_01",
          "sha256": "4a6b13def1341eba0420a55e7a2beed5bd21c855c351492493bf6f542aaa25bf",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c225_combat_aim_hd_preserve_20261110_225928_392305.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c225_combat_aim_hd_preserve_20261103_224710_748551.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c225_combat_aim_hd_preserve_20261110_225928_392305.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c225_combat_aim_hd_preserve_20261201_220553_688301.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": {
      "installed_skin": "01",
      "aim_hd": "written_readback_verified",
      "cover_hd": "written_readback_verified",
      "runtime_verified": false
    },
    "type": "T1 小于默认",
    "expected_sha256": "56362056c9219d363320a1491af48696a123b9a26f500084f29886319745d46a",
    "actual_sha256": "56362056c9219d363320a1491af48696a123b9a26f500084f29886319745d46a",
    "target_record": {
      "character": "c225",
      "name": "红莲：暗影",
      "skin": "01",
      "role": "combat_aim_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c225/00/aim_hd_390351353c6588f98c8a6dd0af426003.bundle",
      "sha256": "56362056c9219d363320a1491af48696a123b9a26f500084f29886319745d46a",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "56362056c9219d363320a1491af48696a123b9a26f500084f29886319745d46a",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：cover(合并)；未覆盖 aim: 分片压缩容量不足，保留默认配置；aim-shooting: 分片压缩容量不足，保留默认配置",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c225",
    "name": "红莲：暗影",
    "column": "combat/cover_hd",
    "label": "攻击动画·掩体",
    "target_skin": "Longing Flower",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c225",
      "role": "combat/cover_hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较小",
      "default_bundle_bytes": 4384528,
      "paid_bundle_bytes": 4373152,
      "private_unique_capacity_bytes": 1735883,
      "shared_unique_chunks": 1,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c225",
          "name": "红莲：暗影",
          "skin": "01",
          "role": "combat/cover_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 44,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c225_cover_candidate_01",
          "sha256": "cf75a18f9c65530932c28cdcfe4b95734afdad0ce49890129f0adbc771864d9d",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c225_combat_cover_hd_preserve_20261110_225930_447249.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c225_combat_cover_hd_preserve_20261103_224702_924636.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c225_combat_cover_hd_preserve_20261110_225930_447249.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c225_combat_cover_hd_preserve_20261201_220556_912796.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": {
      "installed_skin": "01",
      "aim_hd": "written_readback_verified",
      "cover_hd": "written_readback_verified",
      "runtime_verified": false
    },
    "type": "T1 小于默认 / S 共享",
    "expected_sha256": "ece91ead8e5d2fb3b236cca8bcfbf034dfad19275922e14351a250d4de6f7dde",
    "actual_sha256": "ece91ead8e5d2fb3b236cca8bcfbf034dfad19275922e14351a250d4de6f7dde",
    "target_record": {
      "character": "c225",
      "name": "红莲：暗影",
      "skin": "01",
      "role": "combat_cover_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c225/00/cover_hd_cb07ef6b17cd33ea320e44e2ac54bfc6.bundle",
      "sha256": "ece91ead8e5d2fb3b236cca8bcfbf034dfad19275922e14351a250d4de6f7dde",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "ece91ead8e5d2fb3b236cca8bcfbf034dfad19275922e14351a250d4de6f7dde",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：cover(合并)；未覆盖 aim: 分片压缩容量不足，保留默认配置；aim-shooting: 分片压缩容量不足，保留默认配置",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c225",
    "name": "红莲：暗影",
    "column": "burst",
    "label": "大招动画",
    "target_skin": "Longing Flower",
    "operation": "已安装并通过整包与外置流读回",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "next_step": null,
    "expected_sha256": "1e2abcee4480a4c5ffa4d6f98c7292058ef403efb73b61d5996afcee72b3e80e",
    "actual_sha256": "1e2abcee4480a4c5ffa4d6f98c7292058ef403efb73b61d5996afcee72b3e80e",
    "target_record": {
      "operation": "已安装并通过整包与外置流读回",
      "sha256": "1e2abcee4480a4c5ffa4d6f98c7292058ef403efb73b61d5996afcee72b3e80e",
      "bundle_key": "spotskillcutscene_assets_c225_00_cut_scene_fa9bbf5afb6a74cfadcc268a537715b2.bundle",
      "source": "work/research/burst_c225/embedded_shader/large_first/preload_full/mesh_stream/layout/applied.json",
      "runtime_verified": false,
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c225_burst_fixed_20261203_230241_903033.json",
      "rollback_recorded": false
    },
    "runtime_feedback": "固定槽及两份外置流已核验，待触发大招确认演出、特效和声音",
    "runtime_evidence": null
  },
  {
    "character": "c225",
    "name": "红莲：暗影",
    "column": "sd-character",
    "label": "SD小人模型",
    "target_skin": "Longing Flower",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c225",
      "role": "sd-character",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较大",
      "default_bundle_bytes": 497760,
      "paid_bundle_bytes": 932432,
      "private_unique_capacity_bytes": 100476,
      "shared_unique_chunks": 4,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认 / S 共享",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c225",
    "name": "红莲：暗影",
    "column": "sd-animations",
    "label": "SD小人动画",
    "target_skin": "Longing Flower",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c225",
      "role": "sd-animations",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1201200,
      "paid_bundle_bytes": 3158096,
      "private_unique_capacity_bytes": 866388,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c225",
    "name": "红莲：暗影",
    "column": "icon-mini/hd",
    "label": "小头像",
    "target_skin": "Longing Flower",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c225",
      "role": "icon-mini/hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较小",
      "default_bundle_bytes": 144128,
      "paid_bundle_bytes": 144112,
      "private_unique_capacity_bytes": 65342,
      "shared_unique_chunks": 1,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c225",
          "name": "红莲：暗影",
          "skin": "01",
          "role": "icon-mini/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 1,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c225_01",
          "sha256": "ce36e579f7317896e8017a683dae9273cfa91ef07cbf31d80802e621b32c00b4",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c225_icon-mini_hd_preserve_20261110_225932_129448.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c225",
          "skin": "01",
          "role": "icon-mini/hd",
          "encoding": "dxt5",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c225_icon-mini_hd_preserve_20261101_234019_464104.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "ce36e579f7317896e8017a683dae9273cfa91ef07cbf31d80802e621b32c00b4",
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c225_icon-mini_hd_preserve_20261101_234019_464104.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c225_icon-mini_hd_preserve_20261110_225932_129448.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T1 小于默认 / S 共享",
    "expected_sha256": "d4036623700ad73c908e8f066f24957cebe278076df6de8618031c99713c468e",
    "actual_sha256": "d4036623700ad73c908e8f066f24957cebe278076df6de8618031c99713c468e",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "d4036623700ad73c908e8f066f24957cebe278076df6de8618031c99713c468e",
      "bundle_key": "icons-char-mi(hd)_assets_mi_c225_00_s_e58500bed54680d6546a1361eab95e6b.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c225_icon_mini_hd_ext_20261125_224136_089483.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c225\\icon-mini_hd\\nikke_helper_c225_01_icon-mini_hd_b412b995c2674bbfe682.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c225",
    "name": "红莲：暗影",
    "column": "icon-full/hd",
    "label": "大头像",
    "target_skin": "Longing Flower",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c225",
      "role": "icon-full/hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较小",
      "default_bundle_bytes": 1069248,
      "paid_bundle_bytes": 1067824,
      "private_unique_capacity_bytes": 120220,
      "shared_unique_chunks": 6,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "需构建或补齐来源，不推断无法替换",
    "type": "T1 小于默认 / S 共享",
    "expected_sha256": "515d8d892a4cc514f8d980289351329fa589f39d3302a56a6a41eb37bca9a5a6",
    "actual_sha256": "515d8d892a4cc514f8d980289351329fa589f39d3302a56a6a41eb37bca9a5a6",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "555b2164ae73762e4ad1080396c3131b520a370ce27a5058b7b8b7b8bd6ef3fc",
      "bundle_key": "icons-char-full(hd)_assets_c225_00_135096d10b2ea0de41c1e82630ea5356.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c225_icon_full_hd_ext_20261125_225608_052431.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c225\\icon-full_hd\\nikke_helper_c225_01_icon-full_hd_a73ae8385fdefbe26b6b.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null,
    "blocked_reason": "需构建或补齐来源，不推断无法替换"
  },
  {
    "character": "c225",
    "name": "红莲：暗影",
    "column": "si",
    "label": "编队SI头像",
    "target_skin": "Longing Flower",
    "operation": "已投放并整包读回",
    "current_file": "投放时读回一致",
    "content_check": "Sprite像素与付费源一致，非目标对象和纹理保持",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "evidence_file": "work/research/fill_available/si_applied.json"
  },
  {
    "character": "c225",
    "name": "红莲：暗影",
    "column": "voice_ja",
    "label": "语音（日语）",
    "target_skin": "Longing Flower",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": "已换"
  },
  {
    "character": "c225",
    "name": "红莲：暗影",
    "column": "subtitle",
    "label": "字幕（日语）",
    "target_skin": "Longing Flower",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": {
      "rows": 8
    },
    "target_record": "字幕已指向皮肤键 8/8 行，日文文本齐全"
  },
  {
    "character": "c225",
    "name": "红莲：暗影",
    "column": "type",
    "label": "Type（替换分类）",
    "target_skin": "Longing Flower",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "T1 小于默认 / T2 大于默认",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "details": [
      {
        "项目": "攻击动画·瞄准",
        "Type": "T1 小于默认",
        "默认字节": 4306784,
        "付费字节": 4304032,
        "私有压缩槽容量": 1639942
      },
      {
        "项目": "攻击动画·掩体",
        "Type": "T1 小于默认 / S 共享",
        "默认字节": 4384528,
        "付费字节": 4373152,
        "私有压缩槽容量": 1735883
      },
      {
        "项目": "SD小人模型",
        "Type": "T2 大于默认 / S 共享",
        "默认字节": 497760,
        "付费字节": 932432,
        "私有压缩槽容量": 100476
      },
      {
        "项目": "SD小人动画",
        "Type": "T2 大于默认",
        "默认字节": 1201200,
        "付费字节": 3158096,
        "私有压缩槽容量": 866388
      },
      {
        "项目": "小头像",
        "Type": "T1 小于默认 / S 共享",
        "默认字节": 144128,
        "付费字节": 144112,
        "私有压缩槽容量": 65342
      },
      {
        "项目": "大头像",
        "Type": "T1 小于默认 / S 共享",
        "默认字节": 1069248,
        "付费字节": 1067824,
        "私有压缩槽容量": 120220
      },
      {
        "项目": "立绘素材",
        "Type": "立绘单项",
        "默认字节": 5256064,
        "付费字节": 4779472,
        "私有压缩槽容量": 1795937
      },
      {
        "项目": "立绘预制体",
        "Type": "立绘单项",
        "默认字节": 15072,
        "付费字节": 15072,
        "私有压缩槽容量": 3661
      }
    ]
  },
  {
    "character": "c262",
    "name": "莉芙拉利奥",
    "column": "skin",
    "label": "目标皮肤",
    "target_skin": "Dreaming Lake",
    "operation": "目标信息",
    "current_file": "不适用",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "不适用",
    "replacement_recorded": false
  },
  {
    "character": "c262",
    "name": "莉芙拉利奥",
    "column": "standing",
    "label": "立绘",
    "target_skin": "Dreaming Lake",
    "standing_state": "partial",
    "components": [
      {
        "character": "c262",
        "name": "莉芙拉利奥",
        "column": "standing/hd",
        "label": "立绘素材",
        "target_skin": "Dreaming Lake",
        "operation": "已写入并读回校验",
        "current_file": "文件与候选一致",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "待实机确认",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c262",
          "role": "standing/hd",
          "category": "4：新增对象，迁移器需扩展（仍需检查容量/共享）",
          "size_relation": "较大",
          "default_bundle_bytes": 5345424,
          "paid_bundle_bytes": 5633440,
          "private_unique_capacity_bytes": 1995769,
          "shared_unique_chunks": 15,
          "missing_positions": 0,
          "added_object_types": {
            "Material": 1
          },
          "constraints": [
            "跨包共享：保留共享片",
            "包内重复：同物理片内容必须一致",
            "新增对象：需支持新增和引用映射"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": true,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c262",
              "name": "莉芙拉利奥",
              "skin": "01",
              "role": "standing/hd",
              "runtime_verified": false,
              "status": "当前已与候选一致，无需重写",
              "pending_chunks": 0,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\candidates\\automatic\\20261029_224854_417883\\c262_01",
              "sha256": "25c4e36ce524c52c5d5ab45187c25bfaedf2ab2e72cd3ebca2bb8eae046ff3af",
              "complete_bundle_readback": true
            }
          },
          {
            "source": "work/research/restore_reported_missing.json",
            "record": {
              "character": "c262",
              "role": "standing/hd",
              "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c262_standing_hd_preserve_20261109_234858_922233.json",
              "readback": true,
              "runtime_verified": false
            }
          }
        ],
        "type": "T2 大于默认 / S 共享 / O 新增对象（缓存线索）",
        "expected_sha256": "5d7403b86c8b7551ab6eaf36783245f777490382fd0cccde53b8cf328cff47fc",
        "actual_sha256": "5d7403b86c8b7551ab6eaf36783245f777490382fd0cccde53b8cf328cff47fc",
        "target_record": {
          "character": "c262",
          "name": "莉芙拉利奥",
          "skin": "01",
          "role": "standing_hd",
          "group": "dp",
          "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c262/00_hd_5a98ac41404d1a062cc0ad7caef77d7e.bundle",
          "sha256": "5d7403b86c8b7551ab6eaf36783245f777490382fd0cccde53b8cf328cff47fc",
          "source": "work/research/external_roles/c262/standing_hd/sda_fix/applied.json",
          "runtime_status": "待实机确认",
          "runtime_verified": false,
          "actual_sha256": "5d7403b86c8b7551ab6eaf36783245f777490382fd0cccde53b8cf328cff47fc",
          "status": "文件与候选一致"
        },
        "replacement_active": true,
        "rollback_recorded": false,
        "runtime_feedback": null,
        "runtime_evidence": null,
        "next_step": null
      },
      {
        "character": "c262",
        "name": "莉芙拉利奥",
        "column": "standing/normal",
        "label": "立绘预制体",
        "target_skin": "Dreaming Lake",
        "operation": "普通立绘预制体与默认仅引用ID差异，画面由高清立绘包决定",
        "current_file": "随高清立绘",
        "content_check": "归一化对比：对象数量一致，差异仅在外部引用与父子ID",
        "method_validation": "同分类下不作为独立替换项；仅高清立绘包缺省时才会显得未换",
        "runtime": "实机失败（大厅卡住），已回退",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c262",
          "role": "standing/normal",
          "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
          "size_relation": "较大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15104,
          "private_unique_capacity_bytes": 3700,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c262",
              "name": "莉芙拉利奥",
              "skin": "01",
              "role": "standing/normal",
              "runtime_verified": false,
              "status": "当前已与候选一致，无需重写",
              "pending_chunks": 0,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c262_01",
              "sha256": "f8de035ece128f803a8b0d1434a6e54737be22688155a6d076d3e5992a4314d8",
              "complete_bundle_readback": true
            }
          },
          {
            "source": "work/research/preview_sd_20261101/applied.json",
            "record": {
              "character": "c262",
              "skin": "01",
              "role": "standing/normal",
              "encoding": "native",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c262_standing_normal_preserve_20261101_234027_646162.json",
              "complete_bundle_readback": true,
              "candidate_sha256": "f8de035ece128f803a8b0d1434a6e54737be22688155a6d076d3e5992a4314d8",
              "runtime_verified": false
            }
          },
          {
            "source": "work/research/restore_reported_missing.json",
            "record": {
              "character": "c262",
              "role": "standing/normal",
              "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c262_standing_normal_preserve_20261109_234903_907083.json",
              "readback": true,
              "runtime_verified": false
            }
          }
        ],
        "type": "T2 大于默认",
        "target_record": {
          "operation": "已回退到更新后的官方基线（大厅加载异常）",
          "sha256": "48524c6a4199a6cba10ad8b071ffb3ddbb9e57f5cf3f6d06327b9020cc071be7",
          "bundle_key": "spinestandingprefabgroup(hd)_assets_spine/standing/c262/00_normal_53519dd948738f5e3949f87aa9f48d24.bundle",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c262_standing_normal_ext_20261125_234053_160500.json",
          "runtime_verified": false,
          "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
          "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c262\\standing_normal\\nikke_helper_c262_01_standing_normal_e3b0c44298fc1c149afb.resS",
          "rollback_recorded": true
        },
        "replacement_active": false,
        "rollback_recorded": true,
        "runtime_feedback": "立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
        "runtime_evidence": null,
        "next_step": null,
        "evidence_file": "work/bundles/c262"
      }
    ],
    "complete_pairing": false,
    "replacement_recorded": true,
    "historical_operation_recorded": true,
    "operation": "已处理 1/2 项，立绘尚未全部配套",
    "current_file": "立绘素材：文件与候选一致；立绘预制体：随高清立绘",
    "runtime": "待配套",
    "runtime_feedback": "立绘预制体：立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
    "content_check": "素材、预制体和相互引用一起核对；两个包不一定都要改，但复用必须有兼容证据",
    "next_step": "按一项立绘任务处理素材与预制体，配套完成后统一验收",
    "pending_components": [
      "立绘预制体"
    ],
    "component_classifications": [
      {
        "role": "standing/hd",
        "label": "立绘素材",
        "classification": {
          "character": "c262",
          "role": "standing/hd",
          "category": "4：新增对象，迁移器需扩展（仍需检查容量/共享）",
          "size_relation": "较大",
          "default_bundle_bytes": 5345424,
          "paid_bundle_bytes": 5633440,
          "private_unique_capacity_bytes": 1995769,
          "shared_unique_chunks": 15,
          "missing_positions": 0,
          "added_object_types": {
            "Material": 1
          },
          "constraints": [
            "跨包共享：保留共享片",
            "包内重复：同物理片内容必须一致",
            "新增对象：需支持新增和引用映射"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      },
      {
        "role": "standing/normal",
        "label": "立绘预制体",
        "classification": {
          "character": "c262",
          "role": "standing/normal",
          "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
          "size_relation": "较大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15104,
          "private_unique_capacity_bytes": 3700,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      }
    ],
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c262",
          "name": "莉芙拉利奥",
          "skin": "01",
          "role": "standing/hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\candidates\\automatic\\20261029_224854_417883\\c262_01",
          "sha256": "25c4e36ce524c52c5d5ab45187c25bfaedf2ab2e72cd3ebca2bb8eae046ff3af",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/restore_reported_missing.json",
        "record": {
          "character": "c262",
          "role": "standing/hd",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c262_standing_hd_preserve_20261109_234858_922233.json",
          "readback": true,
          "runtime_verified": false
        }
      },
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c262",
          "name": "莉芙拉利奥",
          "skin": "01",
          "role": "standing/normal",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c262_01",
          "sha256": "f8de035ece128f803a8b0d1434a6e54737be22688155a6d076d3e5992a4314d8",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c262",
          "skin": "01",
          "role": "standing/normal",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c262_standing_normal_preserve_20261101_234027_646162.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "f8de035ece128f803a8b0d1434a6e54737be22688155a6d076d3e5992a4314d8",
          "runtime_verified": false
        }
      },
      {
        "source": "work/research/restore_reported_missing.json",
        "record": {
          "character": "c262",
          "role": "standing/normal",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c262_standing_normal_preserve_20261109_234903_907083.json",
          "readback": true,
          "runtime_verified": false
        }
      }
    ]
  },
  {
    "character": "c262",
    "name": "莉芙拉利奥",
    "column": "standing/action",
    "label": "立绘动作",
    "target_skin": "Dreaming Lake",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "action_inventory": {
      "默认独立动作包": [],
      "目标独立动作包": [],
      "目标独立演出包": [
        "spinestandingprefabgroup(hd)_assets_spine/standing/c262/01_decadent_99211594e046d31deb5fe54c29cdd094.bundle"
      ]
    },
    "action_mode": "unpaired_effect",
    "not_replaced_reason": "独立动作或演出包的默认/付费入口不对称，尚未完成配套迁移",
    "blocked_reason": "独立动作或演出尚未投放",
    "next_step": "对独立动作、背景、Timeline和粒子配置分别分类，核对共享关系后再迁移"
  },
  {
    "character": "c262",
    "name": "莉芙拉利奥",
    "column": "combat/aim_hd",
    "label": "攻击动画·瞄准",
    "target_skin": "Dreaming Lake",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c262",
      "role": "combat/aim_hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 4368224,
      "paid_bundle_bytes": 4427408,
      "private_unique_capacity_bytes": 1777029,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c262",
          "name": "莉芙拉利奥",
          "skin": "01",
          "role": "combat/aim_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 42,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c262_aim_candidate",
          "sha256": "5b6d7a815e880a8e0310e22b7fa6b863a863c1fe02d90ef31abea9a8cbe122a8",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c262_combat_aim_hd_preserve_20261110_225934_021713.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c262_combat_aim_hd_preserve_20261031_003635_921167.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c262_combat_aim_hd_preserve_20261110_225934_021713.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c262_combat_aim_hd_preserve_20261201_205321_755310.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "5b37ce661510ae6411e4c2efea9efc287b0cea41e201f5f0025964b13ba548fa",
    "actual_sha256": "5b37ce661510ae6411e4c2efea9efc287b0cea41e201f5f0025964b13ba548fa",
    "target_record": {
      "character": "c262",
      "name": "莉芙拉利奥",
      "skin": "01",
      "role": "combat_aim_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c262/00/aim_hd_6b931e6571bd73bd4fdd98a3d65699f6.bundle",
      "sha256": "5b37ce661510ae6411e4c2efea9efc287b0cea41e201f5f0025964b13ba548fa",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "5b37ce661510ae6411e4c2efea9efc287b0cea41e201f5f0025964b13ba548fa",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim、cover；未覆盖 aim-shooting: 目标配置最长排版仍超出默认长度，不能等长替换",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c262",
    "name": "莉芙拉利奥",
    "column": "combat/cover_hd",
    "label": "攻击动画·掩体",
    "target_skin": "Dreaming Lake",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c262",
      "role": "combat/cover_hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较大",
      "default_bundle_bytes": 4492480,
      "paid_bundle_bytes": 4575632,
      "private_unique_capacity_bytes": 2255547,
      "shared_unique_chunks": 1,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c262",
          "name": "莉芙拉利奥",
          "skin": "01",
          "role": "combat/cover_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 41,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c262_cover_candidate",
          "sha256": "b898d921ed1ec283e3da88cf68ba972ec87b80bb3935285dc4407f4810a26233",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c262_combat_cover_hd_preserve_20261110_225936_086966.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c262_combat_cover_hd_preserve_20261031_003642_493557.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c262_combat_cover_hd_preserve_20261110_225936_086966.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c262_combat_cover_hd_preserve_20261201_205325_075781.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认 / S 共享",
    "expected_sha256": "406c355ac40742fc7bc842fb171b4045c20bd60feb4506c5d6bc18b502b761c8",
    "actual_sha256": "406c355ac40742fc7bc842fb171b4045c20bd60feb4506c5d6bc18b502b761c8",
    "target_record": {
      "character": "c262",
      "name": "莉芙拉利奥",
      "skin": "01",
      "role": "combat_cover_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c262/00/cover_hd_552eefd2e486fc608995ae8146ba4f08.bundle",
      "sha256": "406c355ac40742fc7bc842fb171b4045c20bd60feb4506c5d6bc18b502b761c8",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "406c355ac40742fc7bc842fb171b4045c20bd60feb4506c5d6bc18b502b761c8",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim、cover；未覆盖 aim-shooting: 目标配置最长排版仍超出默认长度，不能等长替换",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c262",
    "name": "莉芙拉利奥",
    "column": "burst",
    "label": "大招动画",
    "target_skin": "Dreaming Lake",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "not_replaced_reason": "尚未建立大招动画迁移路径",
    "next_step": "定位大招资源及入口，按大小、共享、格式及结构分类后构建",
    "blocked_reason": "尚未建立大招动画迁移路径"
  },
  {
    "character": "c262",
    "name": "莉芙拉利奥",
    "column": "sd-character",
    "label": "SD小人模型",
    "target_skin": "Dreaming Lake",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "实机失败（小人不动），已回退",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c262",
      "role": "sd-character",
      "category": "4：新增对象，迁移器需扩展（仍需检查容量/共享）",
      "size_relation": "较大",
      "default_bundle_bytes": 835248,
      "paid_bundle_bytes": 1183328,
      "private_unique_capacity_bytes": 605103,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {
        "Transform": 145,
        "GameObject": 145,
        "SkinnedMeshRenderer": 3,
        "Mesh": 3,
        "Texture2D": 1,
        "Material": 1
      },
      "constraints": [
        "新增对象：需支持新增和引用映射"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "blocked_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "not_replaced_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "next_step": null,
    "type": "T2 大于默认 / O 新增对象（缓存线索）",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "617d65558a59bb4c4056c289e2a8d6273d60576fff1fc4baedfb477a2fc3b68c",
      "bundle_key": "sdcharacters_assets_c262_00_var_56defb81f23463861d4f6ccac6f103b4.bundle",
      "external_stream": "E:\\game\\nikke\\NIKKE\\game\\NIKKE_Data\\nikke_helper_c262_01_sdm_4aae30143b9ebec14508.resS",
      "external_sha256": "4aae30143b9ebec14508628076bcac6953e86900d44ca8e44569fd3b794394d5",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c262_sd_model_external_20261116_221904_435047.json",
      "source": "work/research/sd_model_external/c262_01/layout/applied.json",
      "runtime_verified": false,
      "note": "仅模型；SD动画未替换（容量不足），动作仍为默认",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "只换模型不换动画会导致小人完全不动，模型与动画必须成套替换",
    "runtime_evidence": null
  },
  {
    "character": "c262",
    "name": "莉芙拉利奥",
    "column": "sd-animations",
    "label": "SD小人动画",
    "target_skin": "Dreaming Lake",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c262",
      "role": "sd-animations",
      "category": "4：新增对象，迁移器需扩展（仍需检查容量/共享）",
      "size_relation": "较大",
      "default_bundle_bytes": 1280208,
      "paid_bundle_bytes": 4910144,
      "private_unique_capacity_bytes": 831482,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {
        "AnimationClip": 7
      },
      "constraints": [
        "新增对象：需支持新增和引用映射"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认 / O 新增对象（缓存线索）",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c262",
    "name": "莉芙拉利奥",
    "column": "icon-mini/hd",
    "label": "小头像",
    "target_skin": "Dreaming Lake",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c262",
      "role": "icon-mini/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 143568,
      "paid_bundle_bytes": 144960,
      "private_unique_capacity_bytes": 119953,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c262",
          "name": "莉芙拉利奥",
          "skin": "01",
          "role": "icon-mini/hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c262_01",
          "sha256": "8277216eaf65e85cc712cc1d7acfecfd8ccaf777e63dc60349fc3d1dedc73844",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c262",
          "skin": "01",
          "role": "icon-mini/hd",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c262_icon-mini_hd_preserve_20261101_234023_659939.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "8277216eaf65e85cc712cc1d7acfecfd8ccaf777e63dc60349fc3d1dedc73844",
          "runtime_verified": false
        }
      },
      {
        "source": "work/research/restore_reported_missing.json",
        "record": {
          "character": "c262",
          "role": "icon-mini/hd",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c262_icon-mini_hd_preserve_20261109_234900_957496.json",
          "readback": true,
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c262_icon-mini_hd_preserve_20261101_234023_659939.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c262_icon-mini_hd_preserve_20261109_234900_957496.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "07a04bc735bdc352a7dd4df6e95795f3155edf2165469bf03e5ac50856c949c5",
    "actual_sha256": "07a04bc735bdc352a7dd4df6e95795f3155edf2165469bf03e5ac50856c949c5",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "07a04bc735bdc352a7dd4df6e95795f3155edf2165469bf03e5ac50856c949c5",
      "bundle_key": "icons-char-mi(hd)_assets_mi_c262_00_s_9c5959a9d9bceb71f18aad8b31c699ed.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c262_icon_mini_hd_ext_20261125_224224_502830.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c262\\icon-mini_hd\\nikke_helper_c262_01_icon-mini_hd_8225127ae9e35f014a2d.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c262",
    "name": "莉芙拉利奥",
    "column": "icon-full/hd",
    "label": "大头像",
    "target_skin": "Dreaming Lake",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c262",
      "role": "icon-full/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1064080,
      "paid_bundle_bytes": 1072416,
      "private_unique_capacity_bytes": 440543,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c262",
          "name": "莉芙拉利奥",
          "skin": "01",
          "role": "icon-full/hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c262_01",
          "sha256": "cd011b4d65a154a1ae230502a65dc99a215bdc69030a0c8314e01c8377a71f94",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c262",
          "skin": "01",
          "role": "icon-full/hd",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c262_icon-full_hd_preserve_20261101_234025_803469.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "cd011b4d65a154a1ae230502a65dc99a215bdc69030a0c8314e01c8377a71f94",
          "runtime_verified": false
        }
      },
      {
        "source": "work/research/restore_reported_missing.json",
        "record": {
          "character": "c262",
          "role": "icon-full/hd",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c262_icon-full_hd_preserve_20261109_234902_422463.json",
          "readback": true,
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c262_icon-full_hd_preserve_20261101_234025_803469.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c262_icon-full_hd_preserve_20261109_234902_422463.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "0e046eb8285c439362f14f4a80e4c9b870749a3751aa2b8e52dd8bf8d96078ca",
    "actual_sha256": "0e046eb8285c439362f14f4a80e4c9b870749a3751aa2b8e52dd8bf8d96078ca",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "0e046eb8285c439362f14f4a80e4c9b870749a3751aa2b8e52dd8bf8d96078ca",
      "bundle_key": "icons-char-full(hd)_assets_c262_00_f28c204fb9f96ae90cff12416b93609e.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c262_icon_full_hd_ext_20261125_225624_408944.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c262\\icon-full_hd\\nikke_helper_c262_01_icon-full_hd_b9f803090a4eee92915f.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c262",
    "name": "莉芙拉利奥",
    "column": "si",
    "label": "编队SI头像",
    "target_skin": "Dreaming Lake",
    "operation": "已投放并整包读回",
    "current_file": "投放时读回一致",
    "content_check": "Sprite像素与付费源一致，非目标对象和纹理保持",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "evidence_file": "work/research/fill_available/si_applied.json"
  },
  {
    "character": "c262",
    "name": "莉芙拉利奥",
    "column": "voice_ja",
    "label": "语音（日语）",
    "target_skin": "Dreaming Lake",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": "已换"
  },
  {
    "character": "c262",
    "name": "莉芙拉利奥",
    "column": "subtitle",
    "label": "字幕（日语）",
    "target_skin": "Dreaming Lake",
    "operation": "8条字幕键已退回原版作对照",
    "current_file": "原版字幕键",
    "content_check": "不能再用付费音频SHA一致证明字幕正确",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "blocked_reason": "付费声音与实际字幕仍不一致，未解决",
    "historical_record": {
      "rows": 8
    },
    "not_replaced_reason": "保留默认键 8 行：没有对应的付费日文文本",
    "target_record": "字幕已指向皮肤键 8/8 行，日文文本齐全",
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c262",
    "name": "莉芙拉利奥",
    "column": "type",
    "label": "Type（替换分类）",
    "target_skin": "Dreaming Lake",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "T2 大于默认",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "details": [
      {
        "项目": "攻击动画·瞄准",
        "Type": "T2 大于默认",
        "默认字节": 4368224,
        "付费字节": 4427408,
        "私有压缩槽容量": 1777029
      },
      {
        "项目": "攻击动画·掩体",
        "Type": "T2 大于默认 / S 共享",
        "默认字节": 4492480,
        "付费字节": 4575632,
        "私有压缩槽容量": 2255547
      },
      {
        "项目": "SD小人模型",
        "Type": "T2 大于默认 / O 新增对象（缓存线索）",
        "默认字节": 835248,
        "付费字节": 1183328,
        "私有压缩槽容量": 605103
      },
      {
        "项目": "SD小人动画",
        "Type": "T2 大于默认 / O 新增对象（缓存线索）",
        "默认字节": 1280208,
        "付费字节": 4910144,
        "私有压缩槽容量": 831482
      },
      {
        "项目": "小头像",
        "Type": "T2 大于默认",
        "默认字节": 143568,
        "付费字节": 144960,
        "私有压缩槽容量": 119953
      },
      {
        "项目": "大头像",
        "Type": "T2 大于默认",
        "默认字节": 1064080,
        "付费字节": 1072416,
        "私有压缩槽容量": 440543
      },
      {
        "项目": "立绘素材",
        "Type": "立绘单项",
        "默认字节": 5345424,
        "付费字节": 5633440,
        "私有压缩槽容量": 1995769
      },
      {
        "项目": "立绘预制体",
        "Type": "立绘单项",
        "默认字节": 15072,
        "付费字节": 15104,
        "私有压缩槽容量": 3700
      }
    ]
  },
  {
    "character": "c321",
    "name": "玛律恰那",
    "column": "skin",
    "label": "目标皮肤",
    "target_skin": "School Days",
    "operation": "目标信息",
    "current_file": "不适用",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "不适用",
    "replacement_recorded": false
  },
  {
    "character": "c321",
    "name": "玛律恰那",
    "column": "standing",
    "label": "立绘",
    "target_skin": "School Days",
    "standing_state": "partial",
    "components": [
      {
        "character": "c321",
        "name": "玛律恰那",
        "column": "standing/hd",
        "label": "立绘素材",
        "target_skin": "School Days",
        "operation": "已写入并读回校验",
        "current_file": "文件与候选一致",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "待实机确认",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c321",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较小",
          "default_bundle_bytes": 5473328,
          "paid_bundle_bytes": 4864784,
          "private_unique_capacity_bytes": 2589091,
          "shared_unique_chunks": 10,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": true,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c321",
              "name": "玛律恰那",
              "skin": "01",
              "role": "standing/hd",
              "runtime_verified": false,
              "status": "本轮已写入并读回",
              "pending_chunks": 55,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\candidates\\automatic\\20261029_224854_417883\\c321_01",
              "sha256": "cb162ccdb19e98d36cc3c061e0eba474a8fa11d383a7c1584bcdd0942801bc24",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c321_standing_hd_preserve_20261110_225938_383777.json",
              "complete_bundle_readback": true
            }
          }
        ],
        "type": "T1 小于默认 / S 共享",
        "expected_sha256": "ce348e4b77bcd08699d1b88121e1c340bc04f0ded0b1e7b78f60429a79b5fae0",
        "actual_sha256": "ce348e4b77bcd08699d1b88121e1c340bc04f0ded0b1e7b78f60429a79b5fae0",
        "target_record": {
          "character": "c321",
          "name": "玛律恰那",
          "skin": "01",
          "role": "standing_hd",
          "group": "dp",
          "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c321/00_hd_c9ddc9950a58adc8bb3576e3d3fbb031.bundle",
          "sha256": "ce348e4b77bcd08699d1b88121e1c340bc04f0ded0b1e7b78f60429a79b5fae0",
          "source": "work/research/external_roles/c321/standing_hd/sda_fix/applied.json",
          "runtime_status": "待实机确认",
          "runtime_verified": false,
          "actual_sha256": "ce348e4b77bcd08699d1b88121e1c340bc04f0ded0b1e7b78f60429a79b5fae0",
          "status": "文件与候选一致"
        },
        "replacement_active": true,
        "rollback_recorded": false,
        "runtime_feedback": null,
        "runtime_evidence": null,
        "next_step": null
      },
      {
        "character": "c321",
        "name": "玛律恰那",
        "column": "standing/normal",
        "label": "立绘预制体",
        "target_skin": "School Days",
        "operation": "已回退到更新后的官方基线（大厅加载异常）",
        "current_file": "未覆盖当前检查",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "实机失败（大厅卡住），已回退",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c321",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3697,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c321",
              "name": "玛律恰那",
              "skin": "01",
              "role": "standing/normal",
              "runtime_verified": false,
              "status": "本轮已写入并读回",
              "pending_chunks": 1,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c321_01",
              "sha256": "8ef2d3769ca8b590b47042d92a434f0a56f36125eea84d09da2983c0e41fb71e",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c321_standing_normal_preserve_20261110_225940_067004.json",
              "complete_bundle_readback": true
            }
          },
          {
            "source": "work/research/preview_sd_20261101/applied.json",
            "record": {
              "character": "c321",
              "skin": "01",
              "role": "standing/normal",
              "encoding": "native",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c321_standing_normal_preserve_20261101_234033_691376.json",
              "complete_bundle_readback": true,
              "candidate_sha256": "8ef2d3769ca8b590b47042d92a434f0a56f36125eea84d09da2983c0e41fb71e",
              "runtime_verified": false
            }
          }
        ],
        "type": "T1 等于默认",
        "target_record": {
          "operation": "已回退到更新后的官方基线（大厅加载异常）",
          "sha256": "4679c8a63226068fed27bf829d3e5ef90c12a242f865e1e9354f190dc9860cf4",
          "bundle_key": "spinestandingprefabgroup(hd)_assets_spine/standing/c321/00_normal_81497cf47e0937cbb58af4830c07f8fe.bundle",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c321_standing_normal_ext_20261125_234448_219456.json",
          "runtime_verified": false,
          "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
          "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c321\\standing_normal\\nikke_helper_c321_01_standing_normal_e3b0c44298fc1c149afb.resS",
          "rollback_recorded": true
        },
        "replacement_active": false,
        "rollback_recorded": true,
        "runtime_feedback": "立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
        "runtime_evidence": null,
        "next_step": null
      }
    ],
    "complete_pairing": false,
    "replacement_recorded": true,
    "historical_operation_recorded": true,
    "operation": "已处理 1/2 项，立绘尚未全部配套",
    "current_file": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查",
    "runtime": "待配套",
    "runtime_feedback": "立绘预制体：立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
    "content_check": "素材、预制体和相互引用一起核对；两个包不一定都要改，但复用必须有兼容证据",
    "next_step": "按一项立绘任务处理素材与预制体，配套完成后统一验收",
    "pending_components": [
      "立绘预制体"
    ],
    "component_classifications": [
      {
        "role": "standing/hd",
        "label": "立绘素材",
        "classification": {
          "character": "c321",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较小",
          "default_bundle_bytes": 5473328,
          "paid_bundle_bytes": 4864784,
          "private_unique_capacity_bytes": 2589091,
          "shared_unique_chunks": 10,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      },
      {
        "role": "standing/normal",
        "label": "立绘预制体",
        "classification": {
          "character": "c321",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3697,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      }
    ],
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c321",
          "name": "玛律恰那",
          "skin": "01",
          "role": "standing/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 55,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\candidates\\automatic\\20261029_224854_417883\\c321_01",
          "sha256": "cb162ccdb19e98d36cc3c061e0eba474a8fa11d383a7c1584bcdd0942801bc24",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c321_standing_hd_preserve_20261110_225938_383777.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c321",
          "name": "玛律恰那",
          "skin": "01",
          "role": "standing/normal",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 1,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c321_01",
          "sha256": "8ef2d3769ca8b590b47042d92a434f0a56f36125eea84d09da2983c0e41fb71e",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c321_standing_normal_preserve_20261110_225940_067004.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c321",
          "skin": "01",
          "role": "standing/normal",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c321_standing_normal_preserve_20261101_234033_691376.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "8ef2d3769ca8b590b47042d92a434f0a56f36125eea84d09da2983c0e41fb71e",
          "runtime_verified": false
        }
      }
    ]
  },
  {
    "character": "c321",
    "name": "玛律恰那",
    "column": "standing/action",
    "label": "立绘动作",
    "target_skin": "School Days",
    "operation": "没有独立动作包，动作随立绘骨架及普通立绘控制器",
    "current_file": "随立绘资源",
    "content_check": "关联项目的投放与检查分别记录，不另行判定动作成功",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "action_inventory": {
      "默认独立动作包": [],
      "目标独立动作包": [],
      "目标独立演出包": []
    },
    "action_mode": "embedded",
    "linked_roles": [
      "standing"
    ],
    "related_resources": [
      {
        "项目": "立绘",
        "操作": "已处理 1/2 项，立绘尚未全部配套",
        "当前检查": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查"
      }
    ]
  },
  {
    "character": "c321",
    "name": "玛律恰那",
    "column": "combat/aim_hd",
    "label": "攻击动画·瞄准",
    "target_skin": "School Days",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c321",
      "role": "combat/aim_hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 4343056,
      "paid_bundle_bytes": 4350336,
      "private_unique_capacity_bytes": 2063979,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c321",
          "name": "玛律恰那",
          "skin": "01",
          "role": "combat/aim_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 38,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c321_aim_candidate_01",
          "sha256": "4c08cbda62676e5e82d6b54c833870eb7d11e6c193e11dea794493b299ea0c77",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c321_combat_aim_hd_preserve_20261110_225941_586786.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c321_combat_aim_hd_preserve_20261103_224717_651909.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c321_combat_aim_hd_preserve_20261110_225941_586786.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c321_combat_aim_hd_preserve_20261201_220600_105188.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": {
      "installed_skin": "01",
      "aim_hd": "written_readback_verified",
      "cover_hd": "written_readback_verified",
      "runtime_verified": false
    },
    "type": "T2 大于默认",
    "expected_sha256": "346f34137a9f7eda95355a4badb437234231db3ab0ebf3979eea8d88dee2b936",
    "actual_sha256": "346f34137a9f7eda95355a4badb437234231db3ab0ebf3979eea8d88dee2b936",
    "target_record": {
      "character": "c321",
      "name": "玛律恰那",
      "skin": "01",
      "role": "combat_aim_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c321/00/aim_hd_f329288ad2081c1427da0917027aee12.bundle",
      "sha256": "346f34137a9f7eda95355a4badb437234231db3ab0ebf3979eea8d88dee2b936",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "346f34137a9f7eda95355a4badb437234231db3ab0ebf3979eea8d88dee2b936",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：cover(合并)",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c321",
    "name": "玛律恰那",
    "column": "combat/cover_hd",
    "label": "攻击动画·掩体",
    "target_skin": "School Days",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c321",
      "role": "combat/cover_hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较小",
      "default_bundle_bytes": 4410416,
      "paid_bundle_bytes": 4406464,
      "private_unique_capacity_bytes": 2272304,
      "shared_unique_chunks": 1,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c321",
          "name": "玛律恰那",
          "skin": "01",
          "role": "combat/cover_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 54,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c321_cover_candidate_01",
          "sha256": "99942168cd40a5c14b1a5dcbe9af1d7539954c22ac7bc8077ae269726f89ee8b",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c321_combat_cover_hd_preserve_20261110_225943_733975.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c321_combat_cover_hd_preserve_20261103_224725_305889.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c321_combat_cover_hd_preserve_20261110_225943_733975.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c321_combat_cover_hd_preserve_20261201_220603_407616.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": {
      "installed_skin": "01",
      "aim_hd": "written_readback_verified",
      "cover_hd": "written_readback_verified",
      "runtime_verified": false
    },
    "type": "T1 小于默认 / S 共享",
    "expected_sha256": "131d91345d024acb63c0bf264480f683b50b078303e4521589e8957d30d6e15e",
    "actual_sha256": "131d91345d024acb63c0bf264480f683b50b078303e4521589e8957d30d6e15e",
    "target_record": {
      "character": "c321",
      "name": "玛律恰那",
      "skin": "01",
      "role": "combat_cover_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c321/00/cover_hd_741eed446fab3b282288a7ac4a7fd875.bundle",
      "sha256": "131d91345d024acb63c0bf264480f683b50b078303e4521589e8957d30d6e15e",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "131d91345d024acb63c0bf264480f683b50b078303e4521589e8957d30d6e15e",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：cover(合并)",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c321",
    "name": "玛律恰那",
    "column": "burst",
    "label": "大招动画",
    "target_skin": "School Days",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "not_replaced_reason": "尚未建立大招动画迁移路径",
    "next_step": "定位大招资源及入口，按大小、共享、格式及结构分类后构建",
    "blocked_reason": "尚未建立大招动画迁移路径"
  },
  {
    "character": "c321",
    "name": "玛律恰那",
    "column": "sd-character",
    "label": "SD小人模型",
    "target_skin": "School Days",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c321",
      "role": "sd-character",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 503856,
      "paid_bundle_bytes": 768512,
      "private_unique_capacity_bytes": 341623,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c321",
    "name": "玛律恰那",
    "column": "sd-animations",
    "label": "SD小人动画",
    "target_skin": "School Days",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c321",
      "role": "sd-animations",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1100416,
      "paid_bundle_bytes": 1562416,
      "private_unique_capacity_bytes": 717432,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c321",
    "name": "玛律恰那",
    "column": "icon-mini/hd",
    "label": "小头像",
    "target_skin": "School Days",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c321",
      "role": "icon-mini/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 143440,
      "paid_bundle_bytes": 143760,
      "private_unique_capacity_bytes": 103919,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c321",
          "name": "玛律恰那",
          "skin": "01",
          "role": "icon-mini/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 3,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c321_01",
          "sha256": "5a04aff1abf591fe9c9c13a667c64aef673527103c1c7160eec3edc9400079e5",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c321_icon-mini_hd_preserve_20261110_225945_622558.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c321",
          "skin": "01",
          "role": "icon-mini/hd",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c321_icon-mini_hd_preserve_20261101_234029_713726.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "5a04aff1abf591fe9c9c13a667c64aef673527103c1c7160eec3edc9400079e5",
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c321_icon-mini_hd_preserve_20261101_234029_713726.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c321_icon-mini_hd_preserve_20261110_225945_622558.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "b4125ee9ee6fee78ef5971a571a6f1dfd6448bb27ffe34862243c4a50c902768",
    "actual_sha256": "b4125ee9ee6fee78ef5971a571a6f1dfd6448bb27ffe34862243c4a50c902768",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "b4125ee9ee6fee78ef5971a571a6f1dfd6448bb27ffe34862243c4a50c902768",
      "bundle_key": "icons-char-mi(hd)_assets_mi_c321_00_s_3d013ce9dbad3658f408dd885234c591.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c321_icon_mini_hd_ext_20261125_224416_279193.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c321\\icon-mini_hd\\nikke_helper_c321_01_icon-mini_hd_e4fefa348eb7fc6d75a4.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c321",
    "name": "玛律恰那",
    "column": "icon-full/hd",
    "label": "大头像",
    "target_skin": "School Days",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c321",
      "role": "icon-full/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1062064,
      "paid_bundle_bytes": 1067984,
      "private_unique_capacity_bytes": 224491,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c321",
          "name": "玛律恰那",
          "skin": "01",
          "role": "icon-full/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 5,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c321_01",
          "sha256": "778adfa649b0f7e980da58beb52ff5dba51ac113cb24149fb32b5c55914001f5",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c321_icon-full_hd_preserve_20261110_225946_744258.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c321",
          "skin": "01",
          "role": "icon-full/hd",
          "encoding": "dxt5",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c321_icon-full_hd_preserve_20261101_234031_733058.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "778adfa649b0f7e980da58beb52ff5dba51ac113cb24149fb32b5c55914001f5",
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c321_icon-full_hd_preserve_20261101_234031_733058.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c321_icon-full_hd_preserve_20261110_225946_744258.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "111886d815b4a063047fc1f8ee4353db56f8d80c707b1bb06087cf40c7748757",
    "actual_sha256": "111886d815b4a063047fc1f8ee4353db56f8d80c707b1bb06087cf40c7748757",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "d7b3e6f78b1698324b87274656d3045fd89d9877a840c55725008347ceb4d151",
      "bundle_key": "icons-char-full(hd)_assets_c321_00_c6cec2ebfbd317eb216587b90cf89795.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c321_icon_full_hd_ext_20261125_225708_834478.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c321\\icon-full_hd\\nikke_helper_c321_01_icon-full_hd_89c81b14ad1c5224a18e.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c321",
    "name": "玛律恰那",
    "column": "si",
    "label": "编队SI头像",
    "target_skin": "School Days",
    "operation": "已投放并整包读回",
    "current_file": "投放时读回一致",
    "content_check": "Sprite像素与付费源一致，非目标对象和纹理保持",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "evidence_file": "work/research/fill_available/si_applied.json"
  },
  {
    "character": "c321",
    "name": "玛律恰那",
    "column": "voice_ja",
    "label": "语音（日语）",
    "target_skin": "School Days",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": "已换"
  },
  {
    "character": "c321",
    "name": "玛律恰那",
    "column": "subtitle",
    "label": "字幕（日语）",
    "target_skin": "School Days",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": {
      "rows": 8
    },
    "target_record": "字幕已指向皮肤键 8/8 行，日文文本齐全"
  },
  {
    "character": "c321",
    "name": "玛律恰那",
    "column": "type",
    "label": "Type（替换分类）",
    "target_skin": "School Days",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "T1 小于默认 / T2 大于默认",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "details": [
      {
        "项目": "攻击动画·瞄准",
        "Type": "T2 大于默认",
        "默认字节": 4343056,
        "付费字节": 4350336,
        "私有压缩槽容量": 2063979
      },
      {
        "项目": "攻击动画·掩体",
        "Type": "T1 小于默认 / S 共享",
        "默认字节": 4410416,
        "付费字节": 4406464,
        "私有压缩槽容量": 2272304
      },
      {
        "项目": "SD小人模型",
        "Type": "T2 大于默认",
        "默认字节": 503856,
        "付费字节": 768512,
        "私有压缩槽容量": 341623
      },
      {
        "项目": "SD小人动画",
        "Type": "T2 大于默认",
        "默认字节": 1100416,
        "付费字节": 1562416,
        "私有压缩槽容量": 717432
      },
      {
        "项目": "小头像",
        "Type": "T2 大于默认",
        "默认字节": 143440,
        "付费字节": 143760,
        "私有压缩槽容量": 103919
      },
      {
        "项目": "大头像",
        "Type": "T2 大于默认",
        "默认字节": 1062064,
        "付费字节": 1067984,
        "私有压缩槽容量": 224491
      },
      {
        "项目": "立绘素材",
        "Type": "立绘单项",
        "默认字节": 5473328,
        "付费字节": 4864784,
        "私有压缩槽容量": 2589091
      },
      {
        "项目": "立绘预制体",
        "Type": "立绘单项",
        "默认字节": 15072,
        "付费字节": 15072,
        "私有压缩槽容量": 3697
      }
    ]
  },
  {
    "character": "c330",
    "name": "皇冠",
    "column": "skin",
    "label": "目标皮肤",
    "target_skin": "Naked King",
    "operation": "目标信息",
    "current_file": "不适用",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "不适用",
    "replacement_recorded": false
  },
  {
    "character": "c330",
    "name": "皇冠",
    "column": "standing",
    "label": "立绘",
    "target_skin": "Naked King",
    "standing_state": "partial",
    "components": [
      {
        "character": "c330",
        "name": "皇冠",
        "column": "standing/hd",
        "label": "立绘素材",
        "target_skin": "Naked King",
        "operation": "已写入并读回校验",
        "current_file": "文件与候选一致",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "实机确认通过",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c330",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 5208272,
          "paid_bundle_bytes": 5628448,
          "private_unique_capacity_bytes": 1720799,
          "shared_unique_chunks": 7,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片",
            "包内重复：同物理片内容必须一致"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": true,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c330",
              "name": "皇冠",
              "skin": "01",
              "role": "standing/hd",
              "runtime_verified": false,
              "status": "当前已与候选一致，无需重写",
              "pending_chunks": 0,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\candidates\\automatic\\20261029_224854_417883\\c330_01",
              "sha256": "f8bb4695a1e49e98421dc744be57f58b62e9242e4241fb9a6b2dc7aa957056df",
              "complete_bundle_readback": true
            }
          },
          {
            "source": "work/research/restore_reported_missing.json",
            "record": {
              "character": "c330",
              "role": "standing/hd",
              "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c330_standing_hd_preserve_20261109_234905_842043.json",
              "readback": true,
              "runtime_verified": false
            }
          }
        ],
        "type": "T2 大于默认 / S 共享",
        "expected_sha256": "62dad5921750a274c8b8c2cd789a2f1bc51285831eb0ca19913266fe30b4b091",
        "actual_sha256": "62dad5921750a274c8b8c2cd789a2f1bc51285831eb0ca19913266fe30b4b091",
        "target_record": {
          "character": "c330",
          "name": "皇冠",
          "skin": "01",
          "role": "standing_hd",
          "group": "dp",
          "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c330/00_hd_85c2521c03d35b576ff8d7a46119ff15.bundle",
          "sha256": "62dad5921750a274c8b8c2cd789a2f1bc51285831eb0ca19913266fe30b4b091",
          "source": "work/research/c330_paid_standing/layout/applied.json",
          "runtime_status": "待实机确认",
          "runtime_verified": false,
          "actual_sha256": "62dad5921750a274c8b8c2cd789a2f1bc51285831eb0ca19913266fe30b4b091",
          "status": "文件与候选一致"
        },
        "replacement_active": true,
        "rollback_recorded": false,
        "runtime_feedback": "我看ok了",
        "runtime_evidence": null,
        "next_step": null
      },
      {
        "character": "c330",
        "name": "皇冠",
        "column": "standing/normal",
        "label": "立绘预制体",
        "target_skin": "Naked King",
        "operation": "已回退到更新后的官方基线（大厅加载异常）",
        "current_file": "未覆盖当前检查",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "实机失败（大厅卡住），已回退",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c330",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3684,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c330",
              "name": "皇冠",
              "skin": "01",
              "role": "standing/normal",
              "runtime_verified": false,
              "status": "当前已与候选一致，无需重写",
              "pending_chunks": 0,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c330_01",
              "sha256": "6be598f77991e8288766ff232d23778b262bfd17d35c515682910cfb02df29b3",
              "complete_bundle_readback": true
            }
          },
          {
            "source": "work/research/preview_sd_20261101/applied.json",
            "record": {
              "character": "c330",
              "skin": "01",
              "role": "standing/normal",
              "encoding": "native",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c330_standing_normal_preserve_20261101_234039_528461.json",
              "complete_bundle_readback": true,
              "candidate_sha256": "6be598f77991e8288766ff232d23778b262bfd17d35c515682910cfb02df29b3",
              "runtime_verified": false
            }
          },
          {
            "source": "work/research/restore_reported_missing.json",
            "record": {
              "character": "c330",
              "role": "standing/normal",
              "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c330_standing_normal_preserve_20261109_234910_723908.json",
              "readback": true,
              "runtime_verified": false
            }
          }
        ],
        "type": "T1 等于默认",
        "target_record": {
          "operation": "已回退到更新后的官方基线（大厅加载异常）",
          "sha256": "9e5857b993d70bc951e3d71421e4506d655e599e77826e5a83d4f73d052291ca",
          "bundle_key": "spinestandingprefabgroup(hd)_assets_spine/standing/c330/00_normal_82b78ef10d8ada720dd3dd1aa9b6d914.bundle",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c330_standing_normal_ext_20261125_233910_606582.json",
          "runtime_verified": false,
          "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
          "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c330\\standing_normal\\nikke_helper_c330_01_standing_normal_e3b0c44298fc1c149afb.resS",
          "rollback_recorded": true
        },
        "replacement_active": false,
        "rollback_recorded": true,
        "runtime_feedback": "立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
        "runtime_evidence": null,
        "next_step": null
      }
    ],
    "complete_pairing": false,
    "replacement_recorded": true,
    "historical_operation_recorded": true,
    "operation": "已处理 1/2 项，立绘尚未全部配套",
    "current_file": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查",
    "runtime": "待配套",
    "runtime_feedback": "立绘素材：我看ok了；立绘预制体：立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
    "content_check": "素材、预制体和相互引用一起核对；两个包不一定都要改，但复用必须有兼容证据",
    "next_step": "按一项立绘任务处理素材与预制体，配套完成后统一验收",
    "pending_components": [
      "立绘预制体"
    ],
    "component_classifications": [
      {
        "role": "standing/hd",
        "label": "立绘素材",
        "classification": {
          "character": "c330",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 5208272,
          "paid_bundle_bytes": 5628448,
          "private_unique_capacity_bytes": 1720799,
          "shared_unique_chunks": 7,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片",
            "包内重复：同物理片内容必须一致"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      },
      {
        "role": "standing/normal",
        "label": "立绘预制体",
        "classification": {
          "character": "c330",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3684,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      }
    ],
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c330",
          "name": "皇冠",
          "skin": "01",
          "role": "standing/hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\candidates\\automatic\\20261029_224854_417883\\c330_01",
          "sha256": "f8bb4695a1e49e98421dc744be57f58b62e9242e4241fb9a6b2dc7aa957056df",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/restore_reported_missing.json",
        "record": {
          "character": "c330",
          "role": "standing/hd",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c330_standing_hd_preserve_20261109_234905_842043.json",
          "readback": true,
          "runtime_verified": false
        }
      },
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c330",
          "name": "皇冠",
          "skin": "01",
          "role": "standing/normal",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c330_01",
          "sha256": "6be598f77991e8288766ff232d23778b262bfd17d35c515682910cfb02df29b3",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c330",
          "skin": "01",
          "role": "standing/normal",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c330_standing_normal_preserve_20261101_234039_528461.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "6be598f77991e8288766ff232d23778b262bfd17d35c515682910cfb02df29b3",
          "runtime_verified": false
        }
      },
      {
        "source": "work/research/restore_reported_missing.json",
        "record": {
          "character": "c330",
          "role": "standing/normal",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c330_standing_normal_preserve_20261109_234910_723908.json",
          "readback": true,
          "runtime_verified": false
        }
      }
    ]
  },
  {
    "character": "c330",
    "name": "皇冠",
    "column": "standing/action",
    "label": "立绘动作",
    "target_skin": "Naked King",
    "operation": "没有独立动作包，动作随立绘骨架及普通立绘控制器",
    "current_file": "随立绘资源",
    "content_check": "关联项目的投放与检查分别记录，不另行判定动作成功",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "action_inventory": {
      "默认独立动作包": [],
      "目标独立动作包": [],
      "目标独立演出包": []
    },
    "action_mode": "embedded",
    "linked_roles": [
      "standing"
    ],
    "related_resources": [
      {
        "项目": "立绘",
        "操作": "已处理 1/2 项，立绘尚未全部配套",
        "当前检查": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查"
      }
    ]
  },
  {
    "character": "c330",
    "name": "皇冠",
    "column": "combat/aim_hd",
    "label": "攻击动画·瞄准",
    "target_skin": "Naked King",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c330",
      "role": "combat/aim_hd",
      "category": "1：等大/较小，结构相容后固定布局重建",
      "size_relation": "较小",
      "default_bundle_bytes": 4358880,
      "paid_bundle_bytes": 4314144,
      "private_unique_capacity_bytes": 2177825,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\backups\\c330_combat_aim_hd_preserve_20261110_230433_337724.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c330_combat_aim_hd_preserve_20261201_220606_875769.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T1 小于默认",
    "expected_sha256": "8204c26f9d066e02b50b0c6aaefa7d10297f07397117d168419f15dffb9077d5",
    "actual_sha256": "8204c26f9d066e02b50b0c6aaefa7d10297f07397117d168419f15dffb9077d5",
    "target_record": {
      "character": "c330",
      "name": "皇冠",
      "skin": "01",
      "role": "combat_aim_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c330/00/aim_hd_f510af5794be6721a1b28cd8b614e12a.bundle",
      "sha256": "8204c26f9d066e02b50b0c6aaefa7d10297f07397117d168419f15dffb9077d5",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "8204c26f9d066e02b50b0c6aaefa7d10297f07397117d168419f15dffb9077d5",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim、aim-shooting、cover",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "replacement_active": true,
    "rollback_recorded": false,
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c330",
    "name": "皇冠",
    "column": "combat/cover_hd",
    "label": "攻击动画·掩体",
    "target_skin": "Naked King",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c330",
      "role": "combat/cover_hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较大",
      "default_bundle_bytes": 4547168,
      "paid_bundle_bytes": 4570464,
      "private_unique_capacity_bytes": 1785914,
      "shared_unique_chunks": 4,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\backups\\c330_combat_cover_hd_preserve_20261110_230436_236347.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c330_combat_cover_hd_preserve_20261201_220610_164481.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认 / S 共享",
    "expected_sha256": "f476b97fc14c319cb22e66ee74f615e971d162b92b635f7f0028756e0f3ec382",
    "actual_sha256": "f476b97fc14c319cb22e66ee74f615e971d162b92b635f7f0028756e0f3ec382",
    "target_record": {
      "character": "c330",
      "name": "皇冠",
      "skin": "01",
      "role": "combat_cover_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c330/00/cover_hd_a69c5b2dcc629ffe4a38e2dc3c1d515e.bundle",
      "sha256": "f476b97fc14c319cb22e66ee74f615e971d162b92b635f7f0028756e0f3ec382",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "f476b97fc14c319cb22e66ee74f615e971d162b92b635f7f0028756e0f3ec382",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim、aim-shooting、cover",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c330",
    "name": "皇冠",
    "column": "burst",
    "label": "大招动画",
    "target_skin": "Naked King",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "not_replaced_reason": "尚未建立大招动画迁移路径",
    "next_step": "定位大招资源及入口，按大小、共享、格式及结构分类后构建",
    "blocked_reason": "尚未建立大招动画迁移路径"
  },
  {
    "character": "c330",
    "name": "皇冠",
    "column": "sd-character",
    "label": "SD小人模型",
    "target_skin": "Naked King",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c330",
      "role": "sd-character",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 584256,
      "paid_bundle_bytes": 629616,
      "private_unique_capacity_bytes": 406476,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c330",
    "name": "皇冠",
    "column": "sd-animations",
    "label": "SD小人动画",
    "target_skin": "Naked King",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c330",
      "role": "sd-animations",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1852368,
      "paid_bundle_bytes": 4031168,
      "private_unique_capacity_bytes": 1340535,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c330",
    "name": "皇冠",
    "column": "icon-mini/hd",
    "label": "小头像",
    "target_skin": "Naked King",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c330",
      "role": "icon-mini/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 143520,
      "paid_bundle_bytes": 144768,
      "private_unique_capacity_bytes": 106598,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c330",
          "name": "皇冠",
          "skin": "01",
          "role": "icon-mini/hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c330_01",
          "sha256": "30d774aa08d9ac58e7408b3528d72e151cf16908ee57ac12610db910b3850466",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c330",
          "skin": "01",
          "role": "icon-mini/hd",
          "encoding": "dxt5",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c330_icon-mini_hd_preserve_20261101_234035_522038.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "30d774aa08d9ac58e7408b3528d72e151cf16908ee57ac12610db910b3850466",
          "runtime_verified": false
        }
      },
      {
        "source": "work/research/restore_reported_missing.json",
        "record": {
          "character": "c330",
          "role": "icon-mini/hd",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c330_icon-mini_hd_preserve_20261109_234907_754493.json",
          "readback": true,
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c330_icon-mini_hd_preserve_20261101_234035_522038.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c330_icon-mini_hd_preserve_20261109_234907_754493.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "9cf367c703be44b2baf79abc6788c836bbcbee8cc128e9a7374b3dadb9d21952",
    "actual_sha256": "9cf367c703be44b2baf79abc6788c836bbcbee8cc128e9a7374b3dadb9d21952",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "9cf367c703be44b2baf79abc6788c836bbcbee8cc128e9a7374b3dadb9d21952",
      "bundle_key": "icons-char-mi(hd)_assets_mi_c330_00_s_dfd43c21353ad2e9b7e494088590dd82.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c330_icon_mini_hd_ext_20261125_224443_333821.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c330\\icon-mini_hd\\nikke_helper_c330_01_icon-mini_hd_eea1116cb3ac17f3c740.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c330",
    "name": "皇冠",
    "column": "icon-full/hd",
    "label": "大头像",
    "target_skin": "Naked King",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c330",
      "role": "icon-full/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1064016,
      "paid_bundle_bytes": 1127120,
      "private_unique_capacity_bytes": 365243,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c330",
          "name": "皇冠",
          "skin": "01",
          "role": "icon-full/hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c330_01",
          "sha256": "8c9d30af1ae593ddb559bd8a2ffab7fccb30e9499829b271ebd784d9c4b62579",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c330",
          "skin": "01",
          "role": "icon-full/hd",
          "encoding": "dxt5",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c330_icon-full_hd_preserve_20261101_234037_443576.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "8c9d30af1ae593ddb559bd8a2ffab7fccb30e9499829b271ebd784d9c4b62579",
          "runtime_verified": false
        }
      },
      {
        "source": "work/research/restore_reported_missing.json",
        "record": {
          "character": "c330",
          "role": "icon-full/hd",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c330_icon-full_hd_preserve_20261109_234909_236242.json",
          "readback": true,
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c330_icon-full_hd_preserve_20261101_234037_443576.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c330_icon-full_hd_preserve_20261109_234909_236242.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "5b8f738fe4fdb2fd20fdf03484be2fce7f086c77db421f2f8312af138befa19a",
    "actual_sha256": "5b8f738fe4fdb2fd20fdf03484be2fce7f086c77db421f2f8312af138befa19a",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "85b1b3b570a6906eb09670fe611dca1db6f63066c3e9b4cd108adb40d4fd55df",
      "bundle_key": "icons-char-full(hd)_assets_c330_00_5f054cc836fbb52b9a85e7788d31726c.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c330_icon_full_hd_ext_20261125_225731_215248.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c330\\icon-full_hd\\nikke_helper_c330_01_icon-full_hd_7d367fa1f346e46c93e7.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c330",
    "name": "皇冠",
    "column": "si",
    "label": "编队SI头像",
    "target_skin": "Naked King",
    "operation": "已投放并整包读回",
    "current_file": "投放时读回一致",
    "content_check": "Sprite像素与付费源一致，非目标对象和纹理保持",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "evidence_file": "work/research/fill_available/si_applied.json"
  },
  {
    "character": "c330",
    "name": "皇冠",
    "column": "voice_ja",
    "label": "语音（日语）",
    "target_skin": "Naked King",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": "已换"
  },
  {
    "character": "c330",
    "name": "皇冠",
    "column": "subtitle",
    "label": "字幕（日语）",
    "target_skin": "Naked King",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": {
      "rows": 8
    },
    "target_record": "字幕已指向皮肤键 8/8 行，日文文本齐全"
  },
  {
    "character": "c330",
    "name": "皇冠",
    "column": "type",
    "label": "Type（替换分类）",
    "target_skin": "Naked King",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "T1 小于默认 / T2 大于默认",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "details": [
      {
        "项目": "攻击动画·瞄准",
        "Type": "T1 小于默认",
        "默认字节": 4358880,
        "付费字节": 4314144,
        "私有压缩槽容量": 2177825
      },
      {
        "项目": "攻击动画·掩体",
        "Type": "T2 大于默认 / S 共享",
        "默认字节": 4547168,
        "付费字节": 4570464,
        "私有压缩槽容量": 1785914
      },
      {
        "项目": "SD小人模型",
        "Type": "T2 大于默认",
        "默认字节": 584256,
        "付费字节": 629616,
        "私有压缩槽容量": 406476
      },
      {
        "项目": "SD小人动画",
        "Type": "T2 大于默认",
        "默认字节": 1852368,
        "付费字节": 4031168,
        "私有压缩槽容量": 1340535
      },
      {
        "项目": "小头像",
        "Type": "T2 大于默认",
        "默认字节": 143520,
        "付费字节": 144768,
        "私有压缩槽容量": 106598
      },
      {
        "项目": "大头像",
        "Type": "T2 大于默认",
        "默认字节": 1064016,
        "付费字节": 1127120,
        "私有压缩槽容量": 365243
      },
      {
        "项目": "立绘素材",
        "Type": "立绘单项",
        "默认字节": 5208272,
        "付费字节": 5628448,
        "私有压缩槽容量": 1720799
      },
      {
        "项目": "立绘预制体",
        "Type": "立绘单项",
        "默认字节": 15072,
        "付费字节": 15072,
        "私有压缩槽容量": 3684
      }
    ]
  },
  {
    "character": "c354",
    "name": "马斯特：浪漫女仆",
    "column": "skin",
    "label": "目标皮肤",
    "target_skin": "Tea Service",
    "operation": "目标信息",
    "current_file": "不适用",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "不适用",
    "replacement_recorded": false
  },
  {
    "character": "c354",
    "name": "马斯特：浪漫女仆",
    "column": "standing",
    "label": "立绘",
    "target_skin": "Tea Service",
    "standing_state": "partial",
    "components": [
      {
        "character": "c354",
        "name": "马斯特：浪漫女仆",
        "column": "standing/hd",
        "label": "立绘素材",
        "target_skin": "Tea Service",
        "operation": "已写入并读回校验",
        "current_file": "文件与候选一致",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "待实机确认",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c354",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 5401744,
          "paid_bundle_bytes": 5994720,
          "private_unique_capacity_bytes": 2476145,
          "shared_unique_chunks": 16,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片",
            "包内重复：同物理片内容必须一致"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": true,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c354",
              "name": "马斯特：浪漫女仆",
              "skin": "01",
              "role": "standing/hd",
              "runtime_verified": false,
              "status": "本轮已写入并读回",
              "pending_chunks": 50,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\candidates\\automatic\\20261029_224854_417883\\c354_01",
              "sha256": "2ddc14b417635b059705a9b75ec472877969b499e3f7b966c2f7e37cddf70095",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c354_standing_hd_preserve_20261110_225948_794382.json",
              "complete_bundle_readback": true
            }
          }
        ],
        "type": "T2 大于默认 / S 共享",
        "expected_sha256": "bfb3752cdf5151eaf275ea4838a725b05dc747beef747f224d3ad98288bcc718",
        "actual_sha256": "bfb3752cdf5151eaf275ea4838a725b05dc747beef747f224d3ad98288bcc718",
        "target_record": {
          "character": "c354",
          "name": "马斯特：浪漫女仆",
          "skin": "01",
          "role": "standing_hd",
          "group": "dp",
          "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c354/00_hd_c6fdf1746bfbaa8bb26a696da229b148.bundle",
          "sha256": "bfb3752cdf5151eaf275ea4838a725b05dc747beef747f224d3ad98288bcc718",
          "source": "work/research/external_roles/c354/standing_hd/sda_fix/applied.json",
          "runtime_status": "待实机确认",
          "runtime_verified": false,
          "actual_sha256": "bfb3752cdf5151eaf275ea4838a725b05dc747beef747f224d3ad98288bcc718",
          "status": "文件与候选一致"
        },
        "replacement_active": true,
        "rollback_recorded": false,
        "runtime_feedback": null,
        "runtime_evidence": null,
        "next_step": null
      },
      {
        "character": "c354",
        "name": "马斯特：浪漫女仆",
        "column": "standing/normal",
        "label": "立绘预制体",
        "target_skin": "Tea Service",
        "operation": "已回退到更新后的官方基线（大厅加载异常）",
        "current_file": "未覆盖当前检查",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "实机失败（大厅卡住），已回退",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c354",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3683,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c354",
              "name": "马斯特：浪漫女仆",
              "skin": "01",
              "role": "standing/normal",
              "runtime_verified": false,
              "status": "本轮已写入并读回",
              "pending_chunks": 1,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c354_01",
              "sha256": "d92f2b7184948b41b94b8088922711bb7cf06bb3ec475c3687a60bd81983b54f",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c354_standing_normal_preserve_20261110_225950_293766.json",
              "complete_bundle_readback": true
            }
          },
          {
            "source": "work/research/preview_sd_20261101/applied.json",
            "record": {
              "character": "c354",
              "skin": "01",
              "role": "standing/normal",
              "encoding": "native",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c354_standing_normal_preserve_20261101_234045_829496.json",
              "complete_bundle_readback": true,
              "candidate_sha256": "d92f2b7184948b41b94b8088922711bb7cf06bb3ec475c3687a60bd81983b54f",
              "runtime_verified": false
            }
          }
        ],
        "type": "T1 等于默认",
        "target_record": {
          "operation": "已回退到更新后的官方基线（大厅加载异常）",
          "sha256": "ccc3783c5a74bf593460b1324e9eb13497835aebd7df8b9be8af52b0c6dbb928",
          "bundle_key": "spinestandingprefabgroup(hd)_assets_spine/standing/c354/00_normal_659af6f266acacc52e02c85a4a44c802.bundle",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c354_standing_normal_ext_20261125_234232_514640.json",
          "runtime_verified": false,
          "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
          "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c354\\standing_normal\\nikke_helper_c354_01_standing_normal_e3b0c44298fc1c149afb.resS",
          "rollback_recorded": true
        },
        "replacement_active": false,
        "rollback_recorded": true,
        "runtime_feedback": "立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
        "runtime_evidence": null,
        "next_step": null
      }
    ],
    "complete_pairing": false,
    "replacement_recorded": true,
    "historical_operation_recorded": true,
    "operation": "已处理 1/2 项，立绘尚未全部配套",
    "current_file": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查",
    "runtime": "待配套",
    "runtime_feedback": "立绘预制体：立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
    "content_check": "素材、预制体和相互引用一起核对；两个包不一定都要改，但复用必须有兼容证据",
    "next_step": "按一项立绘任务处理素材与预制体，配套完成后统一验收",
    "pending_components": [
      "立绘预制体"
    ],
    "component_classifications": [
      {
        "role": "standing/hd",
        "label": "立绘素材",
        "classification": {
          "character": "c354",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 5401744,
          "paid_bundle_bytes": 5994720,
          "private_unique_capacity_bytes": 2476145,
          "shared_unique_chunks": 16,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片",
            "包内重复：同物理片内容必须一致"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      },
      {
        "role": "standing/normal",
        "label": "立绘预制体",
        "classification": {
          "character": "c354",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3683,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      }
    ],
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c354",
          "name": "马斯特：浪漫女仆",
          "skin": "01",
          "role": "standing/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 50,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\candidates\\automatic\\20261029_224854_417883\\c354_01",
          "sha256": "2ddc14b417635b059705a9b75ec472877969b499e3f7b966c2f7e37cddf70095",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c354_standing_hd_preserve_20261110_225948_794382.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c354",
          "name": "马斯特：浪漫女仆",
          "skin": "01",
          "role": "standing/normal",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 1,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c354_01",
          "sha256": "d92f2b7184948b41b94b8088922711bb7cf06bb3ec475c3687a60bd81983b54f",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c354_standing_normal_preserve_20261110_225950_293766.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c354",
          "skin": "01",
          "role": "standing/normal",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c354_standing_normal_preserve_20261101_234045_829496.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "d92f2b7184948b41b94b8088922711bb7cf06bb3ec475c3687a60bd81983b54f",
          "runtime_verified": false
        }
      }
    ]
  },
  {
    "character": "c354",
    "name": "马斯特：浪漫女仆",
    "column": "standing/action",
    "label": "立绘动作",
    "target_skin": "Tea Service",
    "operation": "没有独立动作包，动作随立绘骨架及普通立绘控制器",
    "current_file": "随立绘资源",
    "content_check": "关联项目的投放与检查分别记录，不另行判定动作成功",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "action_inventory": {
      "默认独立动作包": [],
      "目标独立动作包": [],
      "目标独立演出包": []
    },
    "action_mode": "embedded",
    "linked_roles": [
      "standing"
    ],
    "related_resources": [
      {
        "项目": "立绘",
        "操作": "已处理 1/2 项，立绘尚未全部配套",
        "当前检查": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查"
      }
    ]
  },
  {
    "character": "c354",
    "name": "马斯特：浪漫女仆",
    "column": "combat/aim_hd",
    "label": "攻击动画·瞄准",
    "target_skin": "Tea Service",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c354",
      "role": "combat/aim_hd",
      "category": "1：等大/较小，结构相容后固定布局重建",
      "size_relation": "较小",
      "default_bundle_bytes": 4295456,
      "paid_bundle_bytes": 4274512,
      "private_unique_capacity_bytes": 2051241,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c354",
          "name": "马斯特：浪漫女仆",
          "skin": "01",
          "role": "combat/aim_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 47,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c354_aim_candidate_01",
          "sha256": "9f031bf758bf8d1070fe463415358700e97a38021b7ffb2cd9886536ea263df5",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c354_combat_aim_hd_preserve_20261110_225951_934332.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c354_combat_aim_hd_preserve_20261103_224734_854329.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c354_combat_aim_hd_preserve_20261110_225951_934332.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c354_combat_aim_hd_preserve_20261201_220613_399350.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": {
      "installed_skin": "01",
      "aim_hd": "written_readback_verified",
      "cover_hd": "written_readback_verified",
      "runtime_verified": false
    },
    "type": "T1 小于默认",
    "expected_sha256": "ad57db869410494c3a1a5ea788e76f2981c82fe8fa9c49712d7e34214f0f227f",
    "actual_sha256": "ad57db869410494c3a1a5ea788e76f2981c82fe8fa9c49712d7e34214f0f227f",
    "target_record": {
      "character": "c354",
      "name": "马斯特：浪漫女仆",
      "skin": "01",
      "role": "combat_aim_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c354/00/aim_hd_b65b04188185672108e077be33d1940d.bundle",
      "sha256": "ad57db869410494c3a1a5ea788e76f2981c82fe8fa9c49712d7e34214f0f227f",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "ad57db869410494c3a1a5ea788e76f2981c82fe8fa9c49712d7e34214f0f227f",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim、aim-shooting、cover",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c354",
    "name": "马斯特：浪漫女仆",
    "column": "combat/cover_hd",
    "label": "攻击动画·掩体",
    "target_skin": "Tea Service",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c354",
      "role": "combat/cover_hd",
      "category": "1：等大/较小，结构相容后固定布局重建",
      "size_relation": "较小",
      "default_bundle_bytes": 4438448,
      "paid_bundle_bytes": 4416672,
      "private_unique_capacity_bytes": 2518756,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c354",
          "name": "马斯特：浪漫女仆",
          "skin": "01",
          "role": "combat/cover_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 44,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c354_cover_candidate_01",
          "sha256": "e74a938f634a29f65588572c7774242601f5b8d1391ec1d8dd04154646a27ef1",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c354_combat_cover_hd_preserve_20261110_225954_113555.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c354_combat_cover_hd_preserve_20261103_224744_206199.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c354_combat_cover_hd_preserve_20261110_225954_113555.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c354_combat_cover_hd_preserve_20261201_220616_910765.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": {
      "installed_skin": "01",
      "aim_hd": "written_readback_verified",
      "cover_hd": "written_readback_verified",
      "runtime_verified": false
    },
    "type": "T1 小于默认",
    "expected_sha256": "a5c100939afa78476fbd465ce703c58743c07fa43cadd4b1ec1275e4bf9fe035",
    "actual_sha256": "a5c100939afa78476fbd465ce703c58743c07fa43cadd4b1ec1275e4bf9fe035",
    "target_record": {
      "character": "c354",
      "name": "马斯特：浪漫女仆",
      "skin": "01",
      "role": "combat_cover_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c354/00/cover_hd_d7e74b6495dbfdf75d236c6e5bdaddb8.bundle",
      "sha256": "a5c100939afa78476fbd465ce703c58743c07fa43cadd4b1ec1275e4bf9fe035",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "a5c100939afa78476fbd465ce703c58743c07fa43cadd4b1ec1275e4bf9fe035",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim、aim-shooting、cover",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c354",
    "name": "马斯特：浪漫女仆",
    "column": "burst",
    "label": "大招动画",
    "target_skin": "Tea Service",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "not_replaced_reason": "尚未建立大招动画迁移路径",
    "next_step": "定位大招资源及入口，按大小、共享、格式及结构分类后构建",
    "blocked_reason": "尚未建立大招动画迁移路径"
  },
  {
    "character": "c354",
    "name": "马斯特：浪漫女仆",
    "column": "sd-character",
    "label": "SD小人模型",
    "target_skin": "Tea Service",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "实机失败（小人不动），已回退",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c354",
      "role": "sd-character",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 515024,
      "paid_bundle_bytes": 902128,
      "private_unique_capacity_bytes": 352300,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "blocked_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "not_replaced_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "next_step": null,
    "type": "T2 大于默认",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "d58ac57d7c953ffade0b94de244be76c25da93ac7c3fcbbb1cb2acebc2510b82",
      "bundle_key": "sdcharacters_assets_c354_00_var_5c6c30bc90b66ef179641f30dd84493f.bundle",
      "external_stream": "E:\\game\\nikke\\NIKKE\\game\\NIKKE_Data\\nikke_helper_c354_01_sdm_1ac8dd1b18b4dd600e8a.resS",
      "external_sha256": "1ac8dd1b18b4dd600e8a9dfe9ad163ffed7881d185bd67a82e4ccf5af051afdb",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c354_sd_model_external_20261116_221922_376504.json",
      "source": "work/research/sd_model_external/c354_01/layout/applied.json",
      "runtime_verified": false,
      "note": "仅模型；SD动画未替换（容量不足），动作仍为默认",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "只换模型不换动画会导致小人完全不动，模型与动画必须成套替换",
    "runtime_evidence": null
  },
  {
    "character": "c354",
    "name": "马斯特：浪漫女仆",
    "column": "sd-animations",
    "label": "SD小人动画",
    "target_skin": "Tea Service",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c354",
      "role": "sd-animations",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 916544,
      "paid_bundle_bytes": 4058160,
      "private_unique_capacity_bytes": 600441,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c354",
    "name": "马斯特：浪漫女仆",
    "column": "icon-mini/hd",
    "label": "小头像",
    "target_skin": "Tea Service",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c354",
      "role": "icon-mini/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 144432,
      "paid_bundle_bytes": 144816,
      "private_unique_capacity_bytes": 117236,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c354",
          "name": "马斯特：浪漫女仆",
          "skin": "01",
          "role": "icon-mini/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 1,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c354_01",
          "sha256": "11806652f32043f928694861c35f36b1ee689d46b37433dcb57d81c295e83e7d",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c354_icon-mini_hd_preserve_20261110_225956_050072.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c354",
          "skin": "01",
          "role": "icon-mini/hd",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c354_icon-mini_hd_preserve_20261101_234041_575347.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "11806652f32043f928694861c35f36b1ee689d46b37433dcb57d81c295e83e7d",
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c354_icon-mini_hd_preserve_20261101_234041_575347.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c354_icon-mini_hd_preserve_20261110_225956_050072.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "d6dcc1c10a3cbd7dd4a6a450dddb475b24b0e3a0f577456a68e60e786e9c4b28",
    "actual_sha256": "d6dcc1c10a3cbd7dd4a6a450dddb475b24b0e3a0f577456a68e60e786e9c4b28",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "d6dcc1c10a3cbd7dd4a6a450dddb475b24b0e3a0f577456a68e60e786e9c4b28",
      "bundle_key": "icons-char-mi(hd)_assets_mi_c354_00_s_c8a70a8a62f3a5b640c135da0fad013b.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c354_icon_mini_hd_ext_20261125_224549_586342.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c354\\icon-mini_hd\\nikke_helper_c354_01_icon-mini_hd_46c6ea0700ffc57439e5.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c354",
    "name": "马斯特：浪漫女仆",
    "column": "icon-full/hd",
    "label": "大头像",
    "target_skin": "Tea Service",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c354",
      "role": "icon-full/hd",
      "category": "1：等大/较小，结构相容后固定布局重建",
      "size_relation": "较小",
      "default_bundle_bytes": 1066416,
      "paid_bundle_bytes": 1064880,
      "private_unique_capacity_bytes": 282208,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c354",
          "name": "马斯特：浪漫女仆",
          "skin": "01",
          "role": "icon-full/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 7,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c354_01",
          "sha256": "0e2fdcad1bdaf8355f8f8a4de9588b65b8e4ce35a0adb1c514d6ea034c1f4ff5",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c354_icon-full_hd_preserve_20261110_225957_176437.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c354",
          "skin": "01",
          "role": "icon-full/hd",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c354_icon-full_hd_preserve_20261101_234043_718362.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "0e2fdcad1bdaf8355f8f8a4de9588b65b8e4ce35a0adb1c514d6ea034c1f4ff5",
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c354_icon-full_hd_preserve_20261101_234043_718362.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c354_icon-full_hd_preserve_20261110_225957_176437.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T1 小于默认",
    "expected_sha256": "b7e6d8121360db23635d18f1b596e9ce90138c4bc923ac07e2e7b2c8e1c1c52b",
    "actual_sha256": "b7e6d8121360db23635d18f1b596e9ce90138c4bc923ac07e2e7b2c8e1c1c52b",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "b7e6d8121360db23635d18f1b596e9ce90138c4bc923ac07e2e7b2c8e1c1c52b",
      "bundle_key": "icons-char-full(hd)_assets_c354_00_0e8b4aedd862bf52a8d621d125fb8627.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c354_icon_full_hd_ext_20261125_225803_114616.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c354\\icon-full_hd\\nikke_helper_c354_01_icon-full_hd_331d30ab4eb79f77c6d1.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c354",
    "name": "马斯特：浪漫女仆",
    "column": "si",
    "label": "编队SI头像",
    "target_skin": "Tea Service",
    "operation": "已投放并整包读回",
    "current_file": "投放时读回一致",
    "content_check": "Sprite像素与付费源一致，非目标对象和纹理保持",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "evidence_file": "work/research/fill_available/si_applied.json"
  },
  {
    "character": "c354",
    "name": "马斯特：浪漫女仆",
    "column": "voice_ja",
    "label": "语音（日语）",
    "target_skin": "Tea Service",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": "已换"
  },
  {
    "character": "c354",
    "name": "马斯特：浪漫女仆",
    "column": "subtitle",
    "label": "字幕（日语）",
    "target_skin": "Tea Service",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": {
      "rows": 8
    },
    "target_record": "字幕已指向皮肤键 8/8 行，日文文本齐全"
  },
  {
    "character": "c354",
    "name": "马斯特：浪漫女仆",
    "column": "type",
    "label": "Type（替换分类）",
    "target_skin": "Tea Service",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "T1 小于默认 / T2 大于默认",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "details": [
      {
        "项目": "攻击动画·瞄准",
        "Type": "T1 小于默认",
        "默认字节": 4295456,
        "付费字节": 4274512,
        "私有压缩槽容量": 2051241
      },
      {
        "项目": "攻击动画·掩体",
        "Type": "T1 小于默认",
        "默认字节": 4438448,
        "付费字节": 4416672,
        "私有压缩槽容量": 2518756
      },
      {
        "项目": "SD小人模型",
        "Type": "T2 大于默认",
        "默认字节": 515024,
        "付费字节": 902128,
        "私有压缩槽容量": 352300
      },
      {
        "项目": "SD小人动画",
        "Type": "T2 大于默认",
        "默认字节": 916544,
        "付费字节": 4058160,
        "私有压缩槽容量": 600441
      },
      {
        "项目": "小头像",
        "Type": "T2 大于默认",
        "默认字节": 144432,
        "付费字节": 144816,
        "私有压缩槽容量": 117236
      },
      {
        "项目": "大头像",
        "Type": "T1 小于默认",
        "默认字节": 1066416,
        "付费字节": 1064880,
        "私有压缩槽容量": 282208
      },
      {
        "项目": "立绘素材",
        "Type": "立绘单项",
        "默认字节": 5401744,
        "付费字节": 5994720,
        "私有压缩槽容量": 2476145
      },
      {
        "项目": "立绘预制体",
        "Type": "立绘单项",
        "默认字节": 15072,
        "付费字节": 15072,
        "私有压缩槽容量": 3683
      }
    ]
  },
  {
    "character": "c511",
    "name": "灰姑娘",
    "column": "skin",
    "label": "目标皮肤",
    "target_skin": "Glass Princess",
    "operation": "目标信息",
    "current_file": "不适用",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "不适用",
    "replacement_recorded": false
  },
  {
    "character": "c511",
    "name": "灰姑娘",
    "column": "standing",
    "label": "立绘",
    "target_skin": "Glass Princess",
    "standing_state": "partial",
    "components": [
      {
        "character": "c511",
        "name": "灰姑娘",
        "column": "standing/hd",
        "label": "立绘素材",
        "target_skin": "Glass Princess",
        "operation": "已写入并读回校验",
        "current_file": "文件与候选一致",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "待实机确认",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c511",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较小",
          "default_bundle_bytes": 10221216,
          "paid_bundle_bytes": 6000912,
          "private_unique_capacity_bytes": 4003511,
          "shared_unique_chunks": 9,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": true,
        "type": "T1 小于默认 / S 共享",
        "expected_sha256": "8918814443fbbe33752990d46b26109519e942ae2adab4a82ae24d4af5798999",
        "actual_sha256": "8918814443fbbe33752990d46b26109519e942ae2adab4a82ae24d4af5798999",
        "target_record": {
          "character": "c511",
          "name": "灰姑娘",
          "skin": "01",
          "role": "standing_hd",
          "group": "dp",
          "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c511/00_hd_431741c2cc88d5abb3fc6bec05a302ca.bundle",
          "sha256": "8918814443fbbe33752990d46b26109519e942ae2adab4a82ae24d4af5798999",
          "source": "work/research/external_roles/c511/standing_hd/sda_fix/applied.json",
          "runtime_status": "待实机确认",
          "runtime_verified": false,
          "actual_sha256": "8918814443fbbe33752990d46b26109519e942ae2adab4a82ae24d4af5798999",
          "status": "文件与候选一致"
        },
        "replacement_active": true,
        "rollback_recorded": false,
        "runtime_feedback": null,
        "runtime_evidence": null,
        "next_step": null
      },
      {
        "character": "c511",
        "name": "灰姑娘",
        "column": "standing/normal",
        "label": "立绘预制体",
        "target_skin": "Glass Princess",
        "operation": "普通立绘预制体与默认仅引用ID差异，画面由高清立绘包决定",
        "current_file": "随高清立绘",
        "content_check": "归一化对比：对象数量一致，差异仅在外部引用与父子ID",
        "method_validation": "同分类下不作为独立替换项；仅高清立绘包缺省时才会显得未换",
        "runtime": "实机失败（大厅卡住），已回退",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c511",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "较小",
          "default_bundle_bytes": 15136,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3718,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c511",
              "name": "灰姑娘",
              "skin": "01",
              "role": "standing/normal",
              "runtime_verified": false,
              "status": "本轮已写入并读回",
              "pending_chunks": 1,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c511_01",
              "sha256": "beba66176f090bf71447f8f461fc90fe1740c5f78b0bee1329cd1427f6274fd0",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c511_standing_normal_preserve_20261110_225958_217968.json",
              "complete_bundle_readback": true
            }
          },
          {
            "source": "work/research/preview_sd_20261101/applied.json",
            "record": {
              "character": "c511",
              "skin": "01",
              "role": "standing/normal",
              "encoding": "native",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c511_standing_normal_preserve_20261101_234051_562515.json",
              "complete_bundle_readback": true,
              "candidate_sha256": "beba66176f090bf71447f8f461fc90fe1740c5f78b0bee1329cd1427f6274fd0",
              "runtime_verified": false
            }
          }
        ],
        "type": "T1 小于默认",
        "target_record": {
          "operation": "已回退到更新后的官方基线（大厅加载异常）",
          "sha256": "158442ff0e90da6566b51c6c41d738b4e3d787bc409641f7d053a7bab67a3aeb",
          "bundle_key": "spinestandingprefabgroup(hd)_assets_spine/standing/c511/00_normal_a5e7b8c0427e7b958da12aeaf0acb26d.bundle",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c511_standing_normal_ext_20261125_234309_503334.json",
          "runtime_verified": false,
          "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
          "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c511\\standing_normal\\nikke_helper_c511_01_standing_normal_e3b0c44298fc1c149afb.resS",
          "rollback_recorded": true
        },
        "replacement_active": false,
        "rollback_recorded": true,
        "runtime_feedback": "立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
        "runtime_evidence": null,
        "next_step": null,
        "evidence_file": "work/bundles/c511"
      }
    ],
    "complete_pairing": false,
    "replacement_recorded": true,
    "historical_operation_recorded": true,
    "operation": "已处理 1/2 项，立绘尚未全部配套",
    "current_file": "立绘素材：文件与候选一致；立绘预制体：随高清立绘",
    "runtime": "待配套",
    "runtime_feedback": "立绘预制体：立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
    "content_check": "素材、预制体和相互引用一起核对；两个包不一定都要改，但复用必须有兼容证据",
    "next_step": "按一项立绘任务处理素材与预制体，配套完成后统一验收",
    "pending_components": [
      "立绘预制体"
    ],
    "component_classifications": [
      {
        "role": "standing/hd",
        "label": "立绘素材",
        "classification": {
          "character": "c511",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较小",
          "default_bundle_bytes": 10221216,
          "paid_bundle_bytes": 6000912,
          "private_unique_capacity_bytes": 4003511,
          "shared_unique_chunks": 9,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      },
      {
        "role": "standing/normal",
        "label": "立绘预制体",
        "classification": {
          "character": "c511",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "较小",
          "default_bundle_bytes": 15136,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3718,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      }
    ],
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c511",
          "name": "灰姑娘",
          "skin": "01",
          "role": "standing/normal",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 1,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c511_01",
          "sha256": "beba66176f090bf71447f8f461fc90fe1740c5f78b0bee1329cd1427f6274fd0",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c511_standing_normal_preserve_20261110_225958_217968.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c511",
          "skin": "01",
          "role": "standing/normal",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c511_standing_normal_preserve_20261101_234051_562515.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "beba66176f090bf71447f8f461fc90fe1740c5f78b0bee1329cd1427f6274fd0",
          "runtime_verified": false
        }
      }
    ]
  },
  {
    "character": "c511",
    "name": "灰姑娘",
    "column": "standing/action",
    "label": "立绘动作",
    "target_skin": "Glass Princess",
    "operation": "没有独立动作包，动作随立绘骨架及普通立绘控制器",
    "current_file": "随立绘资源",
    "content_check": "关联项目的投放与检查分别记录，不另行判定动作成功",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "action_inventory": {
      "默认独立动作包": [],
      "目标独立动作包": [],
      "目标独立演出包": []
    },
    "action_mode": "embedded",
    "linked_roles": [
      "standing"
    ],
    "related_resources": [
      {
        "项目": "立绘",
        "操作": "已处理 1/2 项，立绘尚未全部配套",
        "当前检查": "立绘素材：文件与候选一致；立绘预制体：随高清立绘"
      }
    ]
  },
  {
    "character": "c511",
    "name": "灰姑娘",
    "column": "combat/aim_hd",
    "label": "攻击动画·瞄准",
    "target_skin": "Glass Princess",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c511",
      "role": "combat/aim_hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 4363440,
      "paid_bundle_bytes": 4369296,
      "private_unique_capacity_bytes": 1899899,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c511",
          "name": "灰姑娘",
          "skin": "01",
          "role": "combat/aim_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 45,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c511_aim_candidate_01",
          "sha256": "64e1bcd060cf6e4f023f84c7bd9abe5db617eb6861a6b4ae8f3e3527f7395574",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c511_combat_aim_hd_preserve_20261110_225959_781769.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c511_combat_aim_hd_preserve_20261103_224754_501110.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c511_combat_aim_hd_preserve_20261110_225959_781769.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c511_combat_aim_hd_preserve_20261201_220620_229184.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": {
      "installed_skin": "01",
      "aim_hd": "written_readback_verified",
      "cover_hd": "written_readback_verified",
      "runtime_verified": false
    },
    "type": "T2 大于默认",
    "expected_sha256": "e94244c5ed97f53ec488674002af7948abaca008c0305e0cc129579d92eaa9cb",
    "actual_sha256": "e94244c5ed97f53ec488674002af7948abaca008c0305e0cc129579d92eaa9cb",
    "target_record": {
      "character": "c511",
      "name": "灰姑娘",
      "skin": "01",
      "role": "combat_aim_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c511/00/aim_hd_8a665b6e82352329fea2c0a3842f6974.bundle",
      "sha256": "e94244c5ed97f53ec488674002af7948abaca008c0305e0cc129579d92eaa9cb",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "e94244c5ed97f53ec488674002af7948abaca008c0305e0cc129579d92eaa9cb",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim、aim-shooting(合并)、cover(合并)",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c511",
    "name": "灰姑娘",
    "column": "combat/cover_hd",
    "label": "攻击动画·掩体",
    "target_skin": "Glass Princess",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c511",
      "role": "combat/cover_hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较大",
      "default_bundle_bytes": 4465808,
      "paid_bundle_bytes": 4483936,
      "private_unique_capacity_bytes": 2130607,
      "shared_unique_chunks": 2,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c511",
          "name": "灰姑娘",
          "skin": "01",
          "role": "combat/cover_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 49,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c511_cover_candidate_01",
          "sha256": "ed667f09e90285abddef7e232d336fbf2cf5ef9003059e4b14779f93297f6590",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c511_combat_cover_hd_preserve_20261110_230001_916912.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c511_combat_cover_hd_preserve_20261103_224803_279477.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c511_combat_cover_hd_preserve_20261110_230001_916912.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c511_combat_cover_hd_preserve_20261201_220623_795377.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": {
      "installed_skin": "01",
      "aim_hd": "written_readback_verified",
      "cover_hd": "written_readback_verified",
      "runtime_verified": false
    },
    "type": "T2 大于默认 / S 共享",
    "expected_sha256": "082f66cea12d1332a836d429ddaf53a855e5d3c91c2c18d7b813b41116ea3805",
    "actual_sha256": "082f66cea12d1332a836d429ddaf53a855e5d3c91c2c18d7b813b41116ea3805",
    "target_record": {
      "character": "c511",
      "name": "灰姑娘",
      "skin": "01",
      "role": "combat_cover_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c511/00/cover_hd_c44d30ad7bd2b54b0edb31317047e84a.bundle",
      "sha256": "082f66cea12d1332a836d429ddaf53a855e5d3c91c2c18d7b813b41116ea3805",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "082f66cea12d1332a836d429ddaf53a855e5d3c91c2c18d7b813b41116ea3805",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim、aim-shooting(合并)、cover(合并)",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c511",
    "name": "灰姑娘",
    "column": "burst",
    "label": "大招动画",
    "target_skin": "Glass Princess",
    "operation": "修复父子层级后按原固定槽重新安装，整包读回一致",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "实机确认通过",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "next_step": null,
    "expected_sha256": "23e35e65fceb8bac6c1eebb7bc9e6449432fea47d9a2bb1a538ba7b4d4f75aba",
    "actual_sha256": "23e35e65fceb8bac6c1eebb7bc9e6449432fea47d9a2bb1a538ba7b4d4f75aba",
    "target_record": {
      "operation": "修复父子层级后按原固定槽重新安装，整包读回一致",
      "sha256": "23e35e65fceb8bac6c1eebb7bc9e6449432fea47d9a2bb1a538ba7b4d4f75aba",
      "bundle_key": "spotskillcutscene_assets_c511_00_cut_scene_35f8e04e9d9ad536442520009c09f3bf.bundle",
      "source": "work/research/burst_c511/repaired/applied.json",
      "runtime_verified": true,
      "runtime_status": "用户确认演出正常"
    },
    "runtime_feedback": "用户实机确认：修复后的层级加载正常，大招演出可播放",
    "runtime_evidence": "work/research/burst_c511/repaired/applied.json"
  },
  {
    "character": "c511",
    "name": "灰姑娘",
    "column": "sd-character",
    "label": "SD小人模型",
    "target_skin": "Glass Princess",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "实机失败（小人不动），已回退",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c511",
      "role": "sd-character",
      "category": "4：新增对象，迁移器需扩展（仍需检查容量/共享）",
      "size_relation": "较大",
      "default_bundle_bytes": 785616,
      "paid_bundle_bytes": 1128880,
      "private_unique_capacity_bytes": 222910,
      "shared_unique_chunks": 4,
      "missing_positions": 0,
      "added_object_types": {
        "Material": 1,
        "GameObject": 26,
        "Transform": 26,
        "Mesh": 1,
        "SkinnedMeshRenderer": 1,
        "Texture2D": 1
      },
      "constraints": [
        "跨包共享：保留共享片",
        "新增对象：需支持新增和引用映射"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "blocked_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "not_replaced_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "next_step": null,
    "type": "T2 大于默认 / S 共享 / O 新增对象（缓存线索）",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "c15986be070ba329b251e0474f1f8f2e8297ae5eb0f7aba11220f9d1f691367f",
      "bundle_key": "sdcharacters_assets_c511_00_var_cd4ca01ea49da353e71e889d0e0347f1.bundle",
      "external_stream": "E:\\game\\nikke\\NIKKE\\game\\NIKKE_Data\\nikke_helper_c511_01_sdm_f53e3caee012285aadd6.resS",
      "external_sha256": "f53e3caee012285aadd686b5c0f6c646569a667062dd9de79a3512ec8c8fe083",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c511_sd_model_external_20261116_221928_311454.json",
      "source": "work/research/sd_model_external/c511_01/layout/applied.json",
      "runtime_verified": false,
      "note": "仅模型；SD动画未替换（容量不足），动作仍为默认",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "只换模型不换动画会导致小人完全不动，模型与动画必须成套替换",
    "runtime_evidence": null
  },
  {
    "character": "c511",
    "name": "灰姑娘",
    "column": "sd-animations",
    "label": "SD小人动画",
    "target_skin": "Glass Princess",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c511",
      "role": "sd-animations",
      "category": "4：新增对象，迁移器需扩展（仍需检查容量/共享）",
      "size_relation": "较大",
      "default_bundle_bytes": 1301968,
      "paid_bundle_bytes": 2400368,
      "private_unique_capacity_bytes": 681991,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {
        "AnimationClip": 1
      },
      "constraints": [
        "新增对象：需支持新增和引用映射"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认 / O 新增对象（缓存线索）",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c511",
    "name": "灰姑娘",
    "column": "icon-mini/hd",
    "label": "小头像",
    "target_skin": "Glass Princess",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c511",
      "role": "icon-mini/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 144160,
      "paid_bundle_bytes": 144176,
      "private_unique_capacity_bytes": 100510,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c511",
          "name": "灰姑娘",
          "skin": "01",
          "role": "icon-mini/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 2,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c511_01",
          "sha256": "b7d29e5a0d8acd966bd84ed992e8c0da5bd5f3925b92a1a9ab620c3bffc92793",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c511_icon-mini_hd_preserve_20261110_230003_551572.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c511",
          "skin": "01",
          "role": "icon-mini/hd",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c511_icon-mini_hd_preserve_20261101_234047_753579.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "b7d29e5a0d8acd966bd84ed992e8c0da5bd5f3925b92a1a9ab620c3bffc92793",
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c511_icon-mini_hd_preserve_20261101_234047_753579.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c511_icon-mini_hd_preserve_20261110_230003_551572.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "6884288a0fdda56190d4a98ca6de0418f47e4ce8e1cbb9145917e7d1dabc249c",
    "actual_sha256": "6884288a0fdda56190d4a98ca6de0418f47e4ce8e1cbb9145917e7d1dabc249c",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "6884288a0fdda56190d4a98ca6de0418f47e4ce8e1cbb9145917e7d1dabc249c",
      "bundle_key": "icons-char-mi(hd)_assets_mi_c511_00_s_3ccb75b18ce42e4cc7af97c7375135f6.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c511_icon_mini_hd_ext_20261125_224623_389603.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c511\\icon-mini_hd\\nikke_helper_c511_01_icon-mini_hd_e319dd80583a2d6c88ec.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c511",
    "name": "灰姑娘",
    "column": "icon-full/hd",
    "label": "大头像",
    "target_skin": "Glass Princess",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c511",
      "role": "icon-full/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1068656,
      "paid_bundle_bytes": 1079072,
      "private_unique_capacity_bytes": 292766,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c511",
          "name": "灰姑娘",
          "skin": "01",
          "role": "icon-full/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 8,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c511_01",
          "sha256": "1645b1d7f4ceb9405235779610aa56f4f10586dfa1d5eff50b2fde9e2b8d79bc",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c511_icon-full_hd_preserve_20261110_230004_737059.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c511",
          "skin": "01",
          "role": "icon-full/hd",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c511_icon-full_hd_preserve_20261101_234049_737535.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "1645b1d7f4ceb9405235779610aa56f4f10586dfa1d5eff50b2fde9e2b8d79bc",
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c511_icon-full_hd_preserve_20261101_234049_737535.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c511_icon-full_hd_preserve_20261110_230004_737059.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "96d3b07e6168db359fdf64b2032862aed0241bf634710a01641c91e0c69dc170",
    "actual_sha256": "96d3b07e6168db359fdf64b2032862aed0241bf634710a01641c91e0c69dc170",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "a1d5b5e0210aea49d078acf6598cab2ed0388c4ae4097f141dd26630e81b5f7c",
      "bundle_key": "icons-char-full(hd)_assets_c511_00_0718f6bf83282b08c70e505ff130a9f8.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c511_icon_full_hd_ext_20261125_225824_159276.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c511\\icon-full_hd\\nikke_helper_c511_01_icon-full_hd_b913d82a632dd92d7bf2.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c511",
    "name": "灰姑娘",
    "column": "si",
    "label": "编队SI头像",
    "target_skin": "Glass Princess",
    "operation": "已投放并整包读回",
    "current_file": "投放时读回一致",
    "content_check": "Sprite像素与付费源一致，非目标对象和纹理保持",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "evidence_file": "work/research/fill_available/si_applied.json"
  },
  {
    "character": "c511",
    "name": "灰姑娘",
    "column": "voice_ja",
    "label": "语音（日语）",
    "target_skin": "Glass Princess",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": "已换"
  },
  {
    "character": "c511",
    "name": "灰姑娘",
    "column": "subtitle",
    "label": "字幕（日语）",
    "target_skin": "Glass Princess",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": {
      "rows": 8
    },
    "target_record": "字幕已指向皮肤键 8/8 行，日文文本齐全"
  },
  {
    "character": "c511",
    "name": "灰姑娘",
    "column": "type",
    "label": "Type（替换分类）",
    "target_skin": "Glass Princess",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "T2 大于默认",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "details": [
      {
        "项目": "攻击动画·瞄准",
        "Type": "T2 大于默认",
        "默认字节": 4363440,
        "付费字节": 4369296,
        "私有压缩槽容量": 1899899
      },
      {
        "项目": "攻击动画·掩体",
        "Type": "T2 大于默认 / S 共享",
        "默认字节": 4465808,
        "付费字节": 4483936,
        "私有压缩槽容量": 2130607
      },
      {
        "项目": "SD小人模型",
        "Type": "T2 大于默认 / S 共享 / O 新增对象（缓存线索）",
        "默认字节": 785616,
        "付费字节": 1128880,
        "私有压缩槽容量": 222910
      },
      {
        "项目": "SD小人动画",
        "Type": "T2 大于默认 / O 新增对象（缓存线索）",
        "默认字节": 1301968,
        "付费字节": 2400368,
        "私有压缩槽容量": 681991
      },
      {
        "项目": "小头像",
        "Type": "T2 大于默认",
        "默认字节": 144160,
        "付费字节": 144176,
        "私有压缩槽容量": 100510
      },
      {
        "项目": "大头像",
        "Type": "T2 大于默认",
        "默认字节": 1068656,
        "付费字节": 1079072,
        "私有压缩槽容量": 292766
      },
      {
        "项目": "立绘素材",
        "Type": "立绘单项",
        "默认字节": 10221216,
        "付费字节": 6000912,
        "私有压缩槽容量": 4003511
      },
      {
        "项目": "立绘预制体",
        "Type": "立绘单项",
        "默认字节": 15136,
        "付费字节": 15072,
        "私有压缩槽容量": 3718
      }
    ]
  },
  {
    "character": "c513",
    "name": "小美人鱼",
    "column": "skin",
    "label": "目标皮肤",
    "target_skin": "Abyss Flower（目标）／Shell Princess（当前候选）",
    "operation": "目标信息",
    "current_file": "不适用",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "不适用",
    "replacement_recorded": false
  },
  {
    "character": "c513",
    "name": "小美人鱼",
    "column": "standing",
    "label": "立绘",
    "target_skin": "Abyss Flower（目标）／Shell Princess（当前候选）",
    "standing_state": "partial",
    "components": [
      {
        "character": "c513",
        "name": "小美人鱼",
        "column": "standing/hd",
        "label": "立绘素材",
        "target_skin": "Abyss Flower（目标）／Shell Princess（当前候选）",
        "operation": "已写入并读回校验",
        "current_file": "文件与候选一致",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "待实机确认",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c513",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 4870000,
          "paid_bundle_bytes": 5612704,
          "private_unique_capacity_bytes": 1714323,
          "shared_unique_chunks": 5,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": true,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c513",
              "name": "小美人鱼",
              "skin": "03",
              "role": "standing/hd",
              "runtime_verified": false,
              "status": "当前已与候选一致，无需重写",
              "pending_chunks": 0,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\candidates\\automatic\\20261029_224854_417883\\c513_03",
              "sha256": "2c85c51b5962925d37e8898477b9bf3648a1c7d329488793ae63348c070c8f4c",
              "complete_bundle_readback": true
            }
          },
          {
            "source": "work/research/restore_reported_missing.json",
            "record": {
              "character": "c513",
              "role": "standing/hd",
              "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c513_standing_hd_preserve_20261109_234853_245354.json",
              "readback": true,
              "runtime_verified": false
            }
          }
        ],
        "type": "T2 大于默认 / S 共享",
        "expected_sha256": "032bb505e9bd31f2d484554f33f99a086d799b95b16b2432b9f05282d6de02d0",
        "actual_sha256": "032bb505e9bd31f2d484554f33f99a086d799b95b16b2432b9f05282d6de02d0",
        "target_record": {
          "character": "c513",
          "name": "小美人鱼",
          "skin": "03",
          "role": "standing_hd",
          "group": "dp",
          "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c513/00_hd_8eb12d0f5fddcd84174c190dcbe2d7f8.bundle",
          "sha256": "032bb505e9bd31f2d484554f33f99a086d799b95b16b2432b9f05282d6de02d0",
          "source": "work/research/external_roles/c513/standing_hd/sda_fix/applied.json",
          "runtime_status": "待实机确认",
          "runtime_verified": false,
          "actual_sha256": "032bb505e9bd31f2d484554f33f99a086d799b95b16b2432b9f05282d6de02d0",
          "status": "文件与候选一致"
        },
        "replacement_active": true,
        "rollback_recorded": false,
        "runtime_feedback": null,
        "runtime_evidence": null,
        "next_step": null
      },
      {
        "character": "c513",
        "name": "小美人鱼",
        "column": "standing/normal",
        "label": "立绘预制体",
        "target_skin": "Abyss Flower（目标）／Shell Princess（当前候选）",
        "operation": "未找到独立操作证据，不能推断未操作",
        "current_file": "未覆盖当前检查",
        "content_check": "对象数 默认11 / 付费74",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "不适用",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c513",
          "role": "standing/normal",
          "category": "4：新增对象，迁移器需扩展（仍需检查容量/共享）",
          "size_relation": "较大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 745696,
          "private_unique_capacity_bytes": 3665,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {
            "Transform": 16,
            "MonoBehaviour": 107,
            "GameObject": 16,
            "ParticleSystemRenderer": 16,
            "ParticleSystem": 16,
            "Shader": 1,
            "Material": 1,
            "Texture2D": 2
          },
          "constraints": [
            "新增对象：需支持新增和引用映射"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "blocked_reason": "付费普通立绘 745696 字节，默认槽位仅 15072 字节，等于把特效时间轴整套塞进 15KB",
        "type": "T2 大于默认 / O 新增对象（缓存线索）",
        "runtime_feedback": "容量差49倍，未尝试写入",
        "runtime_evidence": "work/research/check_remaining_standing 输出",
        "next_step": null,
        "not_replaced_reason": "付费普通立绘 745696 字节，默认槽位仅 15072 字节，等于把特效时间轴整套塞进 15KB",
        "evidence_file": "work/research/normal_fix/sources/c513"
      }
    ],
    "complete_pairing": false,
    "replacement_recorded": true,
    "historical_operation_recorded": true,
    "operation": "已处理 1/2 项，立绘尚未全部配套",
    "current_file": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查",
    "runtime": "待配套",
    "runtime_feedback": "立绘预制体：容量差49倍，未尝试写入",
    "content_check": "素材、预制体和相互引用一起核对；两个包不一定都要改，但复用必须有兼容证据",
    "next_step": "按一项立绘任务处理素材与预制体，配套完成后统一验收",
    "pending_components": [
      "立绘预制体"
    ],
    "component_classifications": [
      {
        "role": "standing/hd",
        "label": "立绘素材",
        "classification": {
          "character": "c513",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 4870000,
          "paid_bundle_bytes": 5612704,
          "private_unique_capacity_bytes": 1714323,
          "shared_unique_chunks": 5,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      },
      {
        "role": "standing/normal",
        "label": "立绘预制体",
        "classification": {
          "character": "c513",
          "role": "standing/normal",
          "category": "4：新增对象，迁移器需扩展（仍需检查容量/共享）",
          "size_relation": "较大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 745696,
          "private_unique_capacity_bytes": 3665,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {
            "Transform": 16,
            "MonoBehaviour": 107,
            "GameObject": 16,
            "ParticleSystemRenderer": 16,
            "ParticleSystem": 16,
            "Shader": 1,
            "Material": 1,
            "Texture2D": 2
          },
          "constraints": [
            "新增对象：需支持新增和引用映射"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      }
    ],
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c513",
          "name": "小美人鱼",
          "skin": "03",
          "role": "standing/hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\candidates\\automatic\\20261029_224854_417883\\c513_03",
          "sha256": "2c85c51b5962925d37e8898477b9bf3648a1c7d329488793ae63348c070c8f4c",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/restore_reported_missing.json",
        "record": {
          "character": "c513",
          "role": "standing/hd",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c513_standing_hd_preserve_20261109_234853_245354.json",
          "readback": true,
          "runtime_verified": false
        }
      }
    ]
  },
  {
    "character": "c513",
    "name": "小美人鱼",
    "column": "standing/action",
    "label": "立绘动作",
    "target_skin": "Abyss Flower（目标）／Shell Princess（当前候选）",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "action_inventory": {
      "默认独立动作包": [],
      "目标独立动作包": [
        "spinestandingprefabgroup(hd)_assets_spine/standing/c513/03_action_fcb38bf890800ae7f54ed0e4f0d0b3be.bundle"
      ],
      "目标独立演出包": [
        "spinestandingprefabgroup(hd)_assets_spine/standing/c513/03_decadent_9abf8169ce670e90b1a7963e2a73f48b.bundle"
      ]
    },
    "action_mode": "unpaired_effect",
    "not_replaced_reason": "独立动作或演出包的默认/付费入口不对称，尚未完成配套迁移",
    "blocked_reason": "独立动作或演出尚未投放",
    "next_step": "对独立动作、背景、Timeline和粒子配置分别分类，核对共享关系后再迁移"
  },
  {
    "character": "c513",
    "name": "小美人鱼",
    "column": "combat/aim_hd",
    "label": "攻击动画·瞄准",
    "target_skin": "Abyss Flower（目标）／Shell Princess（当前候选）",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c513",
      "role": "combat/aim_hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 4337824,
      "paid_bundle_bytes": 4372832,
      "private_unique_capacity_bytes": 1661792,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c513",
          "name": "小美人鱼",
          "skin": "03",
          "role": "combat/aim_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 44,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c513_aim_candidate_03",
          "sha256": "603f57f43db27b542f4062fec1bfba07167d2b303365c388bf25a1dfae668340",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c513_combat_aim_hd_preserve_20261110_230006_626434.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c513_combat_aim_hd_preserve_20261101_234236_516923.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c513_combat_aim_hd_preserve_20261110_230006_626434.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c513_combat_aim_hd_preserve_20261130_212026_858899.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c513_combat_aim_hd_preserve_20261130_232536_199773.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "4777d5b05413eef9cef8cf7d3594e954d1394e2538d636479d5d8065f338ba29",
    "actual_sha256": "4777d5b05413eef9cef8cf7d3594e954d1394e2538d636479d5d8065f338ba29",
    "target_record": {
      "character": "c513",
      "name": "小美人鱼",
      "skin": "03",
      "role": "combat_aim_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c513/00/aim_hd_d54a7fd95fb2a7e8397ce63f50ed8186.bundle",
      "sha256": "4777d5b05413eef9cef8cf7d3594e954d1394e2538d636479d5d8065f338ba29",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "4777d5b05413eef9cef8cf7d3594e954d1394e2538d636479d5d8065f338ba29",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim、cover；未覆盖 aim-shooting: 目标配置最长排版仍超出默认长度，不能等长替换",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c513",
    "name": "小美人鱼",
    "column": "combat/cover_hd",
    "label": "攻击动画·掩体",
    "target_skin": "Abyss Flower（目标）／Shell Princess（当前候选）",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c513",
      "role": "combat/cover_hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较小",
      "default_bundle_bytes": 4688608,
      "paid_bundle_bytes": 4646480,
      "private_unique_capacity_bytes": 2047988,
      "shared_unique_chunks": 6,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c513",
          "name": "小美人鱼",
          "skin": "03",
          "role": "combat/cover_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 49,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c513_cover_candidate_03",
          "sha256": "99ea1d278196dcc3d2c76a39bb4125c05e582360f952dadf77aab94fdd117811",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c513_combat_cover_hd_preserve_20261110_230008_811587.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c513_combat_cover_hd_preserve_20261101_234239_602022.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c513_combat_cover_hd_preserve_20261110_230008_811587.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c513_combat_cover_hd_preserve_20261201_001243_786900.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T1 小于默认 / S 共享",
    "expected_sha256": "0f0b21486e6d78c390534ad808dc5c463a47a3a83f5df546088a4d1861cc2a1f",
    "actual_sha256": "0f0b21486e6d78c390534ad808dc5c463a47a3a83f5df546088a4d1861cc2a1f",
    "target_record": {
      "character": "c513",
      "name": "小美人鱼",
      "skin": "03",
      "role": "combat_cover_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c513/00/cover_hd_20eafbb1a8362243fffa8ced0a09f4cb.bundle",
      "sha256": "0f0b21486e6d78c390534ad808dc5c463a47a3a83f5df546088a4d1861cc2a1f",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "0f0b21486e6d78c390534ad808dc5c463a47a3a83f5df546088a4d1861cc2a1f",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim、cover；未覆盖 aim-shooting: 目标配置最长排版仍超出默认长度，不能等长替换",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "replacement_active": true,
    "rollback_recorded": false,
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c513",
    "name": "小美人鱼",
    "column": "burst",
    "label": "大招动画",
    "target_skin": "Abyss Flower（目标）／Shell Princess（当前候选）",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "not_replaced_reason": "尚未建立大招动画迁移路径",
    "next_step": "定位大招资源及入口，按大小、共享、格式及结构分类后构建",
    "blocked_reason": "尚未建立大招动画迁移路径"
  },
  {
    "character": "c513",
    "name": "小美人鱼",
    "column": "sd-character",
    "label": "SD小人模型",
    "target_skin": "Abyss Flower（目标）／Shell Princess（当前候选）",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "实机失败（小人不动），已回退",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c513",
      "role": "sd-character",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 537056,
      "paid_bundle_bytes": 864656,
      "private_unique_capacity_bytes": 314354,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "blocked_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "not_replaced_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "next_step": null,
    "type": "T2 大于默认",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "9b0c4c5ffe0576a6442ce90984fd76ee6f90d8ac23a5b080e45a9e7c692c26be",
      "bundle_key": "sdcharacters_assets_c513_00_var_4cbded5dc9656fd16acc1342026997d7.bundle",
      "external_stream": "E:\\game\\nikke\\NIKKE\\game\\NIKKE_Data\\nikke_helper_c513_03_sdm_116f71262d744c35ede9.resS",
      "external_sha256": "116f71262d744c35ede9878361070e08d333a5208555ba39eecd541fe76ae0cf",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c513_sd_model_external_20261116_221934_137485.json",
      "source": "work/research/sd_model_external/c513_03/layout/applied.json",
      "runtime_verified": false,
      "note": "仅模型；SD动画未替换（容量不足），动作仍为默认",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "只换模型不换动画会导致小人完全不动，模型与动画必须成套替换",
    "runtime_evidence": null
  },
  {
    "character": "c513",
    "name": "小美人鱼",
    "column": "sd-animations",
    "label": "SD小人动画",
    "target_skin": "Abyss Flower（目标）／Shell Princess（当前候选）",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c513",
      "role": "sd-animations",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1803152,
      "paid_bundle_bytes": 3810352,
      "private_unique_capacity_bytes": 1156352,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c513",
    "name": "小美人鱼",
    "column": "icon-mini/hd",
    "label": "小头像",
    "target_skin": "Abyss Flower（目标）／Shell Princess（当前候选）",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c513",
      "role": "icon-mini/hd",
      "category": "1：等大/较小，结构相容后固定布局重建",
      "size_relation": "较小",
      "default_bundle_bytes": 144864,
      "paid_bundle_bytes": 143856,
      "private_unique_capacity_bytes": 116917,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c513",
          "name": "小美人鱼",
          "skin": "03",
          "role": "icon-mini/hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c513_03",
          "sha256": "3287d64f2c7e29f2b20b76fcbd5104f6033008683819cda197d45d881b3b8fff",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c513",
          "skin": "03",
          "role": "icon-mini/hd",
          "encoding": "dxt5",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c513_icon-mini_hd_preserve_20261101_234053_217432.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "3287d64f2c7e29f2b20b76fcbd5104f6033008683819cda197d45d881b3b8fff",
          "runtime_verified": false
        }
      },
      {
        "source": "work/research/restore_reported_missing.json",
        "record": {
          "character": "c513",
          "role": "icon-mini/hd",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c513_icon-mini_hd_preserve_20261109_234855_131236.json",
          "readback": true,
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c513_icon-mini_hd_preserve_20261101_234053_217432.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c513_icon-mini_hd_preserve_20261109_234855_131236.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T1 小于默认",
    "expected_sha256": "7b55bb7cb8b230b42cfa7c11797bafb3db338799223dac07e01ff7d14384abdf",
    "actual_sha256": "7b55bb7cb8b230b42cfa7c11797bafb3db338799223dac07e01ff7d14384abdf",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "7b55bb7cb8b230b42cfa7c11797bafb3db338799223dac07e01ff7d14384abdf",
      "bundle_key": "icons-char-mi(hd)_assets_mi_c513_00_s_76dc36d62f7deae3e473f511835b9e4f.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c513_icon_mini_hd_ext_20261125_224651_042258.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c513\\icon-mini_hd\\nikke_helper_c513_03_icon-mini_hd_f67083017b2883ff73bf.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c513",
    "name": "小美人鱼",
    "column": "icon-full/hd",
    "label": "大头像",
    "target_skin": "Abyss Flower（目标）／Shell Princess（当前候选）",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c513",
      "role": "icon-full/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1072544,
      "paid_bundle_bytes": 1072960,
      "private_unique_capacity_bytes": 518530,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c513",
          "name": "小美人鱼",
          "skin": "03",
          "role": "icon-full/hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c513_03",
          "sha256": "a7936bcc22be8841548b23189adac890bdc5abd4c7c3c1548b30d74669194410",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c513",
          "skin": "03",
          "role": "icon-full/hd",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c513_icon-full_hd_preserve_20261101_234054_903166.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "a7936bcc22be8841548b23189adac890bdc5abd4c7c3c1548b30d74669194410",
          "runtime_verified": false
        }
      },
      {
        "source": "work/research/restore_reported_missing.json",
        "record": {
          "character": "c513",
          "role": "icon-full/hd",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c513_icon-full_hd_preserve_20261109_234856_715774.json",
          "readback": true,
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c513_icon-full_hd_preserve_20261101_234054_903166.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c513_icon-full_hd_preserve_20261109_234856_715774.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "720170c1f4d64ee4ff6ba56798dfc78fa737f997e403144d4cb7ee96933b6921",
    "actual_sha256": "720170c1f4d64ee4ff6ba56798dfc78fa737f997e403144d4cb7ee96933b6921",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "b120e0a7ca0fde05f9d27af66e741dcaf43d2bb0abd47c2bf35a0082ad129eff",
      "bundle_key": "icons-char-full(hd)_assets_c513_00_7b4714745fa0fb72df415daa06a3a5c5.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c513_icon_full_hd_ext_20261125_225846_947321.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c513\\icon-full_hd\\nikke_helper_c513_03_icon-full_hd_f983ef697f3a65bb6f15.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c513",
    "name": "小美人鱼",
    "column": "si",
    "label": "编队SI头像",
    "target_skin": "Abyss Flower（目标）／Shell Princess（当前候选）",
    "operation": "已投放并整包读回",
    "current_file": "投放时读回一致",
    "content_check": "Sprite像素与付费源一致，非目标对象和纹理保持",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "evidence_file": "work/research/fill_available/si_applied.json"
  },
  {
    "character": "c513",
    "name": "小美人鱼",
    "column": "voice_ja",
    "label": "语音（日语）",
    "target_skin": "Abyss Flower（目标）／Shell Princess（当前候选）",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "实机确认通过",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": "已换(03)",
    "runtime_feedback": "与字幕同步确认",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c513",
    "name": "小美人鱼",
    "column": "subtitle",
    "label": "字幕（日语）",
    "target_skin": "Abyss Flower（目标）／Shell Princess（当前候选）",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "实机确认通过",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": {
      "rows": 8
    },
    "target_record": "字幕已指向皮肤键 8/8 行，日文文本齐全",
    "runtime_feedback": "用户反馈语音与字幕已能对上",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c513",
    "name": "小美人鱼",
    "column": "type",
    "label": "Type（替换分类）",
    "target_skin": "Abyss Flower（目标）／Shell Princess（当前候选）",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "T1 小于默认 / T2 大于默认",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "details": [
      {
        "项目": "攻击动画·瞄准",
        "Type": "T2 大于默认",
        "默认字节": 4337824,
        "付费字节": 4372832,
        "私有压缩槽容量": 1661792
      },
      {
        "项目": "攻击动画·掩体",
        "Type": "T1 小于默认 / S 共享",
        "默认字节": 4688608,
        "付费字节": 4646480,
        "私有压缩槽容量": 2047988
      },
      {
        "项目": "SD小人模型",
        "Type": "T2 大于默认",
        "默认字节": 537056,
        "付费字节": 864656,
        "私有压缩槽容量": 314354
      },
      {
        "项目": "SD小人动画",
        "Type": "T2 大于默认",
        "默认字节": 1803152,
        "付费字节": 3810352,
        "私有压缩槽容量": 1156352
      },
      {
        "项目": "小头像",
        "Type": "T1 小于默认",
        "默认字节": 144864,
        "付费字节": 143856,
        "私有压缩槽容量": 116917
      },
      {
        "项目": "大头像",
        "Type": "T2 大于默认",
        "默认字节": 1072544,
        "付费字节": 1072960,
        "私有压缩槽容量": 518530
      },
      {
        "项目": "立绘素材",
        "Type": "立绘单项",
        "默认字节": 4870000,
        "付费字节": 5612704,
        "私有压缩槽容量": 1714323
      },
      {
        "项目": "立绘预制体",
        "Type": "立绘单项",
        "默认字节": 15072,
        "付费字节": 745696,
        "私有压缩槽容量": 3665
      }
    ]
  },
  {
    "character": "c223",
    "name": "娜由塔",
    "column": "skin",
    "label": "目标皮肤",
    "target_skin": "无为",
    "operation": "目标信息",
    "current_file": "不适用",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "不适用",
    "replacement_recorded": false
  },
  {
    "character": "c223",
    "name": "娜由塔",
    "column": "standing",
    "label": "立绘",
    "target_skin": "无为",
    "standing_state": "partial",
    "components": [
      {
        "character": "c223",
        "name": "娜由塔",
        "column": "standing/hd",
        "label": "立绘素材",
        "target_skin": "无为",
        "operation": "已写入并读回校验",
        "current_file": "文件与候选一致",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "实机确认通过",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c223",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 12658240,
          "paid_bundle_bytes": 15063136,
          "private_unique_capacity_bytes": 150257,
          "shared_unique_chunks": 136,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": true,
        "evidence": [
          {
            "source": "work/research/c223_lobby_hd_joint/joint_current/applied.json",
            "record": {
              "character": "c223",
              "role": "standing/hd",
              "written": true,
              "changed_chunks": 99,
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_lobby_hd_joint_20261201_232136_194908.json",
              "complete_bundle_readback": true,
              "outside_allowed_references_preserved": true,
              "runtime_verified": true,
              "bundles": [
                {
                  "key": "spinestandingcharactergroup(hd)_assets_spine/standing/c223/00_hd_367b7089b389df1b528ac3df896b4685.bundle",
                  "sha256": "0056faecc743a8c7ce9eb06b629d4a4458c86362a99905f3d53be5c1682cee6e"
                },
                {
                  "key": "spinestandingprefabgroup(hd)_assets_spine/standing/c223/00_action_13edc04248224dc2e0a9e2ae39e19bbf.bundle",
                  "sha256": "8045ba8c87229c67536974e445e9b8de1fc98697aaeb2fdc798d4c8d9390f4a9"
                }
              ],
              "runtime_feedback": "用户确认娜由塔高清立绘与独立动作均正常"
            }
          }
        ],
        "type": "T2 大于默认 / S 共享",
        "expected_sha256": "12d73fc8459ffbb8f04da3468f9eccb0d740336012f1fc006eb062a2f5fb9ccd",
        "actual_sha256": "12d73fc8459ffbb8f04da3468f9eccb0d740336012f1fc006eb062a2f5fb9ccd",
        "replacement_active": true,
        "rollback_recorded": false,
        "runtime_feedback": "用户确认新版联合立绘与动作观感正常、触摸反应无卡死",
        "runtime_evidence": null,
        "next_step": null,
        "target_record": {
          "character": "c223",
          "name": "娜由塔",
          "skin": "01",
          "role": "standing_hd",
          "group": "dp",
          "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c223/00_hd_713490ddd2c786329dcdd9fc2b081298.bundle",
          "sha256": "12d73fc8459ffbb8f04da3468f9eccb0d740336012f1fc006eb062a2f5fb9ccd",
          "source": "work/post-update-standing-sources/c223/joint_layout/layout/applied.json",
          "runtime_status": "待实机确认",
          "runtime_verified": false,
          "actual_sha256": "12d73fc8459ffbb8f04da3468f9eccb0d740336012f1fc006eb062a2f5fb9ccd",
          "status": "文件与候选一致"
        }
      },
      {
        "character": "c223",
        "name": "娜由塔",
        "column": "standing/normal",
        "label": "立绘预制体",
        "target_skin": "无为",
        "operation": "已回退到更新后的官方基线（大厅加载异常）",
        "current_file": "未覆盖当前检查",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "实机失败（大厅卡住），已回退",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c223",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "较小",
          "default_bundle_bytes": 15120,
          "paid_bundle_bytes": 15104,
          "private_unique_capacity_bytes": 3689,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c223",
              "name": "娜由塔",
              "skin": "01",
              "role": "standing/normal",
              "runtime_verified": false,
              "status": "本轮已写入并读回",
              "pending_chunks": 1,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c223_01",
              "sha256": "d5175c050a06206d5f47f48b2818c4de39e9cd9629b53fec57c91e849aaab3c9",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_standing_normal_preserve_20261110_230010_601993.json",
              "complete_bundle_readback": true
            }
          },
          {
            "source": "work/research/preview_sd_20261101/applied.json",
            "record": {
              "character": "c223",
              "skin": "01",
              "role": "standing/normal",
              "encoding": "native",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_standing_normal_preserve_20261101_234104_579289.json",
              "complete_bundle_readback": true,
              "candidate_sha256": "d5175c050a06206d5f47f48b2818c4de39e9cd9629b53fec57c91e849aaab3c9",
              "runtime_verified": false
            }
          }
        ],
        "type": "T1 小于默认",
        "target_record": {
          "operation": "已回退到更新后的官方基线（大厅加载异常）",
          "sha256": "e76e53c685096c96bd5d238787355c9c02866b8ce36edd1b983dbf5718c0f40a",
          "bundle_key": "spinestandingprefabgroup(hd)_assets_spine/standing/c223/00_normal_d26d143d9344c591f3adcca7cabbfa24.bundle",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_standing_normal_ext_20261125_234022_802049.json",
          "runtime_verified": false,
          "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
          "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c223\\standing_normal\\nikke_helper_c223_01_standing_normal_e3b0c44298fc1c149afb.resS",
          "rollback_recorded": true
        },
        "replacement_active": false,
        "rollback_recorded": true,
        "runtime_feedback": "立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
        "runtime_evidence": null,
        "next_step": null
      }
    ],
    "complete_pairing": false,
    "replacement_recorded": true,
    "historical_operation_recorded": true,
    "operation": "已处理 1/2 项，立绘尚未全部配套",
    "current_file": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查",
    "runtime": "待配套",
    "runtime_feedback": "立绘素材：用户确认新版联合立绘与动作观感正常、触摸反应无卡死；立绘预制体：立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
    "content_check": "素材、预制体和相互引用一起核对；两个包不一定都要改，但复用必须有兼容证据",
    "next_step": "按一项立绘任务处理素材与预制体，配套完成后统一验收",
    "pending_components": [
      "立绘预制体"
    ],
    "component_classifications": [
      {
        "role": "standing/hd",
        "label": "立绘素材",
        "classification": {
          "character": "c223",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 12658240,
          "paid_bundle_bytes": 15063136,
          "private_unique_capacity_bytes": 150257,
          "shared_unique_chunks": 136,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      },
      {
        "role": "standing/normal",
        "label": "立绘预制体",
        "classification": {
          "character": "c223",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "较小",
          "default_bundle_bytes": 15120,
          "paid_bundle_bytes": 15104,
          "private_unique_capacity_bytes": 3689,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      }
    ],
    "evidence": [
      {
        "source": "work/research/c223_lobby_hd_joint/joint_current/applied.json",
        "record": {
          "character": "c223",
          "role": "standing/hd",
          "written": true,
          "changed_chunks": 99,
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_lobby_hd_joint_20261201_232136_194908.json",
          "complete_bundle_readback": true,
          "outside_allowed_references_preserved": true,
          "runtime_verified": true,
          "bundles": [
            {
              "key": "spinestandingcharactergroup(hd)_assets_spine/standing/c223/00_hd_367b7089b389df1b528ac3df896b4685.bundle",
              "sha256": "0056faecc743a8c7ce9eb06b629d4a4458c86362a99905f3d53be5c1682cee6e"
            },
            {
              "key": "spinestandingprefabgroup(hd)_assets_spine/standing/c223/00_action_13edc04248224dc2e0a9e2ae39e19bbf.bundle",
              "sha256": "8045ba8c87229c67536974e445e9b8de1fc98697aaeb2fdc798d4c8d9390f4a9"
            }
          ],
          "runtime_feedback": "用户确认娜由塔高清立绘与独立动作均正常"
        }
      },
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c223",
          "name": "娜由塔",
          "skin": "01",
          "role": "standing/normal",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 1,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c223_01",
          "sha256": "d5175c050a06206d5f47f48b2818c4de39e9cd9629b53fec57c91e849aaab3c9",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_standing_normal_preserve_20261110_230010_601993.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c223",
          "skin": "01",
          "role": "standing/normal",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_standing_normal_preserve_20261101_234104_579289.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "d5175c050a06206d5f47f48b2818c4de39e9cd9629b53fec57c91e849aaab3c9",
          "runtime_verified": false
        }
      }
    ]
  },
  {
    "character": "c223",
    "name": "娜由塔",
    "column": "standing/action",
    "label": "立绘动作",
    "target_skin": "无为",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "实机确认通过",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c223",
      "role": "standing/action",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较小",
      "default_bundle_bytes": 9493088,
      "paid_bundle_bytes": 9290416,
      "private_unique_capacity_bytes": 131925,
      "shared_unique_chunks": 107,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work/research/c223_lobby_hd_joint/joint_current/applied.json",
        "record": {
          "character": "c223",
          "role": "standing/action",
          "written": true,
          "changed_chunks": 99,
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_lobby_hd_joint_20261201_232136_194908.json",
          "complete_bundle_readback": true,
          "outside_allowed_references_preserved": true,
          "runtime_verified": true,
          "bundles": [
            {
              "key": "spinestandingcharactergroup(hd)_assets_spine/standing/c223/00_hd_367b7089b389df1b528ac3df896b4685.bundle",
              "sha256": "0056faecc743a8c7ce9eb06b629d4a4458c86362a99905f3d53be5c1682cee6e"
            },
            {
              "key": "spinestandingprefabgroup(hd)_assets_spine/standing/c223/00_action_13edc04248224dc2e0a9e2ae39e19bbf.bundle",
              "sha256": "8045ba8c87229c67536974e445e9b8de1fc98697aaeb2fdc798d4c8d9390f4a9"
            }
          ],
          "runtime_feedback": "用户确认娜由塔高清立绘与独立动作均正常"
        }
      }
    ],
    "type": "T1 小于默认 / S 共享",
    "expected_sha256": "8ea5ae1cefeff2287c9da3ff29a42c10bee10db05a6e755332c95a2521ed7818",
    "actual_sha256": "8ea5ae1cefeff2287c9da3ff29a42c10bee10db05a6e755332c95a2521ed7818",
    "replacement_active": true,
    "rollback_recorded": false,
    "runtime_feedback": "用户确认新版联合立绘与动作观感正常、触摸反应无卡死",
    "runtime_evidence": null,
    "next_step": null,
    "target_record": {
      "character": "c223",
      "name": "娜由塔",
      "skin": "01",
      "role": "standing_action",
      "group": "dp",
      "bundle_key": "spinestandingprefabgroup(hd)_assets_spine/standing/c223/00_action_1a15ae6da8f8718cfd557abe21082b2d.bundle",
      "sha256": "8ea5ae1cefeff2287c9da3ff29a42c10bee10db05a6e755332c95a2521ed7818",
      "source": "work/post-update-standing-sources/c223/joint_layout/layout/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "8ea5ae1cefeff2287c9da3ff29a42c10bee10db05a6e755332c95a2521ed7818",
      "status": "文件与候选一致"
    },
    "action_inventory": {
      "默认独立动作包": [
        "spinestandingprefabgroup(hd)_assets_spine/standing/c223/00_action_1a15ae6da8f8718cfd557abe21082b2d.bundle"
      ],
      "目标独立动作包": [
        "spinestandingprefabgroup(hd)_assets_spine/standing/c223/01_action_44a86df1cb3b4047721d10d4176578b0.bundle"
      ],
      "目标独立演出包": []
    },
    "action_mode": "independent"
  },
  {
    "character": "c223",
    "name": "娜由塔",
    "column": "combat/aim_hd",
    "label": "攻击动画·瞄准",
    "target_skin": "无为",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c223",
      "role": "combat/aim_hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 4366480,
      "paid_bundle_bytes": 4424512,
      "private_unique_capacity_bytes": 1966378,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c223",
          "name": "娜由塔",
          "skin": "01",
          "role": "combat/aim_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 52,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c223_aim_candidate",
          "sha256": "fff0c9d41268467162db4b1712eb90f1f53ea55c507f4db665491d682b454613",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_combat_aim_hd_preserve_20261110_230012_178711.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c223_combat_aim_hd_preserve_20261030_231658_221160.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c223_combat_aim_hd_preserve_20261110_230012_178711.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c223_combat_aim_hd_preserve_20261201_220627_615180.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "7e6931eb25d6d6b1e4cf3f8259c0970c919b3ebd7a026f56165e0905b3d0d598",
    "actual_sha256": "7e6931eb25d6d6b1e4cf3f8259c0970c919b3ebd7a026f56165e0905b3d0d598",
    "target_record": {
      "character": "c223",
      "name": "娜由塔",
      "skin": "01",
      "role": "combat_aim_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c223/00/aim_hd_b4f5e7392fc5167a8adf8551b93ee2af.bundle",
      "sha256": "7e6931eb25d6d6b1e4cf3f8259c0970c919b3ebd7a026f56165e0905b3d0d598",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "7e6931eb25d6d6b1e4cf3f8259c0970c919b3ebd7a026f56165e0905b3d0d598",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim(合并)、cover(合并)；未覆盖 aim-shooting: 分片压缩容量不足，保留默认配置",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c223",
    "name": "娜由塔",
    "column": "combat/cover_hd",
    "label": "攻击动画·掩体",
    "target_skin": "无为",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c223",
      "role": "combat/cover_hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较大",
      "default_bundle_bytes": 4644976,
      "paid_bundle_bytes": 4704448,
      "private_unique_capacity_bytes": 2297284,
      "shared_unique_chunks": 2,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c223",
          "name": "娜由塔",
          "skin": "01",
          "role": "combat/cover_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 47,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\combat_20261030\\c223_cover_candidate",
          "sha256": "b24f552d90a7e641901c2d682704cdb63e31f9eec3f9de945025467198b92e15",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_combat_cover_hd_preserve_20261110_230014_329304.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c223_combat_cover_hd_preserve_20261030_225850_349115.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c223_combat_cover_hd_preserve_20261110_230014_329304.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c223_combat_cover_hd_preserve_20261201_220631_080778.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认 / S 共享",
    "expected_sha256": "548f1d69c4c6716d7056899cac35ffc4fd856b278a94901023c62c0127c369f8",
    "actual_sha256": "548f1d69c4c6716d7056899cac35ffc4fd856b278a94901023c62c0127c369f8",
    "target_record": {
      "character": "c223",
      "name": "娜由塔",
      "skin": "01",
      "role": "combat_cover_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c223/00/cover_hd_7d8944e0d592e68066b167a4117fec4c.bundle",
      "sha256": "548f1d69c4c6716d7056899cac35ffc4fd856b278a94901023c62c0127c369f8",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "548f1d69c4c6716d7056899cac35ffc4fd856b278a94901023c62c0127c369f8",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim(合并)、cover(合并)；未覆盖 aim-shooting: 分片压缩容量不足，保留默认配置",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c223",
    "name": "娜由塔",
    "column": "burst",
    "label": "大招动画",
    "target_skin": "无为",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "实机失败，已回退",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "blocked_reason": "扩展IDX帧实机失败：catalog缓冲区8663B，IDX帧103033B，已回退；外置流尚未验证",
    "not_replaced_reason": "尚未建立大招动画迁移路径",
    "next_step": null,
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "854dba9eb71beb5171bd9f37de60e7da940d171116571f6d8d0a35967d95c7a2",
      "bundle_key": "spotskillcutscene_assets_c223_00_cut_scene_a0e7f15514992e77ff2b265b74cb6b87.bundle",
      "source": "work/research/burst_c223/graph_candidate/external_expanded_layout/checksum_corrected_applied.json",
      "runtime_verified": false,
      "method": "追加私有帧，310共享片不变；外置resS，原分辨率/编码",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_burst_idx_extend_20261115_181704\\store.cdb.idx",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "修正IDX校验后进战斗失败：Destination span is too small for the chunk，destinationLength=8663B，chunkLength=103033B；catalog缓冲区无法承载扩展帧",
    "runtime_evidence": null
  },
  {
    "character": "c223",
    "name": "娜由塔",
    "column": "sd-character",
    "label": "SD小人模型",
    "target_skin": "无为",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "实机失败（小人不动），已回退",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c223",
      "role": "sd-character",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较大",
      "default_bundle_bytes": 1340528,
      "paid_bundle_bytes": 2804112,
      "private_unique_capacity_bytes": 508978,
      "shared_unique_chunks": 7,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c223",
          "name": "娜由塔",
          "skin": "01",
          "role": "sd-character",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 14,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c223_01",
          "sha256": "8c00dcac010db0c30b5e16de5066605ac8fc158d9dee79c66660ef3ae2805960",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_sd-character_preserve_20261110_230018_311945.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c223",
          "skin": "01",
          "role": "sd-character",
          "encoding": "dxt5",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_sd-character_preserve_20261101_234100_173514.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "8c00dcac010db0c30b5e16de5066605ac8fc158d9dee79c66660ef3ae2805960",
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c223_sd-character_preserve_20261101_234100_173514.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c223_sd-character_preserve_20261110_230018_311945.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "blocked_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "type": "T2 大于默认 / S 共享",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "ea4131cc96327d8c55c8c88e3925998d2706cf3a4c6607b01e86ed4ffad37b20",
      "bundle_key": "sdcharacters_assets_c223_00_var_4a88d8004dbf77d429aba5f6d2198b89.bundle",
      "external_stream": "E:\\game\\nikke\\NIKKE\\game\\NIKKE_Data\\nikke_helper_c223_01_sdm_ce726fab980db315aa6d.resS",
      "external_sha256": "ce726fab980db315aa6d980628c6e19b5934293e6119e5e50e95ab1e2ed91c3d",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_sd_model_external_20261116_221858_386579.json",
      "source": "work/research/sd_model_external/c223_01/layout/applied.json",
      "runtime_verified": false,
      "note": "仅模型；SD动画未替换（容量不足），动作仍为默认",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "只换模型不换动画会导致小人完全不动，模型与动画必须成套替换",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c223",
    "name": "娜由塔",
    "column": "sd-animations",
    "label": "SD小人动画",
    "target_skin": "无为",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c223",
      "role": "sd-animations",
      "category": "1：等大/较小，结构相容后固定布局重建",
      "size_relation": "较小",
      "default_bundle_bytes": 2868176,
      "paid_bundle_bytes": 2566208,
      "private_unique_capacity_bytes": 2037107,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c223",
          "name": "娜由塔",
          "skin": "01",
          "role": "sd-animations",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 37,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c223_01",
          "sha256": "f8ad53e8c135a15d3dda0755a0ce5c1d5fdb6f0281e55969191871b57aa77fef",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_sd-animations_preserve_20261110_230020_263677.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c223",
          "skin": "01",
          "role": "sd-animations",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_sd-animations_preserve_20261101_234102_497617.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "f8ad53e8c135a15d3dda0755a0ce5c1d5fdb6f0281e55969191871b57aa77fef",
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c223_sd-animations_preserve_20261101_234102_497617.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c223_sd-animations_preserve_20261110_230020_263677.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T1 小于默认",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "f8ad53e8c135a15d3dda0755a0ce5c1d5fdb6f0281e55969191871b57aa77fef",
      "runtime_verified": false,
      "source": "work/research/fill_available/report.json + report_extra.json",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true
  },
  {
    "character": "c223",
    "name": "娜由塔",
    "column": "icon-mini/hd",
    "label": "小头像",
    "target_skin": "无为",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c223",
      "role": "icon-mini/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 143776,
      "paid_bundle_bytes": 144608,
      "private_unique_capacity_bytes": 126796,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c223",
          "name": "娜由塔",
          "skin": "01",
          "role": "icon-mini/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 2,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c223_01",
          "sha256": "d4892440ec2407255f48c4c9844275ff6871110886b4ad6111b502d08c0e1b6d",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_icon-mini_hd_preserve_20261110_230015_982048.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c223",
          "skin": "01",
          "role": "icon-mini/hd",
          "encoding": "native",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_icon-mini_hd_preserve_20261101_234056_630288.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "d4892440ec2407255f48c4c9844275ff6871110886b4ad6111b502d08c0e1b6d",
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c223_icon-mini_hd_preserve_20261101_234056_630288.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c223_icon-mini_hd_preserve_20261110_230015_982048.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "3bebaf9176c280ae44e377a9d53b8b2e619854579b7e8169e1801a503a8e0292",
    "actual_sha256": "3bebaf9176c280ae44e377a9d53b8b2e619854579b7e8169e1801a503a8e0292",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "3bebaf9176c280ae44e377a9d53b8b2e619854579b7e8169e1801a503a8e0292",
      "bundle_key": "icons-char-mi(hd)_assets_mi_c223_00_s_3f100a4857e2c3f84b4ee02c95e1b98a.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_icon_mini_hd_ext_20261125_224100_235514.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c223\\icon-mini_hd\\nikke_helper_c223_01_icon-mini_hd_6c68debe1463aca00ca8.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c223",
    "name": "娜由塔",
    "column": "icon-full/hd",
    "label": "大头像",
    "target_skin": "无为",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c223",
      "role": "icon-full/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1063920,
      "paid_bundle_bytes": 1078832,
      "private_unique_capacity_bytes": 383111,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c223",
          "name": "娜由塔",
          "skin": "01",
          "role": "icon-full/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 4,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\preview_sd_20261101\\candidates\\c223_01",
          "sha256": "6bef49a1645fbf31bacd21b66285420878cbfbcb07c26ca1ea077fe135f1b320",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_icon-full_hd_preserve_20261110_230017_077261.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/preview_sd_20261101/applied.json",
        "record": {
          "character": "c223",
          "skin": "01",
          "role": "icon-full/hd",
          "encoding": "dxt5",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_icon-full_hd_preserve_20261101_234058_231503.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "6bef49a1645fbf31bacd21b66285420878cbfbcb07c26ca1ea077fe135f1b320",
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c223_icon-full_hd_preserve_20261101_234058_231503.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c223_icon-full_hd_preserve_20261110_230017_077261.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "c141aae2f3dea27e1660c1a590d504bc42b8a30fdb0b9bb0116cb4f3c0d71985",
    "actual_sha256": "c141aae2f3dea27e1660c1a590d504bc42b8a30fdb0b9bb0116cb4f3c0d71985",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "2e6c757f1aa90f64dee313d13e82e60568aae3a987593044079adb5dfea0ead8",
      "bundle_key": "icons-char-full(hd)_assets_c223_00_dae3961b06d8c148a56b1f69448f7bfc.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c223_icon_full_hd_ext_20261125_225545_195494.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c223\\icon-full_hd\\nikke_helper_c223_01_icon-full_hd_426b5fcfa114b4f6c661.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c223",
    "name": "娜由塔",
    "column": "si",
    "label": "编队SI头像",
    "target_skin": "无为",
    "operation": "已投放并整包读回",
    "current_file": "投放时读回一致",
    "content_check": "Sprite像素与付费源一致，非目标对象和纹理保持",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "evidence_file": "work/research/fill_available/si_applied.json"
  },
  {
    "character": "c223",
    "name": "娜由塔",
    "column": "voice_ja",
    "label": "语音（日语）",
    "target_skin": "无为",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": "已换"
  },
  {
    "character": "c223",
    "name": "娜由塔",
    "column": "subtitle",
    "label": "字幕（日语）",
    "target_skin": "无为",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": {
      "rows": 8
    },
    "target_record": "字幕已指向皮肤键 8/8 行，日文文本齐全"
  },
  {
    "character": "c223",
    "name": "娜由塔",
    "column": "type",
    "label": "Type（替换分类）",
    "target_skin": "无为",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "T1 小于默认 / T2 大于默认",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "details": [
      {
        "项目": "立绘动作",
        "Type": "T1 小于默认 / S 共享",
        "默认字节": 9493088,
        "付费字节": 9290416,
        "私有压缩槽容量": 131925
      },
      {
        "项目": "攻击动画·瞄准",
        "Type": "T2 大于默认",
        "默认字节": 4366480,
        "付费字节": 4424512,
        "私有压缩槽容量": 1966378
      },
      {
        "项目": "攻击动画·掩体",
        "Type": "T2 大于默认 / S 共享",
        "默认字节": 4644976,
        "付费字节": 4704448,
        "私有压缩槽容量": 2297284
      },
      {
        "项目": "SD小人模型",
        "Type": "T2 大于默认 / S 共享",
        "默认字节": 1340528,
        "付费字节": 2804112,
        "私有压缩槽容量": 508978
      },
      {
        "项目": "SD小人动画",
        "Type": "T1 小于默认",
        "默认字节": 2868176,
        "付费字节": 2566208,
        "私有压缩槽容量": 2037107
      },
      {
        "项目": "小头像",
        "Type": "T2 大于默认",
        "默认字节": 143776,
        "付费字节": 144608,
        "私有压缩槽容量": 126796
      },
      {
        "项目": "大头像",
        "Type": "T2 大于默认",
        "默认字节": 1063920,
        "付费字节": 1078832,
        "私有压缩槽容量": 383111
      },
      {
        "项目": "立绘素材",
        "Type": "立绘单项",
        "默认字节": 12658240,
        "付费字节": 15063136,
        "私有压缩槽容量": 150257
      },
      {
        "项目": "立绘预制体",
        "Type": "立绘单项",
        "默认字节": 15120,
        "付费字节": 15104,
        "私有压缩槽容量": 3689
      }
    ]
  },
  {
    "character": "c270",
    "name": "白兔（Blanc）",
    "column": "skin",
    "label": "目标皮肤",
    "target_skin": "Fortune Express",
    "operation": "目标信息",
    "current_file": "不适用",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "不适用",
    "replacement_recorded": false
  },
  {
    "character": "c270",
    "name": "白兔（Blanc）",
    "column": "standing",
    "label": "立绘",
    "target_skin": "Fortune Express",
    "standing_state": "partial",
    "components": [
      {
        "character": "c270",
        "name": "白兔（Blanc）",
        "column": "standing/hd",
        "label": "立绘素材",
        "target_skin": "Fortune Express",
        "operation": "已写入并读回校验",
        "current_file": "文件与候选一致",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "待实机确认",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c270",
          "role": "standing/hd",
          "category": "4：新增对象，迁移器需扩展（仍需检查容量/共享）",
          "size_relation": "较大",
          "default_bundle_bytes": 4834912,
          "paid_bundle_bytes": 9130736,
          "private_unique_capacity_bytes": 1714957,
          "shared_unique_chunks": 7,
          "missing_positions": 0,
          "added_object_types": {
            "Texture2D": 1
          },
          "constraints": [
            "跨包共享：保留共享片",
            "包内重复：同物理片内容必须一致",
            "新增对象：需支持新增和引用映射"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": true,
        "type": "T2 大于默认 / S 共享 / O 新增对象（缓存线索）",
        "expected_sha256": "3e49a5a0e43cf53a295b6954cf079004716b05ea0d4a7519669bb12f38a9f765",
        "actual_sha256": "3e49a5a0e43cf53a295b6954cf079004716b05ea0d4a7519669bb12f38a9f765",
        "target_record": {
          "character": "c270",
          "name": "白兔（Blanc）",
          "skin": "03",
          "role": "standing_hd",
          "group": "dp",
          "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c270/00_hd_65bd449fa97f434ac9c49d7d2b502b1f.bundle",
          "sha256": "3e49a5a0e43cf53a295b6954cf079004716b05ea0d4a7519669bb12f38a9f765",
          "source": "work/research/external_roles/c270/standing_hd/sda_fix/applied.json",
          "runtime_status": "待实机确认",
          "runtime_verified": false,
          "actual_sha256": "3e49a5a0e43cf53a295b6954cf079004716b05ea0d4a7519669bb12f38a9f765",
          "status": "文件与候选一致"
        },
        "replacement_active": true,
        "rollback_recorded": false,
        "runtime_feedback": null,
        "runtime_evidence": null,
        "next_step": null
      },
      {
        "character": "c270",
        "name": "白兔（Blanc）",
        "column": "standing/normal",
        "label": "立绘预制体",
        "target_skin": "Fortune Express",
        "operation": "普通立绘预制体与默认仅引用ID差异，画面由高清立绘包决定",
        "current_file": "随高清立绘",
        "content_check": "归一化对比：对象数量一致，差异仅在外部引用与父子ID",
        "method_validation": "同分类下不作为独立替换项；仅高清立绘包缺省时才会显得未换",
        "runtime": "实机失败（大厅卡住），已回退",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c270",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "较小",
          "default_bundle_bytes": 15120,
          "paid_bundle_bytes": 15104,
          "private_unique_capacity_bytes": 3720,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "type": "T1 小于默认",
        "target_record": {
          "operation": "已回退到更新后的官方基线（大厅加载异常）",
          "sha256": "59b2f04e6dd83a5293832451dc2a243d946bb657a34fb47990e779a99c3feccc",
          "bundle_key": "spinestandingprefabgroup(hd)_assets_spine/standing/c270/00_normal_772ee47a864db4094556f8046a80ec88.bundle",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c270_standing_normal_ext_20261125_234126_823320.json",
          "runtime_verified": false,
          "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
          "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c270\\standing_normal\\nikke_helper_c270_03_standing_normal_e3b0c44298fc1c149afb.resS",
          "rollback_recorded": true
        },
        "replacement_active": false,
        "rollback_recorded": true,
        "runtime_feedback": "立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
        "runtime_evidence": null,
        "next_step": null,
        "evidence_file": "work/research/normal_fix/sources/c270"
      }
    ],
    "complete_pairing": false,
    "replacement_recorded": true,
    "historical_operation_recorded": true,
    "operation": "已处理 1/2 项，立绘尚未全部配套",
    "current_file": "立绘素材：文件与候选一致；立绘预制体：随高清立绘",
    "runtime": "待配套",
    "runtime_feedback": "用户反馈：但是我看白兔是正确替换了啊，而且攻击什么的都是正常的",
    "content_check": "素材、预制体和相互引用一起核对；两个包不一定都要改，但复用必须有兼容证据",
    "next_step": "按一项立绘任务处理素材与预制体，配套完成后统一验收",
    "pending_components": [
      "立绘预制体"
    ],
    "component_classifications": [
      {
        "role": "standing/hd",
        "label": "立绘素材",
        "classification": {
          "character": "c270",
          "role": "standing/hd",
          "category": "4：新增对象，迁移器需扩展（仍需检查容量/共享）",
          "size_relation": "较大",
          "default_bundle_bytes": 4834912,
          "paid_bundle_bytes": 9130736,
          "private_unique_capacity_bytes": 1714957,
          "shared_unique_chunks": 7,
          "missing_positions": 0,
          "added_object_types": {
            "Texture2D": 1
          },
          "constraints": [
            "跨包共享：保留共享片",
            "包内重复：同物理片内容必须一致",
            "新增对象：需支持新增和引用映射"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      },
      {
        "role": "standing/normal",
        "label": "立绘预制体",
        "classification": {
          "character": "c270",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "较小",
          "default_bundle_bytes": 15120,
          "paid_bundle_bytes": 15104,
          "private_unique_capacity_bytes": 3720,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      }
    ],
    "evidence": []
  },
  {
    "character": "c270",
    "name": "白兔（Blanc）",
    "column": "standing/action",
    "label": "立绘动作",
    "target_skin": "Fortune Express",
    "operation": "没有独立动作包，动作随立绘骨架及普通立绘控制器",
    "current_file": "随立绘资源",
    "content_check": "关联项目的投放与检查分别记录，不另行判定动作成功",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "action_inventory": {
      "默认独立动作包": [],
      "目标独立动作包": [],
      "目标独立演出包": []
    },
    "action_mode": "embedded",
    "linked_roles": [
      "standing"
    ],
    "related_resources": [
      {
        "项目": "立绘",
        "操作": "已处理 1/2 项，立绘尚未全部配套",
        "当前检查": "立绘素材：文件与候选一致；立绘预制体：随高清立绘"
      }
    ]
  },
  {
    "character": "c270",
    "name": "白兔（Blanc）",
    "column": "combat/aim_hd",
    "label": "攻击动画·瞄准",
    "target_skin": "Fortune Express",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c270",
      "role": "combat/aim_hd",
      "category": "1：等大/较小，结构相容后固定布局重建",
      "size_relation": "较小",
      "default_bundle_bytes": 4326176,
      "paid_bundle_bytes": 4290224,
      "private_unique_capacity_bytes": 1444771,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c270",
          "name": "白兔（Blanc）",
          "skin": "03",
          "role": "combat/aim_hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c270_03",
          "sha256": "79a1386d34a3709ddfa8ec4e5782cc1e04fea7f7ad0adf9a033f564d9a74f317",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c270_combat_aim_hd_preserve_20261109_224425_292814.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c270_combat_aim_hd_preserve_20261201_220634_407167.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": "written",
    "type": "T1 小于默认",
    "expected_sha256": "b37a6c38d43a82e0f0086e669ece38017b88ed27a44ac90ddc5b916d57ba9fc5",
    "actual_sha256": "b37a6c38d43a82e0f0086e669ece38017b88ed27a44ac90ddc5b916d57ba9fc5",
    "target_record": {
      "character": "c270",
      "name": "白兔（Blanc）",
      "skin": "03",
      "role": "combat_aim_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c270/00/aim_hd_5a1cdec22fa9490fb2ecadb2960cb642.bundle",
      "sha256": "b37a6c38d43a82e0f0086e669ece38017b88ed27a44ac90ddc5b916d57ba9fc5",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "b37a6c38d43a82e0f0086e669ece38017b88ed27a44ac90ddc5b916d57ba9fc5",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：cover(合并)；未覆盖 aim-shooting: 目标配置最长排版仍超出默认长度，不能等长替换；aim: 分片压缩容量不足，保留默认配置",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c270",
    "name": "白兔（Blanc）",
    "column": "combat/cover_hd",
    "label": "攻击动画·掩体",
    "target_skin": "Fortune Express",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "实机确认通过",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c270",
      "role": "combat/cover_hd",
      "category": "1：等大/较小，结构相容后固定布局重建",
      "size_relation": "较小",
      "default_bundle_bytes": 4380368,
      "paid_bundle_bytes": 4357344,
      "private_unique_capacity_bytes": 1805881,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c270",
          "name": "白兔（Blanc）",
          "skin": "03",
          "role": "combat/cover_hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c270_03",
          "sha256": "5017ab096fb6bfbb071fc41891c4bd38e428f49c04b2939f3df68d0fb4a064d7",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c270_combat_cover_hd_preserve_20261109_224427_952407.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c270_combat_cover_hd_preserve_20261201_220637_600860.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": "written",
    "type": "T1 小于默认",
    "expected_sha256": "9d4dda2d8ca7f3a19ce5d5796d06205f8907981c1333e23cccd4ff415a266503",
    "actual_sha256": "9d4dda2d8ca7f3a19ce5d5796d06205f8907981c1333e23cccd4ff415a266503",
    "target_record": {
      "character": "c270",
      "name": "白兔（Blanc）",
      "skin": "03",
      "role": "combat_cover_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c270/00/cover_hd_8b984a5971cb8215842d32441fdb4829.bundle",
      "sha256": "9d4dda2d8ca7f3a19ce5d5796d06205f8907981c1333e23cccd4ff415a266503",
      "source": "work/research/c270_cover_recovery/single_block/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "9d4dda2d8ca7f3a19ce5d5796d06205f8907981c1333e23cccd4ff415a266503",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：cover(合并)；未覆盖 aim-shooting: 目标配置最长排版仍超出默认长度，不能等长替换；aim: 分片压缩容量不足，保留默认配置",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": "我看ok了。",
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c270",
    "name": "白兔（Blanc）",
    "column": "burst",
    "label": "大招动画",
    "target_skin": "Fortune Express",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "not_replaced_reason": "尚未建立大招动画迁移路径",
    "next_step": "定位大招资源及入口，按大小、共享、格式及结构分类后构建",
    "blocked_reason": "尚未建立大招动画迁移路径"
  },
  {
    "character": "c270",
    "name": "白兔（Blanc）",
    "column": "sd-character",
    "label": "SD小人模型",
    "target_skin": "Fortune Express",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "实机失败（小人不动），已回退",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c270",
      "role": "sd-character",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较大",
      "default_bundle_bytes": 702912,
      "paid_bundle_bytes": 840656,
      "private_unique_capacity_bytes": 474191,
      "shared_unique_chunks": 1,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "blocked_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "not_replaced_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "next_step": null,
    "type": "T2 大于默认 / S 共享",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "d1933abe00ac8e981f0b9426c2777ca1424d8c5fc0fa5e3a9d4a33e321f7cb0a",
      "bundle_key": "sdcharacters_assets_c270_00_var_e70ba413569122ca09700b0fbf97535e.bundle",
      "external_stream": "E:\\game\\nikke\\NIKKE\\game\\NIKKE_Data\\nikke_helper_c270_03_sdm_aefb1ac3b117d05e5fab.resS",
      "external_sha256": "aefb1ac3b117d05e5fab156738ee41d49371058eefd616ba1e992690c4a1ca11",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c270_sd_model_external_20261116_221910_539485.json",
      "source": "work/research/sd_model_external/c270_03/layout/applied.json",
      "runtime_verified": false,
      "note": "仅模型；SD动画未替换（容量不足），动作仍为默认",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "只换模型不换动画会导致小人完全不动，模型与动画必须成套替换",
    "runtime_evidence": null
  },
  {
    "character": "c270",
    "name": "白兔（Blanc）",
    "column": "sd-animations",
    "label": "SD小人动画",
    "target_skin": "Fortune Express",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c270",
      "role": "sd-animations",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1024640,
      "paid_bundle_bytes": 3612512,
      "private_unique_capacity_bytes": 658669,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c270",
    "name": "白兔（Blanc）",
    "column": "icon-mini/hd",
    "label": "小头像",
    "target_skin": "Fortune Express",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c270",
      "role": "icon-mini/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 143488,
      "paid_bundle_bytes": 144992,
      "private_unique_capacity_bytes": 99048,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c270",
          "name": "白兔（Blanc）",
          "skin": "03",
          "role": "icon-mini/hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c270_03",
          "sha256": "a1bb5ab22a5dd5ab30452d865cca715cf509ab5771c4c722019ecb6097872e5b",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c270_icon-mini_hd_preserve_20261109_224429_881755.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": "written",
    "type": "T2 大于默认",
    "expected_sha256": "b303dabde61333c0cb6208d6b759300ae309e17ecb574d2d97d7ce0ca4d3aa17",
    "actual_sha256": "b303dabde61333c0cb6208d6b759300ae309e17ecb574d2d97d7ce0ca4d3aa17",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "b303dabde61333c0cb6208d6b759300ae309e17ecb574d2d97d7ce0ca4d3aa17",
      "bundle_key": "icons-char-mi(hd)_assets_mi_c270_00_s_25afdbbcd32089f487f81afd7cd75156.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c270_icon_mini_hd_ext_20261125_224301_479901.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c270\\icon-mini_hd\\nikke_helper_c270_03_icon-mini_hd_24d76b1293a88539448c.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c270",
    "name": "白兔（Blanc）",
    "column": "icon-full/hd",
    "label": "大头像",
    "target_skin": "Fortune Express",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c270",
      "role": "icon-full/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1063008,
      "paid_bundle_bytes": 1075024,
      "private_unique_capacity_bytes": 287872,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c270",
          "name": "白兔（Blanc）",
          "skin": "03",
          "role": "icon-full/hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c270_03",
          "sha256": "c6f221373cb250f155c250bd01f3f091365a6c5622edee2d2244190a62af317c",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c270_icon-full_hd_preserve_20261109_224431_400142.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": "written",
    "type": "T2 大于默认",
    "expected_sha256": "8e6e500dab208fca2cba5d9389700ed0c7869158c08776c6cfde03c5f247d174",
    "actual_sha256": "8e6e500dab208fca2cba5d9389700ed0c7869158c08776c6cfde03c5f247d174",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "8e6e500dab208fca2cba5d9389700ed0c7869158c08776c6cfde03c5f247d174",
      "bundle_key": "icons-char-full(hd)_assets_c270_00_2e5f3d5b1f877f32cf9615f0268a42f9.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c270_icon_full_hd_ext_20261125_225640_521403.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c270\\icon-full_hd\\nikke_helper_c270_03_icon-full_hd_88676b3b19ac231e236f.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c270",
    "name": "白兔（Blanc）",
    "column": "si",
    "label": "编队SI头像",
    "target_skin": "Fortune Express",
    "operation": "已投放并整包读回",
    "current_file": "投放时读回一致",
    "content_check": "Sprite像素与付费源一致，非目标对象和纹理保持",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "evidence_file": "work/research/fill_available/si_applied.json"
  },
  {
    "character": "c270",
    "name": "白兔（Blanc）",
    "column": "voice_ja",
    "label": "语音（日语）",
    "target_skin": "Fortune Express",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": "已换(03)"
  },
  {
    "character": "c270",
    "name": "白兔（Blanc）",
    "column": "subtitle",
    "label": "字幕（日语）",
    "target_skin": "Fortune Express",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": {
      "rows": 8
    },
    "target_record": "字幕已指向皮肤键 8/8 行，日文文本齐全"
  },
  {
    "character": "c270",
    "name": "白兔（Blanc）",
    "column": "type",
    "label": "Type（替换分类）",
    "target_skin": "Fortune Express",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "T1 小于默认 / T2 大于默认",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "details": [
      {
        "项目": "攻击动画·瞄准",
        "Type": "T1 小于默认",
        "默认字节": 4326176,
        "付费字节": 4290224,
        "私有压缩槽容量": 1444771
      },
      {
        "项目": "攻击动画·掩体",
        "Type": "T1 小于默认",
        "默认字节": 4380368,
        "付费字节": 4357344,
        "私有压缩槽容量": 1805881
      },
      {
        "项目": "SD小人模型",
        "Type": "T2 大于默认 / S 共享",
        "默认字节": 702912,
        "付费字节": 840656,
        "私有压缩槽容量": 474191
      },
      {
        "项目": "SD小人动画",
        "Type": "T2 大于默认",
        "默认字节": 1024640,
        "付费字节": 3612512,
        "私有压缩槽容量": 658669
      },
      {
        "项目": "小头像",
        "Type": "T2 大于默认",
        "默认字节": 143488,
        "付费字节": 144992,
        "私有压缩槽容量": 99048
      },
      {
        "项目": "大头像",
        "Type": "T2 大于默认",
        "默认字节": 1063008,
        "付费字节": 1075024,
        "私有压缩槽容量": 287872
      },
      {
        "项目": "立绘素材",
        "Type": "立绘单项",
        "默认字节": 4834912,
        "付费字节": 9130736,
        "私有压缩槽容量": 1714957
      },
      {
        "项目": "立绘预制体",
        "Type": "立绘单项",
        "默认字节": 15120,
        "付费字节": 15104,
        "私有压缩槽容量": 3720
      }
    ]
  },
  {
    "character": "c019",
    "name": "玛丽安女王（Marian: Queen）",
    "column": "skin",
    "label": "目标皮肤",
    "target_skin": "Last Affection",
    "operation": "目标信息",
    "current_file": "不适用",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "不适用",
    "replacement_recorded": false
  },
  {
    "character": "c019",
    "name": "玛丽安女王（Marian: Queen）",
    "column": "standing",
    "label": "立绘",
    "target_skin": "Last Affection",
    "standing_state": "partial",
    "components": [
      {
        "character": "c019",
        "name": "玛丽安女王（Marian: Queen）",
        "column": "standing/hd",
        "label": "立绘素材",
        "target_skin": "Last Affection",
        "operation": "本轮已写入并整包读回",
        "current_file": "文件与候选一致",
        "content_check": "14个对象，默认ID和源纹理编码字节保留；字段检查通过",
        "method_validation": "两种解析器通过；普通立绘以原schema辅助解析，类型树精简和跨包流仍待实机确认",
        "runtime": "待实机确认",
        "replacement_method": "完整对象图、统一编码纹理流、共享槽EOS保护",
        "classification": {
          "character": "c019",
          "role": "standing/hd",
          "category": "4：新增对象，迁移器需扩展（仍需检查容量/共享）",
          "size_relation": "较小",
          "default_bundle_bytes": 9424832,
          "paid_bundle_bytes": 7179264,
          "private_unique_capacity_bytes": 138669,
          "shared_unique_chunks": 103,
          "missing_positions": 0,
          "added_object_types": {
            "Material": 1
          },
          "constraints": [
            "跨包共享：保留共享片",
            "新增对象：需支持新增和引用映射"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "原生纹理编码字节不变，无额外缩图或重编码",
          "resolution_check": "保持付费源原生尺寸",
          "reference_and_skeleton_check": "完整图与既有HD依赖字段已核验；运行期未确认",
          "structure_evidence": "work/research/c019_lobby_hd_joint/family_install/applied.json"
        },
        "replacement_recorded": true,
        "type": "完整图 / S 共享",
        "expected_sha256": "096719e7d30b5880dd81b0fe9dbccc35c77bd433956da9f6ce18531d0c316877",
        "actual_sha256": "096719e7d30b5880dd81b0fe9dbccc35c77bd433956da9f6ce18531d0c316877",
        "target_record": {
          "character": "c019",
          "name": "玛丽安女王（Marian: Queen）",
          "skin": "01",
          "role": "standing_hd",
          "group": "dp",
          "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c019/00_hd_16332f0bfd38e10e49e017f51bbf3ea0.bundle",
          "sha256": "096719e7d30b5880dd81b0fe9dbccc35c77bd433956da9f6ce18531d0c316877",
          "source": "work/research/c019_crash_rebuild/hierarchy/layout/applied.json",
          "runtime_status": "待实机确认",
          "runtime_verified": false,
          "actual_sha256": "096719e7d30b5880dd81b0fe9dbccc35c77bd433956da9f6ce18531d0c316877",
          "status": "文件与候选一致"
        },
        "runtime_feedback": null,
        "runtime_evidence": null,
        "next_step": null,
        "replacement_active": true,
        "rollback_recorded": false,
        "evidence_file": "work/research/c019_lobby_hd_joint/family_install/applied.json",
        "scope": "高清立绘+动作槽普通控制器；普通立绘保持原版；不含decadent特殊演出",
        "evidence": [
          {
            "source": "work/research/c019_lobby_hd_joint/family_install/applied.json",
            "record": {
              "operation": "本轮已写入并整包读回",
              "sha256": "92b06a48b85e27fccf280c3ac1cbe2cc931ffe9df13d084703fe2b61080430fa",
              "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c019/00_hd_c48b4bde3319c3aa3b13b3a2e7ec1bf1.bundle",
              "source": "work/research/c019_lobby_hd_joint/family_install/applied.json",
              "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c019_lobby_family_20261114_182801_995212.json",
              "runtime_verified": false,
              "objects": 14
            }
          }
        ]
      },
      {
        "character": "c019",
        "name": "玛丽安女王（Marian: Queen）",
        "column": "standing/normal",
        "label": "立绘预制体",
        "target_skin": "Last Affection",
        "operation": "已回退到更新后的官方基线（大厅加载异常）",
        "current_file": "未覆盖当前检查",
        "content_check": "对象数 默认76 / 付费49",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "实机失败（大厅卡住），已回退",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c019",
          "role": "standing/normal",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较小",
          "default_bundle_bytes": 914880,
          "paid_bundle_bytes": 677344,
          "private_unique_capacity_bytes": 53745,
          "shared_unique_chunks": 5,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "blocked_reason": "付费包结构不同（49 对 76 对象），属新对象图迁移；且高清立绘受共享分片限制",
        "type": "T1 小于默认 / S 共享",
        "target_record": {
          "operation": "已回退到更新后的官方基线（大厅加载异常）",
          "sha256": "bda090f10dda4943886e800bfc2a1ee94b73a64e0ff95d8360a34691e5f91364",
          "bundle_key": "spinestandingprefabgroup(hd)_assets_spine/standing/c019/00_normal_9ea3d61d0dd35ea2c0773c6ba628d3e8.bundle",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c019_standing_normal_ext_20261125_231725_620988.json",
          "runtime_verified": false,
          "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
          "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c019\\standing_normal\\nikke_helper_c019_01_standing_normal_dde968a075be89c5431c.resS",
          "rollback_recorded": true
        },
        "replacement_active": false,
        "rollback_recorded": true,
        "runtime_feedback": "立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
        "runtime_evidence": null,
        "next_step": null,
        "not_replaced_reason": "付费包结构不同（49 对 76 对象），属新对象图迁移；且高清立绘受共享分片限制",
        "evidence_file": "work/research/normal_fix/sources/c019"
      }
    ],
    "complete_pairing": false,
    "replacement_recorded": true,
    "historical_operation_recorded": true,
    "operation": "已处理 1/2 项，立绘尚未全部配套",
    "current_file": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查",
    "runtime": "待配套",
    "runtime_feedback": "立绘预制体：立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
    "content_check": "素材、预制体和相互引用一起核对；两个包不一定都要改，但复用必须有兼容证据",
    "next_step": "按一项立绘任务处理素材与预制体，配套完成后统一验收",
    "pending_components": [
      "立绘预制体"
    ],
    "component_classifications": [
      {
        "role": "standing/hd",
        "label": "立绘素材",
        "classification": {
          "character": "c019",
          "role": "standing/hd",
          "category": "4：新增对象，迁移器需扩展（仍需检查容量/共享）",
          "size_relation": "较小",
          "default_bundle_bytes": 9424832,
          "paid_bundle_bytes": 7179264,
          "private_unique_capacity_bytes": 138669,
          "shared_unique_chunks": 103,
          "missing_positions": 0,
          "added_object_types": {
            "Material": 1
          },
          "constraints": [
            "跨包共享：保留共享片",
            "新增对象：需支持新增和引用映射"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "原生纹理编码字节不变，无额外缩图或重编码",
          "resolution_check": "保持付费源原生尺寸",
          "reference_and_skeleton_check": "完整图与既有HD依赖字段已核验；运行期未确认",
          "structure_evidence": "work/research/c019_lobby_hd_joint/family_install/applied.json"
        }
      },
      {
        "role": "standing/normal",
        "label": "立绘预制体",
        "classification": {
          "character": "c019",
          "role": "standing/normal",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较小",
          "default_bundle_bytes": 914880,
          "paid_bundle_bytes": 677344,
          "private_unique_capacity_bytes": 53745,
          "shared_unique_chunks": 5,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      }
    ],
    "evidence": [
      {
        "source": "work/research/c019_lobby_hd_joint/family_install/applied.json",
        "record": {
          "operation": "本轮已写入并整包读回",
          "sha256": "92b06a48b85e27fccf280c3ac1cbe2cc931ffe9df13d084703fe2b61080430fa",
          "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c019/00_hd_c48b4bde3319c3aa3b13b3a2e7ec1bf1.bundle",
          "source": "work/research/c019_lobby_hd_joint/family_install/applied.json",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c019_lobby_family_20261114_182801_995212.json",
          "runtime_verified": false,
          "objects": 14
        }
      }
    ]
  },
  {
    "character": "c019",
    "name": "玛丽安女王（Marian: Queen）",
    "column": "standing/action",
    "label": "立绘动作",
    "target_skin": "Last Affection",
    "operation": "本轮已写入并整包读回",
    "current_file": "文件与候选一致",
    "content_check": "121个对象，默认ID和源纹理编码字节保留；字段检查通过；采用付费normal的普通控制器，不含decadent特殊演出",
    "method_validation": "两种解析器通过；普通立绘以原schema辅助解析，类型树精简和跨包流仍待实机确认",
    "runtime": "待实机确认",
    "replacement_method": "完整对象图、统一编码纹理流、共享槽EOS保护",
    "classification": {
      "texture_format_check": "原生纹理编码字节不变，无额外缩图或重编码",
      "resolution_check": "保持付费源原生尺寸",
      "reference_and_skeleton_check": "完整图与既有HD依赖字段已核验；运行期未确认",
      "structure_evidence": "work/research/c019_lobby_hd_joint/family_install/applied.json"
    },
    "replacement_recorded": true,
    "expected_sha256": "f9162fb9a3eeb544b9e7002a09fb11f922151ee263fa1c32cd013aa9ff0b4447",
    "actual_sha256": "f9162fb9a3eeb544b9e7002a09fb11f922151ee263fa1c32cd013aa9ff0b4447",
    "target_record": {
      "character": "c019",
      "name": "玛丽安女王（Marian: Queen）",
      "skin": "01",
      "role": "standing_action",
      "group": "dp",
      "bundle_key": "spinestandingprefabgroup(hd)_assets_spine/standing/c019/00_action_d29ad21e6827cd48e9065890f884a842.bundle",
      "sha256": "f9162fb9a3eeb544b9e7002a09fb11f922151ee263fa1c32cd013aa9ff0b4447",
      "source": "work/research/c019_crash_rebuild/hierarchy/layout/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "f9162fb9a3eeb544b9e7002a09fb11f922151ee263fa1c32cd013aa9ff0b4447",
      "status": "文件与候选一致"
    },
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": "对独立动作、背景、Timeline和粒子配置分别分类，核对共享关系后再迁移",
    "replacement_active": true,
    "rollback_recorded": false,
    "action_inventory": {
      "默认独立动作包": [
        "spinestandingprefabgroup(hd)_assets_spine/standing/c019/00_action_d29ad21e6827cd48e9065890f884a842.bundle"
      ],
      "目标独立动作包": [],
      "目标独立演出包": [
        "spinestandingprefabgroup(hd)_assets_spine/standing/c019/01_decadent_a575dd61b670211513bc0fb4b523f38c.bundle"
      ]
    },
    "action_mode": "independent",
    "evidence_file": "work/research/c019_lobby_hd_joint/family_install/applied.json",
    "scope": "高清立绘+动作槽普通控制器；普通立绘保持原版；不含decadent特殊演出",
    "evidence": [
      {
        "source": "work/research/c019_lobby_hd_joint/family_install/applied.json",
        "record": {
          "operation": "本轮已写入并整包读回",
          "sha256": "4e365dbdd450137e95a65a075989d97de78eda672efe86573205a8bae1bb9ed5",
          "bundle_key": "spinestandingprefabgroup(hd)_assets_spine/standing/c019/00_action_0819716072e8bd980f4fb1e43db551bc.bundle",
          "source": "work/research/c019_lobby_hd_joint/family_install/applied.json",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c019_lobby_family_20261114_182801_995212.json",
          "runtime_verified": false,
          "objects": 121
        }
      }
    ],
    "type": "完整图 / S 共享"
  },
  {
    "character": "c019",
    "name": "玛丽安女王（Marian: Queen）",
    "column": "combat/aim_hd",
    "label": "攻击动画·瞄准",
    "target_skin": "Last Affection",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c019",
      "role": "combat/aim_hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较大",
      "default_bundle_bytes": 4373008,
      "paid_bundle_bytes": 4419120,
      "private_unique_capacity_bytes": 1933027,
      "shared_unique_chunks": 1,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c019",
          "name": "玛丽安女王（Marian: Queen）",
          "skin": "01",
          "role": "combat/aim_hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c019_01",
          "sha256": "f13bfd774eded34729da65a04e167d28426bab42c892a5f84c181c8af1ed2c27",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c019_combat_aim_hd_preserve_20261109_224415_408099.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c019_combat_aim_hd_preserve_20261201_220640_615925.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": "written",
    "type": "T2 大于默认 / S 共享",
    "expected_sha256": "9f3505d23f14db5e6235972af8f6b88a42140cfb05116f7b38e86fc02e2b1a33",
    "actual_sha256": "9f3505d23f14db5e6235972af8f6b88a42140cfb05116f7b38e86fc02e2b1a33",
    "target_record": {
      "character": "c019",
      "name": "玛丽安女王（Marian: Queen）",
      "skin": "01",
      "role": "combat_aim_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c019/00/aim_hd_38d91d04e444fdc79c4bb8c6de4a1d5c.bundle",
      "sha256": "9f3505d23f14db5e6235972af8f6b88a42140cfb05116f7b38e86fc02e2b1a33",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "9f3505d23f14db5e6235972af8f6b88a42140cfb05116f7b38e86fc02e2b1a33",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "未配套：aim: 历史映射缺少默认或目标皮肤条目；aim-shooting: 历史映射缺少默认或目标皮肤条目；cover: 历史映射缺少默认或目标皮肤条目",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c019",
    "name": "玛丽安女王（Marian: Queen）",
    "column": "combat/cover_hd",
    "label": "攻击动画·掩体",
    "target_skin": "Last Affection",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c019",
      "role": "combat/cover_hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较大",
      "default_bundle_bytes": 4452320,
      "paid_bundle_bytes": 4466032,
      "private_unique_capacity_bytes": 2146587,
      "shared_unique_chunks": 2,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c019",
          "name": "玛丽安女王（Marian: Queen）",
          "skin": "01",
          "role": "combat/cover_hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c019_01",
          "sha256": "d273b83d209b19799320172e1a2678b500f33d8d1d9b68f67356dc962c4a6953",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c019_combat_cover_hd_preserve_20261109_224419_401914.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c019_combat_cover_hd_preserve_20261201_220643_565375.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": "written",
    "type": "T2 大于默认 / S 共享",
    "expected_sha256": "8b1e0865a0b5471daa417191b218c4fca7d614cf0f64789e8165de63c788c659",
    "actual_sha256": "8b1e0865a0b5471daa417191b218c4fca7d614cf0f64789e8165de63c788c659",
    "target_record": {
      "character": "c019",
      "name": "玛丽安女王（Marian: Queen）",
      "skin": "01",
      "role": "combat_cover_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c019/00/cover_hd_b2f628986667bf0f580ad6725b167204.bundle",
      "sha256": "8b1e0865a0b5471daa417191b218c4fca7d614cf0f64789e8165de63c788c659",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "8b1e0865a0b5471daa417191b218c4fca7d614cf0f64789e8165de63c788c659",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "未配套：aim: 历史映射缺少默认或目标皮肤条目；aim-shooting: 历史映射缺少默认或目标皮肤条目；cover: 历史映射缺少默认或目标皮肤条目",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c019",
    "name": "玛丽安女王（Marian: Queen）",
    "column": "burst",
    "label": "大招动画",
    "target_skin": "Last Affection",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "not_replaced_reason": "尚未建立大招动画迁移路径",
    "next_step": "定位大招资源及入口，按大小、共享、格式及结构分类后构建",
    "blocked_reason": "尚未建立大招动画迁移路径"
  },
  {
    "character": "c019",
    "name": "玛丽安女王（Marian: Queen）",
    "column": "sd-character",
    "label": "SD小人模型",
    "target_skin": "Last Affection",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "实机失败（小人不动），已回退",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c019",
      "role": "sd-character",
      "category": "1：等大/较小，结构相容后固定布局重建",
      "size_relation": "较小",
      "default_bundle_bytes": 920992,
      "paid_bundle_bytes": 918864,
      "private_unique_capacity_bytes": 670008,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "blocked_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "not_replaced_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "next_step": null,
    "type": "T1 小于默认",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "2b1535ce7adb96ba7549c788386d3e21982c425abae05a97302589de681d39b2",
      "bundle_key": "sdcharacters_assets_c019_00_var_13b5dad76c6ed4e1e0d2bcb93b7a2300.bundle",
      "external_stream": "E:\\game\\nikke\\NIKKE\\game\\NIKKE_Data\\nikke_helper_c019_01_sdm_51a9c77b1bb729e74d40.resS",
      "external_sha256": "51a9c77b1bb729e74d40638194186a9c3008a99e25b872bbd93cb36e8c7a318a",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c019_sd_model_external_20261116_221840_345616.json",
      "source": "work/research/sd_model_external/c019_01/layout/applied.json",
      "runtime_verified": false,
      "note": "仅模型；SD动画未替换（容量不足），动作仍为默认",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "只换模型不换动画会导致小人完全不动，模型与动画必须成套替换",
    "runtime_evidence": null
  },
  {
    "character": "c019",
    "name": "玛丽安女王（Marian: Queen）",
    "column": "sd-animations",
    "label": "SD小人动画",
    "target_skin": "Last Affection",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c019",
      "role": "sd-animations",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 3231536,
      "paid_bundle_bytes": 4657744,
      "private_unique_capacity_bytes": 1974157,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c019",
    "name": "玛丽安女王（Marian: Queen）",
    "column": "icon-mini/hd",
    "label": "小头像",
    "target_skin": "Last Affection",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c019",
      "role": "icon-mini/hd",
      "category": "1：等大/较小，结构相容后固定布局重建",
      "size_relation": "较小",
      "default_bundle_bytes": 144528,
      "paid_bundle_bytes": 144256,
      "private_unique_capacity_bytes": 112955,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c019",
          "name": "玛丽安女王（Marian: Queen）",
          "skin": "01",
          "role": "icon-mini/hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c019_01",
          "sha256": "48cf7cd4cc48ed15d35e17e6faa0b254f76c09220d16696f251a1c20fc626ba5",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c019_icon-mini_hd_preserve_20261109_224421_389501.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": "written",
    "type": "T1 小于默认",
    "expected_sha256": "8dcea2f420d7356152fa9b4d1a8bf19ac853f305a17c2655a7fe64dfd02fe6da",
    "actual_sha256": "8dcea2f420d7356152fa9b4d1a8bf19ac853f305a17c2655a7fe64dfd02fe6da",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "8dcea2f420d7356152fa9b4d1a8bf19ac853f305a17c2655a7fe64dfd02fe6da",
      "bundle_key": "icons-char-mi(hd)_assets_mi_c019_00_s_e4a28598bcbbefe6388340d0ff8d443b.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c019_icon_mini_hd_ext_20261125_223915_398133.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c019\\icon-mini_hd\\nikke_helper_c019_01_icon-mini_hd_fd6c7df1824c4070c604.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c019",
    "name": "玛丽安女王（Marian: Queen）",
    "column": "icon-full/hd",
    "label": "大头像",
    "target_skin": "Last Affection",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c019",
      "role": "icon-full/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1073056,
      "paid_bundle_bytes": 1074336,
      "private_unique_capacity_bytes": 414439,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c019",
          "name": "玛丽安女王（Marian: Queen）",
          "skin": "01",
          "role": "icon-full/hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c019_01",
          "sha256": "c8723c5f64caff02101ac86602cc25faa985adfeed4c9c7d9674551fbb615aff",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c019_icon-full_hd_preserve_20261109_224423_014868.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": "written",
    "type": "T2 大于默认",
    "expected_sha256": "bd0053d64cc2dbb979a5b030452891eab2c798044fdc848701a92b907d65743a",
    "actual_sha256": "bd0053d64cc2dbb979a5b030452891eab2c798044fdc848701a92b907d65743a",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "d0070cd7a7a99b8613a4a84a9443754c662145c11387e81874870fc7f3ebfdf1",
      "bundle_key": "icons-char-full(hd)_assets_c019_00_69df64fab9d58b372cff8a79b211eff6.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c019_icon_full_hd_ext_20261125_225440_242098.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c019\\icon-full_hd\\nikke_helper_c019_01_icon-full_hd_d41b77a6922ee819cff2.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c019",
    "name": "玛丽安女王（Marian: Queen）",
    "column": "si",
    "label": "编队SI头像",
    "target_skin": "Last Affection",
    "operation": "已投放并整包读回",
    "current_file": "投放时读回一致",
    "content_check": "Sprite像素与付费源一致，非目标对象和纹理保持",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "evidence_file": "work/research/fill_available/si_applied.json"
  },
  {
    "character": "c019",
    "name": "玛丽安女王（Marian: Queen）",
    "column": "voice_ja",
    "label": "语音（日语）",
    "target_skin": "Last Affection",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "historical_record": "已换"
  },
  {
    "character": "c019",
    "name": "玛丽安女王（Marian: Queen）",
    "column": "subtitle",
    "label": "字幕（日语）",
    "target_skin": "Last Affection",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "无法替换",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "blocked_reason": "反应表无该角色条目",
    "historical_record": {
      "rows": 0
    },
    "not_replaced_reason": "反应表没有该角色的默认字幕行，无字幕可路由",
    "target_record": "反应表无该角色默认行，无需路由",
    "runtime_feedback": "反应表无该角色条目；语音已是付费版但无对应字幕行",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c019",
    "name": "玛丽安女王（Marian: Queen）",
    "column": "type",
    "label": "Type（替换分类）",
    "target_skin": "Last Affection",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "T1 小于默认 / T2 大于默认 / 完整图",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "details": [
      {
        "项目": "立绘动作",
        "Type": "完整图 / S 共享",
        "默认字节": null,
        "付费字节": null,
        "私有压缩槽容量": null
      },
      {
        "项目": "攻击动画·瞄准",
        "Type": "T2 大于默认 / S 共享",
        "默认字节": 4373008,
        "付费字节": 4419120,
        "私有压缩槽容量": 1933027
      },
      {
        "项目": "攻击动画·掩体",
        "Type": "T2 大于默认 / S 共享",
        "默认字节": 4452320,
        "付费字节": 4466032,
        "私有压缩槽容量": 2146587
      },
      {
        "项目": "SD小人模型",
        "Type": "T1 小于默认",
        "默认字节": 920992,
        "付费字节": 918864,
        "私有压缩槽容量": 670008
      },
      {
        "项目": "SD小人动画",
        "Type": "T2 大于默认",
        "默认字节": 3231536,
        "付费字节": 4657744,
        "私有压缩槽容量": 1974157
      },
      {
        "项目": "小头像",
        "Type": "T1 小于默认",
        "默认字节": 144528,
        "付费字节": 144256,
        "私有压缩槽容量": 112955
      },
      {
        "项目": "大头像",
        "Type": "T2 大于默认",
        "默认字节": 1073056,
        "付费字节": 1074336,
        "私有压缩槽容量": 414439
      },
      {
        "项目": "立绘素材",
        "Type": "立绘单项",
        "默认字节": 9424832,
        "付费字节": 7179264,
        "私有压缩槽容量": 138669
      },
      {
        "项目": "立绘预制体",
        "Type": "立绘单项",
        "默认字节": 914880,
        "付费字节": 677344,
        "私有压缩槽容量": 53745
      }
    ]
  },
  {
    "character": "c271",
    "name": "黑兔（Noir）",
    "column": "skin",
    "label": "目标皮肤",
    "target_skin": "Black Rabbit",
    "operation": "目标信息",
    "current_file": "不适用",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "不适用",
    "replacement_recorded": false
  },
  {
    "character": "c271",
    "name": "黑兔（Noir）",
    "column": "standing",
    "label": "立绘",
    "target_skin": "Black Rabbit",
    "standing_state": "partial",
    "components": [
      {
        "character": "c271",
        "name": "黑兔（Noir）",
        "column": "standing/hd",
        "label": "立绘素材",
        "target_skin": "Black Rabbit",
        "operation": "已写入并读回校验",
        "current_file": "文件与候选一致",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "待实机确认",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c271",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较小",
          "default_bundle_bytes": 4937696,
          "paid_bundle_bytes": 4828368,
          "private_unique_capacity_bytes": 1783079,
          "shared_unique_chunks": 9,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": true,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report.json",
            "record": {
              "character": "c271",
              "name": "黑兔（Noir）",
              "skin": "01",
              "role": "standing/hd",
              "runtime_verified": false,
              "status": "当前已与候选一致，无需重写",
              "pending_chunks": 0,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c271_01",
              "sha256": "28bacfe1d88dd81c28a1221efc303346d55bf5a84cf8fe4c59feede60d151fd7",
              "complete_bundle_readback": true
            }
          },
          {
            "source": "work/research/swap_20261109/applied.json",
            "record": {
              "character": "c271",
              "skin": "01",
              "role": "standing/hd",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c271_standing_hd_preserve_20261109_231955_321341.json",
              "sha256": "28bacfe1d88dd81c28a1221efc303346d55bf5a84cf8fe4c59feede60d151fd7",
              "complete_bundle_readback": true,
              "runtime_verified": false
            }
          }
        ],
        "historical_record": "written",
        "type": "T1 小于默认 / S 共享",
        "expected_sha256": "9a343b1f8e5c8ed7298d2bb71a38ce6a1c0cfbe113a1abd7a446da744c3c837a",
        "actual_sha256": "9a343b1f8e5c8ed7298d2bb71a38ce6a1c0cfbe113a1abd7a446da744c3c837a",
        "target_record": {
          "character": "c271",
          "name": "黑兔（Noir）",
          "skin": "01",
          "role": "standing_hd",
          "group": "dp",
          "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c271/00_hd_0ef08b86853e2cef6a72c486a6fb16dd.bundle",
          "sha256": "9a343b1f8e5c8ed7298d2bb71a38ce6a1c0cfbe113a1abd7a446da744c3c837a",
          "source": "work/research/c271_paid_final/layout/applied.json",
          "runtime_status": "待实机确认",
          "runtime_verified": false,
          "actual_sha256": "9a343b1f8e5c8ed7298d2bb71a38ce6a1c0cfbe113a1abd7a446da744c3c837a",
          "status": "文件与候选一致"
        },
        "runtime_feedback": null,
        "runtime_evidence": null,
        "next_step": null,
        "replacement_active": true,
        "rollback_recorded": false
      },
      {
        "character": "c271",
        "name": "黑兔（Noir）",
        "column": "standing/normal",
        "label": "立绘预制体",
        "target_skin": "Black Rabbit",
        "operation": "普通立绘预制体与默认仅引用ID差异，画面由高清立绘包决定",
        "current_file": "随高清立绘",
        "content_check": "归一化对比：对象数量一致，差异仅在外部引用与父子ID",
        "method_validation": "同分类下不作为独立替换项；仅高清立绘包缺省时才会显得未换",
        "runtime": "实机失败（大厅卡住），已回退",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c271",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3686,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "type": "T1 等于默认",
        "target_record": {
          "operation": "已回退到更新后的官方基线（大厅加载异常）",
          "sha256": "66d5932ac86fa776e3faf061c3c3618188aa44485aa0e0f2fb4dc3105a00d972",
          "bundle_key": "spinestandingprefabgroup(hd)_assets_spine/standing/c271/00_normal_3ebb420649998366470eace54efe8e69.bundle",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c271_standing_normal_ext_20261125_232112_374607.json",
          "runtime_verified": false,
          "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
          "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c271\\standing_normal\\nikke_helper_c271_01_standing_normal_e3b0c44298fc1c149afb.resS",
          "rollback_recorded": true
        },
        "replacement_active": false,
        "rollback_recorded": true,
        "runtime_feedback": "立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
        "runtime_evidence": null,
        "next_step": null,
        "evidence_file": "work/research/normal_fix/sources/c271"
      }
    ],
    "complete_pairing": false,
    "replacement_recorded": true,
    "historical_operation_recorded": true,
    "operation": "已处理 1/2 项，立绘尚未全部配套",
    "current_file": "立绘素材：文件与候选一致；立绘预制体：随高清立绘",
    "runtime": "待配套",
    "runtime_feedback": "立绘预制体：立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
    "content_check": "素材、预制体和相互引用一起核对；两个包不一定都要改，但复用必须有兼容证据",
    "next_step": "按一项立绘任务处理素材与预制体，配套完成后统一验收",
    "pending_components": [
      "立绘预制体"
    ],
    "component_classifications": [
      {
        "role": "standing/hd",
        "label": "立绘素材",
        "classification": {
          "character": "c271",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较小",
          "default_bundle_bytes": 4937696,
          "paid_bundle_bytes": 4828368,
          "private_unique_capacity_bytes": 1783079,
          "shared_unique_chunks": 9,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      },
      {
        "role": "standing/normal",
        "label": "立绘预制体",
        "classification": {
          "character": "c271",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3686,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      }
    ],
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c271",
          "name": "黑兔（Noir）",
          "skin": "01",
          "role": "standing/hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c271_01",
          "sha256": "28bacfe1d88dd81c28a1221efc303346d55bf5a84cf8fe4c59feede60d151fd7",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/swap_20261109/applied.json",
        "record": {
          "character": "c271",
          "skin": "01",
          "role": "standing/hd",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c271_standing_hd_preserve_20261109_231955_321341.json",
          "sha256": "28bacfe1d88dd81c28a1221efc303346d55bf5a84cf8fe4c59feede60d151fd7",
          "complete_bundle_readback": true,
          "runtime_verified": false
        }
      }
    ]
  },
  {
    "character": "c271",
    "name": "黑兔（Noir）",
    "column": "standing/action",
    "label": "立绘动作",
    "target_skin": "Black Rabbit",
    "operation": "没有独立动作包，动作随立绘骨架及普通立绘控制器",
    "current_file": "随立绘资源",
    "content_check": "关联项目的投放与检查分别记录，不另行判定动作成功",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "action_inventory": {
      "默认独立动作包": [],
      "目标独立动作包": [],
      "目标独立演出包": []
    },
    "action_mode": "embedded",
    "linked_roles": [
      "standing"
    ],
    "related_resources": [
      {
        "项目": "立绘",
        "操作": "已处理 1/2 项，立绘尚未全部配套",
        "当前检查": "立绘素材：文件与候选一致；立绘预制体：随高清立绘"
      }
    ]
  },
  {
    "character": "c271",
    "name": "黑兔（Noir）",
    "column": "combat/aim_hd",
    "label": "攻击动画·瞄准",
    "target_skin": "Black Rabbit",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c271",
      "role": "combat/aim_hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 4297648,
      "paid_bundle_bytes": 4325872,
      "private_unique_capacity_bytes": 1469651,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c271",
          "name": "黑兔（Noir）",
          "skin": "01",
          "role": "combat/aim_hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c271_01",
          "sha256": "a498b292a1c8a8c9b5ac6eabf5fbbff40b6e3ea5f53831a30a4437bf61234d1a",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/swap_20261109/applied.json",
        "record": {
          "character": "c271",
          "skin": "01",
          "role": "combat/aim_hd",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c271_combat_aim_hd_preserve_20261109_231957_706207.json",
          "sha256": "a498b292a1c8a8c9b5ac6eabf5fbbff40b6e3ea5f53831a30a4437bf61234d1a",
          "complete_bundle_readback": true,
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c271_combat_aim_hd_preserve_20261109_230419_018300.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c271_combat_aim_hd_preserve_20261109_231957_706207.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c271_combat_aim_hd_preserve_20261201_220646_720321.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": "written",
    "type": "T2 大于默认",
    "expected_sha256": "01de284f003bbc72b17f43d308da5a9b721e501705336e72d32f8cc2e13b3509",
    "actual_sha256": "01de284f003bbc72b17f43d308da5a9b721e501705336e72d32f8cc2e13b3509",
    "target_record": {
      "character": "c271",
      "name": "黑兔（Noir）",
      "skin": "01",
      "role": "combat_aim_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c271/00/aim_hd_c06f96f78043608eb40f4512b72480ce.bundle",
      "sha256": "01de284f003bbc72b17f43d308da5a9b721e501705336e72d32f8cc2e13b3509",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "01de284f003bbc72b17f43d308da5a9b721e501705336e72d32f8cc2e13b3509",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim、aim-shooting、cover",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c271",
    "name": "黑兔（Noir）",
    "column": "combat/cover_hd",
    "label": "攻击动画·掩体",
    "target_skin": "Black Rabbit",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c271",
      "role": "combat/cover_hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较大",
      "default_bundle_bytes": 4522560,
      "paid_bundle_bytes": 4533552,
      "private_unique_capacity_bytes": 1866335,
      "shared_unique_chunks": 4,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c271",
          "name": "黑兔（Noir）",
          "skin": "01",
          "role": "combat/cover_hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c271_01",
          "sha256": "d239f9fcd3ea020ee33323d6b315ffd111d1679e902d07cf1415f30a8c84bb40",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/swap_20261109/applied.json",
        "record": {
          "character": "c271",
          "skin": "01",
          "role": "combat/cover_hd",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c271_combat_cover_hd_preserve_20261109_231959_697990.json",
          "sha256": "d239f9fcd3ea020ee33323d6b315ffd111d1679e902d07cf1415f30a8c84bb40",
          "complete_bundle_readback": true,
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c271_combat_cover_hd_preserve_20261109_230421_982680.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c271_combat_cover_hd_preserve_20261109_231959_697990.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c271_combat_cover_hd_preserve_20261201_220649_937676.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": "written",
    "type": "T2 大于默认 / S 共享",
    "expected_sha256": "065db513307c37ee2cd45ba31c4f79976654bd84433136ad9af392ed4290400b",
    "actual_sha256": "065db513307c37ee2cd45ba31c4f79976654bd84433136ad9af392ed4290400b",
    "target_record": {
      "character": "c271",
      "name": "黑兔（Noir）",
      "skin": "01",
      "role": "combat_cover_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c271/00/cover_hd_adb457c240ec9dfeef25bc708db4f87b.bundle",
      "sha256": "065db513307c37ee2cd45ba31c4f79976654bd84433136ad9af392ed4290400b",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "065db513307c37ee2cd45ba31c4f79976654bd84433136ad9af392ed4290400b",
      "status": "文件与候选一致"
    },
    "physics_pairing_operation": "配套战斗物理",
    "physics_pairing_detail": "本轮已配套投放：aim、aim-shooting、cover",
    "physics_pairing_backup": "work/backups/physics_pairing_all_20261112_213457_229108.json",
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c271",
    "name": "黑兔（Noir）",
    "column": "burst",
    "label": "大招动画",
    "target_skin": "Black Rabbit",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "not_replaced_reason": "尚未建立大招动画迁移路径",
    "next_step": "定位大招资源及入口，按大小、共享、格式及结构分类后构建",
    "blocked_reason": "尚未建立大招动画迁移路径"
  },
  {
    "character": "c271",
    "name": "黑兔（Noir）",
    "column": "sd-character",
    "label": "SD小人模型",
    "target_skin": "Black Rabbit",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c271",
      "role": "sd-character",
      "category": "1：等大/较小，结构相容后固定布局重建",
      "size_relation": "较小",
      "default_bundle_bytes": 714288,
      "paid_bundle_bytes": 505248,
      "private_unique_capacity_bytes": 395471,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c271",
          "name": "黑兔（Noir）",
          "skin": "01",
          "role": "sd-character",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c271_01",
          "sha256": "1b0aa8b5daa0886bc6655a3126ad12b0698dbc4e891c1683bb9e0247d1f9b126",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/swap_20261109/applied_sd.json",
        "record": {
          "character": "c271",
          "skin": "01",
          "role": "sd-character",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c271_sd-character_preserve_20261109_232014_485059.json",
          "readback": true
        }
      },
      {
        "source": "work\\backups\\c271_sd-character_preserve_20261109_232014_485059.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T1 小于默认",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "04d9926ba8d8cd069a816afa1bf6be134ec6f5aac94f2e96881e408784d67fa5",
      "bundle_key": "sdcharacters_assets_c271_00_var_5378ff7d48a126bb0c2129b63e32ad30.bundle",
      "source": "work/research/sd_c271/sd-character_joint/applied.json",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c271_sd_sd_character_20261125_235510_557759.json",
      "runtime_verified": false,
      "method": "object_graph_migration + joint fixed layout",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c271",
    "name": "黑兔（Noir）",
    "column": "sd-animations",
    "label": "SD小人动画",
    "target_skin": "Black Rabbit",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c271",
      "role": "sd-animations",
      "category": "1：等大/较小，结构相容后固定布局重建",
      "size_relation": "较小",
      "default_bundle_bytes": 1116336,
      "paid_bundle_bytes": 1086784,
      "private_unique_capacity_bytes": 797364,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c271",
          "name": "黑兔（Noir）",
          "skin": "01",
          "role": "sd-animations",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c271_01",
          "sha256": "745914255f24625bad9e5eca838ac661cfcb327135f2b5a008bac0a7b4a2f0f9",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/swap_20261109/applied_sd.json",
        "record": {
          "character": "c271",
          "skin": "01",
          "role": "sd-animations",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c271_sd-animations_preserve_20261109_232017_270822.json",
          "readback": true
        }
      },
      {
        "source": "work\\backups\\c271_sd-animations_preserve_20261109_232017_270822.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T1 小于默认",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "d5ac3dd2eb1c0779b5bf7a963e80af5ea3a4b0c1468934754146703a13b72b27",
      "bundle_key": "sdcharacter-animations_assets_c271_00_36f989d30b94e2d64b83387069714249.bundle",
      "source": "work/research/sd_c271/sd-animations_joint/applied.json",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c271_sd_sd_animations_20261125_235507_411613.json",
      "runtime_verified": false,
      "method": "object_graph_migration + joint fixed layout",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c271",
    "name": "黑兔（Noir）",
    "column": "icon-mini/hd",
    "label": "小头像",
    "target_skin": "Black Rabbit",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c271",
      "role": "icon-mini/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 143552,
      "paid_bundle_bytes": 144096,
      "private_unique_capacity_bytes": 109395,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report.json",
        "record": {
          "character": "c271",
          "name": "黑兔（Noir）",
          "skin": "01",
          "role": "icon-mini/hd",
          "runtime_verified": false,
          "status": "当前已与候选一致，无需重写",
          "pending_chunks": 0,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c271_01",
          "sha256": "e62735dcdb523914815f0fc293a5272f03aee9cfbd80be2b70c52bf3b36dbd42",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/swap_20261109/applied.json",
        "record": {
          "character": "c271",
          "skin": "01",
          "role": "icon-mini/hd",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c271_icon-mini_hd_preserve_20261109_232001_330673.json",
          "sha256": "e62735dcdb523914815f0fc293a5272f03aee9cfbd80be2b70c52bf3b36dbd42",
          "complete_bundle_readback": true,
          "runtime_verified": false
        }
      },
      {
        "source": "work\\backups\\c271_icon-mini_hd_preserve_20261109_230424_200771.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c271_icon-mini_hd_preserve_20261109_232001_330673.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "historical_record": "written",
    "type": "T2 大于默认",
    "expected_sha256": "4382132d938fb885f7ff71d7c1df5072151ac6dcbf1f786c64df0f550296be63",
    "actual_sha256": "4382132d938fb885f7ff71d7c1df5072151ac6dcbf1f786c64df0f550296be63",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "4382132d938fb885f7ff71d7c1df5072151ac6dcbf1f786c64df0f550296be63",
      "bundle_key": "icons-char-mi(hd)_assets_mi_c271_00_s_d466136068dcae94e5aca35417919b76.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c271_icon_mini_hd_ext_20261125_224339_076640.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c271\\icon-mini_hd\\nikke_helper_c271_01_icon-mini_hd_d1a77c47ab86e275c635.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c271",
    "name": "黑兔（Noir）",
    "column": "icon-full/hd",
    "label": "大头像",
    "target_skin": "Black Rabbit",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c271",
      "role": "icon-full/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1062752,
      "paid_bundle_bytes": 4218864,
      "private_unique_capacity_bytes": 278654,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "付费 4,218,864B vs 默认 1,062,752B",
    "type": "T2 大于默认",
    "expected_sha256": "1042e749687f658ae74307266d8d24fd7aefacc6372826ea57483c4836f3afaa",
    "actual_sha256": "1042e749687f658ae74307266d8d24fd7aefacc6372826ea57483c4836f3afaa",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "1042e749687f658ae74307266d8d24fd7aefacc6372826ea57483c4836f3afaa",
      "bundle_key": "icons-char-full(hd)_assets_c271_00_531c6a9f4036d89d99dce58c79d44c59.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c271_icon_full_hd_ext_20261125_230046_944237.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c271\\icon-full_hd\\nikke_helper_c271_01_icon-full_hd_6327899be75ab7702a24.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null,
    "blocked_reason": "付费 4,218,864B vs 默认 1,062,752B"
  },
  {
    "character": "c271",
    "name": "黑兔（Noir）",
    "column": "si",
    "label": "编队SI头像",
    "target_skin": "Black Rabbit",
    "operation": "已投放并整包读回",
    "current_file": "投放时读回一致",
    "content_check": "Sprite像素与付费源一致，非目标对象和纹理保持",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "evidence_file": "work/research/fill_available/si_applied.json"
  },
  {
    "character": "c271",
    "name": "黑兔（Noir）",
    "column": "voice_ja",
    "label": "语音（日语）",
    "target_skin": "Black Rabbit",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "blocked_reason": "ja 组内 c271 只有 1 个 .nab 归档键，没有该皮肤独立付费语音条目可投放",
    "historical_record": "无付费语音"
  },
  {
    "character": "c271",
    "name": "黑兔（Noir）",
    "column": "subtitle",
    "label": "字幕（日语）",
    "target_skin": "Black Rabbit",
    "operation": "历史记录声明已投放，保留证据待核对",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "无需替换",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "blocked_reason": "缺少目标日文字幕文本",
    "historical_record": {
      "rows": 0
    },
    "not_replaced_reason": "保留默认键 8 行：没有对应的付费日文文本",
    "target_record": "保留默认键 8 行（无对应付费日文文本）",
    "runtime_feedback": "无付费大厅语音（8个事件当前=原版），默认字幕即为正确",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c271",
    "name": "黑兔（Noir）",
    "column": "type",
    "label": "Type（替换分类）",
    "target_skin": "Black Rabbit",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "T1 小于默认 / T2 大于默认",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "details": [
      {
        "项目": "攻击动画·瞄准",
        "Type": "T2 大于默认",
        "默认字节": 4297648,
        "付费字节": 4325872,
        "私有压缩槽容量": 1469651
      },
      {
        "项目": "攻击动画·掩体",
        "Type": "T2 大于默认 / S 共享",
        "默认字节": 4522560,
        "付费字节": 4533552,
        "私有压缩槽容量": 1866335
      },
      {
        "项目": "SD小人模型",
        "Type": "T1 小于默认",
        "默认字节": 714288,
        "付费字节": 505248,
        "私有压缩槽容量": 395471
      },
      {
        "项目": "SD小人动画",
        "Type": "T1 小于默认",
        "默认字节": 1116336,
        "付费字节": 1086784,
        "私有压缩槽容量": 797364
      },
      {
        "项目": "小头像",
        "Type": "T2 大于默认",
        "默认字节": 143552,
        "付费字节": 144096,
        "私有压缩槽容量": 109395
      },
      {
        "项目": "大头像",
        "Type": "T2 大于默认",
        "默认字节": 1062752,
        "付费字节": 4218864,
        "私有压缩槽容量": 278654
      },
      {
        "项目": "立绘素材",
        "Type": "立绘单项",
        "默认字节": 4937696,
        "付费字节": 4828368,
        "私有压缩槽容量": 1783079
      },
      {
        "项目": "立绘预制体",
        "Type": "立绘单项",
        "默认字节": 15072,
        "付费字节": 15072,
        "私有压缩槽容量": 3686
      }
    ]
  },
  {
    "character": "c352",
    "name": "海伦（Helm）",
    "column": "skin",
    "label": "目标皮肤",
    "target_skin": "Post-Shower Moment",
    "operation": "目标信息",
    "current_file": "不适用",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "不适用",
    "replacement_recorded": false
  },
  {
    "character": "c352",
    "name": "海伦（Helm）",
    "column": "standing",
    "label": "立绘",
    "target_skin": "Post-Shower Moment",
    "standing_state": "partial",
    "components": [
      {
        "character": "c352",
        "name": "海伦（Helm）",
        "column": "standing/hd",
        "label": "立绘素材",
        "target_skin": "Post-Shower Moment",
        "operation": "已写入并读回校验",
        "current_file": "文件与候选一致",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "待实机确认",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c352",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 4814224,
          "paid_bundle_bytes": 5821520,
          "private_unique_capacity_bytes": 2125998,
          "shared_unique_chunks": 4,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": true,
        "evidence": [
          {
            "source": "work\\research\\fill_available\\report_extra.json",
            "record": {
              "character": "c352",
              "name": "海伦（Helm）",
              "skin": "02",
              "role": "standing/hd",
              "runtime_verified": false,
              "status": "本轮已写入并读回",
              "pending_chunks": 47,
              "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c352_02",
              "sha256": "ddf91b80fc46b1076766714106960c5ca5667619677b19a70cc6db8300261a5f",
              "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c352_standing_hd_preserve_20261111_001016_850845.json",
              "complete_bundle_readback": true
            }
          }
        ],
        "type": "T2 大于默认 / S 共享",
        "expected_sha256": "419c7e94b0dc61848c534504815df22a69345e4978b06d02fb81f6a676e1c1d7",
        "actual_sha256": "419c7e94b0dc61848c534504815df22a69345e4978b06d02fb81f6a676e1c1d7",
        "target_record": {
          "character": "c352",
          "name": "海伦（Helm）",
          "skin": "02",
          "role": "standing_hd",
          "group": "dp",
          "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c352/00_hd_feabdd4d99ce76e08dc2454b8a318200.bundle",
          "sha256": "419c7e94b0dc61848c534504815df22a69345e4978b06d02fb81f6a676e1c1d7",
          "source": "work/research/external_roles/c352/standing_hd/sda_fix/applied.json",
          "runtime_status": "待实机确认",
          "runtime_verified": false,
          "actual_sha256": "419c7e94b0dc61848c534504815df22a69345e4978b06d02fb81f6a676e1c1d7",
          "status": "文件与候选一致"
        },
        "replacement_active": true,
        "rollback_recorded": false,
        "runtime_feedback": null,
        "runtime_evidence": null,
        "next_step": null
      },
      {
        "character": "c352",
        "name": "海伦（Helm）",
        "column": "standing/normal",
        "label": "立绘预制体",
        "target_skin": "Post-Shower Moment",
        "operation": "普通立绘预制体与默认仅引用ID差异，画面由高清立绘包决定",
        "current_file": "随高清立绘",
        "content_check": "归一化对比：对象数量一致，差异仅在外部引用与父子ID",
        "method_validation": "同分类下不作为独立替换项；仅高清立绘包缺省时才会显得未换",
        "runtime": "实机失败（大厅卡住），已回退",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c352",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3674,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "type": "T1 等于默认",
        "target_record": {
          "operation": "已回退到更新后的官方基线（大厅加载异常）",
          "sha256": "b047cfbca48bb5024d9c349b93e1b28cc77011005500a9b7052515f29398aa39",
          "bundle_key": "spinestandingprefabgroup(hd)_assets_spine/standing/c352/00_normal_c5ffe2b035d3a94b087a4826b09a0a55.bundle",
          "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c352_standing_normal_ext_20261125_234157_310444.json",
          "runtime_verified": false,
          "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
          "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c352\\standing_normal\\nikke_helper_c352_02_standing_normal_e3b0c44298fc1c149afb.resS",
          "rollback_recorded": true
        },
        "replacement_active": false,
        "rollback_recorded": true,
        "runtime_feedback": "立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
        "runtime_evidence": null,
        "next_step": null,
        "evidence_file": "work/research/normal_fix/sources/c352"
      }
    ],
    "complete_pairing": false,
    "replacement_recorded": true,
    "historical_operation_recorded": true,
    "operation": "已处理 1/2 项，立绘尚未全部配套",
    "current_file": "立绘素材：文件与候选一致；立绘预制体：随高清立绘",
    "runtime": "待配套",
    "runtime_feedback": "立绘预制体：立绘投放后大厅加载 coverflow 抛 NullReferenceException，已回退到官方基线",
    "content_check": "素材、预制体和相互引用一起核对；两个包不一定都要改，但复用必须有兼容证据",
    "next_step": "按一项立绘任务处理素材与预制体，配套完成后统一验收",
    "pending_components": [
      "立绘预制体"
    ],
    "component_classifications": [
      {
        "role": "standing/hd",
        "label": "立绘素材",
        "classification": {
          "character": "c352",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 4814224,
          "paid_bundle_bytes": 5821520,
          "private_unique_capacity_bytes": 2125998,
          "shared_unique_chunks": 4,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      },
      {
        "role": "standing/normal",
        "label": "立绘预制体",
        "classification": {
          "character": "c352",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3674,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      }
    ],
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report_extra.json",
        "record": {
          "character": "c352",
          "name": "海伦（Helm）",
          "skin": "02",
          "role": "standing/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 47,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c352_02",
          "sha256": "ddf91b80fc46b1076766714106960c5ca5667619677b19a70cc6db8300261a5f",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c352_standing_hd_preserve_20261111_001016_850845.json",
          "complete_bundle_readback": true
        }
      }
    ]
  },
  {
    "character": "c352",
    "name": "海伦（Helm）",
    "column": "standing/action",
    "label": "立绘动作",
    "target_skin": "Post-Shower Moment",
    "operation": "没有独立动作包，动作随立绘骨架及普通立绘控制器",
    "current_file": "随立绘资源",
    "content_check": "关联项目的投放与检查分别记录，不另行判定动作成功",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "action_inventory": {
      "默认独立动作包": [],
      "目标独立动作包": [],
      "目标独立演出包": []
    },
    "action_mode": "embedded",
    "linked_roles": [
      "standing"
    ],
    "related_resources": [
      {
        "项目": "立绘",
        "操作": "已处理 1/2 项，立绘尚未全部配套",
        "当前检查": "立绘素材：文件与候选一致；立绘预制体：随高清立绘"
      }
    ]
  },
  {
    "character": "c352",
    "name": "海伦（Helm）",
    "column": "combat/aim_hd",
    "label": "攻击动画·瞄准",
    "target_skin": "Post-Shower Moment",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "官方对象图已核对；瞄准2048×2048 BC7，掩体官方原纹理；动作是否正确以最新实机反馈为准",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "官方对象图；瞄准同分辨率BC7重编码，掩体保留官方原纹理",
    "classification": {
      "character": "c352",
      "role": "combat/aim_hd",
      "category": "1：等大/较小，结构相容后固定布局重建",
      "size_relation": "较小",
      "default_bundle_bytes": 4284544,
      "paid_bundle_bytes": 4282096,
      "private_unique_capacity_bytes": 1877101,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report_extra.json",
        "record": {
          "character": "c352",
          "name": "海伦（Helm）",
          "skin": "02",
          "role": "combat/aim_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 43,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c352_02",
          "sha256": "0bcca7197cb381ab0c34ffe0cc584580fbb46d92dd7014647a513f1863db32c2",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c352_combat_aim_hd_preserve_20261111_001021_891396.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/helm_combat_repair/final/applied.json",
        "record": {
          "character": "c352",
          "name": "海伦（Helm）",
          "skin": "02",
          "role": "combat/aim_hd",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c352_combat_aim_hd_preserve_20261111_221809_111128.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "fcbb32422687d4a59122dfeeef2b9de02fe185a90688c85bc61e013dd8d0a5ae",
          "runtime_verified": false,
          "method": "官方对象图；瞄准同分辨率BC7重编码，掩体保留官方原纹理"
        }
      },
      {
        "source": "work\\backups\\c352_combat_aim_hd_preserve_20261111_001021_891396.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c352_combat_aim_hd_preserve_20261111_221809_111128.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c352_combat_aim_hd_preserve_20261201_220653_103024.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T1 小于默认",
    "expected_sha256": "3aed7eeb11202fe4fc6c0a5c4116637528eec2a78f75d38501e21d7f93a1454f",
    "actual_sha256": "3aed7eeb11202fe4fc6c0a5c4116637528eec2a78f75d38501e21d7f93a1454f",
    "runtime_feedback": null,
    "target_record": {
      "character": "c352",
      "name": "海伦（Helm）",
      "skin": "02",
      "role": "combat_aim_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c352/00/aim_hd_6eaac167275e132bb1eb29435201b520.bundle",
      "sha256": "3aed7eeb11202fe4fc6c0a5c4116637528eec2a78f75d38501e21d7f93a1454f",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "3aed7eeb11202fe4fc6c0a5c4116637528eec2a78f75d38501e21d7f93a1454f",
      "status": "文件与候选一致"
    },
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c352",
    "name": "海伦（Helm）",
    "column": "combat/cover_hd",
    "label": "攻击动画·掩体",
    "target_skin": "Post-Shower Moment",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "官方对象图已核对；瞄准2048×2048 BC7，掩体官方原纹理；动作是否正确以最新实机反馈为准",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "官方对象图；瞄准同分辨率BC7重编码，掩体保留官方原纹理",
    "classification": {
      "character": "c352",
      "role": "combat/cover_hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较小",
      "default_bundle_bytes": 4324848,
      "paid_bundle_bytes": 4314992,
      "private_unique_capacity_bytes": 1845161,
      "shared_unique_chunks": 1,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report_extra.json",
        "record": {
          "character": "c352",
          "name": "海伦（Helm）",
          "skin": "02",
          "role": "combat/cover_hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 48,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c352_02",
          "sha256": "4e40c5adca0c2aa589da8c8bca7ac54f8be6c623ecc4d58c579330d5c8075e7c",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c352_combat_cover_hd_preserve_20261111_001024_581325.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work/research/helm_combat_repair/final/applied.json",
        "record": {
          "character": "c352",
          "name": "海伦（Helm）",
          "skin": "02",
          "role": "combat/cover_hd",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c352_combat_cover_hd_preserve_20261111_221811_520660.json",
          "complete_bundle_readback": true,
          "candidate_sha256": "273e53fc0d4b0a6c1f5738d9984bde79fc8013459951279a0c8d563bbdb5e3f1",
          "runtime_verified": false,
          "method": "官方对象图；瞄准同分辨率BC7重编码，掩体保留官方原纹理"
        }
      },
      {
        "source": "work\\backups\\c352_combat_cover_hd_preserve_20261111_001024_581325.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c352_combat_cover_hd_preserve_20261111_221811_520660.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      },
      {
        "source": "work\\backups\\c352_combat_cover_hd_preserve_20261201_220656_342568.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T1 小于默认 / S 共享",
    "expected_sha256": "a66e94fda093810bbc28420e12427003d3c04bc6c37c4c40d92570a739f31f5a",
    "actual_sha256": "a66e94fda093810bbc28420e12427003d3c04bc6c37c4c40d92570a739f31f5a",
    "runtime_feedback": null,
    "target_record": {
      "character": "c352",
      "name": "海伦（Helm）",
      "skin": "02",
      "role": "combat_cover_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c352/00/cover_hd_76e781d089e209e977259eaeeb116096.bundle",
      "sha256": "a66e94fda093810bbc28420e12427003d3c04bc6c37c4c40d92570a739f31f5a",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "a66e94fda093810bbc28420e12427003d3c04bc6c37c4c40d92570a739f31f5a",
      "status": "文件与候选一致"
    },
    "runtime_evidence": null,
    "next_step": null,
    "replacement_active": true,
    "rollback_recorded": false
  },
  {
    "character": "c352",
    "name": "海伦（Helm）",
    "column": "burst",
    "label": "大招动画",
    "target_skin": "Post-Shower Moment",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "not_replaced_reason": "尚未建立大招动画迁移路径",
    "next_step": "定位大招资源及入口，按大小、共享、格式及结构分类后构建",
    "blocked_reason": "尚未建立大招动画迁移路径"
  },
  {
    "character": "c352",
    "name": "海伦（Helm）",
    "column": "sd-character",
    "label": "SD小人模型",
    "target_skin": "Post-Shower Moment",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "实机失败（小人不动），已回退",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c352",
      "role": "sd-character",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较大",
      "default_bundle_bytes": 475040,
      "paid_bundle_bytes": 1021696,
      "private_unique_capacity_bytes": 329533,
      "shared_unique_chunks": 1,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "blocked_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "not_replaced_reason": "SD 动画装不下私有容量；单独换模型会让小人不动（已实测），需与动画成套",
    "next_step": null,
    "type": "T2 大于默认 / S 共享",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "d836c7681f081dde28629d5c4ee98e864cd4d4e7e72b20cbdd65f719172f3e59",
      "bundle_key": "sdcharacters_assets_c352_00_var_a9a2cbe3f704c305b79763fd78080f55.bundle",
      "external_stream": "E:\\game\\nikke\\NIKKE\\game\\NIKKE_Data\\nikke_helper_c352_02_sdm_94da4e96e222cb652477.resS",
      "external_sha256": "94da4e96e222cb6524776005186f2604034b2405b39746df63e5b5860787e854",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c352_sd_model_external_20261116_221916_445400.json",
      "source": "work/research/sd_model_external/c352_02/layout/applied.json",
      "runtime_verified": false,
      "note": "仅模型；SD动画未替换（容量不足），动作仍为默认",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "只换模型不换动画会导致小人完全不动，模型与动画必须成套替换",
    "runtime_evidence": null
  },
  {
    "character": "c352",
    "name": "海伦（Helm）",
    "column": "sd-animations",
    "label": "SD小人动画",
    "target_skin": "Post-Shower Moment",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c352",
      "role": "sd-animations",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 760976,
      "paid_bundle_bytes": 2395648,
      "private_unique_capacity_bytes": 537486,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "blocked_reason": "付费 2.40MB vs 默认 761KB",
    "not_replaced_reason": "付费 2.40MB vs 默认 761KB",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认"
  },
  {
    "character": "c352",
    "name": "海伦（Helm）",
    "column": "icon-mini/hd",
    "label": "小头像",
    "target_skin": "Post-Shower Moment",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c352",
      "role": "icon-mini/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 143664,
      "paid_bundle_bytes": 144384,
      "private_unique_capacity_bytes": 104683,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report_extra.json",
        "record": {
          "character": "c352",
          "name": "海伦（Helm）",
          "skin": "02",
          "role": "icon-mini/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 2,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c352_02",
          "sha256": "e0e5c75ba21faddc60d16580460bad766a3838b9272107b87eb4e0d84cebdc23",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c352_icon-mini_hd_preserve_20261111_001026_594301.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c352_icon-mini_hd_preserve_20261111_001026_594301.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "ce2204a3a3c8c051f364058c98326b79a0c88e281f2be64a12f10c97d3f984a8",
    "actual_sha256": "ce2204a3a3c8c051f364058c98326b79a0c88e281f2be64a12f10c97d3f984a8",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "ce2204a3a3c8c051f364058c98326b79a0c88e281f2be64a12f10c97d3f984a8",
      "bundle_key": "icons-char-mi(hd)_assets_mi_c352_00_s_f65a0c47fbda33fc770521c4b226d2cb.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c352_icon_mini_hd_ext_20261125_224516_554757.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c352\\icon-mini_hd\\nikke_helper_c352_02_icon-mini_hd_b42090c40fb5b4ed6cba.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c352",
    "name": "海伦（Helm）",
    "column": "icon-full/hd",
    "label": "大头像",
    "target_skin": "Post-Shower Moment",
    "operation": "已回退到更新后的官方基线（大厅加载异常）",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "已回退（大厅加载异常）",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c352",
      "role": "icon-full/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1064768,
      "paid_bundle_bytes": 1067312,
      "private_unique_capacity_bytes": 395207,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "evidence": [
      {
        "source": "work\\research\\fill_available\\report_extra.json",
        "record": {
          "character": "c352",
          "name": "海伦（Helm）",
          "skin": "02",
          "role": "icon-full/hd",
          "runtime_verified": false,
          "status": "本轮已写入并读回",
          "pending_chunks": 10,
          "folder": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\swap_20261109\\candidates\\c352_02",
          "sha256": "c37c2b05b47c2f873281b426c45bcde5ba506cee42eda5114332a92eb2a0c329",
          "backup_manifest": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c352_icon-full_hd_preserve_20261111_001028_275580.json",
          "complete_bundle_readback": true
        }
      },
      {
        "source": "work\\backups\\c352_icon-full_hd_preserve_20261111_001028_275580.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "28d1c5452c02c58c3843de23ebab5666b180fffb07f37797bb6603b0eec2c90e",
    "actual_sha256": "28d1c5452c02c58c3843de23ebab5666b180fffb07f37797bb6603b0eec2c90e",
    "target_record": {
      "operation": "已回退到更新后的官方基线（大厅加载异常）",
      "sha256": "28d1c5452c02c58c3843de23ebab5666b180fffb07f37797bb6603b0eec2c90e",
      "bundle_key": "icons-char-full(hd)_assets_c352_00_428f33480e5e2e0f6a4c4edcc2fddb15.bundle",
      "backup": "E:\\apps\\nikke-helper\\skin-swap\\work\\backups\\c352_icon_full_hd_ext_20261125_225747_137554.json",
      "runtime_verified": false,
      "note": "贴图保持原 BC7 编码与分辨率，仅改存放位置",
      "external_stream": "E:\\apps\\nikke-helper\\skin-swap\\work\\research\\external_roles\\c352\\icon-full_hd\\nikke_helper_c352_02_icon-full_hd_f221e17d61c52fb20364.resS",
      "rollback_recorded": true
    },
    "replacement_active": false,
    "rollback_recorded": true,
    "runtime_feedback": "投放后大厅 coverflow 抛 NullReferenceException，全部回退到官方基线",
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c352",
    "name": "海伦（Helm）",
    "column": "si",
    "label": "编队SI头像",
    "target_skin": "Post-Shower Moment",
    "operation": "本轮已投放并读回",
    "current_file": "投放时读回一致",
    "content_check": "Sprite像素与付费源一致，非目标对象和纹理保持",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "evidence_file": "work/research/fill_available/si_applied.json",
    "target_record": "本轮已投放并读回"
  },
  {
    "character": "c352",
    "name": "海伦（Helm）",
    "column": "voice_ja",
    "label": "语音（日语）",
    "target_skin": "Post-Shower Moment",
    "operation": "本轮已换 3 包 102 片并读回",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "target_record": "本轮已换 3 包 102 片并读回"
  },
  {
    "character": "c352",
    "name": "海伦（Helm）",
    "column": "subtitle",
    "label": "字幕（日语）",
    "target_skin": "Post-Shower Moment",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "not_replaced_reason": "保留默认键 8 行：没有对应的付费日文文本",
    "blocked_reason": "缺少目标日文字幕文本",
    "target_record": "字幕已指向皮肤键 8/8 行，日文文本齐全"
  },
  {
    "character": "c352",
    "name": "海伦（Helm）",
    "column": "type",
    "label": "Type（替换分类）",
    "target_skin": "Post-Shower Moment",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "T1 小于默认 / T2 大于默认",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "details": [
      {
        "项目": "攻击动画·瞄准",
        "Type": "T1 小于默认",
        "默认字节": 4284544,
        "付费字节": 4282096,
        "私有压缩槽容量": 1877101
      },
      {
        "项目": "攻击动画·掩体",
        "Type": "T1 小于默认 / S 共享",
        "默认字节": 4324848,
        "付费字节": 4314992,
        "私有压缩槽容量": 1845161
      },
      {
        "项目": "SD小人模型",
        "Type": "T2 大于默认 / S 共享",
        "默认字节": 475040,
        "付费字节": 1021696,
        "私有压缩槽容量": 329533
      },
      {
        "项目": "SD小人动画",
        "Type": "T2 大于默认",
        "默认字节": 760976,
        "付费字节": 2395648,
        "私有压缩槽容量": 537486
      },
      {
        "项目": "小头像",
        "Type": "T2 大于默认",
        "默认字节": 143664,
        "付费字节": 144384,
        "私有压缩槽容量": 104683
      },
      {
        "项目": "大头像",
        "Type": "T2 大于默认",
        "默认字节": 1064768,
        "付费字节": 1067312,
        "私有压缩槽容量": 395207
      },
      {
        "项目": "立绘素材",
        "Type": "立绘单项",
        "默认字节": 4814224,
        "付费字节": 5821520,
        "私有压缩槽容量": 2125998
      },
      {
        "项目": "立绘预制体",
        "Type": "立绘单项",
        "默认字节": 15072,
        "付费字节": 15072,
        "私有压缩槽容量": 3674
      }
    ]
  },
  {
    "character": "c017",
    "name": "阿尼斯：星光",
    "column": "skin",
    "label": "目标皮肤",
    "target_skin": "01",
    "operation": "目标信息",
    "current_file": "不适用",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "不适用",
    "replacement_recorded": false
  },
  {
    "character": "c017",
    "name": "阿尼斯：星光",
    "column": "standing",
    "label": "立绘",
    "target_skin": "01",
    "standing_state": "pending",
    "components": [
      {
        "character": "c017",
        "name": "阿尼斯：星光",
        "column": "standing/hd",
        "label": "立绘素材",
        "target_skin": "01",
        "operation": "未找到独立操作证据，不能推断未操作",
        "current_file": "未覆盖当前检查",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "待实机确认",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c017",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 7070336,
          "paid_bundle_bytes": 8165168,
          "private_unique_capacity_bytes": 149178,
          "shared_unique_chunks": 65,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片",
            "包内重复：同物理片内容必须一致"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "type": "T2 大于默认 / S 共享"
      },
      {
        "character": "c017",
        "name": "阿尼斯：星光",
        "column": "standing/normal",
        "label": "立绘预制体",
        "target_skin": "01",
        "operation": "未找到独立操作证据，不能推断未操作",
        "current_file": "未覆盖当前检查",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "待实机确认",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c017",
          "role": "standing/normal",
          "category": "4：新增对象，迁移器需扩展（仍需检查容量/共享）",
          "size_relation": "较大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 1195200,
          "private_unique_capacity_bytes": 3671,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {
            "MonoBehaviour": 44,
            "GameObject": 22,
            "ParticleSystem": 17,
            "ParticleSystemRenderer": 17,
            "Material": 9,
            "Texture2D": 13,
            "Shader": 2,
            "Mesh": 3,
            "Transform": 22
          },
          "constraints": [
            "新增对象：需支持新增和引用映射"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "type": "T2 大于默认 / O 新增对象（缓存线索）"
      }
    ],
    "complete_pairing": false,
    "replacement_recorded": false,
    "historical_operation_recorded": false,
    "operation": "尚无完整立绘配套记录",
    "current_file": "立绘素材：未覆盖当前检查；立绘预制体：未覆盖当前检查",
    "runtime": "待实机确认",
    "runtime_feedback": "",
    "content_check": "素材、预制体和相互引用一起核对；两个包不一定都要改，但复用必须有兼容证据",
    "next_step": "按一项立绘任务处理素材与预制体，配套完成后统一验收",
    "pending_components": [
      "立绘素材",
      "立绘预制体"
    ],
    "component_classifications": [
      {
        "role": "standing/hd",
        "label": "立绘素材",
        "classification": {
          "character": "c017",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 7070336,
          "paid_bundle_bytes": 8165168,
          "private_unique_capacity_bytes": 149178,
          "shared_unique_chunks": 65,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片",
            "包内重复：同物理片内容必须一致"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      },
      {
        "role": "standing/normal",
        "label": "立绘预制体",
        "classification": {
          "character": "c017",
          "role": "standing/normal",
          "category": "4：新增对象，迁移器需扩展（仍需检查容量/共享）",
          "size_relation": "较大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 1195200,
          "private_unique_capacity_bytes": 3671,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {
            "MonoBehaviour": 44,
            "GameObject": 22,
            "ParticleSystem": 17,
            "ParticleSystemRenderer": 17,
            "Material": 9,
            "Texture2D": 13,
            "Shader": 2,
            "Mesh": 3,
            "Transform": 22
          },
          "constraints": [
            "新增对象：需支持新增和引用映射"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      }
    ],
    "evidence": []
  },
  {
    "character": "c017",
    "name": "阿尼斯：星光",
    "column": "standing/action",
    "label": "立绘动作",
    "target_skin": "01",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c017",
      "role": "standing/action",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较小",
      "default_bundle_bytes": 4987744,
      "paid_bundle_bytes": 4969696,
      "private_unique_capacity_bytes": 130165,
      "shared_unique_chunks": 48,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "type": "T1 小于默认 / S 共享",
    "action_inventory": {
      "默认独立动作包": [
        "spinestandingprefabgroup(hd)_assets_spine/standing/c017/00_action_a2f053f7d15deb481d9437c7821b1e8e.bundle"
      ],
      "目标独立动作包": [
        "spinestandingprefabgroup(hd)_assets_spine/standing/c017/01_action_da1a442179cc354727a8e986fa0cf9ba.bundle"
      ],
      "目标独立演出包": [
        "spinestandingprefabgroup(hd)_assets_spine/standing/c017/01_decadent_10de5ba23c92725503309dcbe6a7ddf3.bundle"
      ]
    },
    "action_mode": "independent"
  },
  {
    "character": "c017",
    "name": "阿尼斯：星光",
    "column": "combat/aim_hd",
    "label": "攻击动画·瞄准",
    "target_skin": "01",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c017",
      "role": "combat/aim_hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 4384352,
      "paid_bundle_bytes": 4416192,
      "private_unique_capacity_bytes": 2119639,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\backups\\c017_combat_aim_hd_preserve_20261202_231453_109673.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T2 大于默认",
    "expected_sha256": "3cf30ada11f02bf66c40396cabbc5431b0cba3a8c3625215dc558bf80b4bd197",
    "actual_sha256": "3cf30ada11f02bf66c40396cabbc5431b0cba3a8c3625215dc558bf80b4bd197",
    "target_record": {
      "character": "c017",
      "name": "阿尼斯：星光",
      "skin": "01",
      "role": "combat_aim_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c017/00/aim_hd_6a0563be2bc85675cba9951e7a0019d9.bundle",
      "sha256": "3cf30ada11f02bf66c40396cabbc5431b0cba3a8c3625215dc558bf80b4bd197",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "3cf30ada11f02bf66c40396cabbc5431b0cba3a8c3625215dc558bf80b4bd197",
      "status": "文件与候选一致"
    },
    "replacement_active": true,
    "rollback_recorded": false,
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c017",
    "name": "阿尼斯：星光",
    "column": "combat/cover_hd",
    "label": "攻击动画·掩体",
    "target_skin": "01",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c017",
      "role": "combat/cover_hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较小",
      "default_bundle_bytes": 4679808,
      "paid_bundle_bytes": 4568192,
      "private_unique_capacity_bytes": 2318941,
      "shared_unique_chunks": 6,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\backups\\c017_combat_cover_hd_preserve_20261202_231507_653831.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T1 小于默认 / S 共享",
    "expected_sha256": "9e6c1ee17e795eac25ddc1410856b019aa95b1f81927837c500ca30cb3edc11a",
    "actual_sha256": "9e6c1ee17e795eac25ddc1410856b019aa95b1f81927837c500ca30cb3edc11a",
    "target_record": {
      "character": "c017",
      "name": "阿尼斯：星光",
      "skin": "01",
      "role": "combat_cover_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c017/00/cover_hd_4874e1ceaa49f9e1009412d93f436f39.bundle",
      "sha256": "9e6c1ee17e795eac25ddc1410856b019aa95b1f81927837c500ca30cb3edc11a",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "9e6c1ee17e795eac25ddc1410856b019aa95b1f81927837c500ca30cb3edc11a",
      "status": "文件与候选一致"
    },
    "replacement_active": true,
    "rollback_recorded": false,
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c017",
    "name": "阿尼斯：星光",
    "column": "burst",
    "label": "大招动画",
    "target_skin": "01",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "not_replaced_reason": "尚未建立大招动画迁移路径",
    "next_step": "定位大招资源及入口，按大小、共享、格式及结构分类后构建",
    "blocked_reason": "尚未建立大招动画迁移路径"
  },
  {
    "character": "c017",
    "name": "阿尼斯：星光",
    "column": "sd-character",
    "label": "SD小人模型",
    "target_skin": "01",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c017",
      "role": "sd-character",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较小",
      "default_bundle_bytes": 840144,
      "paid_bundle_bytes": 823680,
      "private_unique_capacity_bytes": 253056,
      "shared_unique_chunks": 6,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T1 小于默认 / S 共享",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c017",
    "name": "阿尼斯：星光",
    "column": "sd-animations",
    "label": "SD小人动画",
    "target_skin": "01",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c017",
      "role": "sd-animations",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 4464,
      "paid_bundle_bytes": 3956928,
      "private_unique_capacity_bytes": 990,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c017",
    "name": "阿尼斯：星光",
    "column": "icon-mini/hd",
    "label": "小头像",
    "target_skin": "01",
    "operation": "付费头像已安装，原编码纹理外置；完整读回通过，实机待验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c017",
      "role": "icon-mini/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 144736,
      "paid_bundle_bytes": 145120,
      "private_unique_capacity_bytes": 110353,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "type": "T2 大于默认",
    "expected_sha256": "c9964737da896403611ee687088ef6ca1b0867842bd5474cd0ac731ec0d9cd4b",
    "actual_sha256": "c9964737da896403611ee687088ef6ca1b0867842bd5474cd0ac731ec0d9cd4b",
    "target_record": {
      "operation": "付费头像已安装，原编码纹理外置；完整读回通过，实机待验",
      "rollback_recorded": false,
      "runtime_verified": false,
      "source": "work/research/external_roles/c017/icon-mini_hd/layout/applied.json"
    }
  },
  {
    "character": "c017",
    "name": "阿尼斯：星光",
    "column": "icon-full/hd",
    "label": "大头像",
    "target_skin": "01",
    "operation": "付费头像已安装，原编码纹理外置；完整读回通过，实机待验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c017",
      "role": "icon-full/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1073072,
      "paid_bundle_bytes": 1077760,
      "private_unique_capacity_bytes": 337890,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "type": "T2 大于默认",
    "expected_sha256": "b455da508d031e9799a7ef5e4cfd30aff1fb0dc6cef507ada0caa9cac6731af6",
    "actual_sha256": "b455da508d031e9799a7ef5e4cfd30aff1fb0dc6cef507ada0caa9cac6731af6",
    "target_record": {
      "operation": "付费头像已安装，原编码纹理外置；完整读回通过，实机待验",
      "rollback_recorded": false,
      "runtime_verified": false,
      "source": "work/research/external_roles/c017/icon-full_hd/layout/applied.json"
    }
  },
  {
    "character": "c017",
    "name": "阿尼斯：星光",
    "column": "si",
    "label": "编队SI头像",
    "target_skin": "01",
    "operation": "编队SI头像已替换：默认 Sprite 指向付费同像素图像，整包 164 片重建，569 个 Sprite 全部可解析并解码，实机待验",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "target_record": {
      "operation": "编队SI头像已替换：默认 Sprite 指向付费同像素图像，整包 164 片重建，569 个 Sprite 全部可解析并解码，实机待验",
      "runtime_verified": false,
      "source": "work/backups/voice_dp_20261205_234945_320942.json"
    }
  },
  {
    "character": "c017",
    "name": "阿尼斯：星光",
    "column": "voice_ja",
    "label": "语音（日语）",
    "target_skin": "01",
    "operation": "日语皮肤语音已安装：2 个语音包 61 个物理片，默认段指向付费音频；完整读回通过，实机待验",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "target_record": {
      "operation": "日语皮肤语音已安装：2 个语音包 61 个物理片，默认段指向付费音频；完整读回通过，实机待验",
      "runtime_verified": false,
      "source": "work/backups/voice_ja_20261205_234703_499225.json"
    }
  },
  {
    "character": "c017",
    "name": "阿尼斯：星光",
    "column": "subtitle",
    "label": "字幕（日语）",
    "target_skin": "01",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false
  },
  {
    "character": "c017",
    "name": "阿尼斯：星光",
    "column": "type",
    "label": "Type（替换分类）",
    "target_skin": "01",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "T1 小于默认 / T2 大于默认",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "details": [
      {
        "项目": "立绘动作",
        "Type": "T1 小于默认 / S 共享",
        "默认字节": 4987744,
        "付费字节": 4969696,
        "私有压缩槽容量": 130165
      },
      {
        "项目": "攻击动画·瞄准",
        "Type": "T2 大于默认",
        "默认字节": 4384352,
        "付费字节": 4416192,
        "私有压缩槽容量": 2119639
      },
      {
        "项目": "攻击动画·掩体",
        "Type": "T1 小于默认 / S 共享",
        "默认字节": 4679808,
        "付费字节": 4568192,
        "私有压缩槽容量": 2318941
      },
      {
        "项目": "SD小人模型",
        "Type": "T1 小于默认 / S 共享",
        "默认字节": 840144,
        "付费字节": 823680,
        "私有压缩槽容量": 253056
      },
      {
        "项目": "SD小人动画",
        "Type": "T2 大于默认",
        "默认字节": 4464,
        "付费字节": 3956928,
        "私有压缩槽容量": 990
      },
      {
        "项目": "小头像",
        "Type": "T2 大于默认",
        "默认字节": 144736,
        "付费字节": 145120,
        "私有压缩槽容量": 110353
      },
      {
        "项目": "大头像",
        "Type": "T2 大于默认",
        "默认字节": 1073072,
        "付费字节": 1077760,
        "私有压缩槽容量": 337890
      },
      {
        "项目": "立绘素材",
        "Type": "立绘单项",
        "默认字节": 7070336,
        "付费字节": 8165168,
        "私有压缩槽容量": 149178
      },
      {
        "项目": "立绘预制体",
        "Type": "立绘单项",
        "默认字节": 15072,
        "付费字节": 1195200,
        "私有压缩槽容量": 3671
      }
    ]
  },
  {
    "character": "c281",
    "name": "牡丹：百花之王",
    "column": "skin",
    "label": "目标皮肤",
    "target_skin": "02",
    "operation": "目标信息",
    "current_file": "不适用",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "不适用",
    "replacement_recorded": false
  },
  {
    "character": "c281",
    "name": "牡丹：百花之王",
    "column": "standing",
    "label": "立绘",
    "target_skin": "02",
    "standing_state": "partial",
    "components": [
      {
        "character": "c281",
        "name": "牡丹：百花之王",
        "column": "standing/hd",
        "label": "立绘素材",
        "target_skin": "02",
        "operation": "已写入并读回校验",
        "current_file": "文件与候选一致",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "实机确认通过",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c281",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 5175344,
          "paid_bundle_bytes": 7037408,
          "private_unique_capacity_bytes": 2137290,
          "shared_unique_chunks": 13,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": true,
        "type": "T2 大于默认 / S 共享",
        "expected_sha256": "d77a0a3d8b97f7fd34f4e69b35f93c363f1984728a0c26fa13d927ca2355508a",
        "actual_sha256": "d77a0a3d8b97f7fd34f4e69b35f93c363f1984728a0c26fa13d927ca2355508a",
        "target_record": {
          "character": "c281",
          "name": "牡丹：百花之王",
          "skin": "02",
          "role": "standing_hd",
          "group": "dp",
          "bundle_key": "spinestandingcharactergroup(hd)_assets_spine/standing/c281/00_hd_8cc867373d7e66906974e5c245aa8fdd.bundle",
          "sha256": "d77a0a3d8b97f7fd34f4e69b35f93c363f1984728a0c26fa13d927ca2355508a",
          "source": "work/research/c281_paid_standing/layout/applied.json",
          "runtime_status": "待实机确认",
          "runtime_verified": false,
          "actual_sha256": "d77a0a3d8b97f7fd34f4e69b35f93c363f1984728a0c26fa13d927ca2355508a",
          "status": "文件与候选一致"
        },
        "replacement_active": true,
        "rollback_recorded": false,
        "runtime_feedback": "我看ok了",
        "runtime_evidence": null,
        "next_step": null
      },
      {
        "character": "c281",
        "name": "牡丹：百花之王",
        "column": "standing/normal",
        "label": "立绘预制体",
        "target_skin": "02",
        "operation": "未找到独立操作证据，不能推断未操作",
        "current_file": "未覆盖当前检查",
        "content_check": "待检查",
        "method_validation": "按分类建立代表样本证据，不沿用作废结论",
        "runtime": "待实机确认",
        "replacement_method": "待关联构建报告",
        "classification": {
          "character": "c281",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3672,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        },
        "replacement_recorded": false,
        "type": "T1 等于默认"
      }
    ],
    "complete_pairing": false,
    "replacement_recorded": true,
    "historical_operation_recorded": true,
    "operation": "已处理 1/2 项，立绘尚未全部配套",
    "current_file": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查",
    "runtime": "待配套",
    "runtime_feedback": "立绘素材：我看ok了",
    "content_check": "素材、预制体和相互引用一起核对；两个包不一定都要改，但复用必须有兼容证据",
    "next_step": "按一项立绘任务处理素材与预制体，配套完成后统一验收",
    "pending_components": [
      "立绘预制体"
    ],
    "component_classifications": [
      {
        "role": "standing/hd",
        "label": "立绘素材",
        "classification": {
          "character": "c281",
          "role": "standing/hd",
          "category": "3：共享分片，保留共享内容后重建独立槽位",
          "size_relation": "较大",
          "default_bundle_bytes": 5175344,
          "paid_bundle_bytes": 7037408,
          "private_unique_capacity_bytes": 2137290,
          "shared_unique_chunks": 13,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [
            "跨包共享：保留共享片"
          ],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      },
      {
        "role": "standing/normal",
        "label": "立绘预制体",
        "classification": {
          "character": "c281",
          "role": "standing/normal",
          "category": "1：等大/较小，结构相容后固定布局重建",
          "size_relation": "等大",
          "default_bundle_bytes": 15072,
          "paid_bundle_bytes": 15072,
          "private_unique_capacity_bytes": 3672,
          "shared_unique_chunks": 0,
          "missing_positions": 0,
          "added_object_types": {},
          "constraints": [],
          "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
          "texture_format_check": "待核对当前编码；禁用Crunch29",
          "resolution_check": "待核对分辨率",
          "reference_and_skeleton_check": "待核对引用/骨骼/动画",
          "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
        }
      }
    ],
    "evidence": []
  },
  {
    "character": "c281",
    "name": "牡丹：百花之王",
    "column": "standing/action",
    "label": "立绘动作",
    "target_skin": "02",
    "operation": "没有独立动作包，动作随立绘骨架及普通立绘控制器",
    "current_file": "随立绘资源",
    "content_check": "关联项目的投放与检查分别记录，不另行判定动作成功",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "action_inventory": {
      "默认独立动作包": [],
      "目标独立动作包": [
        "spinestandingprefabgroup(hd)_assets_spine/standing/c281/02_action_9b29cb7e9d5b2d731e102877d1e65664.bundle"
      ],
      "目标独立演出包": []
    },
    "action_mode": "embedded",
    "linked_roles": [
      "standing"
    ],
    "related_resources": [
      {
        "项目": "立绘",
        "操作": "已处理 1/2 项，立绘尚未全部配套",
        "当前检查": "立绘素材：文件与候选一致；立绘预制体：未覆盖当前检查"
      }
    ]
  },
  {
    "character": "c281",
    "name": "牡丹：百花之王",
    "column": "combat/aim_hd",
    "label": "攻击动画·瞄准",
    "target_skin": "02",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c281",
      "role": "combat/aim_hd",
      "category": "1：等大/较小，结构相容后固定布局重建",
      "size_relation": "较小",
      "default_bundle_bytes": 4328064,
      "paid_bundle_bytes": 4325536,
      "private_unique_capacity_bytes": 1851954,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\backups\\c281_combat_aim_hd_preserve_20261202_231510_578890.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T1 小于默认",
    "expected_sha256": "de4f29b00bbb495c2a12a50f9097be5bc822bc30a37e8683d40251c7078c0eab",
    "actual_sha256": "de4f29b00bbb495c2a12a50f9097be5bc822bc30a37e8683d40251c7078c0eab",
    "target_record": {
      "character": "c281",
      "name": "牡丹：百花之王",
      "skin": "02",
      "role": "combat_aim_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c281/00/aim_hd_86c58528f04ecc48e7458fe77a9ac7aa.bundle",
      "sha256": "de4f29b00bbb495c2a12a50f9097be5bc822bc30a37e8683d40251c7078c0eab",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "de4f29b00bbb495c2a12a50f9097be5bc822bc30a37e8683d40251c7078c0eab",
      "status": "文件与候选一致"
    },
    "replacement_active": true,
    "rollback_recorded": false,
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c281",
    "name": "牡丹：百花之王",
    "column": "combat/cover_hd",
    "label": "攻击动画·掩体",
    "target_skin": "02",
    "operation": "已写入并读回校验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c281",
      "role": "combat/cover_hd",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较小",
      "default_bundle_bytes": 4597024,
      "paid_bundle_bytes": 4530688,
      "private_unique_capacity_bytes": 1887855,
      "shared_unique_chunks": 6,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "evidence": [
      {
        "source": "work\\backups\\c281_combat_cover_hd_preserve_20261202_231513_632960.json",
        "kind": "写前备份/计划线索，不单独证明写入完成"
      }
    ],
    "type": "T1 小于默认 / S 共享",
    "expected_sha256": "b1eccef8c0f6c45c53e8e9418e5cfc8f65b0bfca714afe7bca0f8afe4a516015",
    "actual_sha256": "b1eccef8c0f6c45c53e8e9418e5cfc8f65b0bfca714afe7bca0f8afe4a516015",
    "target_record": {
      "character": "c281",
      "name": "牡丹：百花之王",
      "skin": "02",
      "role": "combat_cover_hd",
      "group": "dp",
      "bundle_key": "spinecombatcharactergroup(hd)_assets_spine/combat/c281/00/cover_hd_5a39e08cea18dce20006087a8e02b576.bundle",
      "sha256": "b1eccef8c0f6c45c53e8e9418e5cfc8f65b0bfca714afe7bca0f8afe4a516015",
      "source": "work/research/combat_single_block_trial/install/applied.json",
      "runtime_status": "待实机确认",
      "runtime_verified": false,
      "actual_sha256": "b1eccef8c0f6c45c53e8e9418e5cfc8f65b0bfca714afe7bca0f8afe4a516015",
      "status": "文件与候选一致"
    },
    "replacement_active": true,
    "rollback_recorded": false,
    "runtime_feedback": null,
    "runtime_evidence": null,
    "next_step": null
  },
  {
    "character": "c281",
    "name": "牡丹：百花之王",
    "column": "burst",
    "label": "大招动画",
    "target_skin": "02",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "not_replaced_reason": "尚未建立大招动画迁移路径",
    "next_step": "定位大招资源及入口，按大小、共享、格式及结构分类后构建",
    "blocked_reason": "尚未建立大招动画迁移路径"
  },
  {
    "character": "c281",
    "name": "牡丹：百花之王",
    "column": "sd-character",
    "label": "SD小人模型",
    "target_skin": "02",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c281",
      "role": "sd-character",
      "category": "3：共享分片，保留共享内容后重建独立槽位",
      "size_relation": "较大",
      "default_bundle_bytes": 499200,
      "paid_bundle_bytes": 868400,
      "private_unique_capacity_bytes": 295799,
      "shared_unique_chunks": 1,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [
        "跨包共享：保留共享片"
      ],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认 / S 共享",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c281",
    "name": "牡丹：百花之王",
    "column": "sd-animations",
    "label": "SD小人动画",
    "target_skin": "02",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c281",
      "role": "sd-animations",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1437632,
      "paid_bundle_bytes": 3917344,
      "private_unique_capacity_bytes": 1055194,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": false,
    "not_replaced_reason": "没有通过容量及结构检查的完整模型＋动画候选",
    "next_step": "核对骨骼和逐片容量，模型与动画成对构建",
    "type": "T2 大于默认",
    "blocked_reason": "没有通过容量及结构检查的完整模型＋动画候选"
  },
  {
    "character": "c281",
    "name": "牡丹：百花之王",
    "column": "icon-mini/hd",
    "label": "小头像",
    "target_skin": "02",
    "operation": "付费头像已安装，原编码纹理外置；完整读回通过，实机待验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c281",
      "role": "icon-mini/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 143488,
      "paid_bundle_bytes": 144992,
      "private_unique_capacity_bytes": 104052,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "type": "T2 大于默认",
    "expected_sha256": "11b52e36c31d899082e6d63d4db2d1c35657e3e0dc16cbc57f8349f9fcb2e159",
    "actual_sha256": "11b52e36c31d899082e6d63d4db2d1c35657e3e0dc16cbc57f8349f9fcb2e159",
    "target_record": {
      "operation": "付费头像已安装，原编码纹理外置；完整读回通过，实机待验",
      "rollback_recorded": false,
      "runtime_verified": false,
      "source": "work/research/external_roles/c281/icon-mini_hd/layout/applied.json"
    }
  },
  {
    "character": "c281",
    "name": "牡丹：百花之王",
    "column": "icon-full/hd",
    "label": "大头像",
    "target_skin": "02",
    "operation": "付费头像已安装，原编码纹理外置；完整读回通过，实机待验",
    "current_file": "文件与候选一致",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": {
      "character": "c281",
      "role": "icon-full/hd",
      "category": "2：较大，先实测压缩预算，必要时同尺寸重编码",
      "size_relation": "较大",
      "default_bundle_bytes": 1062912,
      "paid_bundle_bytes": 1069872,
      "private_unique_capacity_bytes": 255460,
      "shared_unique_chunks": 0,
      "missing_positions": 0,
      "added_object_types": {},
      "constraints": [],
      "note": "尺寸/分类不是可行性证明；逐片容量与运行时验证仍必须通过",
      "texture_format_check": "待核对当前编码；禁用Crunch29",
      "resolution_check": "待核对分辨率",
      "reference_and_skeleton_check": "待核对引用/骨骼/动画",
      "structure_evidence": "缓存对象计数仅作线索，需核对来源版本"
    },
    "replacement_recorded": true,
    "type": "T2 大于默认",
    "expected_sha256": "4d0bf2de1e1ab9dec30739347749c6bdd08e68e5e2ceb94f5da69024b22f28bd",
    "actual_sha256": "4d0bf2de1e1ab9dec30739347749c6bdd08e68e5e2ceb94f5da69024b22f28bd",
    "target_record": {
      "operation": "付费头像已安装，原编码纹理外置；完整读回通过，实机待验",
      "rollback_recorded": false,
      "runtime_verified": false,
      "source": "work/research/external_roles/c281/icon-full_hd/layout/applied.json"
    }
  },
  {
    "character": "c281",
    "name": "牡丹：百花之王",
    "column": "si",
    "label": "编队SI头像",
    "target_skin": "02",
    "operation": "编队SI头像已替换：默认 Sprite 指向付费同像素图像，整包 164 片重建，569 个 Sprite 全部可解析并解码，实机待验",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": true,
    "target_record": {
      "operation": "编队SI头像已替换：默认 Sprite 指向付费同像素图像，整包 164 片重建，569 个 Sprite 全部可解析并解码，实机待验",
      "runtime_verified": false,
      "source": "work/backups/voice_dp_20261205_234945_320942.json"
    }
  },
  {
    "character": "c281",
    "name": "牡丹：百花之王",
    "column": "voice_ja",
    "label": "语音（日语）",
    "target_skin": "02",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false
  },
  {
    "character": "c281",
    "name": "牡丹：百花之王",
    "column": "subtitle",
    "label": "字幕（日语）",
    "target_skin": "02",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "未覆盖当前检查",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false
  },
  {
    "character": "c281",
    "name": "牡丹：百花之王",
    "column": "type",
    "label": "Type（替换分类）",
    "target_skin": "02",
    "operation": "未找到独立操作证据，不能推断未操作",
    "current_file": "T1 小于默认 / T2 大于默认",
    "content_check": "待检查",
    "method_validation": "按分类建立代表样本证据，不沿用作废结论",
    "runtime": "待实机确认",
    "replacement_method": "待关联构建报告",
    "classification": "待分类",
    "replacement_recorded": false,
    "details": [
      {
        "项目": "攻击动画·瞄准",
        "Type": "T1 小于默认",
        "默认字节": 4328064,
        "付费字节": 4325536,
        "私有压缩槽容量": 1851954
      },
      {
        "项目": "攻击动画·掩体",
        "Type": "T1 小于默认 / S 共享",
        "默认字节": 4597024,
        "付费字节": 4530688,
        "私有压缩槽容量": 1887855
      },
      {
        "项目": "SD小人模型",
        "Type": "T2 大于默认 / S 共享",
        "默认字节": 499200,
        "付费字节": 868400,
        "私有压缩槽容量": 295799
      },
      {
        "项目": "SD小人动画",
        "Type": "T2 大于默认",
        "默认字节": 1437632,
        "付费字节": 3917344,
        "私有压缩槽容量": 1055194
      },
      {
        "项目": "小头像",
        "Type": "T2 大于默认",
        "默认字节": 143488,
        "付费字节": 144992,
        "私有压缩槽容量": 104052
      },
      {
        "项目": "大头像",
        "Type": "T2 大于默认",
        "默认字节": 1062912,
        "付费字节": 1069872,
        "私有压缩槽容量": 255460
      },
      {
        "项目": "立绘素材",
        "Type": "立绘单项",
        "默认字节": 5175344,
        "付费字节": 7037408,
        "私有压缩槽容量": 2137290
      },
      {
        "项目": "立绘预制体",
        "Type": "立绘单项",
        "默认字节": 15072,
        "付费字节": 15072,
        "私有压缩槽容量": 3672
      }
    ]
  }
];

window.matrixInfo = {
  "generated_at": "2026-12-17T23:25:59.506280+08:00",
  "policy": "操作、当前内容与实机确认独立；相同分类和路径复用方法验证"
};
