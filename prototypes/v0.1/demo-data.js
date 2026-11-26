/* 小腱宝 TgctPal · 腱鞘巨细胞瘤/色素沉着绒毛结节性滑膜炎演示数据（罕见病 #77 · 虚构合成示例）
 * 0 患者访谈 · 0 临床审核；与 lib/db.mjs SQLite 种子完全同源。
 */
;(function (global) {
  'use strict'

  var TODAY = '2026-11-26'

  var METRIC_GROUPS = [
    { key: 'mri_tumor_burden', title: '1. 关节 MRI 肿瘤负荷（TVS 与 RECIST）' },
    { key: 'effusion_hemosiderin', title: '2. 关节积液与含铁血黄素滑膜炎分级' },
    { key: 'joint_rom_girth', title: '3. 关节活动度（ROM）与围度监测' },
    { key: 'pain_stiffness_pro', title: '4. 疼痛与僵硬患者报告结局' },
    { key: 'physical_function_qol', title: '5. 躯体功能与生活质量量表' },
    { key: 'csf1r_hepatotoxicity', title: '6. CSF1R 靶向药胆汁淤积性肝毒性防线' },
    { key: 'cpk_hematology', title: '7. 肌酶与血液学耐受' },
    { key: 'skin_hair_edema_ae', title: '8. 皮肤毛发色素减退与水肿毒性' },
    { key: 'bone_erosion_gait', title: '9. 骨软骨侵蚀与康复步态' }
  ]

  var METRIC_DEFS = [
    { key: 'TVS_SCORE', title: 'MRI 肿瘤体积评分（TVS）', shortTitle: 'MRI TVS 评分', category: 'mri_tumor_burden', unit: '%', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#28558c', ctcaeTerm: null, refText: '较基线下降 ≥50% 为 TVS-PR；增大 ≥30% 提示进展（0% 为无瘤）', note: '同机 3.0T 关节增强 + T2* GRE MRI 评估' },
    { key: 'MAX_TUMOR_DIAM', title: 'RECIST v1.1 靶病灶最大长径', shortTitle: 'RECIST 长径', category: 'mri_tumor_burden', unit: 'mm', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#3b6ea5', ctcaeTerm: null, refText: '较基线缩小 ≥30% 达 RECIST PR，完全消失为 CR', note: '滑膜结节/弥漫肿块最大径测量' },
    { key: 'EFFUSION_GRADE', title: 'T2* 含铁血黄素沉积与关节积液分级', shortTitle: 'T2* 积液分级', category: 'effusion_hemosiderin', unit: '级', decimals: 0, chartMode: 'dots', discrete: true, changeMode: 'abs', color: '#6d5aa6', ctcaeTerm: null, refText: '0=无积液 · 1=少量 · 2=中量伴T2*低信号 · 3=大量张力性血性积液伴开花伪影（离散散点）', note: 'T2* 梯度回波 Blooming artifact 评估' },
    { key: 'SYNOVIAL_THICK', title: 'MRI 最大滑膜增厚厚度', shortTitle: '滑膜厚度', category: 'effusion_hemosiderin', unit: 'mm', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#4f6b82', ctcaeTerm: null, refText: '正常 <2.0 mm；≥5.0 mm 提示明显绒毛结节状滑膜增生', note: '髌上囊或距下隐窝最厚处测量' },
    { key: 'JOINT_FLEX_ROM', title: '受累关节主动屈曲/总活动度', shortTitle: '主动活动度 ROM', category: 'joint_rom_girth', unit: '°', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#2d7d6b', ctcaeTerm: null, refText: '膝正常 130°–140°；踝背伸+跖屈总弧度 60°–70°；较基线提升 ≥15° 具临床意义', note: '标准量角器（Goniometer）主动测量' },
    { key: 'EXT_DEFICIT_DEG', title: '受累关节伸直/背伸受限角度', shortTitle: '伸直受限角', category: 'joint_rom_girth', unit: '°', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#b36b12', ctcaeTerm: null, refText: '理想 0°（>5°–10° 易致跛行步态），越接近 0° 越好', note: '伸直/背伸缺失角度追踪' },
    { key: 'JOINT_CIRC_DIFF', title: '患侧-健侧同水平关节周径差', shortTitle: '患健侧周径差', category: 'joint_rom_girth', unit: 'cm', decimals: 1, chartMode: 'curve', changeMode: 'abs', color: '#319795', ctcaeTerm: null, refText: '<0.5–1.0 cm 为消肿良好', note: '固定骨性标志双侧同水平测量' },
    { key: 'PAIN_NRS', title: '最剧烈疼痛数字评分（Worst Pain NRS）', shortTitle: '最剧烈疼痛 NRS', category: 'pain_stiffness_pro', unit: '分', decimals: 0, chartMode: 'dots', discrete: true, changeMode: 'abs', color: '#c05621', ctcaeTerm: '关节痛', refText: '0=无痛 · 1–3=轻度 · 4–6=中度 · 7–10=重度；下降 ≥30% 或 ≥2 分具临床意义（离散散点）', note: '过去 24 小时 BPI 最剧烈疼痛整数评分' },
    { key: 'STIFFNESS_NRS', title: '最严重关节僵硬数字评分（Worst Stiffness NRS）', shortTitle: '关节僵硬 NRS', category: 'pain_stiffness_pro', unit: '分', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#dd6b20', ctcaeTerm: '关节僵硬', refText: '0=无僵硬 · 1–3=轻度 · 4–6=中度 · 7–10=重度', note: '晨僵及久坐后启动僵硬评分' },
    { key: 'PROMIS_PF_TSCORE', title: 'PROMIS-PF 躯体功能量表 T 评分', shortTitle: 'PROMIS-PF T评分', category: 'physical_function_qol', unit: '分', decimals: 1, chartMode: 'curve', changeMode: 'abs', color: '#2f855a', ctcaeTerm: null, refText: '普通人群均值 50.0（SD 10），越高越好；提升 ≥3.0–5.0 分为显著临床改善', note: 'PROMIS-PF TGCT 定制条目库' },
    { key: 'WOMAC_SCORE', title: 'WOMAC 骨关节炎指数总分', shortTitle: 'WOMAC 总分', category: 'physical_function_qol', unit: '分', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#4c51bf', ctcaeTerm: null, refText: '0–96 分，数值越低症状越轻（<15 分为功能优良）', note: '疼痛 + 僵硬 + 日常功能综合评分' },
    { key: 'ALT', title: '丙氨酸氨基转移酶（ALT）', shortTitle: 'ALT', category: 'csf1r_hepatotoxicity', unit: 'U/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#2b6cb0', ctcaeTerm: 'ALT升高', refText: '成人参考 7–40 U/L；>3×ULN 合并 TBIL/DBIL 升高高度警惕淤胆性肝损伤', note: 'CSF1R 靶向药肝毒性防线核心' },
    { key: 'AST', title: '天冬氨酸氨基转移酶（AST）', shortTitle: 'AST', category: 'csf1r_hepatotoxicity', unit: 'U/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#3182ce', ctcaeTerm: 'AST升高', refText: '成人参考 13–35 U/L；孤立轻度升高而 ALT/TBIL/ALP 正常多为 Kupffer 细胞清除受抑', note: '须结合 ALT/TBIL/DBIL/ALP 综合鉴别' },
    { key: 'TBIL', title: '血清总胆红素（TBIL）', shortTitle: '总胆红素 TBIL', category: 'csf1r_hepatotoxicity', unit: 'μmol/L', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#b7791f', ctcaeTerm: '血胆红素升高', refText: '成人参考 3.4–20.5 μmol/L；>2×ULN 合并转氨酶升高触发 Hy\'s Law 停药红线', note: '胆汁淤积性肝损伤关键红线' },
    { key: 'DBIL', title: '血清直接胆红素（DBIL）', shortTitle: '直接胆红素 DBIL', category: 'csf1r_hepatotoxicity', unit: 'μmol/L', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#d69e2e', ctcaeTerm: '直接胆红素升高', refText: '成人参考 0–6.8 μmol/L；DBIL 同步攀升提示胆汁排泄受阻', note: '早期胆汁淤积敏感哨兵' },
    { key: 'ALP', title: '碱性磷酸酶（ALP）', shortTitle: 'ALP', category: 'csf1r_hepatotoxicity', unit: 'U/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#9b2c2c', ctcaeTerm: '碱性磷酸酶升高', refText: '成人参考 45–125 U/L；>2×ULN 伴 DBIL 升高提示淤胆型 DILI', note: '培西达替尼 REMS 重点监测指标' },
    { key: 'CPK', title: '血清肌酸激酶（CPK）', shortTitle: '肌酸激酶 CPK', category: 'cpk_hematology', unit: 'U/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#805ad5', ctcaeTerm: 'CPK升高', refText: '成人参考 30–200 U/L；无症状 1–4×ULN 多为 Kupffer 清除下降，>5×ULN 或肌痛需排查', note: 'CSF1R 抑制剂常见药效学生化波动' },
    { key: 'ANC', title: '中性粒细胞绝对值（ANC）', shortTitle: '中性粒 ANC', category: 'cpk_hematology', unit: '×10⁹/L', decimals: 2, chartMode: 'curve', changeMode: 'pct', color: '#2b7a78', ctcaeTerm: '中性粒细胞减少', refText: '成人参考 1.80–6.30 ×10⁹/L', note: '靶向治疗期常规血象耐受监测' },
    { key: 'HB', title: '血红蛋白浓度（Hb）', shortTitle: '血红蛋白 Hb', category: 'cpk_hematology', unit: 'g/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#38a169', ctcaeTerm: '贫血', refText: '男 130–175 / 女 115–150 g/L；关节止血后 Hb 稳步回升', note: '评估慢性关节出血纠正情况' },
    { key: 'CSF1R_AE_GRADE', title: 'CTCAE 毛发变白与眶周水肿分级', shortTitle: 'CTCAE 色素/水肿', category: 'skin_hair_edema_ae', unit: '级', decimals: 0, chartMode: 'dots', discrete: true, changeMode: 'abs', color: '#dd6b20', ctcaeTerm: '毛发色素减退/水肿', refText: '0=无 · 1=局灶眉鬓变浅或晨起轻度眼睑浮肿 · 2=明显白发或中度水肿 · 3=重度水肿（离散散点）', note: 'CTCAE v5.0 皮肤毛发及眶周水肿综合分级' },
    { key: '6MWD', title: '6 分钟步行试验距离（6MWD）', shortTitle: '6 分钟步行 6MWD', category: 'bone_erosion_gait', unit: 'm', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#2d7d6b', ctcaeTerm: null, refText: '青壮年参考 500–650 m；较基线增加 ≥50 m 提示下肢负重耐力实质提升', note: '下肢大关节负重步态耐力客观标尺' },
    { key: 'BONE_EROSION_SCORE', title: 'MRI 软骨下骨侵蚀评分', shortTitle: '骨侵蚀评分', category: 'bone_erosion_gait', unit: '分', decimals: 1, chartMode: 'curve', changeMode: 'abs', color: '#718096', ctcaeTerm: null, refText: '0–10 分（0=皮质完整 · 1–3=浅表囊变 · 4–6=中度溶骨 · ≥7=重度塌陷）', note: '评估保关节与软骨下骨稳定性' }
  ]

  var TRIAL_SAMPLES = [
    {
      recordId: 'CTGOV:NCT05804045',
      nctId: 'NCT05804045',
      title: '匹米替尼（Pimicotinib / ABSK021）治疗不可切除症状性腱鞘巨细胞瘤（TGCT）的全球 III 期研究（MANEUVER）',
      fullTitle: 'A Phase 3, Randomized, Double-Blind, Placebo-Controlled Study to Assess the Efficacy and Safety of Pimicotinib (ABSK021) in Patients With Tenosynovial Giant Cell Tumor (MANEUVER)',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'ACTIVE_NOT_RECRUITING',
      phases: ['PHASE3'],
      conditions: ['Tenosynovial Giant Cell Tumor', 'Diffuse TGCT', 'Pigmented Villonodular Synovitis (PVNS)'],
      interventions: ['Pimicotinib (ABSK021) 50 mg QD', 'Placebo'],
      countries: ['China', 'United States', 'Germany', 'Spain', 'Italy'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isTgctSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05804045',
      statusNote: 'ACTIVE_NOT_RECRUITING（登记状态，未核实）',
      snapshotDate: TODAY
    },
    {
      recordId: 'CTGOV:NCT05059262',
      nctId: 'NCT05059262',
      title: 'Vimseltinib（DCC-3014）治疗不适合手术切除的症状性腱鞘巨细胞瘤（TGCT）国际多中心 III 期研究（MOTION）',
      fullTitle: 'A Phase 3, Randomized, Placebo-Controlled, Double-Blind Study of Vimseltinib to Assess the Efficacy and Safety in Patients With Tenosynovial Giant Cell Tumor (MOTION)',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'ACTIVE_NOT_RECRUITING',
      phases: ['PHASE3'],
      conditions: ['Tenosynovial Giant Cell Tumor', 'PVNS', 'Giant Cell Tumor of Tendon Sheath'],
      interventions: ['Vimseltinib (DCC-3014) 30 mg BIW', 'Placebo'],
      countries: ['United States', 'United Kingdom', 'France', 'Germany', 'Australia'],
      hasChinaSite: false,
      healthyVolunteers: false,
      isTgctSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05059262',
      statusNote: 'ACTIVE_NOT_RECRUITING（登记状态，未核实）',
      snapshotDate: TODAY
    },
    {
      recordId: 'CTGOV:NCT02371369',
      nctId: 'NCT02371369',
      title: '培西达替尼（Pexidartinib / PLX3397）治疗伴严重致残风险症状性 TGCT 的 III 期研究（ENLIVEN）',
      fullTitle: 'Phase 3, Two-Part, Multicenter, Randomized, Double-Blind, Placebo-Controlled Study of PLX3397 in Patients With Tenosynovial Giant Cell Tumor (ENLIVEN)',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'COMPLETED',
      phases: ['PHASE3'],
      conditions: ['Tenosynovial Giant Cell Tumor', 'Pigmented Villonodular Synovitis', 'GCTTS'],
      interventions: ['Pexidartinib (PLX3397)', 'Placebo'],
      countries: ['United States', 'France', 'Netherlands', 'Australia', 'Taiwan'],
      hasChinaSite: false,
      healthyVolunteers: false,
      isTgctSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT02371369',
      statusNote: 'COMPLETED（登记状态，未核实）',
      snapshotDate: TODAY
    },
    {
      recordId: 'CTGOV:NCT05417789',
      nctId: 'NCT05417789',
      title: '抗 CSF1R 单克隆抗体 Emactuzumab 静脉短程输注对比安慰剂治疗不可切除 TGCT III 期研究（TANGENT）',
      fullTitle: 'A Phase III, Multicentre, Randomised, Double-Blind Study to Assess the Safety and Efficacy of Emactuzumab vs. Placebo in Subjects With Tenosynovial Giant Cell Tumour (TANGENT)',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE3'],
      conditions: ['Tenosynovial Giant Cell Tumour (TGCT)', 'Diffuse-Type TGCT', 'PVNS'],
      interventions: ['Emactuzumab 1000 mg IV Q2W × 5 cycles', 'Placebo'],
      countries: ['United States', 'France', 'Germany', 'Italy', 'Poland'],
      hasChinaSite: false,
      healthyVolunteers: false,
      isTgctSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05417789',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: TODAY
    },
    {
      recordId: 'CTGOV:NCT04192344',
      nctId: 'NCT04192344',
      title: '高选择性口服 CSF1R 抑制剂 ABSK021（匹米替尼）在晚期实体瘤及 TGCT 患者中的 Ib 期扩展研究',
      fullTitle: 'A Phase 1, Open-Label, Dose-Escalation and Dose-Expansion Study of ABSK021 in Patients With Advanced Solid Tumors and Tenosynovial Giant Cell Tumor',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'ACTIVE_NOT_RECRUITING',
      phases: ['PHASE1', 'PHASE2'],
      conditions: ['Tenosynovial Giant Cell Tumor', 'Advanced Solid Tumors', 'PVNS'],
      interventions: ['ABSK021 (Pimicotinib) 25 mg / 50 mg QD'],
      countries: ['China', 'United States'],
      hasChinaSite: true,
      healthyVolunteers: false,
      isTgctSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT04192344',
      statusNote: 'ACTIVE_NOT_RECRUITING（登记状态，未核实）',
      snapshotDate: TODAY
    },
    {
      recordId: 'CTGOV:NCT04731675',
      nctId: 'NCT04731675',
      title: '膝关节腔内局部注射抗 CSF1 单抗 AMB-05X 治疗膝关节腱鞘巨细胞瘤（TGCT）的 II 期开放标签研究',
      fullTitle: 'An Open-Label, Phase 2 Study of Intra-Articular AMB-05X Injections in Subjects With Tenosynovial Giant Cell Tumor of the Knee',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'COMPLETED',
      phases: ['PHASE2'],
      conditions: ['Tenosynovial Giant Cell Tumor of Knee', 'Localized or Diffuse Knee TGCT'],
      interventions: ['Intra-articular AMB-05X'],
      countries: ['United States', 'Netherlands', 'United Kingdom'],
      hasChinaSite: false,
      healthyVolunteers: false,
      isTgctSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT04731675',
      statusNote: 'COMPLETED（登记状态，未核实）',
      snapshotDate: TODAY
    }
  ]

  var profiles = [
    {
      id: 'profile-a',
      name: '周明远（模拟档案 A）',
      ageYears: 34,
      tag: '34岁男性 · 右膝弥漫型 TGCT/PVNS（CSF1::COL6A3）· 术后复发不可切除 · 匹米替尼靶向第8个月',
      headline: '右膝弥漫型腱鞘巨细胞瘤（D-TGCT，旧称弥漫型 PVNS，RNA-seq 检出 CSF1::COL6A3 融合），前路关节镜术后 14 个月髌上囊与腘窝后关节囊弥漫复发并紧贴腘血管神经束，骨软组织肿瘤 MDT 原话评定为不可完整切除；口服匹米替尼（Pimicotinib 50 mg QD）32 周后，MRI TVS 从 48% 降至 11%（PR），右膝主动屈曲 ROM 从 85° 恢复至 132°，血性积液清零（0 级），TBIL/DBIL/ALP 全程正常（仅见 Kupffer 细胞相关轻度无症状 AST/CPK 波动与 1 级晨起眼睑浮肿）。',
      anchorDate: '2026-03-12',
      anchorLabel: '右膝复发 D-TGCT 启动匹米替尼（50mg QD）靶向随访起点',
      dashKeys: ['TVS_SCORE', 'JOINT_FLEX_ROM', 'PAIN_NRS', 'TBIL'],
      isDemo: true,
      actionPlan: '【骨与软组织肿瘤 MDT 医嘱原话】1）继续匹米替尼 50 mg 每日一次固定时间口服；2）每 8–12 周复查肝功能五项（ALT/AST/TBIL/DBIL/ALP）与肌酸激酶 CPK，若出现尿色加深、巩膜黄染或大腿剧烈肌肉酸痛立即复诊；3）每日坚持股四头肌等长及直腿抬高训练，避免篮球/深蹲大重量负重冲击；4）每 16 周同机复查右膝 3.0T 增强 + T2* 梯度回波 MRI（评估 TVS 与骨侵蚀面）。',
      pathology: {
        specimenDate: '2025-01-18',
        jointSite: '右膝关节（髌上囊、髁间窝及腘窝后关节囊弥漫受累）',
        growthSubtypeVerbatim: '弥漫型腱鞘巨细胞瘤（Diffuse-type TGCT / Diffuse PVNS，ICD-O 9252/1）',
        subtypeLabel: '右膝 D-TGCT · CSF1::COL6A3',
        histologyText: '镜下见滑膜呈绒毛结节状弥漫增生，大量 CD68+ 组织细胞样单核细胞、破骨细胞样多核巨细胞及含铁血黄素沉积细胞浸润，局部伴泡沫样巨噬细胞聚集。',
        csf1RearrangementText: '靶向 RNA-seq 检出染色体 t(1;2)(p13;q37) CSF1::COL6A3 融合转录本；FISH 1p13 CSF1 断裂重排阳性。',
        resectabilityVerbatim: '右膝弥漫型腱鞘巨细胞瘤（D-TGCT / PVNS），前路关节镜术后复发，MRI 示髌上囊、髁间窝及腘窝后关节囊弥漫受累并紧贴腘动静脉与胫神经；骨软组织肿瘤 MDT 评定为不可完整切除（Unresectable），强行开放全滑膜切除存在重度关节僵硬及血管神经损伤高致残风险，具系统性 CSF1R 靶向治疗指征。',
        pathologyOrg: '示例骨与软组织肿瘤中心病理科',
        reportRef: 'PATH-TGCT-2025-0118'
      },
      mriTvsAssessments: [
        { assessedOn: '2026-03-12', timepointLabel: 'baseline', tvsScorePct: 48, maxTumorDiamMm: 64, effusionGrade: 3, synovialThickMm: 18.5, boneErosionScore: 2.5, mriNoteVerbatim: '靶向前基线 3.0T 增强+T2* MRI：髌上囊、髁间窝及腘窝多发融合滑膜肿块，TVS 48%，最大长径 64 mm，大量张力性血性积液伴广泛 Blooming 伪影（3 级）。', scanOrg: '示例骨肿瘤中心影像科' },
        { assessedOn: '2026-05-14', timepointLabel: 'week8', tvsScorePct: 32, maxTumorDiamMm: 49, effusionGrade: 2, synovialThickMm: 13.2, boneErosionScore: 2.5, mriNoteVerbatim: '匹米替尼第 8 周复查：TVS 降至 32%，靶病灶缩小至 49 mm，关节积液减至中量（2 级）。', scanOrg: '示例骨肿瘤中心影像科' },
        { assessedOn: '2026-07-16', timepointLabel: 'week16', tvsScorePct: 21, maxTumorDiamMm: 38, effusionGrade: 1, synovialThickMm: 9.4, boneErosionScore: 2.2, mriNoteVerbatim: '匹米替尼第 16 周复查：TVS 21%（较基线下降 56.3%，达 TVS-PR），RECIST 缩小 40.6%（PR），积液转少（1 级）。', scanOrg: '示例骨肿瘤中心影像科' },
        { assessedOn: '2026-09-17', timepointLabel: 'week24', tvsScorePct: 14, maxTumorDiamMm: 31, effusionGrade: 1, synovialThickMm: 6.8, boneErosionScore: 2.0, mriNoteVerbatim: '匹米替尼第 24 周复查：TVS 14%，软骨下小囊性侵蚀边缘出现骨硬化修复。', scanOrg: '示例骨肿瘤中心影像科' },
        { assessedOn: '2026-11-19', timepointLabel: 'week32', tvsScorePct: 11, maxTumorDiamMm: 27, effusionGrade: 0, synovialThickMm: 5.2, boneErosionScore: 2.0, mriNoteVerbatim: '匹米替尼第 32 周最新复查：TVS 11%，最大长径 27 mm，关节腔积液清零（0 级），腘血管神经束压迫完全解除。', scanOrg: '示例骨肿瘤中心影像科' }
      ],
      treatments: [
        { courseKind: 'surgery_arthroscopic', title: '右膝前路关节镜滑膜清理术（外院初治）', regimenText: '前内/前外入路关节镜下滑膜结节清理与活检', startDate: '2025-01-18', endDate: '2025-01-18', sessionCount: 1, cumulativeNote: '术后 14 个月后方腘窝及髌上囊弥漫复发', statusText: '已完成（后复发）', org: '外院骨科' },
        { courseKind: 'csf1r_pimicotinib', title: '匹米替尼 50 mg QD 高选择性靶向治疗', regimenText: 'Pimicotinib (ABSK021) 50 mg 口服每日一次，固定时间随访', startDate: '2026-03-12', endDate: null, cycleCount: 8, cumulativeNote: '32 周持续部分缓解（TVS 48%→11%），TBIL/DBIL/ALP 全程正常', statusText: '进行中（第8个月）', org: '示例骨与软组织肿瘤中心' }
      ],
      labs: [
        /* 2026-03-12 基线 */
        { metricKey: 'TVS_SCORE', date: '2026-03-12', carePhase: '靶向基线', value: 48, unit: '%', refLow: 0, refHigh: 10, method: '3.0T增强MRI-TVS', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'MAX_TUMOR_DIAM', date: '2026-03-12', carePhase: '靶向基线', value: 64, unit: 'mm', refLow: 0, refHigh: 10, method: 'RECIST v1.1', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'EFFUSION_GRADE', date: '2026-03-12', carePhase: '靶向基线', value: 3, unit: '级', refLow: 0, refHigh: 0, method: 'T2* GRE MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'SYNOVIAL_THICK', date: '2026-03-12', carePhase: '靶向基线', value: 18.5, unit: 'mm', refLow: 0, refHigh: 2.0, method: '3.0T MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'JOINT_FLEX_ROM', date: '2026-03-12', carePhase: '靶向基线', value: 85, unit: '°', refLow: 130, refHigh: 140, method: '量角器测角', org: '康复医学科' },
        { metricKey: 'EXT_DEFICIT_DEG', date: '2026-03-12', carePhase: '靶向基线', value: 15, unit: '°', refLow: 0, refHigh: 0, method: '量角器测角', org: '康复医学科' },
        { metricKey: 'JOINT_CIRC_DIFF', date: '2026-03-12', carePhase: '靶向基线', value: 4.6, unit: 'cm', refLow: 0, refHigh: 0.5, method: '髌上2cm周径测量', org: '康复医学科' },
        { metricKey: 'PAIN_NRS', date: '2026-03-12', carePhase: '靶向基线', value: 7, unit: '分', refLow: 0, refHigh: 3, method: 'BPI Worst Pain NRS', org: '患者自评' },
        { metricKey: 'STIFFNESS_NRS', date: '2026-03-12', carePhase: '靶向基线', value: 8, unit: '分', refLow: 0, refHigh: 3, method: 'Worst Stiffness NRS', org: '患者自评' },
        { metricKey: 'PROMIS_PF_TSCORE', date: '2026-03-12', carePhase: '靶向基线', value: 34.5, unit: '分', refLow: 40, refHigh: 60, method: 'PROMIS-PF TGCT', org: '患者自评' },
        { metricKey: 'WOMAC_SCORE', date: '2026-03-12', carePhase: '靶向基线', value: 58, unit: '分', refLow: 0, refHigh: 15, method: 'WOMAC量表', org: '患者自评' },
        { metricKey: 'ALT', date: '2026-03-12', carePhase: '靶向基线', value: 22, unit: 'U/L', refLow: 7, refHigh: 40, method: '速率法', org: '中心检验科' },
        { metricKey: 'AST', date: '2026-03-12', carePhase: '靶向基线', value: 24, unit: 'U/L', refLow: 13, refHigh: 35, method: '速率法', org: '中心检验科' },
        { metricKey: 'TBIL', date: '2026-03-12', carePhase: '靶向基线', value: 12.4, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '重氮法', org: '中心检验科' },
        { metricKey: 'DBIL', date: '2026-03-12', carePhase: '靶向基线', value: 3.2, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '重氮法', org: '中心检验科' },
        { metricKey: 'ALP', date: '2026-03-12', carePhase: '靶向基线', value: 72, unit: 'U/L', refLow: 45, refHigh: 125, method: '速率法', org: '中心检验科' },
        { metricKey: 'CPK', date: '2026-03-12', carePhase: '靶向基线', value: 118, unit: 'U/L', refLow: 30, refHigh: 200, method: '速率法', org: '中心检验科' },
        { metricKey: 'ANC', date: '2026-03-12', carePhase: '靶向基线', value: 4.15, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'HB', date: '2026-03-12', carePhase: '靶向基线', value: 138, unit: 'g/L', refLow: 130, refHigh: 175, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'CSF1R_AE_GRADE', date: '2026-03-12', carePhase: '靶向基线', value: 0, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '肿瘤门诊' },
        { metricKey: '6MWD', date: '2026-03-12', carePhase: '靶向基线', value: 360, unit: 'm', refLow: 500, refHigh: 650, method: '6分钟步行试验', org: '康复医学科' },
        { metricKey: 'BONE_EROSION_SCORE', date: '2026-03-12', carePhase: '靶向基线', value: 2.5, unit: '分', refLow: 0, refHigh: 0, method: '3.0T MRI骨侵蚀评估', org: '示例骨肿瘤中心影像科' },

        /* 2026-05-14 8周 */
        { metricKey: 'TVS_SCORE', date: '2026-05-14', carePhase: '匹米替尼8周', value: 32, unit: '%', refLow: 0, refHigh: 10, method: '3.0T增强MRI-TVS', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'MAX_TUMOR_DIAM', date: '2026-05-14', carePhase: '匹米替尼8周', value: 49, unit: 'mm', refLow: 0, refHigh: 10, method: 'RECIST v1.1', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'EFFUSION_GRADE', date: '2026-05-14', carePhase: '匹米替尼8周', value: 2, unit: '级', refLow: 0, refHigh: 0, method: 'T2* GRE MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'SYNOVIAL_THICK', date: '2026-05-14', carePhase: '匹米替尼8周', value: 13.2, unit: 'mm', refLow: 0, refHigh: 2.0, method: '3.0T MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'JOINT_FLEX_ROM', date: '2026-05-14', carePhase: '匹米替尼8周', value: 102, unit: '°', refLow: 130, refHigh: 140, method: '量角器测角', org: '康复医学科' },
        { metricKey: 'EXT_DEFICIT_DEG', date: '2026-05-14', carePhase: '匹米替尼8周', value: 10, unit: '°', refLow: 0, refHigh: 0, method: '量角器测角', org: '康复医学科' },
        { metricKey: 'JOINT_CIRC_DIFF', date: '2026-05-14', carePhase: '匹米替尼8周', value: 3.1, unit: 'cm', refLow: 0, refHigh: 0.5, method: '髌上2cm周径测量', org: '康复医学科' },
        { metricKey: 'PAIN_NRS', date: '2026-05-14', carePhase: '匹米替尼8周', value: 5, unit: '分', refLow: 0, refHigh: 3, method: 'BPI Worst Pain NRS', org: '患者自评' },
        { metricKey: 'STIFFNESS_NRS', date: '2026-05-14', carePhase: '匹米替尼8周', value: 5, unit: '分', refLow: 0, refHigh: 3, method: 'Worst Stiffness NRS', org: '患者自评' },
        { metricKey: 'PROMIS_PF_TSCORE', date: '2026-05-14', carePhase: '匹米替尼8周', value: 40.2, unit: '分', refLow: 40, refHigh: 60, method: 'PROMIS-PF TGCT', org: '患者自评' },
        { metricKey: 'WOMAC_SCORE', date: '2026-05-14', carePhase: '匹米替尼8周', value: 41, unit: '分', refLow: 0, refHigh: 15, method: 'WOMAC量表', org: '患者自评' },
        { metricKey: 'ALT', date: '2026-05-14', carePhase: '匹米替尼8周', value: 28, unit: 'U/L', refLow: 7, refHigh: 40, method: '速率法', org: '中心检验科' },
        { metricKey: 'AST', date: '2026-05-14', carePhase: '匹米替尼8周', value: 46, unit: 'U/L', refLow: 13, refHigh: 35, method: '速率法', org: '中心检验科' },
        { metricKey: 'TBIL', date: '2026-05-14', carePhase: '匹米替尼8周', value: 11.8, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '重氮法', org: '中心检验科' },
        { metricKey: 'DBIL', date: '2026-05-14', carePhase: '匹米替尼8周', value: 3.1, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '重氮法', org: '中心检验科' },
        { metricKey: 'ALP', date: '2026-05-14', carePhase: '匹米替尼8周', value: 75, unit: 'U/L', refLow: 45, refHigh: 125, method: '速率法', org: '中心检验科' },
        { metricKey: 'CPK', date: '2026-05-14', carePhase: '匹米替尼8周', value: 285, unit: 'U/L', refLow: 30, refHigh: 200, method: '速率法', org: '中心检验科' },
        { metricKey: 'ANC', date: '2026-05-14', carePhase: '匹米替尼8周', value: 3.92, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'HB', date: '2026-05-14', carePhase: '匹米替尼8周', value: 142, unit: 'g/L', refLow: 130, refHigh: 175, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'CSF1R_AE_GRADE', date: '2026-05-14', carePhase: '匹米替尼8周', value: 1, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '肿瘤门诊' },
        { metricKey: '6MWD', date: '2026-05-14', carePhase: '匹米替尼8周', value: 435, unit: 'm', refLow: 500, refHigh: 650, method: '6分钟步行试验', org: '康复医学科' },
        { metricKey: 'BONE_EROSION_SCORE', date: '2026-05-14', carePhase: '匹米替尼8周', value: 2.5, unit: '分', refLow: 0, refHigh: 0, method: '3.0T MRI骨侵蚀评估', org: '示例骨肿瘤中心影像科' },

        /* 2026-07-16 16周 */
        { metricKey: 'TVS_SCORE', date: '2026-07-16', carePhase: '匹米替尼16周', value: 21, unit: '%', refLow: 0, refHigh: 10, method: '3.0T增强MRI-TVS', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'MAX_TUMOR_DIAM', date: '2026-07-16', carePhase: '匹米替尼16周', value: 38, unit: 'mm', refLow: 0, refHigh: 10, method: 'RECIST v1.1', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'EFFUSION_GRADE', date: '2026-07-16', carePhase: '匹米替尼16周', value: 1, unit: '级', refLow: 0, refHigh: 0, method: 'T2* GRE MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'SYNOVIAL_THICK', date: '2026-07-16', carePhase: '匹米替尼16周', value: 9.4, unit: 'mm', refLow: 0, refHigh: 2.0, method: '3.0T MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'JOINT_FLEX_ROM', date: '2026-07-16', carePhase: '匹米替尼16周', value: 116, unit: '°', refLow: 130, refHigh: 140, method: '量角器测角', org: '康复医学科' },
        { metricKey: 'EXT_DEFICIT_DEG', date: '2026-07-16', carePhase: '匹米替尼16周', value: 5, unit: '°', refLow: 0, refHigh: 0, method: '量角器测角', org: '康复医学科' },
        { metricKey: 'JOINT_CIRC_DIFF', date: '2026-07-16', carePhase: '匹米替尼16周', value: 1.9, unit: 'cm', refLow: 0, refHigh: 0.5, method: '髌上2cm周径测量', org: '康复医学科' },
        { metricKey: 'PAIN_NRS', date: '2026-07-16', carePhase: '匹米替尼16周', value: 3, unit: '分', refLow: 0, refHigh: 3, method: 'BPI Worst Pain NRS', org: '患者自评' },
        { metricKey: 'STIFFNESS_NRS', date: '2026-07-16', carePhase: '匹米替尼16周', value: 3, unit: '分', refLow: 0, refHigh: 3, method: 'Worst Stiffness NRS', org: '患者自评' },
        { metricKey: 'PROMIS_PF_TSCORE', date: '2026-07-16', carePhase: '匹米替尼16周', value: 45.8, unit: '分', refLow: 40, refHigh: 60, method: 'PROMIS-PF TGCT', org: '患者自评' },
        { metricKey: 'WOMAC_SCORE', date: '2026-07-16', carePhase: '匹米替尼16周', value: 26, unit: '分', refLow: 0, refHigh: 15, method: 'WOMAC量表', org: '患者自评' },
        { metricKey: 'ALT', date: '2026-07-16', carePhase: '匹米替尼16周', value: 31, unit: 'U/L', refLow: 7, refHigh: 40, method: '速率法', org: '中心检验科' },
        { metricKey: 'AST', date: '2026-07-16', carePhase: '匹米替尼16周', value: 52, unit: 'U/L', refLow: 13, refHigh: 35, method: '速率法', org: '中心检验科', note: '孤立性轻度 AST 升高（Kupffer 清除效应），ALT/TBIL/ALP 正常' },
        { metricKey: 'TBIL', date: '2026-07-16', carePhase: '匹米替尼16周', value: 13.5, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '重氮法', org: '中心检验科' },
        { metricKey: 'DBIL', date: '2026-07-16', carePhase: '匹米替尼16周', value: 3.6, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '重氮法', org: '中心检验科' },
        { metricKey: 'ALP', date: '2026-07-16', carePhase: '匹米替尼16周', value: 70, unit: 'U/L', refLow: 45, refHigh: 125, method: '速率法', org: '中心检验科' },
        { metricKey: 'CPK', date: '2026-07-16', carePhase: '匹米替尼16周', value: 410, unit: 'U/L', refLow: 30, refHigh: 200, method: '速率法', org: '中心检验科', note: '约 2.0×ULN 无症状性 CPK 升高，尿常规阴性，继续原剂量' },
        { metricKey: 'ANC', date: '2026-07-16', carePhase: '匹米替尼16周', value: 4.05, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'HB', date: '2026-07-16', carePhase: '匹米替尼16周', value: 145, unit: 'g/L', refLow: 130, refHigh: 175, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'CSF1R_AE_GRADE', date: '2026-07-16', carePhase: '匹米替尼16周', value: 1, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '肿瘤门诊' },
        { metricKey: '6MWD', date: '2026-07-16', carePhase: '匹米替尼16周', value: 495, unit: 'm', refLow: 500, refHigh: 650, method: '6分钟步行试验', org: '康复医学科' },
        { metricKey: 'BONE_EROSION_SCORE', date: '2026-07-16', carePhase: '匹米替尼16周', value: 2.2, unit: '分', refLow: 0, refHigh: 0, method: '3.0T MRI骨侵蚀评估', org: '示例骨肿瘤中心影像科' },

        /* 2026-09-17 24周 */
        { metricKey: 'TVS_SCORE', date: '2026-09-17', carePhase: '匹米替尼24周', value: 14, unit: '%', refLow: 0, refHigh: 10, method: '3.0T增强MRI-TVS', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'MAX_TUMOR_DIAM', date: '2026-09-17', carePhase: '匹米替尼24周', value: 31, unit: 'mm', refLow: 0, refHigh: 10, method: 'RECIST v1.1', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'EFFUSION_GRADE', date: '2026-09-17', carePhase: '匹米替尼24周', value: 1, unit: '级', refLow: 0, refHigh: 0, method: 'T2* GRE MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'SYNOVIAL_THICK', date: '2026-09-17', carePhase: '匹米替尼24周', value: 6.8, unit: 'mm', refLow: 0, refHigh: 2.0, method: '3.0T MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'JOINT_FLEX_ROM', date: '2026-09-17', carePhase: '匹米替尼24周', value: 125, unit: '°', refLow: 130, refHigh: 140, method: '量角器测角', org: '康复医学科' },
        { metricKey: 'EXT_DEFICIT_DEG', date: '2026-09-17', carePhase: '匹米替尼24周', value: 2, unit: '°', refLow: 0, refHigh: 0, method: '量角器测角', org: '康复医学科' },
        { metricKey: 'JOINT_CIRC_DIFF', date: '2026-09-17', carePhase: '匹米替尼24周', value: 1.1, unit: 'cm', refLow: 0, refHigh: 0.5, method: '髌上2cm周径测量', org: '康复医学科' },
        { metricKey: 'PAIN_NRS', date: '2026-09-17', carePhase: '匹米替尼24周', value: 2, unit: '分', refLow: 0, refHigh: 3, method: 'BPI Worst Pain NRS', org: '患者自评' },
        { metricKey: 'STIFFNESS_NRS', date: '2026-09-17', carePhase: '匹米替尼24周', value: 2, unit: '分', refLow: 0, refHigh: 3, method: 'Worst Stiffness NRS', org: '患者自评' },
        { metricKey: 'PROMIS_PF_TSCORE', date: '2026-09-17', carePhase: '匹米替尼24周', value: 49.4, unit: '分', refLow: 40, refHigh: 60, method: 'PROMIS-PF TGCT', org: '患者自评' },
        { metricKey: 'WOMAC_SCORE', date: '2026-09-17', carePhase: '匹米替尼24周', value: 16, unit: '分', refLow: 0, refHigh: 15, method: 'WOMAC量表', org: '患者自评' },
        { metricKey: 'ALT', date: '2026-09-17', carePhase: '匹米替尼24周', value: 27, unit: 'U/L', refLow: 7, refHigh: 40, method: '速率法', org: '中心检验科' },
        { metricKey: 'AST', date: '2026-09-17', carePhase: '匹米替尼24周', value: 48, unit: 'U/L', refLow: 13, refHigh: 35, method: '速率法', org: '中心检验科' },
        { metricKey: 'TBIL', date: '2026-09-17', carePhase: '匹米替尼24周', value: 12.0, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '重氮法', org: '中心检验科' },
        { metricKey: 'DBIL', date: '2026-09-17', carePhase: '匹米替尼24周', value: 3.4, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '重氮法', org: '中心检验科' },
        { metricKey: 'ALP', date: '2026-09-17', carePhase: '匹米替尼24周', value: 74, unit: 'U/L', refLow: 45, refHigh: 125, method: '速率法', org: '中心检验科' },
        { metricKey: 'CPK', date: '2026-09-17', carePhase: '匹米替尼24周', value: 365, unit: 'U/L', refLow: 30, refHigh: 200, method: '速率法', org: '中心检验科' },
        { metricKey: 'ANC', date: '2026-09-17', carePhase: '匹米替尼24周', value: 4.20, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'HB', date: '2026-09-17', carePhase: '匹米替尼24周', value: 146, unit: 'g/L', refLow: 130, refHigh: 175, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'CSF1R_AE_GRADE', date: '2026-09-17', carePhase: '匹米替尼24周', value: 1, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '肿瘤门诊' },
        { metricKey: '6MWD', date: '2026-09-17', carePhase: '匹米替尼24周', value: 540, unit: 'm', refLow: 500, refHigh: 650, method: '6分钟步行试验', org: '康复医学科' },
        { metricKey: 'BONE_EROSION_SCORE', date: '2026-09-17', carePhase: '匹米替尼24周', value: 2.0, unit: '分', refLow: 0, refHigh: 0, method: '3.0T MRI骨侵蚀评估', org: '示例骨肿瘤中心影像科' },

        /* 2026-11-19 32周 */
        { metricKey: 'TVS_SCORE', date: '2026-11-19', carePhase: '匹米替尼32周', value: 11, unit: '%', refLow: 0, refHigh: 10, method: '3.0T增强MRI-TVS', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'MAX_TUMOR_DIAM', date: '2026-11-19', carePhase: '匹米替尼32周', value: 27, unit: 'mm', refLow: 0, refHigh: 10, method: 'RECIST v1.1', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'EFFUSION_GRADE', date: '2026-11-19', carePhase: '匹米替尼32周', value: 0, unit: '级', refLow: 0, refHigh: 0, method: 'T2* GRE MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'SYNOVIAL_THICK', date: '2026-11-19', carePhase: '匹米替尼32周', value: 5.2, unit: 'mm', refLow: 0, refHigh: 2.0, method: '3.0T MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'JOINT_FLEX_ROM', date: '2026-11-19', carePhase: '匹米替尼32周', value: 132, unit: '°', refLow: 130, refHigh: 140, method: '量角器测角', org: '康复医学科' },
        { metricKey: 'EXT_DEFICIT_DEG', date: '2026-11-19', carePhase: '匹米替尼32周', value: 0, unit: '°', refLow: 0, refHigh: 0, method: '量角器测角', org: '康复医学科' },
        { metricKey: 'JOINT_CIRC_DIFF', date: '2026-11-19', carePhase: '匹米替尼32周', value: 0.6, unit: 'cm', refLow: 0, refHigh: 0.5, method: '髌上2cm周径测量', org: '康复医学科' },
        { metricKey: 'PAIN_NRS', date: '2026-11-19', carePhase: '匹米替尼32周', value: 1, unit: '分', refLow: 0, refHigh: 3, method: 'BPI Worst Pain NRS', org: '患者自评' },
        { metricKey: 'STIFFNESS_NRS', date: '2026-11-19', carePhase: '匹米替尼32周', value: 1, unit: '分', refLow: 0, refHigh: 3, method: 'Worst Stiffness NRS', org: '患者自评' },
        { metricKey: 'PROMIS_PF_TSCORE', date: '2026-11-19', carePhase: '匹米替尼32周', value: 52.1, unit: '分', refLow: 40, refHigh: 60, method: 'PROMIS-PF TGCT', org: '患者自评' },
        { metricKey: 'WOMAC_SCORE', date: '2026-11-19', carePhase: '匹米替尼32周', value: 11, unit: '分', refLow: 0, refHigh: 15, method: 'WOMAC量表', org: '患者自评' },
        { metricKey: 'ALT', date: '2026-11-19', carePhase: '匹米替尼32周', value: 25, unit: 'U/L', refLow: 7, refHigh: 40, method: '速率法', org: '中心检验科' },
        { metricKey: 'AST', date: '2026-11-19', carePhase: '匹米替尼32周', value: 44, unit: 'U/L', refLow: 13, refHigh: 35, method: '速率法', org: '中心检验科' },
        { metricKey: 'TBIL', date: '2026-11-19', carePhase: '匹米替尼32周', value: 11.2, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '重氮法', org: '中心检验科' },
        { metricKey: 'DBIL', date: '2026-11-19', carePhase: '匹米替尼32周', value: 3.1, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '重氮法', org: '中心检验科' },
        { metricKey: 'ALP', date: '2026-11-19', carePhase: '匹米替尼32周', value: 68, unit: 'U/L', refLow: 45, refHigh: 125, method: '速率法', org: '中心检验科' },
        { metricKey: 'CPK', date: '2026-11-19', carePhase: '匹米替尼32周', value: 320, unit: 'U/L', refLow: 30, refHigh: 200, method: '速率法', org: '中心检验科' },
        { metricKey: 'ANC', date: '2026-11-19', carePhase: '匹米替尼32周', value: 4.35, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'HB', date: '2026-11-19', carePhase: '匹米替尼32周', value: 148, unit: 'g/L', refLow: 130, refHigh: 175, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'CSF1R_AE_GRADE', date: '2026-11-19', carePhase: '匹米替尼32周', value: 1, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '肿瘤门诊' },
        { metricKey: '6MWD', date: '2026-11-19', carePhase: '匹米替尼32周', value: 575, unit: 'm', refLow: 500, refHigh: 650, method: '6分钟步行试验', org: '康复医学科' },
        { metricKey: 'BONE_EROSION_SCORE', date: '2026-11-19', carePhase: '匹米替尼32周', value: 2.0, unit: '分', refLow: 0, refHigh: 0, method: '3.0T MRI骨侵蚀评估', org: '示例骨肿瘤中心影像科' }
      ],
      jointRomProLogs: [
        { loggedOn: '2026-03-12', flexionRomDeg: 85, extDeficitDeg: 15, circDiffCm: 4.6, worstPainNrs: 7, stiffnessNrs: 8, promisPfTscore: 34.5, womacScore: 58, sixMwdM: 360, rehabNote: '伸直受限伴跛行，无法下蹲及骑车，开始股四头肌等长训练', org: '康复医学科' },
        { loggedOn: '2026-07-16', flexionRomDeg: 116, extDeficitDeg: 5, circDiffCm: 1.9, worstPainNrs: 3, stiffnessNrs: 3, promisPfTscore: 45.8, womacScore: 26, sixMwdM: 495, rehabNote: '已停用塞来昔布，上下楼梯顺畅', org: '康复医学科' },
        { loggedOn: '2026-11-19', flexionRomDeg: 132, extDeficitDeg: 0, circDiffCm: 0.6, worstPainNrs: 1, stiffnessNrs: 1, promisPfTscore: 52.1, womacScore: 11, sixMwdM: 575, rehabNote: '右膝完全伸直，主动屈曲达 132°（+47°），步态对称稳健', org: '康复医学科' }
      ],
      csf1rLiverSafetyLogs: [
        { assessedOn: '2026-03-12', drugRegimenText: '匹米替尼 50 mg QD 基线', altVal: 22, astVal: 24, tbilVal: 12.4, dbilVal: 3.2, alpVal: 72, cpkVal: 118, ancVal: 4.15, hbVal: 138, csf1rAeGrade: 0, doseActionVerbatim: '肝功与肌酶基线正常，准予启动匹米替尼 50 mg QD。', org: '示例骨软组织肿瘤中心' },
        { assessedOn: '2026-07-16', drugRegimenText: '匹米替尼 50 mg QD 第16周', altVal: 31, astVal: 52, tbilVal: 13.5, dbilVal: 3.6, alpVal: 70, cpkVal: 410, ancVal: 4.05, hbVal: 145, csf1rAeGrade: 1, doseActionVerbatim: '孤立性轻度 AST/CPK 升高（无肌肉酸痛，ALT/TBIL/DBIL/ALP 正常），属 Kupffer 细胞清除受抑，医嘱维持原剂量。', org: '示例骨软组织肿瘤中心' },
        { assessedOn: '2026-11-19', drugRegimenText: '匹米替尼 50 mg QD 第32周', altVal: 25, astVal: 44, tbilVal: 11.2, dbilVal: 3.1, alpVal: 68, cpkVal: 320, ancVal: 4.35, hbVal: 148, csf1rAeGrade: 1, doseActionVerbatim: '胆红素与 ALP 持续正常，晨起轻度眼睑浮肿 1 级不影响工作社交，继续 50 mg QD。', org: '示例骨软组织肿瘤中心' }
      ],
      meds: [
        { name: '匹米替尼（Pimicotinib / ABSK021）', schedule: '50 mg 口服，每日 1 次（固定早间随访医嘱时间）', since: '2026-03-12', note: '不可因孤立轻度 CPK/AST 波动自行停药，按期复查肝功五项' }
      ],
      visitPrep: [
        { kind: 'question', content: '匹米替尼第 32 周 TVS 已降至 11% 且积液清零，后续是继续长期维持 50 mg QD 还是可评估减频或手术清扫？', sourceRef: 'TVS 11% / ROM 132°', selectedForExport: true, addedOn: '2026-11-20', answeredOn: null },
        { kind: 'question', content: 'CPK 维持在 320–410 U/L（无肌痛）及晨起 1 级眼睑水肿，下一次复查肝功五项与 MRI 间隔是否可延至 12–16 周？', sourceRef: 'CPK 320 / TBIL 11.2', selectedForExport: true, addedOn: '2026-11-22', answeredOn: null }
      ],
      feelings: [
        { kind: 'feel', notedOn: '2026-11-19', topic: '终于能蹲下给女儿系鞋带了', body: '以前右膝僵硬得连上下地铁台阶都要侧着身子，今天复查完走回停车场整整 575 米一点不胀痛，心里一下子亮堂了。', author: '周明远本人', private: true }
      ],
      reports: [
        { reportKey: 'RPT-A1', title: '右膝滑膜病理及 CSF1::COL6A3 RNA-seq 分子报告', kind: '滑膜病理与CSF1分子检测', reportedOn: '2025-01-18', sourceState: '原件已登记', keyFinding: '弥漫型 TGCT/PVNS（ICD-O 9252/1），检出 t(1;2)(p13;q37) CSF1::COL6A3 融合。' },
        { reportKey: 'RPT-A2', title: '匹米替尼 32 周右膝 3.0T 增强 + T2* GRE MRI 报告', kind: '关节3.0T增强MRI', reportedOn: '2026-11-19', sourceState: '原件已登记', keyFinding: 'TVS 11%（基线 48%），RECIST 长径 27 mm，积液清零（0 级），腘血管神经束减压良好。' }
      ],
      docs: [
        { name: '2025-01-18_右膝滑膜病理与CSF1融合报告.pdf', docType: '滑膜病理与分子检测', docDate: '2025-01-18', state: '已核对' },
        { name: '2026-11-19_匹米替尼32周右膝MRI与肝功.pdf', docType: '影像与肝功随访', docDate: '2026-11-19', state: '已登记' }
      ],
      hospitals: [
        { name: '示例骨与软组织肿瘤中心', dept: '骨肿瘤内科 / 运动医学关节外科 / 康复医学科', contact: '每 12–16 周 MDT 联合复诊' }
      ],
      savedTrials: [
        { nctId: 'NCT05804045', recordId: 'CTGOV:NCT05804045', tierLabel: '字段都对得上', matchedCount: 4, checkedCount: 4, unknownCount: 1, statusNote: 'ACTIVE_NOT_RECRUITING（登记状态，未核实）' },
        { nctId: 'NCT04192344', recordId: 'CTGOV:NCT04192344', tierLabel: '字段都对得上', matchedCount: 4, checkedCount: 4, unknownCount: 1, statusNote: 'ACTIVE_NOT_RECRUITING（登记状态，未核实）' }
      ]
    },
    {
      id: 'profile-b',
      name: '沈知夏（模拟档案 B）',
      ageYears: 29,
      tag: '29岁女性 · 左踝及距下关节复发型 TGCT · 培西达替尼早期淤胆预警停药转 Vimseltinib 第6个月',
      headline: '左踝胫距及距下关节复发型腱鞘巨细胞瘤（TGCT，FISH 示 1p13 CSF1 基因断裂重排阳性），2025 年前后联合滑膜切除术后距下深部复发，MDT 原话评定再次开放手术致距骨坏死与踝关节融合风险高；2026 年 3 月外院初用培西达替尼第 7 周监测捕捉到 ALT（138 U/L）合并 DBIL（11.6 μmol/L）及 ALP（186 U/L）早期淤胆信号后立即停药保肝复常，6 月起换用高选择性 Vimseltinib（30 mg BIW 每周两次），TVS 降至 10%（PR），左踝总主动活动度从 34° 提升至 60°，6MWD 达 548 m，胆红素与 ALP 持续正常。',
      anchorDate: '2026-03-18',
      anchorLabel: '左踝距下复发 TGCT 系统靶向与保踝康复随访起点',
      dashKeys: ['TVS_SCORE', 'ALP', 'PROMIS_PF_TSCORE', 'CSF1R_AE_GRADE'],
      isDemo: true,
      actionPlan: '【骨软组织肿瘤与肝病联合门诊医嘱原话】1）既往存在培西达替尼相关性转氨酶及直接胆红素/ALP 升高病史，终身禁用培西达替尼；2）现行 Vimseltinib 30 mg 每周两次（周二、周五固定服用，间隔 ≥72 小时），每 4–8 周严密复查 ALT/AST/TBIL/DBIL/ALP；3）配合运动医学科进行左踝弹力带背伸跖屈与单腿平衡垫本体感觉训练。',
      pathology: {
        specimenDate: '2025-04-10',
        jointSite: '左踝胫距关节及距下关节（后内侧隐窝及踝管旁）',
        growthSubtypeVerbatim: '弥漫型腱鞘巨细胞瘤（复发型距下关节 TGCT / PVNS，ICD-O 9252/1）',
        subtypeLabel: '左踝距下 TGCT · 1p13 CSF1 重排',
        histologyText: '滑膜组织呈绒毛状及结节状增生，可见大量含铁血黄素沉积巨噬细胞、单核基质细胞及破骨样多核巨细胞，浸润距下关节囊及屈肌腱鞘。',
        csf1RearrangementText: 'FISH 示 1p13 CSF1 基因断裂分离探针阳性（分离信号占比 14%）。',
        resectabilityVerbatim: '左踝及距下关节前后联合滑膜切除术后深部复发，累及距骨颈及距下后隐窝，紧邻胫后血管神经束；骨软组织肿瘤 MDT 原话评定再次开放手术存在距骨缺血性坏死及继发踝关节融合高致残风险，建议系统性 CSF1R 靶向治疗保踝。',
        pathologyOrg: '示例骨与软组织肿瘤中心病理科',
        reportRef: 'PATH-TGCT-2025-0410'
      },
      mriTvsAssessments: [
        { assessedOn: '2026-03-18', timepointLabel: 'baseline', tvsScorePct: 30, maxTumorDiamMm: 36, effusionGrade: 2, synovialThickMm: 11.4, boneErosionScore: 3.0, mriNoteVerbatim: '复发基线左踝 MRI：距下后隐窝及踝管旁复发滑膜肿块，TVS 30%，最大长径 36 mm，中量血性积液（2 级），距骨颈局限骨侵蚀 3.0 分。', scanOrg: '示例骨肿瘤中心影像科' },
        { assessedOn: '2026-05-10', timepointLabel: 'week7_hold', tvsScorePct: 24, maxTumorDiamMm: 31, effusionGrade: 2, synovialThickMm: 9.6, boneErosionScore: 3.0, mriNoteVerbatim: '培西达替尼第 7 周停药评估：TVS 24%，因触发胆汁淤积肝毒性防线立即停药保肝。', scanOrg: '示例骨肿瘤中心影像科' },
        { assessedOn: '2026-07-14', timepointLabel: 'vims_w6', tvsScorePct: 19, maxTumorDiamMm: 26, effusionGrade: 1, synovialThickMm: 7.8, boneErosionScore: 2.8, mriNoteVerbatim: '换用 Vimseltinib 30 mg BIW 满 6 周：TVS 19%，积液减至 1 级。', scanOrg: '示例骨肿瘤中心影像科' },
        { assessedOn: '2026-09-16', timepointLabel: 'vims_w16', tvsScorePct: 13, maxTumorDiamMm: 21, effusionGrade: 1, synovialThickMm: 5.5, boneErosionScore: 2.5, mriNoteVerbatim: 'Vimseltinib 第 16 周：TVS 降至 13%（较基线下降 56.7%），RECIST 缩小 41.7%（PR）。', scanOrg: '示例骨肿瘤中心影像科' },
        { assessedOn: '2026-11-20', timepointLabel: 'vims_w24', tvsScorePct: 10, maxTumorDiamMm: 18, effusionGrade: 0, synovialThickMm: 4.1, boneErosionScore: 2.5, mriNoteVerbatim: 'Vimseltinib 第 24 周最新复查：TVS 10%，积液清零（0 级），距骨软骨下骨侵蚀边缘稳定。', scanOrg: '示例骨肿瘤中心影像科' }
      ],
      treatments: [
        { courseKind: 'surgery_open_combined', title: '左踝前后联合滑膜切除术（2025年初治）', regimenText: '左踝关节镜前路 + 后内侧开放滑膜切除术', startDate: '2025-04-10', endDate: '2025-04-10', sessionCount: 1, cumulativeNote: '术后 11 个月距下深部复发，再手术致距骨坏死风险高', statusText: '已完成（后复发）', org: '外院骨科' },
        { courseKind: 'csf1r_pexidartinib', title: '培西达替尼（第7周肝酶/ALP预警停药）', regimenText: 'Pexidartinib 250 mg BID 随低脂餐口服（每周加密查肝功）', startDate: '2026-03-18', endDate: '2026-05-10', cycleCount: 2, cumulativeNote: '第7周 ALT 138 + DBIL 11.6 + ALP 186 触发淤胆防线，立即停药予熊去氧胆酸复常', statusText: '已停药换药（终身禁用）', org: '外院肿瘤科' },
        { courseKind: 'csf1r_vimseltinib', title: 'Vimseltinib 30 mg BIW 高选择性靶向治疗', regimenText: 'Vimseltinib (DCC-3014) 30 mg 每周两次（周二/周五口服）', startDate: '2026-06-02', endDate: null, cycleCount: 6, cumulativeNote: '胆红素与 ALP 持续正常，TVS 降至 10%（PR）', statusText: '进行中（第6个月）', org: '示例骨软组织肿瘤中心' }
      ],
      labs: [
        /* 2026-03-18 基线 */
        { metricKey: 'TVS_SCORE', date: '2026-03-18', carePhase: '复发基线', value: 30, unit: '%', refLow: 0, refHigh: 10, method: '3.0T增强MRI-TVS', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'MAX_TUMOR_DIAM', date: '2026-03-18', carePhase: '复发基线', value: 36, unit: 'mm', refLow: 0, refHigh: 10, method: 'RECIST v1.1', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'EFFUSION_GRADE', date: '2026-03-18', carePhase: '复发基线', value: 2, unit: '级', refLow: 0, refHigh: 0, method: 'T2* GRE MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'SYNOVIAL_THICK', date: '2026-03-18', carePhase: '复发基线', value: 11.4, unit: 'mm', refLow: 0, refHigh: 2.0, method: '3.0T MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'JOINT_FLEX_ROM', date: '2026-03-18', carePhase: '复发基线', value: 34, unit: '°', refLow: 60, refHigh: 70, method: '踝背伸+跖屈总ROM', org: '康复医学科' },
        { metricKey: 'EXT_DEFICIT_DEG', date: '2026-03-18', carePhase: '复发基线', value: 12, unit: '°', refLow: 0, refHigh: 0, method: '踝背伸受限角度', org: '康复医学科' },
        { metricKey: 'JOINT_CIRC_DIFF', date: '2026-03-18', carePhase: '复发基线', value: 2.8, unit: 'cm', refLow: 0, refHigh: 0.5, method: '踝8字周径测量', org: '康复医学科' },
        { metricKey: 'PAIN_NRS', date: '2026-03-18', carePhase: '复发基线', value: 6, unit: '分', refLow: 0, refHigh: 3, method: 'BPI Worst Pain NRS', org: '患者自评' },
        { metricKey: 'STIFFNESS_NRS', date: '2026-03-18', carePhase: '复发基线', value: 7, unit: '分', refLow: 0, refHigh: 3, method: 'Worst Stiffness NRS', org: '患者自评' },
        { metricKey: 'PROMIS_PF_TSCORE', date: '2026-03-18', carePhase: '复发基线', value: 37.8, unit: '分', refLow: 40, refHigh: 60, method: 'PROMIS-PF TGCT', org: '患者自评' },
        { metricKey: 'WOMAC_SCORE', date: '2026-03-18', carePhase: '复发基线', value: 49, unit: '分', refLow: 0, refHigh: 15, method: 'WOMAC量表', org: '患者自评' },
        { metricKey: 'ALT', date: '2026-03-18', carePhase: '复发基线', value: 18, unit: 'U/L', refLow: 7, refHigh: 40, method: '速率法', org: '中心检验科' },
        { metricKey: 'AST', date: '2026-03-18', carePhase: '复发基线', value: 20, unit: 'U/L', refLow: 13, refHigh: 35, method: '速率法', org: '中心检验科' },
        { metricKey: 'TBIL', date: '2026-03-18', carePhase: '复发基线', value: 10.6, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '重氮法', org: '中心检验科' },
        { metricKey: 'DBIL', date: '2026-03-18', carePhase: '复发基线', value: 2.8, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '重氮法', org: '中心检验科' },
        { metricKey: 'ALP', date: '2026-03-18', carePhase: '复发基线', value: 62, unit: 'U/L', refLow: 45, refHigh: 125, method: '速率法', org: '中心检验科' },
        { metricKey: 'CPK', date: '2026-03-18', carePhase: '复发基线', value: 86, unit: 'U/L', refLow: 30, refHigh: 200, method: '速率法', org: '中心检验科' },
        { metricKey: 'ANC', date: '2026-03-18', carePhase: '复发基线', value: 3.60, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'HB', date: '2026-03-18', carePhase: '复发基线', value: 126, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'CSF1R_AE_GRADE', date: '2026-03-18', carePhase: '复发基线', value: 0, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '肿瘤门诊' },
        { metricKey: '6MWD', date: '2026-03-18', carePhase: '复发基线', value: 385, unit: 'm', refLow: 500, refHigh: 650, method: '6分钟步行试验', org: '康复医学科' },
        { metricKey: 'BONE_EROSION_SCORE', date: '2026-03-18', carePhase: '复发基线', value: 3.0, unit: '分', refLow: 0, refHigh: 0, method: '3.0T MRI骨侵蚀评估', org: '示例骨肿瘤中心影像科' },

        /* 2026-05-10 培西达替尼第7周预警停药 */
        { metricKey: 'TVS_SCORE', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 24, unit: '%', refLow: 0, refHigh: 10, method: '3.0T增强MRI-TVS', org: '外院影像科' },
        { metricKey: 'MAX_TUMOR_DIAM', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 31, unit: 'mm', refLow: 0, refHigh: 10, method: 'RECIST v1.1', org: '外院影像科' },
        { metricKey: 'EFFUSION_GRADE', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 2, unit: '级', refLow: 0, refHigh: 0, method: 'T2* GRE MRI', org: '外院影像科' },
        { metricKey: 'SYNOVIAL_THICK', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 9.6, unit: 'mm', refLow: 0, refHigh: 2.0, method: '3.0T MRI', org: '外院影像科' },
        { metricKey: 'JOINT_FLEX_ROM', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 40, unit: '°', refLow: 60, refHigh: 70, method: '踝背伸+跖屈总ROM', org: '康复医学科' },
        { metricKey: 'EXT_DEFICIT_DEG', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 9, unit: '°', refLow: 0, refHigh: 0, method: '踝背伸受限角度', org: '康复医学科' },
        { metricKey: 'JOINT_CIRC_DIFF', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 2.2, unit: 'cm', refLow: 0, refHigh: 0.5, method: '踝8字周径测量', org: '康复医学科' },
        { metricKey: 'PAIN_NRS', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 4, unit: '分', refLow: 0, refHigh: 3, method: 'BPI Worst Pain NRS', org: '患者自评' },
        { metricKey: 'STIFFNESS_NRS', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 5, unit: '分', refLow: 0, refHigh: 3, method: 'Worst Stiffness NRS', org: '患者自评' },
        { metricKey: 'PROMIS_PF_TSCORE', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 41.5, unit: '分', refLow: 40, refHigh: 60, method: 'PROMIS-PF TGCT', org: '患者自评' },
        { metricKey: 'WOMAC_SCORE', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 38, unit: '分', refLow: 0, refHigh: 15, method: 'WOMAC量表', org: '患者自评' },
        { metricKey: 'ALT', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 138, unit: 'U/L', refLow: 7, refHigh: 40, method: '速率法', org: '外院检验科', note: '3.45×ULN 合并 DBIL/ALP 升高，立即停药' },
        { metricKey: 'AST', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 112, unit: 'U/L', refLow: 13, refHigh: 35, method: '速率法', org: '外院检验科' },
        { metricKey: 'TBIL', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 28.4, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '重氮法', org: '外院检验科' },
        { metricKey: 'DBIL', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 11.6, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '重氮法', org: '外院检验科', note: '早期胆汁淤积信号，予熊去氧胆酸支持' },
        { metricKey: 'ALP', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 186, unit: 'U/L', refLow: 45, refHigh: 125, method: '速率法', org: '外院检验科' },
        { metricKey: 'CPK', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 165, unit: 'U/L', refLow: 30, refHigh: 200, method: '速率法', org: '外院检验科' },
        { metricKey: 'ANC', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 2.85, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血细胞分析仪', org: '外院检验科' },
        { metricKey: 'HB', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 124, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析仪', org: '外院检验科' },
        { metricKey: 'CSF1R_AE_GRADE', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 2, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '外院肿瘤科', note: '眉发明显变浅伴眶周中度水肿' },
        { metricKey: '6MWD', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 420, unit: 'm', refLow: 500, refHigh: 650, method: '6分钟步行试验', org: '康复医学科' },
        { metricKey: 'BONE_EROSION_SCORE', date: '2026-05-10', carePhase: '培西达替尼第7周停药', value: 3.0, unit: '分', refLow: 0, refHigh: 0, method: '3.0T MRI骨侵蚀评估', org: '外院影像科' },

        /* 2026-07-14 换用 Vimseltinib 第6周 */
        { metricKey: 'TVS_SCORE', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 19, unit: '%', refLow: 0, refHigh: 10, method: '3.0T增强MRI-TVS', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'MAX_TUMOR_DIAM', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 26, unit: 'mm', refLow: 0, refHigh: 10, method: 'RECIST v1.1', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'EFFUSION_GRADE', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 1, unit: '级', refLow: 0, refHigh: 0, method: 'T2* GRE MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'SYNOVIAL_THICK', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 7.8, unit: 'mm', refLow: 0, refHigh: 2.0, method: '3.0T MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'JOINT_FLEX_ROM', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 46, unit: '°', refLow: 60, refHigh: 70, method: '踝背伸+跖屈总ROM', org: '康复医学科' },
        { metricKey: 'EXT_DEFICIT_DEG', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 6, unit: '°', refLow: 0, refHigh: 0, method: '踝背伸受限角度', org: '康复医学科' },
        { metricKey: 'JOINT_CIRC_DIFF', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 1.6, unit: 'cm', refLow: 0, refHigh: 0.5, method: '踝8字周径测量', org: '康复医学科' },
        { metricKey: 'PAIN_NRS', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 4, unit: '分', refLow: 0, refHigh: 3, method: 'BPI Worst Pain NRS', org: '患者自评' },
        { metricKey: 'STIFFNESS_NRS', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 4, unit: '分', refLow: 0, refHigh: 3, method: 'Worst Stiffness NRS', org: '患者自评' },
        { metricKey: 'PROMIS_PF_TSCORE', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 43.0, unit: '分', refLow: 40, refHigh: 60, method: 'PROMIS-PF TGCT', org: '患者自评' },
        { metricKey: 'WOMAC_SCORE', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 33, unit: '分', refLow: 0, refHigh: 15, method: 'WOMAC量表', org: '患者自评' },
        { metricKey: 'ALT', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 26, unit: 'U/L', refLow: 7, refHigh: 40, method: '速率法', org: '中心检验科' },
        { metricKey: 'AST', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 38, unit: 'U/L', refLow: 13, refHigh: 35, method: '速率法', org: '中心检验科' },
        { metricKey: 'TBIL', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 12.1, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '重氮法', org: '中心检验科' },
        { metricKey: 'DBIL', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 3.3, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '重氮法', org: '中心检验科' },
        { metricKey: 'ALP', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 71, unit: 'U/L', refLow: 45, refHigh: 125, method: '速率法', org: '中心检验科' },
        { metricKey: 'CPK', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 240, unit: 'U/L', refLow: 30, refHigh: 200, method: '速率法', org: '中心检验科' },
        { metricKey: 'ANC', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 3.45, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'HB', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 128, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'CSF1R_AE_GRADE', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 1, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '肿瘤门诊' },
        { metricKey: '6MWD', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 455, unit: 'm', refLow: 500, refHigh: 650, method: '6分钟步行试验', org: '康复医学科' },
        { metricKey: 'BONE_EROSION_SCORE', date: '2026-07-14', carePhase: 'Vimseltinib第6周', value: 2.8, unit: '分', refLow: 0, refHigh: 0, method: '3.0T MRI骨侵蚀评估', org: '示例骨肿瘤中心影像科' },

        /* 2026-09-16 Vimseltinib 第16周 */
        { metricKey: 'TVS_SCORE', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 13, unit: '%', refLow: 0, refHigh: 10, method: '3.0T增强MRI-TVS', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'MAX_TUMOR_DIAM', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 21, unit: 'mm', refLow: 0, refHigh: 10, method: 'RECIST v1.1', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'EFFUSION_GRADE', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 1, unit: '级', refLow: 0, refHigh: 0, method: 'T2* GRE MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'SYNOVIAL_THICK', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 5.5, unit: 'mm', refLow: 0, refHigh: 2.0, method: '3.0T MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'JOINT_FLEX_ROM', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 54, unit: '°', refLow: 60, refHigh: 70, method: '踝背伸+跖屈总ROM', org: '康复医学科' },
        { metricKey: 'EXT_DEFICIT_DEG', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 3, unit: '°', refLow: 0, refHigh: 0, method: '踝背伸受限角度', org: '康复医学科' },
        { metricKey: 'JOINT_CIRC_DIFF', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 1.0, unit: 'cm', refLow: 0, refHigh: 0.5, method: '踝8字周径测量', org: '康复医学科' },
        { metricKey: 'PAIN_NRS', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 2, unit: '分', refLow: 0, refHigh: 3, method: 'BPI Worst Pain NRS', org: '患者自评' },
        { metricKey: 'STIFFNESS_NRS', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 2, unit: '分', refLow: 0, refHigh: 3, method: 'Worst Stiffness NRS', org: '患者自评' },
        { metricKey: 'PROMIS_PF_TSCORE', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 48.2, unit: '分', refLow: 40, refHigh: 60, method: 'PROMIS-PF TGCT', org: '患者自评' },
        { metricKey: 'WOMAC_SCORE', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 19, unit: '分', refLow: 0, refHigh: 15, method: 'WOMAC量表', org: '患者自评' },
        { metricKey: 'ALT', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 23, unit: 'U/L', refLow: 7, refHigh: 40, method: '速率法', org: '中心检验科' },
        { metricKey: 'AST', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 41, unit: 'U/L', refLow: 13, refHigh: 35, method: '速率法', org: '中心检验科' },
        { metricKey: 'TBIL', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 11.4, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '重氮法', org: '中心检验科' },
        { metricKey: 'DBIL', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 3.0, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '重氮法', org: '中心检验科' },
        { metricKey: 'ALP', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 66, unit: 'U/L', refLow: 45, refHigh: 125, method: '速率法', org: '中心检验科' },
        { metricKey: 'CPK', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 275, unit: 'U/L', refLow: 30, refHigh: 200, method: '速率法', org: '中心检验科' },
        { metricKey: 'ANC', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 3.58, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'HB', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 130, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'CSF1R_AE_GRADE', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 1, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '肿瘤门诊' },
        { metricKey: '6MWD', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 510, unit: 'm', refLow: 500, refHigh: 650, method: '6分钟步行试验', org: '康复医学科' },
        { metricKey: 'BONE_EROSION_SCORE', date: '2026-09-16', carePhase: 'Vimseltinib第16周', value: 2.5, unit: '分', refLow: 0, refHigh: 0, method: '3.0T MRI骨侵蚀评估', org: '示例骨肿瘤中心影像科' },

        /* 2026-11-20 Vimseltinib 第24周 */
        { metricKey: 'TVS_SCORE', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 10, unit: '%', refLow: 0, refHigh: 10, method: '3.0T增强MRI-TVS', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'MAX_TUMOR_DIAM', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 18, unit: 'mm', refLow: 0, refHigh: 10, method: 'RECIST v1.1', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'EFFUSION_GRADE', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 0, unit: '级', refLow: 0, refHigh: 0, method: 'T2* GRE MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'SYNOVIAL_THICK', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 4.1, unit: 'mm', refLow: 0, refHigh: 2.0, method: '3.0T MRI', org: '示例骨肿瘤中心影像科' },
        { metricKey: 'JOINT_FLEX_ROM', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 60, unit: '°', refLow: 60, refHigh: 70, method: '踝背伸+跖屈总ROM', org: '康复医学科' },
        { metricKey: 'EXT_DEFICIT_DEG', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 1, unit: '°', refLow: 0, refHigh: 0, method: '踝背伸受限角度', org: '康复医学科' },
        { metricKey: 'JOINT_CIRC_DIFF', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 0.5, unit: 'cm', refLow: 0, refHigh: 0.5, method: '踝8字周径测量', org: '康复医学科' },
        { metricKey: 'PAIN_NRS', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 1, unit: '分', refLow: 0, refHigh: 3, method: 'BPI Worst Pain NRS', org: '患者自评' },
        { metricKey: 'STIFFNESS_NRS', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 1, unit: '分', refLow: 0, refHigh: 3, method: 'Worst Stiffness NRS', org: '患者自评' },
        { metricKey: 'PROMIS_PF_TSCORE', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 51.4, unit: '分', refLow: 40, refHigh: 60, method: 'PROMIS-PF TGCT', org: '患者自评' },
        { metricKey: 'WOMAC_SCORE', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 12, unit: '分', refLow: 0, refHigh: 15, method: 'WOMAC量表', org: '患者自评' },
        { metricKey: 'ALT', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 21, unit: 'U/L', refLow: 7, refHigh: 40, method: '速率法', org: '中心检验科' },
        { metricKey: 'AST', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 39, unit: 'U/L', refLow: 13, refHigh: 35, method: '速率法', org: '中心检验科' },
        { metricKey: 'TBIL', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 10.9, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '重氮法', org: '中心检验科' },
        { metricKey: 'DBIL', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 2.9, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '重氮法', org: '中心检验科' },
        { metricKey: 'ALP', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 64, unit: 'U/L', refLow: 45, refHigh: 125, method: '速率法', org: '中心检验科' },
        { metricKey: 'CPK', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 252, unit: 'U/L', refLow: 30, refHigh: 200, method: '速率法', org: '中心检验科' },
        { metricKey: 'ANC', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 3.72, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'HB', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 132, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析仪', org: '中心检验科' },
        { metricKey: 'CSF1R_AE_GRADE', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 1, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '肿瘤门诊' },
        { metricKey: '6MWD', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 548, unit: 'm', refLow: 500, refHigh: 650, method: '6分钟步行试验', org: '康复医学科' },
        { metricKey: 'BONE_EROSION_SCORE', date: '2026-11-20', carePhase: 'Vimseltinib第24周', value: 2.5, unit: '分', refLow: 0, refHigh: 0, method: '3.0T MRI骨侵蚀评估', org: '示例骨肿瘤中心影像科' }
      ],
      jointRomProLogs: [
        { loggedOn: '2026-03-18', flexionRomDeg: 34, extDeficitDeg: 12, circDiffCm: 2.8, worstPainNrs: 6, stiffnessNrs: 7, promisPfTscore: 37.8, womacScore: 49, sixMwdM: 385, rehabNote: '下楼梯背伸受阻，距下后隐窝压痛', org: '康复医学科' },
        { loggedOn: '2026-05-10', flexionRomDeg: 40, extDeficitDeg: 9, circDiffCm: 2.2, worstPainNrs: 4, stiffnessNrs: 5, promisPfTscore: 41.5, womacScore: 38, sixMwdM: 420, rehabNote: '培西达替尼第7周停药过渡期', org: '康复医学科' },
        { loggedOn: '2026-11-20', flexionRomDeg: 60, extDeficitDeg: 1, circDiffCm: 0.5, worstPainNrs: 1, stiffnessNrs: 1, promisPfTscore: 51.4, womacScore: 12, sixMwdM: 548, rehabNote: '左踝总主动活动度恢复至 60°（+26°），恢复快走与轻度骑行', org: '康复医学科' }
      ],
      csf1rLiverSafetyLogs: [
        { assessedOn: '2026-05-10', drugRegimenText: '培西达替尼 第7周加密肝功防线', altVal: 138, astVal: 112, tbilVal: 28.4, dbilVal: 11.6, alpVal: 186, cpkVal: 165, ancVal: 2.85, hbVal: 124, csf1rAeGrade: 2, doseActionVerbatim: 'ALT 138 合并 DBIL 11.6 与 ALP 186 升高，立即永久停用培西达替尼并予熊去氧胆酸保肝。', org: '外院肿瘤科' },
        { assessedOn: '2026-07-14', drugRegimenText: 'Vimseltinib 30 mg BIW 第6周', altVal: 26, astVal: 38, tbilVal: 12.1, dbilVal: 3.3, alpVal: 71, cpkVal: 240, ancVal: 3.45, hbVal: 128, csf1rAeGrade: 1, doseActionVerbatim: '胆红素与 ALP 完全复常，新生发根恢复黑色，继续 Vimseltinib。', org: '示例骨软组织肿瘤中心' },
        { assessedOn: '2026-11-20', drugRegimenText: 'Vimseltinib 30 mg BIW 第24周', altVal: 21, astVal: 39, tbilVal: 10.9, dbilVal: 2.9, alpVal: 64, cpkVal: 252, ancVal: 3.72, hbVal: 132, csf1rAeGrade: 1, doseActionVerbatim: '肝功五项稳态正常，发色基本恢复自然黑发。', org: '示例骨软组织肿瘤中心' }
      ],
      meds: [
        { name: 'Vimseltinib（DCC-3014 / Romvimza）', schedule: '30 mg 口服，每周 2 次（周二、周五，间隔 ≥72 小时）', since: '2026-06-02', note: '既往培西达替尼肝酶及淤胆升高史，终身禁用培西达替尼' }
      ],
      visitPrep: [
        { kind: 'question', content: '换用 Vimseltinib 满 24 周且 TVS 降至 10%、肝功五项完全正常，后续可否维持每周两次方案至满 1 年后再评估保踝微创清理或停药观察？', sourceRef: 'TVS 10% / ALP 64', selectedForExport: true, addedOn: '2026-11-20', answeredOn: null },
        { kind: 'question', content: '距骨颈软骨下骨侵蚀评分稳定在 2.5 分，目前可否逐步增加单腿提踵与慢跑恢复性负重？', sourceRef: '6MWD 548m / 骨侵蚀 2.5分', selectedForExport: true, addedOn: '2026-11-22', answeredOn: null }
      ],
      feelings: [
        { kind: 'feel', notedOn: '2026-11-20', topic: '停掉培西达替尼后发色和肝功都回来了', body: '五月查出直接胆红素和 ALP 升高时吓坏了，还好每周都在查肝功及时停了。现在不仅肝功全正常，新长出来的头发也是黑的，又能穿普通运动鞋出门散步了。', author: '沈知夏本人', private: true }
      ],
      reports: [
        { reportKey: 'RPT-B1', title: '左踝滑膜病理及 1p13 CSF1 FISH 断裂重排报告', kind: '滑膜病理与CSF1分子检测', reportedOn: '2025-04-10', sourceState: '原件已登记', keyFinding: '复发型距下关节 TGCT/PVNS，FISH 示 1p13 CSF1 断裂重排阳性。' },
        { reportKey: 'RPT-B2', title: 'Vimseltinib 24 周左踝 3.0T 增强 MRI 与肝功五项报告', kind: '关节3.0T增强MRI', reportedOn: '2026-11-20', sourceState: '原件已登记', keyFinding: 'TVS 10%（PR），左踝 ROM 60°，TBIL 10.9 / DBIL 2.9 / ALP 64 均正常。' }
      ],
      docs: [
        { name: '2025-04-10_左踝滑膜病理与CSF1_FISH报告.pdf', docType: '滑膜病理与分子检测', docDate: '2025-04-10', state: '已核对' },
        { name: '2026-11-20_Vimseltinib24周左踝MRI与肝功.pdf', docType: '影像与肝功随访', docDate: '2026-11-20', state: '已登记' }
      ],
      hospitals: [
        { name: '示例骨与软组织肿瘤中心', dept: '骨软组织肿瘤内科 / 足踝外科 / 肝病科', contact: '每 4–8 周复查肝功与联合随访' }
      ],
      savedTrials: [
        { nctId: 'NCT05059262', recordId: 'CTGOV:NCT05059262', tierLabel: '字段都对得上', matchedCount: 3, checkedCount: 3, unknownCount: 1, statusNote: 'ACTIVE_NOT_RECRUITING（登记状态，未核实）' },
        { nctId: 'NCT05417789', recordId: 'CTGOV:NCT05417789', tierLabel: '字段都对得上', matchedCount: 3, checkedCount: 3, unknownCount: 1, statusNote: 'RECRUITING（登记状态，未核实）' }
      ]
    }
  ]

  global.DEMO_DATA = {
    TODAY: TODAY,
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    TRIAL_SAMPLES: TRIAL_SAMPLES,
    profiles: profiles
  }
})(typeof window !== 'undefined' ? window : globalThis)
