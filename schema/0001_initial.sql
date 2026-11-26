/* 腱鞘巨细胞瘤 / 色素沉着绒毛结节性滑膜炎（TGCT / PVNS · 小腱宝 TgctPal · 罕见病 #77）规范化数据模型（schema.sql / 0001_initial）
 *
 * 家族四条契约：
 *   1. 看法恒不为结论（viewpoints 只是患者/照护者视角记录，无 is_conclusion 列）；
 *   2. 显式 null ≠ 0：未知日期、缺失测量值一律 NULL，不用空串或 0 冒充；
 *   3. 更正只新增版本，不覆盖（事实表带 ver 与 superseded_by，历史行保留）；
 *   4. 事实四层不合并（原始文件 / 导入候选 / 核对事实 / 指标观测分表存放）。
 *
 * TGCT / PVNS 数据层红线（0 判读列）：
 *   A. 全库不设任何判读类、分型推算类、手术指征推算类、因果归属类或入选资格类列名；
 *   B. 局限型（L-TGCT）/ 弥漫型（D-TGCT）病理分型、CSF1 分子重排（CSF1::COL6A3）、MDT 可切除性与 MRI TVS 结论仅原话照录，工作台绝不推算；
 *   C. 9 大分组核心指标（含 EFFUSION_GRADE / PAIN_NRS / CSF1R_AE_GRADE 离散散点）仅存客观测量值与自带参考区间；
 *   D. 临床试验匹配仅存核对项数（matched_count / checked_count / unknown_count），pct 读时计算；
 *   E. 私密记录三出口隔离：所有含隐私敏感风险的表均设 is_private（feelings_logs 缺省为 1），
 *      读模型看板摘要 / 复诊导出 / AI 上下文三出口共用同一 filterPublicRecords() 强制排除 is_private=1。
 */

PRAGMA foreign_keys = ON;

/* ---------- 一、档案与页面目录（4） ---------- */

CREATE TABLE IF NOT EXISTS subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  age_years     INTEGER,
  meta          TEXT,            -- 侧栏第二行（如 右膝弥漫型 TGCT/PVNS · 匹米替尼靶向第8个月）
  headline      TEXT,            -- 看板顶部客观事实摘要
  anchor_date   TEXT,            -- 滑膜切除或 CSF1R 靶向启治锚点（YYYY-MM-DD，无则 NULL）
  anchor_label  TEXT,            -- 如「右膝复发 D-TGCT 启动匹米替尼（50mg QD）靶向随访起点」
  action_plan   TEXT,            -- 医生行动计划【原话照录】，界面不生成；无则 NULL
  dash_keys     TEXT,            -- JSON 数组：看板快捷卡键序
  created_on    TEXT,
  is_demo       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS section_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  key         TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, key)
);

CREATE TABLE IF NOT EXISTS metric_defs (
  key           TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,   -- 9大随访分组 key
  unit          TEXT NOT NULL,
  decimals      INTEGER NOT NULL DEFAULT 1,
  chart_mode    TEXT NOT NULL DEFAULT 'curve', -- curve（连续曲线） / dots（离散散点，不连折线）
  change_mode   TEXT NOT NULL DEFAULT 'pct',   -- pct / abs
  color         TEXT NOT NULL,
  ctcae_term    TEXT,            -- 关联 CTCAE 条目，无则 NULL
  note          TEXT,
  ord           INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS metric_group_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  category    TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, category)
);

/* ---------- 二、核心化验与监测指标（1） ---------- */

CREATE TABLE IF NOT EXISTS lab_results (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT,            -- YYYY-MM-DD，未知则 NULL
  care_phase    TEXT,            -- 术前诊断 / 术后复查 / CSF1R靶向治疗 / 停药洗脱 / 长期随访
  value         REAL,            -- 数值型测量值
  value_text    TEXT,            -- 补充文本
  unit          TEXT,
  ref_low       REAL,            -- 报告自带参考下限
  ref_high      REAL,            -- 报告自带参考上限
  method        TEXT,            -- 3.0T增强MRI-TVS / 量角器测角 / BPI-NRS / 速率法 / 血细胞分析仪
  org           TEXT,            -- 检验/影像机构或「患者自录」
  report_id     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  note          TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 三、TGCT / PVNS 专属临床实体（5） ---------- */

/* 1. 滑膜病理、L-TGCT/D-TGCT 分型、CSF1 分子重排与 MDT 可切除性原话照录 */
CREATE TABLE IF NOT EXISTS tgct_pathology_synovium (
  id                       INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key              TEXT NOT NULL REFERENCES subjects(profile_key),
  specimen_date            TEXT,            -- 手术病理/分子检测报告日期
  joint_site               TEXT NOT NULL,   -- 受累关节部位（右膝 / 左踝及距下关节 / 髋 / 腕等）
  growth_subtype_verbatim  TEXT,            -- 生长分型原话（局限型 L-TGCT vs 弥漫型 D-TGCT / PVNS）
  histology_text           TEXT NOT NULL,   -- 病理与滑膜特征描述原话
  csf1_rearrangement_text  TEXT,            -- CSF1 分子检测原话（如 CSF1::COL6A3 RNA-seq 或 1p13 CSF1 FISH 断裂探针）
  resectability_verbatim   TEXT,            -- 骨软组织肿瘤 MDT 可切除性评估原话（工作台绝不推算）
  pathology_org            TEXT,
  report_ref               TEXT,
  is_private               INTEGER NOT NULL DEFAULT 0,
  ver                      INTEGER NOT NULL DEFAULT 1,
  superseded_by            INTEGER,
  created_on               TEXT
);

/* 2. 3.0T 关节增强 + T2* GRE MRI 肿瘤体积评分（TVS）、积液与骨侵蚀纵向评估 */
CREATE TABLE IF NOT EXISTS mri_tvs_assessments (
  id                       INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key              TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on              TEXT NOT NULL,
  timepoint_label          TEXT NOT NULL,   -- baseline / week8 / week16 / week24 / week32 / postop_6m
  tvs_score_pct            REAL,            -- MRI 肿瘤体积评分 TVS（%）
  max_tumor_diam_mm        REAL,            -- RECIST v1.1 靶病灶最大长径（mm）
  effusion_grade           INTEGER,         -- T2* 含铁血黄素沉积与关节积液分级（0–3 离散节点）
  synovial_thick_mm        REAL,            -- MRI 最大滑膜增厚厚度（mm）
  bone_erosion_score       REAL,            -- MRI 软骨下骨侵蚀评分（0–10 分）
  mri_note_verbatim        TEXT,            -- 影像科/骨软组织肿瘤科 MRI 病历原话照录
  scan_org                 TEXT,
  note                     TEXT,
  is_private               INTEGER NOT NULL DEFAULT 0,
  ver                      INTEGER NOT NULL DEFAULT 1,
  superseded_by            INTEGER,
  created_on               TEXT
);

/* 3. 关节镜/开放全滑膜切除术与 CSF1R 靶向治疗（匹米替尼/Vimseltinib/培西达替尼/Emactuzumab）历程 */
CREATE TABLE IF NOT EXISTS treatment_courses (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key      TEXT NOT NULL REFERENCES subjects(profile_key),
  course_kind      TEXT NOT NULL,     -- surgery_arthroscopic / surgery_open_combined / csf1r_pimicotinib / csf1r_vimseltinib / csf1r_pexidartinib / csf1r_emactuzumab_mab / other
  title            TEXT NOT NULL,     -- 简短标签（用于一图秀泳道）
  regimen_text     TEXT,              -- 完整术式或给药方案原话
  start_date       TEXT NOT NULL,
  end_date         TEXT,              -- NULL 表示进行中
  session_count    INTEGER,           -- 输注或手术次数
  cycle_count      INTEGER,           -- 靶向周期或随访月数
  cumulative_note  TEXT,              -- 剂量调整或肝功/康复关键备注
  status_text      TEXT,              -- 已完成 / 进行中 / 已停药换药 / 计划中
  org              TEXT,
  note             TEXT,
  is_private       INTEGER NOT NULL DEFAULT 0,
  ver              INTEGER NOT NULL DEFAULT 1,
  superseded_by    INTEGER,
  created_on       TEXT
);

/* 4. 关节活动度（ROM）、周径差、BPI/NRS 疼痛僵硬、PROMIS-PF/WOMAC 与 6MWD 随访日志 */
CREATE TABLE IF NOT EXISTS joint_rom_pro_logs (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key       TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on         TEXT NOT NULL,
  flexion_rom_deg   REAL,            -- 受累关节主动屈曲/总活动度（°）
  ext_deficit_deg   REAL,            -- 受累关节伸直/背伸受限角度（°）
  circ_diff_cm      REAL,            -- 患侧-健侧同水平关节周径差（cm）
  worst_pain_nrs    INTEGER,         -- 过去 24 小时最剧烈疼痛 NRS（0–10 离散节点）
  stiffness_nrs     REAL,            -- 过去 24 小时最严重僵硬 NRS（0–10）
  promis_pf_tscore  REAL,            -- PROMIS-PF 躯体功能 T 评分
  womac_score       REAL,            -- WOMAC 总分（0–96）
  six_mwd_m         REAL,            -- 6 分钟步行试验距离（m）
  rehab_note        TEXT,            -- 康复训练与量角器测量备注原话
  org               TEXT,
  note              TEXT,
  is_private        INTEGER NOT NULL DEFAULT 0,
  ver               INTEGER NOT NULL DEFAULT 1,
  superseded_by     INTEGER
);

/* 5. CSF1R 抑制剂胆汁淤积性肝毒性防线、CPK 肌酶与毛发色素/水肿耐受日志 */
CREATE TABLE IF NOT EXISTS csf1r_liver_safety_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on          TEXT NOT NULL,
  drug_regimen_text    TEXT,            -- 匹米替尼 50mg QD / Vimseltinib 30mg BIW / 培西达替尼
  alt_val              REAL,            -- ALT（U/L）
  ast_val              REAL,            -- AST（U/L）
  tbil_val             REAL,            -- TBIL（μmol/L）
  dbil_val             REAL,            -- DBIL（μmol/L）
  alp_val              REAL,            -- ALP（U/L）
  cpk_val              REAL,            -- CPK（U/L）
  anc_val              REAL,            -- ANC（×10⁹/L）
  hb_val               REAL,            -- Hb（g/L）
  csf1r_ae_grade       INTEGER,         -- CTCAE 毛发变白/色素减退与眶周水肿分级（0–3 离散节点）
  dose_action_verbatim TEXT,            -- 医生关于维持剂量、停药洗脱或保肝支持的原话
  org                  TEXT,
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* ---------- 四、私密感受、复诊准备与临床试验（4） ---------- */

CREATE TABLE IF NOT EXISTS feelings_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  kind          TEXT NOT NULL,   -- feel / scan_anxiety / mobility_stress / family
  noted_on      TEXT NOT NULL,
  topic         TEXT,            -- 复查 MRI 前焦虑 / 担心关节活动与步态 / 毛发水肿社交压力 / 长期服药负担
  body          TEXT NOT NULL,
  author        TEXT,            -- 患者 / 家属自述
  is_private    INTEGER NOT NULL DEFAULT 1,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS visit_prep_items (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  item_kind           TEXT NOT NULL, -- question / checklist / reminder
  content             TEXT NOT NULL,
  source_ref          TEXT,          -- 来源说明（如 TVS 评估 / 胆汁淤积肝功防线 / CPK 随访）
  selected_for_export INTEGER NOT NULL DEFAULT 1,
  added_on            TEXT,
  answered_on         TEXT,          -- NULL = 待问
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

CREATE TABLE IF NOT EXISTS trials_matches (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key       TEXT NOT NULL REFERENCES subjects(profile_key),
  nct_id            TEXT NOT NULL,
  record_id         TEXT NOT NULL,
  snapshot_date     TEXT NOT NULL,
  tier_label        TEXT NOT NULL, -- 字段都对得上 / 部分对得上 / 需补充信息 / 硬性条件不满足
  matched_count     INTEGER NOT NULL DEFAULT 0,
  checked_count     INTEGER NOT NULL DEFAULT 0,
  unknown_count     INTEGER NOT NULL DEFAULT 0,
  evidence_json     TEXT,
  status_note       TEXT NOT NULL DEFAULT '登记状态，未核实',
  is_saved          INTEGER NOT NULL DEFAULT 0,
  user_track_state  TEXT,          -- 在跟 / 准备问 / 已归档
  saved_on          TEXT,
  note              TEXT,
  UNIQUE (profile_key, nct_id)
);

CREATE TABLE IF NOT EXISTS viewpoints (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  scope         TEXT,
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 五、资料档案、用药、医院与导入闭环（9） ---------- */

CREATE TABLE IF NOT EXISTS reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  report_key    TEXT,
  title         TEXT NOT NULL,
  kind          TEXT,            -- 滑膜病理与CSF1分子检测 / 关节3.0T增强MRI / 肝功胆红素与CPK / 关节活动度与PRO量表
  reported_on   TEXT,
  source_state  TEXT,            -- 原件已登记 / 官方入口 / 未取得原件 / 仅题录
  key_finding   TEXT,            -- 报告原话摘录
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS hospitals (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  dept          TEXT,
  contact       TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS documents (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  doc_type      TEXT,
  doc_date      TEXT,
  state         TEXT,            -- 已登记 / 已核对 / 待核对
  file_path     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS meds (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  schedule_text TEXT,            -- 处方医嘱原文照录
  since_on      TEXT,
  note          TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS profile_facts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  fact_key      TEXT NOT NULL,
  fact_value    TEXT NOT NULL,
  fact_date     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  UNIQUE (profile_key, fact_key, ver)
);

CREATE TABLE IF NOT EXISTS import_batches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  imported_on   TEXT,
  source_desc   TEXT,
  status        TEXT             -- pending / partial / done / failed
);

CREATE TABLE IF NOT EXISTS import_candidates (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  target_table  TEXT NOT NULL,
  payload       TEXT NOT NULL,
  in_use        INTEGER NOT NULL DEFAULT 0,
  is_private    INTEGER NOT NULL DEFAULT 0,
  review_note   TEXT
);

CREATE TABLE IF NOT EXISTS import_conflicts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  candidate_id  INTEGER REFERENCES import_candidates(id),
  conflict_kind TEXT,            -- duplicate / unit_mismatch / method_mismatch
  detail        TEXT,
  resolved_on   TEXT
);

CREATE TABLE IF NOT EXISTS app_setting (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

/* ---------- 六、查询索引 ---------- */

CREATE INDEX IF NOT EXISTS idx_lab_profile_metric ON lab_results(profile_key, metric_key, measured_on);
CREATE INDEX IF NOT EXISTS idx_tgct_pathology_profile ON tgct_pathology_synovium(profile_key, specimen_date);
CREATE INDEX IF NOT EXISTS idx_mri_tvs_profile ON mri_tvs_assessments(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_treatments_profile ON treatment_courses(profile_key, start_date);
CREATE INDEX IF NOT EXISTS idx_joint_rom_pro_profile ON joint_rom_pro_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_csf1r_liver_safety_profile ON csf1r_liver_safety_logs(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_feelings_profile ON feelings_logs(profile_key, noted_on, is_private);
CREATE INDEX IF NOT EXISTS idx_visits_profile ON visit_prep_items(profile_key, added_on);
CREATE INDEX IF NOT EXISTS idx_trials_profile ON trials_matches(profile_key, is_saved);
