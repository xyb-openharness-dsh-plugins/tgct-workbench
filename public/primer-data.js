/* 疾病概要（腱鞘巨细胞瘤 / 色素沉着绒毛结节性滑膜炎 TGCT / PVNS · 小腱宝 TgctPal · 罕见病 #77）
 * 四段固定顺序：definition → evidence → landscape → trend
 * 仅陈述公开指南与实采事实，不作诊断或个体推荐。 */
window.DISEASE_PRIMER = {
  disease: '腱鞘巨细胞瘤 / 色素沉着绒毛结节性滑膜炎（TGCT / PVNS · ICD-O: 9252/0, 9252/1）',
  brand: '小腱宝 TgctPal',
  updated: '2026-11-26',
  disclaimer: '本概要基于公开医学指南与本地整理资料撰写（当前 0 患者访谈 · 0 临床审核），仅供患者背景认知与骨软组织肿瘤多学科（MDT）复诊沟通准备，不构成诊断、可切除性判定或个体化用药推荐。',
  sections: [
    {
      id: 'definition',
      title: '1. 定义',
      intro: '腱鞘巨细胞瘤（Tenosynovial Giant Cell Tumor, TGCT）是一组起源于关节滑膜、滑囊或腱鞘的罕见局部侵袭性间叶源性肿瘤。2020 版 WHO 软组织与骨肿瘤分类将既往「结节性腱鞘炎（GCTTS）」与「色素沉着绒毛结节性滑膜炎（PVNS）」统一整合为 TGCT，核心分为局限型（L-TGCT，ICD-O 9252/0）与弥漫型（D-TGCT，旧称弥漫型 PVNS，ICD-O 9252/1）。',
      points: [
        '局限型（L-TGCT）vs 弥漫型（D-TGCT）：局限型多为边界清晰的单发包膜结节，好发于手足指（趾）屈肌腱鞘及膝脂肪垫，完整切除后复发率 <10%；弥漫型好发于 20–45 岁青壮年膝（65%–75%）、踝/距下（10%–15%）、髋（5%–10%）等大关节，无包膜呈绒毛结节浸润，单纯手术 5 年复发率高达 30%–55%。',
        'CSF1 基因重排与「景观效应」：肿瘤内仅 2%–16% 的克隆基质细胞存在 1p13 CSF1 重排（经典 t(1;2)(p13;q37) CSF1::COL6A3 融合或 3\'-UTR 截短），持续分泌大量 CSF1 配体，募集占肿块体积 80%–95% 的非肿瘤性 CSF1R+ 巨噬细胞与多核巨细胞。',
        '特征性 MRI 影像与保关节随访：3.0T 关节增强 + T2* 梯度回波（GRE）可见含铁血黄素沉积导致的低信号「开花伪影（Blooming artifact）」；长期随访围绕 TVS 肿瘤体积评分、主动活动度（ROM）、BPI/NRS 疼痛僵硬、PROMIS-PF/WOMAC 功能量表及 CSF1R 靶向药胆汁淤积性肝毒性防线展开。'
      ],
      sources: [
        {
          org: 'NCCN Clinical Practice Guidelines in Oncology',
          doc: 'Soft Tissue Sarcoma (含 TGCT/PVNS 专科管理条目)',
          version: '公开指南条目',
          original: false,
          secondaryUrl: 'https://www.nccn.org/guidelines/category_1',
          note: '官方目录入口（需注册访问原件）'
        },
        {
          org: 'National Cancer Institute (NCI)',
          doc: 'Tenosynovial Giant Cell Tumor (TGCT / PVNS) Overview',
          version: '2025–2026',
          original: false,
          secondaryUrl: 'https://www.cancer.gov/pediatric-adult-rare-tumor/rare-tumors/rare-connective-tissue-tumors/tenosynovial-giant-cell-tumor',
          note: 'NCI 罕见软组织肿瘤权威患者科普入口'
        }
      ]
    },
    {
      id: 'evidence',
      title: '2. 医学资料规范和指南情况',
      intro: '本工作台仅对照公开权威指南与国际 III 期研究终点规范整理客观字段结构，明确标注来源与原件取得状态，所有 MRI 评估、手术指征与靶向调药决策均归骨与软组织肿瘤 MDT 主诊医生。',
      table: {
        head: ['机构', '文件', '版本 / 年份', '原件状态', '本台的用途'],
        rows: [
          ['WHO / 国际专家共识', 'WHO 软组织与骨肿瘤分类（TGCT）& 2024 TGCT 国际共识', '2020 / 2024', { nolink: true, text: '公开学术口径已核', note: '对齐 L-TGCT vs D-TGCT 病理分型、CSF1::COL6A3 检测及 MDT 可切除性原话照录口径' }, '规范病理与可切除性原话照录字段，工作台绝不推算'],
          ['TGCT III 期终点标准', 'ENLIVEN / MOTION / MANEUVER 疗效与 PRO 评估口径', '2019–2026', { nolink: true, text: '公开文献口径已核', note: '对齐 MRI TVS 肿瘤体积评分（≥50% 为 PR）、RECIST v1.1、Active ROM、Worst Pain/Stiffness NRS 与 PROMIS-PF' }, '明确 9 大随访指标分组与 3 项离散散点（积液/疼痛/色素水肿）'],
          ['NCI CTCAE', 'Common Terminology Criteria for Adverse Events', 'v5.0', { url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf', kind: 'pdf', text: '官方 PDF 原件 ↗' }, '胆汁淤积肝毒性（ALT/AST/TBIL/DBIL/ALP）、CPK 肌酶与毛发色素/眶周水肿不良反应对照'],
          ['ClinicalTrials.gov', 'TGCT/PVNS 临床试验离线快照（6 项代表性研究）', '2026-11-26', { url: 'https://clinicaltrials.gov/search?cond=Tenosynovial+Giant+Cell+Tumor', kind: 'hub', text: '官方检索入口 ↗', note: '官方检索入口，本台仅保存离线快照供粗筛对账' }, '展示研究三要素与粗筛符合度（登记状态未核实）']
        ]
      },
      sources: [
        {
          org: 'NCCN',
          doc: 'Soft Tissue Sarcoma Guidelines (官方目录)',
          version: '官方入口',
          entry: true,
          url: 'https://www.nccn.org/guidelines/category_1',
          note: 'NCCN 官网目录入口（需注册）'
        },
        {
          org: 'NCI CTCAE',
          doc: 'CTCAE v5.0 Quick Reference',
          version: 'v5.0',
          original: true,
          kind: 'pdf',
          url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf',
          note: '公开 PDF 原件'
        }
      ]
    },
    {
      id: 'landscape',
      title: '3. 治疗版图与核心监测维度',
      ordering: {
        mode: 'source-order',
        sourceUrl: 'https://www.cancer.gov/pediatric-adult-rare-tumor/rare-tumors/rare-connective-tissue-tumors/tenosynovial-giant-cell-tumor',
        rationale: '严格按照公开指南与国际共识分类，依次呈现关节镜/前后联合开放滑膜切除术、高选择性 CSF1R 抑制剂（匹米替尼、Vimseltinib）、第一代培西达替尼及抗 CSF1R/CSF1 单抗研究，不作个体排序推荐。'
      },
      intro: 'TGCT 的多学科（MDT）治疗核心是在控制滑膜肿瘤负荷的同时最大限度保留青壮年受累大关节的长期功能，避免反复致残性手术与过早关节置换。',
      points: [
        '局限型（L-TGCT）与可安全切除病变：以关节镜或小切口边缘完整切除为首选，术后重视冰敷加压、踝泵与股四头肌等长训练防止粘连。',
        '不可切除或高复发风险弥漫型（D-TGCT）：首选系统性 CSF1R 靶向治疗，如中国牵头 MANEUVER III 期证实的匹米替尼（Pimicotinib 50 mg QD）或国际 MOTION III 期的 Vimseltinib（30 mg BIW），以及抗 CSF1R 单抗 Emactuzumab；部分患者缩瘤降期后可重新评估保肢手术窗口。',
        '胆汁淤积性肝毒性防线与 Kupffer 效应鉴别：使用培西达替尼须严守 REMS 肝功监测防线，警惕 ALT/AST 合并 TBIL/DBIL/ALP 同步升高（混合/胆汁淤积性肝损伤）；而高选择性 CSF1R 抑制剂常见的孤立性轻度 AST/CPK 升高多源于肝脏 Kupffer 细胞清除率下降，需结合胆红素与 ALP 综合由主诊医生判别。',
        '以上仅为公开指南中的常见治疗路径与监测框架，不代表任何一项适合你；具体术式、靶向选药与停药复查频率需要问你的医生。'
      ],
      sources: [
        {
          org: 'National Cancer Institute (NCI)',
          doc: 'Tenosynovial Giant Cell Tumor (TGCT / PVNS) Overview',
          version: '2025–2026',
          original: false,
          url: 'https://www.cancer.gov/pediatric-adult-rare-tumor/rare-tumors/rare-connective-tissue-tumors/tenosynovial-giant-cell-tumor',
          secondaryUrl: 'https://www.cancer.gov/pediatric-adult-rare-tumor/rare-tumors/rare-connective-tissue-tumors/tenosynovial-giant-cell-tumor',
          note: 'TGCT/PVNS 病理、手术与 CSF1R 靶向治疗权威患者科普'
        }
      ]
    },
    {
      id: 'trend',
      title: '4. 临床研究趋势与保关节长期照护',
      intro: '国际 TGCT 临床研究正从「反复手术清创」迈向「高选择性低肝毒靶向缩瘤 + 固定疗程停药维持 + 关节腔局部递送」的精准保关节时代。',
      points: [
        '高选择性新一代口服 CSF1R 抑制剂（如匹米替尼 ABSK021、Vimseltinib）规避了 c-KIT/PDGFR 脱靶效应，在保持 50% 以上客观缓解率（ORR）的同时未见胆汁淤积性肝衰竭信号，并显著改善主动 ROM 与疼痛僵硬 PRO。',
        '短程静脉单抗（如 Emactuzumab 5 周期固定疗程）与膝关节腔内局部注射（如 AMB-05X）正在探索以更低全身暴露实现持久停药缓解。',
        '临床试验快照仅作复诊沟通前的信息对齐（登记状态均标注「未核实」），是否符合入排标准请以 ClinicalTrials.gov 官方页及骨软组织肿瘤中心核实为准。'
      ],
      sources: [
        {
          org: 'ClinicalTrials.gov',
          doc: 'Tenosynovial Giant Cell Tumor / PVNS Clinical Trials',
          version: '2026-11-26 快照',
          original: false,
          url: 'https://clinicaltrials.gov/search?cond=Tenosynovial+Giant+Cell+Tumor',
          secondaryUrl: 'https://clinicaltrials.gov/search?cond=Tenosynovial+Giant+Cell+Tumor',
          note: '官方临床试验检索入口'
        }
      ]
    }
  ]
}
