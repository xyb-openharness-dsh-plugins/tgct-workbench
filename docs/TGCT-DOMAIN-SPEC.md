# 小腱宝 TgctPal · 腱鞘巨细胞瘤与色素沉着绒毛结节性滑膜炎专业医学架构简报（TGCT-DOMAIN-SPEC）

> **工作台定位**：罕见病 #77 腱鞘巨细胞瘤 / 色素沉着绒毛结节性滑膜炎（Tenosynovial Giant Cell Tumor / Pigmented Villonodular Synovitis，`tgct-workbench`，**小腱宝 TgctPal**）
> **诚实声明**：**0 患者访谈 · 0 临床审核**。本工作台所含 WHO 软组织与骨肿瘤分型（L-TGCT / D-TGCT）、受累大关节 MRI 肿瘤体积评分（TVS）与 RECIST v1.1 指标、关节活动度（ROM）、患者报告结局（BPI/NRS 疼痛僵硬、PROMIS-PF、WOMAC）、CSF1R 抑制剂胆汁淤积性肝毒性监测防线及临床试验快照，仅用于患者个人复诊资料整理与骨软组织肿瘤多学科（MDT）医患沟通准备；**工作台绝不推算分型、可切除性或不良反应因果归属；所有临床试验登记状态均标注「未核实」，不代表入组资格或疗效预测，请以官方登记页及骨与软组织肿瘤专科主诊医生评估为准**。

---

## 1. 硬性工程与命名空间契约（供 `@tgct-builder` 与 `@tgct-auditor` 对齐）

- `PACKAGE_NAME = '@xyb-community/tgct-workbench'`
- `API_PREFIX = 'tgct'`
- `PLUGIN_ID = 'tgct-main'`
- `HOME_DIR = 'tgct'`
- `DB_FILE = 'tgct_workbench.sqlite'`
- 前端全局命名空间：`window.TGCT_APP`
- 临床试验粗筛全局导出：`globalThis.TRIAL_MATCH`（同时挂载 `globalThis.TgctTrialMatch`，并兼容 `TRIAL_MATCH.score(facts, prefs)` 与 `TRIAL_MATCH.score(TRIAL_MATCH.items(facts, prefs))` 双调用签名）
- 路由入口：`dsh/index.js` 注册 `'/tgct'` 与 `'/api/tgct'`，`src/client.js` 中 `UI_ENTRY = '/tgct/'`（并同步编译 `lib/client.js`）
- 门禁首两项：`package.json` 的 `check` 首两项必为 `node scripts/check-frontend-syntax.mjs . && node scripts/check-css-classes.mjs .`（未定义 CSS 类 `<= 2`）
- 视觉与渲染铁律：
  - 保留 `public/style.css` 中 `UI-COMPAT-BEGIN...END` 及显式 3D 翻转背面隐藏规则（`.flip-front { transform: rotateY(0deg); backface-visibility: hidden; -webkit-backface-visibility: hidden; }` 与 `.flip-back { transform: rotateY(180deg); backface-visibility: hidden; -webkit-backface-visibility: hidden; background: var(--accent-soft); }`），杜绝正反面文字透叠/镜像；
  - 5 点一图秀 SVG 右侧内边距 `padR >= 168`，禁止过短截断右侧末端标签；
  - 离散等级指标（`EFFUSION_GRADE`、`PAIN_NRS`、`CSF1R_AE_GRADE`）统一声明 `chartMode: 'dots'` 与 `discrete: true`（仅渲染离散散点圆圈，不连折线）；
  - `scripts/capture-shots.mjs` 点击翻转卡片后等待 `>= 750ms` 再截图；全仓零前任疾病词条（CNS 肿瘤/髓母/脑积水/霍奇金/小童脑宝/小童霍宝/west-syndrome 等）残留。

---

## 2. TGCT / PVNS 核心分型、解剖特征与 `CSF1` 病理驱动机制（WHO 2020 + 2024 TGCT 国际共识）

腱鞘巨细胞瘤（Tenosynovial Giant Cell Tumor, **TGCT**）是一组起源于关节滑膜、滑囊（bursae）或腱鞘（tendon sheaths）的罕见、局部侵袭性间叶源性肿瘤。2013 及 2020 版 **WHO 软组织与骨肿瘤分类** 将既往沿用的「结节性腱鞘炎 / 腱鞘巨细胞瘤（GCTTS）」与「色素沉着绒毛结节性滑膜炎（Pigmented Villonodular Synovitis, **PVNS**）」统一整合在 **TGCT** 疾病谱系下，按生长方式与生物学行为分为两大核心临床亚型（另有极罕见的恶性 TGCT）：

### 2.1 局限型（L-TGCT）vs 弥漫型（D-TGCT / PVNS）核心对比

| 维度 | 局限型腱鞘巨细胞瘤（Localized TGCT, **L-TGCT**） | 弥漫型腱鞘巨细胞瘤（Diffuse TGCT, **D-TGCT**，旧称弥漫型 **PVNS**） | 极罕见：恶性腱鞘巨细胞瘤（Malignant TGCT） |
|---|---|---|---|
| **WHO ICD-O 编码与生物学行为** | `9252/0`（良性结节性病变，边界清晰，常具纤维包膜或分叶状包膜） | `9252/1`（局部侵袭性中间型肿瘤，无包膜，沿滑膜绒毛弥漫性浸润关节腔内外） | `9252/3`（原发或多次复发/放疗后肉瘤样恶变，可发生肺与淋巴结转移） |
| **旧称对应关系** | 腱鞘巨细胞瘤（GCTTS）、局限型结节性滑膜炎（Localized nodular synovitis） | 弥漫型色素沉着绒毛结节性滑膜炎（Diffuse PVNS）、关节外弥漫型巨细胞瘤 | 恶性 PVNS / 恶性 TGCT |
| **好发年龄与人群** | 30–50 岁中青年高发（女性略多于男性），病程缓慢 | **20–45 岁青壮年劳动力人群高发**（中位发病约 35 岁），常因误诊为半月板损伤、类风湿或运动扭伤而延误诊断 2–4 年 | 多见于长期反复复发史患者 |
| **典型解剖受累部位** | **手足指（趾）屈肌腱鞘占 80%–85%**；大关节内局限型最常见于**膝关节髌下脂肪垫（Hoffa 脂肪垫）或髌上囊单发带蒂结节** | **大关节占 >90%**：**膝关节（65%–75%）** > **踝关节与距下关节（10%–15%）** > **髋关节（5%–10%）** > **腕关节 / 肘关节 / 肩关节 / 颞下颌关节** | 膝、髋、踝等深部大关节及邻近软组织 |
| **典型 MRI 影像特征** | 单发、边界清楚的关节内或腱鞘旁实性结节，轻中度不均匀强化，极少广泛关节积血 | 滑膜弥漫性绒毛结节状不规则增厚（常 >5–10 mm），伴反复血性关节积液、含铁血黄素沉积（**T1WI / T2WI 双低信号**，梯度回波 **T2\* GRE 序列呈特征性「开花伪影 Blooming artifact」**），常越过关节囊侵入腘窝/肌间隙并侵蚀两侧软骨下骨 | 迅速增大的浸润性实性肿块，广泛坏死与溶骨性骨破坏 |
| **手术复发率与治疗主线** | 关节镜或小切口边缘完整切除（R0/完整剥离）后局部复发率 **`<10%`（约 4%–10%）**，通常无需全身靶向药物 | 单纯关节镜或开放全滑膜切除术后 5 年局部复发率高达 **`30%–55%`**；反复手术易致关节纤维僵硬、神经血管损伤及继发性重度骨关节炎，**不可切除或高致残风险患者首选系统性 CSF1R 靶向治疗** | 根治性广泛切除 ± 系统治疗研究入组（常规放疗对良性/弥漫型 TGCT 已不推荐，因存在恶变与关节僵硬风险） |

### 2.2 四大受累大关节的解剖痛点与随访关键点

1. **膝关节（Knee，占 D-TGCT 65%–75%）**：
   - 关节腔容积大、间室复杂，病变常同时累及**髌上囊、内侧/外侧隐窝、前后交叉韧带（ACL/PCL）髁间窝、半月板下间隙、腘肌腱裂孔及后方关节囊/腓肠肌内侧头滑囊（Baker 囊）**。
   - **临床陷阱**：单纯前路关节镜无法彻底清除后关节囊及越过关节囊贴附**腘动静脉、胫神经与腓总神经**的关节外病灶，残留率高；开放后入路（S 形切口）虽视野更佳，但术后伸膝受限或屈曲粘连风险显著。
2. **踝关节与距下关节（Ankle & Subtalar，占 10%–15%）**：
   - 胫距关节与距下关节腔隙极其狭窄，周围紧邻胫前/胫后血管神经束及屈肌支持带腱鞘。由于关节软骨薄且无缓冲空间，**早期即易出现距骨滑车与胫骨远端软骨下囊性骨侵蚀**，直接影响负重步态与 6 分钟步行距离（`6MWD`）。
3. **髋关节（Hip，占 5%–10%）**：
   - 髋关节囊致密紧绷，腔内高压与绒毛侵袭极易破坏股骨头颈交界区皮质与髋臼负重面，造成全层软骨剥脱与大囊状溶骨（`BONE_EROSION_SCORE` 显著升高）。外科暴露常需外科脱位技术（需高度警惕旋股内侧动脉损伤致股骨头缺血性坏死），晚期患者常被迫在青壮年期接受全髋关节置换术（THA）。
4. **腕关节与肘关节（Wrist & Elbow，占 5%–8%）**：
   - 腕管、尺桡远端关节与肘关节鹰嘴窝结构精细，正中神经、尺神经、桡神经深支穿行其间，弥漫受累时精细抓握与旋前/旋后角度严重受限，多学科会诊倾向优先采用新辅助或长期 CSF1R 靶向缩瘤以保肢保功能。

### 2.3 `CSF1` 基因重排（`CSF1::COL6A3`）与旁分泌「景观效应（Landscape Effect）」机制

TGCT 是肿瘤生物学中**「极少数克隆细胞驱动庞大炎性微环境肿块」**的经典范式：

1. **克隆性驱动事件（仅占肿块细胞总数的 `2%–16%`）**：
   - 肿瘤性滑膜单核基质细胞发生染色体 **`1p13`（编码集落刺激因子-1，`CSF1`）** 结构重排。
   - 最经典的细胞遗传学改变为平衡易位 **`t(1;2)(p13;q37)`**，形成 **`CSF1::COL6A3` 融合基因**；高通量靶向 RNA 测序（RNA-seq）进一步揭示约半数病例存在 **`CSF1` 外显子 8/9 交界处重排或外显子 9（3'-UTR 富含 AU 的 mRNA 不稳定负调控元件）截短缺失**，或与 `FN1`、`VCAM1`、`CDH1`、`S100A10`、`THBS1` 等高表达启动子/伴侣融合。
   - 上述改变共同导致异常截短或融合转录本逃逸转录后降解，使克隆细胞持续、高水平地过表达并分泌活性 **CSF1 配体**。
2. **旁分泌/自分泌「景观效应（Landscape Effect）」（占肿块体积的 `80%–95%`）**：
   - 克隆细胞分泌的海量 CSF1 与循环及组织驻留单核-巨噬细胞表面的 **CSF1 受体（CSF1R / CD115，受体型酪氨酸激酶）** 结合，诱导受体二聚化及胞内激酶结构域自磷酸化。
   - 这一信号瀑布源源不断地趋化募集、增殖并维持**非肿瘤性 CSF1R+ 巨噬细胞、破骨细胞样多核巨细胞（CD68+ / TRAP+）、泡沫样脂质吞噬细胞及含铁血黄素细胞**，共同堆叠成破坏关节结构的绒毛结节性肿瘤实体，并激活基质金属蛋白酶（MMPs）与破骨细胞骨吸收，直接蚀穿关节软骨与软骨下骨。
3. **精准靶向破局逻辑**：
   - 口服小分子 **CSF1R 酪氨酸激酶抑制剂**（匹米替尼 Pimicotinib、Vimseltinib、培西达替尼 Pexidartinib）或静脉/关节腔内 **抗 CSF1R / 抗 CSF1 单克隆抗体**（Emactuzumab、AMB-05X）直接切断 `CSF1–CSF1R` 信号轴，使占肿块主体 80%–95% 的招募型巨噬细胞迅速凋亡清除，从而在不切开关节囊的前提下实现肿瘤体积大幅回缩、血性积液消退、疼痛减轻与关节活动度（ROM）实质恢复。

### 2.4 可切除性（Resectability）临床界定与病历原话照录规范

> **数据层铁律（0 判读列）**：工作台绝不根据 MRI 尺寸或部位自行推算「是否可手术」，仅在 `tgct_pathology_synovium.resectability_verbatim` 字段中**原话照录骨与软组织肿瘤多学科团队（MDT）的病历评估结论**：
> - **可完整切除（Amenable to complete resection）原话示例**：「右膝髌下脂肪垫单发结节型腱鞘巨细胞瘤（L-TGCT），边界清晰，未累及交叉韧带及后关节囊，MDT 评定可经关节镜边缘完整切除，预期功能损伤小。」
> - **不可切除 / 高致残或高复发风险（Unresectable / Surgery associated with severe morbidity or high recurrence risk）原话示例**：「右膝弥漫型腱鞘巨细胞瘤（D-TGCT / PVNS），前路关节镜术后复发，MRI 示髌上囊、髁间窝及腘窝后关节囊弥漫受累并紧贴腘动静脉与胫神经；骨软组织肿瘤 MDT 评定为不可完整切除（Unresectable），强行开放全滑膜切除存在重度关节僵硬及血管神经损伤高致残风险，具系统性 CSF1R 靶向治疗指征。」

---

## 3. 九大随访指标分组架构（含 5 点纵向趋势示例与 3 项离散散点 `chartMode: 'dots'`）

为覆盖 TGCT/PVNS 患者从外科滑膜切除到长期口服/静脉 CSF1R 靶向治疗的「影像缩瘤 — 关节活动功能 — 患者主观症状 — 胆汁淤积肝毒性与全身耐受」四维闭环，本架构严格定义 **9 大随访指标分组（共 21 项明细指标）**。

> **工程映射说明（供 `@tgct-builder` 实现 `METRIC_GROUPS`、`METRIC_DEFS` 与 SQLite `metric_defs`）**：
> - **连续曲线指标（`chartMode: 'curve'`）**：共 18 项，渲染平滑趋势线与 5 刻度纵向节点；
> - **离散散点指标（`chartMode: 'dots', discrete: true`）**：严格按任务契约锁定 **3 项**——
>   1. 组 2：`EFFUSION_GRADE`（T2\* 含铁血黄素沉积与关节积液分级，0–3 级）
>   2. 组 4：`PAIN_NRS`（过去 24 小时最剧烈疼痛 NRS 评分，0–10 分）
>   3. 组 8：`CSF1R_AE_GRADE`（CTCAE 毛发变白/色素减退与眶周水肿分级，0–3 级）
> - 一图秀右侧内边距必须保持 `padR >= 168`，确保如 `PROMIS-PF T评分`、`患健侧周径差`、`CTCAE色素/水肿` 等右侧末端标签完整显示、绝不裁切或重叠。

### 3.1 九大随访指标分组总览表

| 分组序号 | 分组 Key (`category`) | 分组中文名称 (`title`) | 指标键 (`key`) | 指标中文名 (`title`) | 英文缩写 | 单位 | 参考范围 / 临床判读阈值 | 图表模式 (`chartMode`) |
|---:|---|---|---|---|---|---|---|---|
| **组 1** | `mri_tumor_burden` | 1. 关节 MRI 肿瘤负荷（TVS 与 RECIST） | `TVS_SCORE`<br>`MAX_TUMOR_DIAM` | MRI 肿瘤体积评分（TVS）<br>RECIST v1.1 靶病灶最大长径 | TVS<br>RECIST Diam | `%`<br>`mm` | **TVS**：相对于最大扩张滑膜腔体积占比（`0%` 无瘤；靶向较基线下降 `≥50%` 且无新病灶为 **TVS-PR**，增大 `≥30%` 为进展）；<br>**RECIST v1.1**：靶病灶长径和缩小 `≥30%` 为 **PR**，完全消失为 **CR** | `curve`<br>`curve` |
| **组 2** | `effusion_hemosiderin` | 2. 关节积液与含铁血黄素滑膜炎分级 | `EFFUSION_GRADE`<br>`SYNOVIAL_THICK` | T2\* 含铁血黄素沉积与关节积液分级<br>MRI 最大滑膜增厚厚度 | Effusion/T2\*<br>Synovial Thick | `级` (0–3)<br>`mm` | **`EFFUSION_GRADE`（离散）**：`0` 无积液/无活动性出血 · `1` 少量积液伴局灶含铁血黄素 · `2` 中量积液伴多发绒毛结节 T2\* 低信号 · `3` 大量张力性血性积液伴广泛开花伪影；<br>**滑膜厚度**：正常 `<2.0 mm`，`≥5.0 mm` 提示明显结节状滑膜增生 | **`dots`（离散散点）**<br>`curve` |
| **组 3** | `joint_rom_girth` | 3. 关节活动度（ROM）与围度监测 | `JOINT_FLEX_ROM`<br>`EXT_DEFICIT_DEG`<br>`JOINT_CIRC_DIFF` | 受累关节主动屈曲活动度<br>受累关节伸直受限角度<br>患侧-健侧同水平关节周径差 | Flexion ROM<br>Ext Deficit<br>Circ Diff | `°`<br>`°`<br>`cm` | **主动屈曲 ROM**：膝正常 `130°–140°`（日常上下楼需 `≥95°`，深蹲需 `≥120°`）；踝背伸+跖屈总活动度参考 `60°–70°`；较基线提升 `≥15°` 具显著临床意义；<br>**伸直受限**：理想 `0°`（`>5°–10°` 致跛行步态）；<br>**患健侧周径差**：`<0.5–1.0 cm` 为消肿良好 | `curve`<br>`curve`<br>`curve` |
| **组 4** | `pain_stiffness_pro` | 4. 疼痛与僵硬患者报告结局 | `PAIN_NRS`<br>`STIFFNESS_NRS` | 最剧烈疼痛数字评分（Worst Pain NRS）<br>最严重关节僵硬数字评分（Worst Stiffness NRS） | Worst Pain NRS<br>Stiffness NRS | `分` (0–10)<br>`分` (0–10) | **BPI / Worst NRS（0–10 分）**：`0` 无痛/无僵硬 · `1–3` 轻度 · `4–6` 中度 · `7–10` 重度；III 期试验（ENLIVEN/MOTION/MANEUVER）定义下降 `≥30%`（或 `≥2 分`）且镇痛药未增加为临床有意义应答 | **`dots`（PAIN_NRS 离散散点）**<br>`curve`（僵硬连续） |
| **组 5** | `physical_function_qol` | 5. 躯体功能与生活质量量表 | `PROMIS_PF_TSCORE`<br>`WOMAC_SCORE` | PROMIS-PF 躯体功能量表 T 评分<br>WOMAC 骨关节炎指数总分 | PROMIS-PF<br>WOMAC | `分`<br>`分` (0–96) | **PROMIS-PF T-score**：普通人群均值为 `50.0`（标准差 `10`），**数值越高功能越好**，较基线提升 `≥3.0–5.0 分` 为显著临床改善（MCID）；<br>**WOMAC 总分**（疼痛 20 + 僵硬 8 + 日常功能 68 = 96 分）：**数值越低症状越轻**，`<15 分` 为功能优良 | `curve`<br>`curve` |
| **组 6** | `csf1r_hepatotoxicity` | 6. CSF1R 靶向药胆汁淤积性肝毒性防线 | `ALT`<br>`AST`<br>`TBIL`<br>`DBIL`<br>`ALP` | 丙氨酸氨基转移酶<br>天冬氨酸氨基转移酶<br>血清总胆红素<br>血清直接胆红素<br>碱性磷酸酶 | ALT<br>AST<br>TBIL<br>DBIL<br>ALP | `U/L`<br>`U/L`<br>`μmol/L`<br>`μmol/L`<br>`U/L` | 成人参考：`ALT 7–40 U/L` · `AST 13–35 U/L` · `TBIL 3.4–20.5 μmol/L` · `DBIL 0–6.8 μmol/L` · `ALP 45–125 U/L`。<br>**核心防线**：一旦出现 **`ALT/AST >3×ULN` 合并 `TBIL >2×ULN`（Hy's Law）或 `DBIL` + `ALP >2×ULN`**，高度警惕**混合性/胆汁淤积性药物性肝损伤（培西达替尼黑框警告风险）**，须立即停药并启动保肝排查！（注：单纯孤立性轻度 AST 升高而 ALT/TBIL/DBIL/ALP 正常，多为 Kupffer 细胞清除受抑，非肝坏死） | `curve`（全组 5 项均为连续曲线） |
| **组 7** | `cpk_hematology` | 7. 肌酶与血液学耐受 | `CPK`<br>`ANC`<br>`HB` | 血清肌酸激酶<br>中性粒细胞绝对值<br>血红蛋白浓度 | CPK<br>ANC<br>Hb | `U/L`<br>`×10⁹/L`<br>`g/L` | **CPK**：参考 `30–200 U/L`（CSF1R 抑制肝脏 Kupffer 细胞对循环肌酶的清除，极常见无症状性 `1–4×ULN` 升高；若 `>5–10×ULN` 或伴肌肉酸痛/茶色尿需查肌红蛋白排查肌损伤）；<br>**ANC**：`1.80–6.30 ×10⁹/L`；**Hb**：男 `130–175` / 女 `115–150 g/L` | `curve` |
| **组 8** | `skin_hair_edema_ae` | 8. 皮肤毛发色素减退与水肿毒性 | `CSF1R_AE_GRADE` | CTCAE 毛发变白/色素减退与眶周水肿分级 | Hair/Edema AE | `级` (0–3) | **CTCAE v5.0（离散）**：`0` 无色素改变与水肿 · `1` 局灶性眉毛/鬓角变白（色素减退 `<50%`）或晨起轻度眶周浮肿 · `2` 明显全头白发/皮肤白斑（`≥50%` 伴社交心理困扰）或中度颜面/下肢水肿需限盐/利尿评估 · `3` 重度全身水肿或重度皮疹需暂停靶向药 | **`dots`（离散散点）** |
| **组 9** | `bone_erosion_gait` | 9. 骨软骨侵蚀与康复步态 | `6MWD`<br>`BONE_EROSION_SCORE` | 6 分钟步行试验距离<br>MRI 软骨下骨侵蚀评分 | 6MWD<br>Bone Erosion | `m`<br>`分` (0–10) | **6MWD**：青壮年健康参考 `500–650 m`，较基线增加 `≥50 m` 提示下肢负重耐力实质提升；<br>**软骨下骨侵蚀评分**（改良关节双侧骨面囊变/侵蚀积分 0–10 分）：`0` 骨皮质完整 · `1–3` 浅表皮质压迹/小囊变 · `4–6` 负重面中度囊性溶骨 · `≥7` 重度全层软骨剥脱伴骨塌陷（需骨科评估植骨或关节置换） | `curve`<br>`curve` |

---

### 3.2 九大分组临床意义深度解析与双档案 5 点纵向趋势 / 离散散点完整示例数据

以下提供全部 9 组、21 项指标在 **5 个标准随访时间点（`2026-03` 基线 → `2026-05` 2 个月 → `2026-07` 4 个月 → `2026-09` 6 个月 → `2026-11` 8 个月最新复查）** 的完整示例数据，供 `@tgct-builder` 直接同源写入 `lib/db.mjs` SQLite 种子与 `prototypes/v0.1/demo-data.js`。

#### 分组 1：关节 MRI 肿瘤负荷（TVS 与 RECIST）（`mri_tumor_burden`）
- **指标**：`TVS_SCORE`（`%`，`chartMode: 'curve'`）、`MAX_TUMOR_DIAM`（`mm`，`chartMode: 'curve'`）。
- **临床意义**：弥漫型 TGCT 呈不规则分叶、绒毛状沿滑膜腔匍匐生长，传统一维 RECIST v1.1 常低估不规则肿瘤的实际体积变化，因此国际 TGCT 关键 III 期研究（ENLIVEN、MOTION、MANEUVER）均同步引入专为 TGCT 设计的半定量 **MRI 肿瘤体积评分（Tumor Volume Score, TVS）**——以正常最大扩张滑膜腔容积的 `10%` 为一个增量单位计算肿瘤占比。TVS 较基线下降 `≥50%` 定义为部分缓解（TVS-PR），完全清零为 TVS-CR。
- **5 点趋势示例数据**：
  - **档案 A（周明远 · 34 岁 · 右膝复发不可切除 D-TGCT · 匹米替尼 50 mg QD）**：
    - `2026-03-12`（靶向前基线 MRI）：`TVS_SCORE = 48 %` · `MAX_TUMOR_DIAM = 64 mm`（髌上囊+髁间窝+腘窝多发融合肿块）
    - `2026-05-14`（匹米替尼 8 周）：`TVS_SCORE = 32 %` · `MAX_TUMOR_DIAM = 49 mm`
    - `2026-07-16`（匹米替尼 16 周）：`TVS_SCORE = 21 %` · `MAX_TUMOR_DIAM = 38 mm`（TVS 下降 56.3%，RECIST 缩小 40.6%，双口径均达 **PR**）
    - `2026-09-17`（匹米替尼 24 周）：`TVS_SCORE = 14 %` · `MAX_TUMOR_DIAM = 31 mm`
    - `2026-11-19`（匹米替尼 32 周）：`TVS_SCORE = 11 %` · `MAX_TUMOR_DIAM = 27 mm`（持续深度部分缓解，腘血管周围压迫解除）
  - **档案 B（沈知夏 · 29 岁 · 左踝距下关节复发型 TGCT · 培西达替尼早期肝酶预警停药后换用 Vimseltinib 30 mg BIW）**：
    - `2026-03-18`（复发基线 MRI）：`TVS_SCORE = 30 %` · `MAX_TUMOR_DIAM = 36 mm`（距下后隐窝及踝管旁复发结节）
    - `2026-05-10`（培西达替尼 7 周停药点）：`TVS_SCORE = 24 %` · `MAX_TUMOR_DIAM = 31 mm`
    - `2026-07-14`（保肝洗脱后换用 Vimseltinib 满 6 周）：`TVS_SCORE = 19 %` · `MAX_TUMOR_DIAM = 26 mm`
    - `2026-09-16`（Vimseltinib 16 周）：`TVS_SCORE = 13 %` · `MAX_TUMOR_DIAM = 21 mm`（TVS 较基线下降 56.7%，RECIST 缩小 41.7%，达 **PR**）
    - `2026-11-20`（Vimseltinib 24 周）：`TVS_SCORE = 10 %` · `MAX_TUMOR_DIAM = 18 mm`

#### 分组 2：关节积液与含铁血黄素滑膜炎分级（`effusion_hemosiderin`）—— **含离散散点 `chartMode: 'dots'`**
- **指标**：`EFFUSION_GRADE`（0–3 级，**`chartMode: 'dots'` 离散散点**）、`SYNOVIAL_THICK`（最大滑膜增厚厚度 `mm`，`chartMode: 'curve'`）。
- **临床意义**：富含毛细血管的增生绒毛在日常行走挤压下极易反复微出血，产生特征性的「棕褐色/暗红色血性关节积液」与滑膜巨噬细胞内大量含铁血黄素颗粒沉积。在 3.0T 关节 MRI 梯度回波序列（T2\* GRE / SWI）上呈现独特的磁敏感低信号放大效应（**Blooming artifact**）。由于积液与含铁血黄素活动度分级为 0–3 级有序分类变量，前端一图秀与趋势卡片必须采用 **`chartMode: 'dots'` 离散散点**渲染。
- **5 点离散散点 / 曲线示例数据**：
  - **档案 A（周明远 · 右膝 D-TGCT）**：
    - `2026-03-12`：`EFFUSION_GRADE = 3 级`（髌上囊大量张力性血性积液，浮髌试验强阳性，T2\* 广泛开花伪影）· `SYNOVIAL_THICK = 18.5 mm`
    - `2026-05-14`：`EFFUSION_GRADE = 2 级` · `SYNOVIAL_THICK = 13.2 mm`
    - `2026-07-16`：`EFFUSION_GRADE = 1 级`（浮髌试验转阴）· `SYNOVIAL_THICK = 9.4 mm`
    - `2026-09-17`：`EFFUSION_GRADE = 1 级` · `SYNOVIAL_THICK = 6.8 mm`
    - `2026-11-19`：`EFFUSION_GRADE = 0 级`（关节腔无异常积液，仅留薄层纤维化含铁血黄素陈旧印记）· `SYNOVIAL_THICK = 5.2 mm`
  - **档案 B（沈知夏 · 左踝 TGCT）**：
    - `2026-03-18`：`EFFUSION_GRADE = 2 级`（内踝后方与距下关节囊中量积液伴 T2\* 低信号）· `SYNOVIAL_THICK = 11.4 mm`
    - `2026-05-10`：`EFFUSION_GRADE = 2 级` · `SYNOVIAL_THICK = 9.6 mm`
    - `2026-07-14`：`EFFUSION_GRADE = 1 级` · `SYNOVIAL_THICK = 7.8 mm`
    - `2026-09-16`：`EFFUSION_GRADE = 1 级` · `SYNOVIAL_THICK = 5.5 mm`
    - `2026-11-20`：`EFFUSION_GRADE = 0 级` · `SYNOVIAL_THICK = 4.1 mm`

#### 分组 3：关节活动度（ROM）与围度监测（`joint_rom_girth`）
- **指标**：`JOINT_FLEX_ROM`（主动屈曲/总活动度 `°`，`chartMode: 'curve'`）、`EXT_DEFICIT_DEG`（伸直/背伸受限角度 `°`，`chartMode: 'curve'`）、`JOINT_CIRC_DIFF`（患侧-健侧同水平周径差 `cm`，`chartMode: 'curve'`）。
- **临床意义**：TGCT 是非致死性但高度致残的青壮年关节病，单纯看肿瘤缩小不足以衡量患者获益——国际 III 期临床试验均将**标准量角器（Goniometer）测量的受累关节主动活动度（Active ROM）**列为关键次要终点。同时，居家/门诊固定解剖标志（膝关节取髌骨上缘上方 `2 cm` 髌上囊水平；踝关节取内外踝尖连线『8 字围度』）测量双侧周径差，可直观反映滑膜肿胀与关节积液消退程度。
- **5 点趋势示例数据**：
  - **档案 A（周明远 · 右膝关节）**：
    - `2026-03-12`：`JOINT_FLEX_ROM = 85 °`（无法正常下蹲及骑车）· `EXT_DEFICIT_DEG = 15 °`（伸膝受限伴跛行）· `JOINT_CIRC_DIFF = 4.6 cm`
    - `2026-05-14`：`JOINT_FLEX_ROM = 102 °` · `EXT_DEFICIT_DEG = 10 °` · `JOINT_CIRC_DIFF = 3.1 cm`
    - `2026-07-16`：`JOINT_FLEX_ROM = 116 °` · `EXT_DEFICIT_DEG = 5 °` · `JOINT_CIRC_DIFF = 1.9 cm`
    - `2026-09-17`：`JOINT_FLEX_ROM = 125 °` · `EXT_DEFICIT_DEG = 2 °` · `JOINT_CIRC_DIFF = 1.1 cm`
    - `2026-11-19`：`JOINT_FLEX_ROM = 132 °`（较基线净增 `+47°`）· `EXT_DEFICIT_DEG = 0 °`（完全伸直）· `JOINT_CIRC_DIFF = 0.6 cm`
  - **档案 B（沈知夏 · 左踝关节，记录背伸+跖屈总主动活动弧度 ROM 与背伸受限角）**：
    - `2026-03-18`：`JOINT_FLEX_ROM = 34 °`（正常约 65°，下楼梯受阻）· `EXT_DEFICIT_DEG = 12 °`（踝背伸受限）· `JOINT_CIRC_DIFF = 2.8 cm`
    - `2026-05-10`：`JOINT_FLEX_ROM = 40 °` · `EXT_DEFICIT_DEG = 9 °` · `JOINT_CIRC_DIFF = 2.2 cm`
    - `2026-07-14`：`JOINT_FLEX_ROM = 46 °` · `EXT_DEFICIT_DEG = 6 °` · `JOINT_CIRC_DIFF = 1.6 cm`
    - `2026-09-16`：`JOINT_FLEX_ROM = 54 °` · `EXT_DEFICIT_DEG = 3 °` · `JOINT_CIRC_DIFF = 1.0 cm`
    - `2026-11-20`：`JOINT_FLEX_ROM = 60 °`（较基线净增 `+26°`）· `EXT_DEFICIT_DEG = 1 °` · `JOINT_CIRC_DIFF = 0.5 cm`

#### 分组 4：疼痛与僵硬患者报告结局（`pain_stiffness_pro`）—— **含离散散点 `chartMode: 'dots'`**
- **指标**：`PAIN_NRS`（过去 24 小时最剧烈疼痛 BPI/NRS，0–10 整数分，**`chartMode: 'dots'` 离散散点**）、`STIFFNESS_NRS`（过去 24 小时最严重僵硬 NRS，0–10 分，`chartMode: 'curve'`）。
- **临床意义**：简明疼痛量表最剧烈疼痛项（BPI Worst Pain NRS）与最严重关节僵硬评分（Worst Stiffness NRS）是 FDA/NMPA 审评 TGCT 新药临床获益的核心患者报告结局（PRO）。按照契约，`PAIN_NRS` 采用 **`chartMode: 'dots'`** 离散散点展示每次随访的疼痛整数等级，`STIFFNESS_NRS` 采用连续趋势线对比晨僵/久坐后启动僵硬的缓解轨迹。
- **5 点示例数据**：
  - **档案 A（周明远）**：
    - `2026-03-12`：`PAIN_NRS = 7 分`（久站或夜间胀痛明显，需间断口服塞来昔布）· `STIFFNESS_NRS = 8 分`
    - `2026-05-14`：`PAIN_NRS = 5 分`（已停用塞来昔布）· `STIFFNESS_NRS = 5 分`
    - `2026-07-16`：`PAIN_NRS = 3 分` · `STIFFNESS_NRS = 3 分`
    - `2026-09-17`：`PAIN_NRS = 2 分` · `STIFFNESS_NRS = 2 分`
    - `2026-11-19`：`PAIN_NRS = 1 分`（日常通勤无痛）· `STIFFNESS_NRS = 1 分`
  - **档案 B（沈知夏）**：
    - `2026-03-18`：`PAIN_NRS = 6 分` · `STIFFNESS_NRS = 7 分`
    - `2026-05-10`：`PAIN_NRS = 4 分` · `STIFFNESS_NRS = 5 分`
    - `2026-07-14`：`PAIN_NRS = 4 分`（停药洗脱过渡期短暂持平）· `STIFFNESS_NRS = 4 分`
    - `2026-09-16`：`PAIN_NRS = 2 分` · `STIFFNESS_NRS = 2 分`
    - `2026-11-20`：`PAIN_NRS = 1 分` · `STIFFNESS_NRS = 1 分`

#### 分组 5：躯体功能与生活质量量表（`physical_function_qol`）
- **指标**：`PROMIS_PF_TSCORE`（PROMIS-PF TGCT 特异条目库躯体功能 T 评分，`分`，`chartMode: 'curve'`）、`WOMAC_SCORE`（WOMAC 骨关节炎指数总分，`分`，0–96 分，`chartMode: 'curve'`）。
- **临床意义**：
  - **PROMIS-PF（Patient-Reported Outcomes Measurement Information System - Physical Function）** 专门针对上下肢受累 TGCT 患者校准了定制条目集，以美国/国际普通健康成年人群均值 `50.0 分`（标准差 `10.0`）为锚点：**分数越高代表躯体功能越接近健康同龄人**（`<40 分` 为中重度功能受限，提升 `≥3–5 分` 达到最小临床重要差值 MCID）。
  - **WOMAC 评分** 从疼痛（0–20）、僵硬（0–8）与日常关节功能难度（0–68）三维度量化关节受累负担，**分数越低代表关节功能越好**。两者一升一降，互相印证康复成效。
- **5 点趋势示例数据**：
  - **档案 A（周明远）**：
    - `2026-03-12`：`PROMIS_PF_TSCORE = 34.5 分` · `WOMAC_SCORE = 58 分`
    - `2026-05-14`：`PROMIS_PF_TSCORE = 40.2 分` · `WOMAC_SCORE = 41 分`
    - `2026-07-16`：`PROMIS_PF_TSCORE = 45.8 分` · `WOMAC_SCORE = 26 分`
    - `2026-09-17`：`PROMIS_PF_TSCORE = 49.4 分` · `WOMAC_SCORE = 16 分`
    - `2026-11-19`：`PROMIS_PF_TSCORE = 52.1 分`（超越普通人群均值 50 分）· `WOMAC_SCORE = 11 分`
  - **档案 B（沈知夏）**：
    - `2026-03-18`：`PROMIS_PF_TSCORE = 37.8 分` · `WOMAC_SCORE = 49 分`
    - `2026-05-10`：`PROMIS_PF_TSCORE = 41.5 分` · `WOMAC_SCORE = 38 分`
    - `2026-07-14`：`PROMIS_PF_TSCORE = 43.0 分` · `WOMAC_SCORE = 33 分`
    - `2026-09-16`：`PROMIS_PF_TSCORE = 48.2 分` · `WOMAC_SCORE = 19 分`
    - `2026-11-20`：`PROMIS_PF_TSCORE = 51.4 分` · `WOMAC_SCORE = 12 分`

#### 分组 6：CSF1R 靶向药胆汁淤积性肝毒性防线（`csf1r_hepatotoxicity`）
- **指标**：`ALT`（`U/L`）、`AST`（`U/L`）、`TBIL`（`μmol/L`）、`DBIL`（`μmol/L`）、`ALP`（`U/L`），全部采用 `chartMode: 'curve'`。
- **临床意义（TGCT 药物安全最核心鉴别诊断！）**：
  1. **第一代多靶点 CSF1R/KIT/FLT3 抑制剂培西达替尼（Pexidartinib / Turalio）的特异质胆汁淤积性肝毒性**：在 ENLIVEN 及上市后安全性汇总中，约 `4%–5%` 患者发生严重**混合性或胆汁淤积性肝损伤（Mixed or Cholestatic Hepatotoxicity）**，极少数进展为不可逆胆管消失综合征（VBDS）甚至需肝移植（FDA 为此设立黑框警告与 Turalio REMS 计划：**治疗前 8 周每周查肝功，第 3 个月每 2 周查，此后每 3 个月复查**）。其危险信号绝非单纯转氨酶轻度波动，而是 **`ALT/AST` 升高同时伴随 `TBIL`、`DBIL`（直接胆红素）与 `ALP`（碱性磷酸酶）/ `GGT` 同步攀升**！一旦 `ALT/AST >3×ULN` 且 `TBIL >2×ULN`（或 `DBIL >2×ULN`），必须**立即永久停用培西达替尼**！
  2. **新一代高选择性 CSF1R 抑制剂（匹米替尼 Pimicotinib ABSK021、Vimseltinib DCC-3014）的安全性突破与「良性假性酶升高」鉴别**：两者高度选择性锁定 CSF1R 激酶构象（不抑制或极弱抑制 KIT/PDGFR），在 MANEUVER 与 MOTION III 期研究中**均未见胆汁淤积性肝毒性或药物性肝衰竭**。但所有 CSF1R 阻断剂均会可逆性耗竭肝脏驻留巨噬细胞（**Kupffer 细胞**），而 Kupffer 细胞负责清除血液循环中的生理性 **AST、CPK 与 LDH**——因此患者常出现**「孤立性轻度 AST 与 CPK 升高，而 ALT、TBIL、DBIL、ALP 完全正常」**。理解这一机制可避免医生与患者将无害的 Kupffer 细胞药效学效应误判为肝损伤而错误停药！
- **5 点趋势示例数据（完美对比两种机制）**：
  - **档案 A（周明远 · 匹米替尼 50 mg QD：典型 Kupffer 细胞清除受抑致孤立性轻度 AST 波动，胆红素与 ALP 全程稳如磐石）**：
    - `2026-03-12`（基线）：`ALT 22 U/L` · `AST 24 U/L` · `TBIL 12.4 μmol/L` · `DBIL 3.2 μmol/L` · `ALP 72 U/L`
    - `2026-05-14`（8 周）：`ALT 28 U/L` · `AST 46 U/L` · `TBIL 11.8 μmol/L` · `DBIL 3.1 μmol/L` · `ALP 75 U/L`
    - `2026-07-16`（16 周）：`ALT 31 U/L` · `AST 52 U/L`（`<1.5×ULN`，无症状）· `TBIL 13.5 μmol/L` · `DBIL 3.6 μmol/L` · `ALP 70 U/L`
    - `2026-09-17`（24 周）：`ALT 27 U/L` · `AST 48 U/L` · `TBIL 12.0 μmol/L` · `DBIL 3.4 μmol/L` · `ALP 74 U/L`
    - `2026-11-19`（32 周）：`ALT 25 U/L` · `AST 44 U/L` · `TBIL 11.2 μmol/L` · `DBIL 3.1 μmol/L` · `ALP 68 U/L`
  - **档案 B（沈知夏 · 前期外院试用培西达替尼第 7 周捕捉到早期混合/胆汁淤积预警立即停药 → 保肝回落后安全换用 Vimseltinib 30 mg BIW）**：
    - `2026-03-18`（基线）：`ALT 18 U/L` · `AST 20 U/L` · `TBIL 10.6 μmol/L` · `DBIL 2.8 μmol/L` · `ALP 62 U/L`
    - `2026-05-10`（培西达替尼第 7 周加密复查触发防线）：`ALT 138 U/L`（`3.45×ULN`）· `AST 112 U/L` · `TBIL 28.4 μmol/L` · `DBIL 11.6 μmol/L` · `ALP 186 U/L`（ALT+ALP+DBIL 同步升高！主诊医生立即停用培西达替尼并予熊去氧胆酸支持）
    - `2026-07-14`（停培西达替尼洗脱复常并换用 Vimseltinib 满 6 周）：`ALT 26 U/L` · `AST 38 U/L` · `TBIL 12.1 μmol/L` · `DBIL 3.3 μmol/L` · `ALP 71 U/L`（胆红素与 ALP 完全回落正常）
    - `2026-09-16`（Vimseltinib 16 周）：`ALT 23 U/L` · `AST 41 U/L` · `TBIL 11.4 μmol/L` · `DBIL 3.0 μmol/L` · `ALP 66 U/L`
    - `2026-11-20`（Vimseltinib 24 周）：`ALT 21 U/L` · `AST 39 U/L` · `TBIL 10.9 μmol/L` · `DBIL 2.9 μmol/L` · `ALP 64 U/L`

#### 分组 7：肌酶与血液学耐受（`cpk_hematology`）
- **指标**：`CPK`（血清肌酸激酶 `U/L`）、`ANC`（中性粒细胞绝对值 `×10⁹/L`）、`HB`（血红蛋白 `g/L`），均为 `chartMode: 'curve'`。
- **临床意义**：在匹米替尼（MANEUVER）与 Vimseltinib（MOTION）研究中，**血清 CPK（肌酸激酶）升高是最常见的实验室异常（发生率 40%–65%）**，绝大多数属于 Kupffer 细胞酶清除率下降所致的 1–2 级无症状性生化表现，不伴肌力下降或肾损伤；但若 `CPK >5×ULN`（`>1000 U/L`）或伴小腿/大腿酸痛、尿色加深，需暂停给药并排查横纹肌溶解。同时定期核对 `ANC` 与 `HB` 评估造血耐受（以及慢性关节腔出血纠正后的血红蛋白回升）。
- **5 点趋势示例数据**：
  - **档案 A（周明远 · 匹米替尼治疗期无症状性 CPK 药效学波动 + 关节止血后 Hb 稳健）**：
    - `2026-03-12`：`CPK 118 U/L` · `ANC 4.15 ×10⁹/L` · `HB 138 g/L`
    - `2026-05-14`：`CPK 285 U/L` · `ANC 3.92 ×10⁹/L` · `HB 142 g/L`
    - `2026-07-16`：`CPK 410 U/L`（约 `2.0×ULN`，无任何肌肉酸痛，尿常规阴性，医嘱继续原剂量）· `ANC 4.05 ×10⁹/L` · `HB 145 g/L`
    - `2026-09-17`：`CPK 365 U/L` · `ANC 4.20 ×10⁹/L` · `HB 146 g/L`
    - `2026-11-19`：`CPK 320 U/L` · `ANC 4.35 ×10⁹/L` · `HB 148 g/L`
  - **档案 B（沈知夏 · Vimseltinib 治疗期）**：
    - `2026-03-18`：`CPK 86 U/L` · `ANC 3.60 ×10⁹/L` · `HB 126 g/L`
    - `2026-05-10`：`CPK 165 U/L` · `ANC 2.85 ×10⁹/L` · `HB 124 g/L`
    - `2026-07-14`：`CPK 240 U/L` · `ANC 3.45 ×10⁹/L` · `HB 128 g/L`
    - `2026-09-16`：`CPK 275 U/L` · `ANC 3.58 ×10⁹/L` · `HB 130 g/L`
    - `2026-11-20`：`CPK 252 U/L` · `ANC 3.72 ×10⁹/L` · `HB 132 g/L`

#### 分组 8：皮肤毛发色素减退与水肿毒性（`skin_hair_edema_ae`）—— **离散散点 `chartMode: 'dots'`**
- **指标**：`CSF1R_AE_GRADE`（CTCAE v5.0 毛发变白/皮肤色素减退与眶周/外周水肿综合最高分级，0–3 级，**`chartMode: 'dots'` 离散散点**）。
- **临床意义**：
  - **毛发变白/色素减退（Hair color changes / Hypopigmentation）**：培西达替尼同时强效抑制黑色素细胞发育依赖的 **c-KIT（CD117）** 受体，毛发变白发生率高达 **65%–75%**；而高选择性 CSF1R 抑制剂（匹米替尼、Vimseltinib）对 c-KIT 选择性高出百倍以上，显著降低了重度全头白发发生率（仅少数出现 1 级眉睫或鬓角轻度颜色变浅，停药后可逆）。
  - **眶周与颜面/外周水肿（Periorbital / Peripheral Edema）**：组织巨噬细胞参与皮肤真皮淋巴管稳态与透明质酸代谢，CSF1R 抑制剂类效应常引起晨起轻中度**眼睑/眶周浮肿**（发生率 30%–55%，多为 CTCAE 1–2 级，可通过高枕卧位、低盐饮食与冷敷缓解）。
- **5 点离散散点示例数据**：
  - **档案 A（周明远 · 匹米替尼 50 mg QD）**：
    - `2026-03-12`：`0 级`（基线无水肿及色素改变）
    - `2026-05-14`：`1 级`（晨起双上眼睑轻度浮肿，午后自行消退；双侧鬓角少量白发）
    - `2026-07-16`：`1 级`（稳定 1 级，高枕睡眠与低盐饮食控制良好）
    - `2026-09-17`：`1 级`
    - `2026-11-19`：`1 级`（不影响工作社交，维持原剂量）
  - **档案 B（沈知夏 · 培西达替尼阶段曾现明显眉发变浅与眼睑水肿，换用高选择性 Vimseltinib 后发色逐步恢复）**：
    - `2026-03-18`：`0 级`
    - `2026-05-10`：`2 级`（培西达替尼期间眉毛及前额发丝明显变白伴双侧眶周中度水肿）
    - `2026-07-14`：`1 级`（停培西达替尼换用 Vimseltinib 后水肿减轻，新生发根恢复黑色）
    - `2026-09-16`：`1 级`（仅晨起轻微眼睑水肿）
    - `2026-11-20`：`1 级`（发色基本恢复自然黑发）

#### 分组 9：骨软骨侵蚀与康复步态（`bone_erosion_gait`）
- **指标**：`6MWD`（6 分钟步行试验距离 `m`，`chartMode: 'curve'`）、`BONE_EROSION_SCORE`（MRI 软骨下骨侵蚀评分 `0–10 分`，`chartMode: 'curve'`）。
- **临床意义**：下肢大关节（膝、踝、髋）TGCT 的终极治疗目标是**保关节（Joint Preservation）——避免青壮年过早发生继发性骨关节炎与人工关节置换**。通过纵向追踪 **6 分钟步行距离（`6MWD`）** 客观评价心肺-下肢负重步行耐力，并结合 MRI 软骨下囊性骨侵蚀边缘是否出现骨硬化修复（`BONE_EROSION_SCORE` 停止恶化或小幅修复），为骨科与康复医学科制定股四头肌等长收缩、本体感觉训练及负重进阶计划提供量化标尺。
- **5 点趋势示例数据**：
  - **档案 A（周明远 · 右膝 D-TGCT）**：
    - `2026-03-12`：`6MWD = 360 m`（步速受右膝胀痛与伸直受限拖累）· `BONE_EROSION_SCORE = 2.5 分`（股骨内侧髁后缘及胫骨平台髁间隆起旁小囊性骨侵蚀）
    - `2026-05-14`：`6MWD = 435 m` · `BONE_EROSION_SCORE = 2.5 分`
    - `2026-07-16`：`6MWD = 495 m` · `BONE_EROSION_SCORE = 2.2 分`（囊腔内软组织缩小，边缘出现硬化边）
    - `2026-09-17`：`6MWD = 540 m` · `BONE_EROSION_SCORE = 2.0 分`
    - `2026-11-19`：`6MWD = 575 m`（较基线提升 `+215 m`，步态对称稳健）· `BONE_EROSION_SCORE = 2.0 分`（关节软骨厚度保留良好）
  - **档案 B（沈知夏 · 左踝距下 TGCT）**：
    - `2026-03-18`：`6MWD = 385 m` · `BONE_EROSION_SCORE = 3.0 分`（距骨颈与跟骨载距突旁局限性骨皮质压迹）
    - `2026-05-10`：`6MWD = 420 m` · `BONE_EROSION_SCORE = 3.0 分`
    - `2026-07-14`：`6MWD = 455 m` · `BONE_EROSION_SCORE = 2.8 分`
    - `2026-09-16`：`6MWD = 510 m` · `BONE_EROSION_SCORE = 2.5 分`
    - `2026-11-20`：`6MWD = 548 m`（较基线提升 `+163 m`，恢复日常快走与轻度骑行）· `BONE_EROSION_SCORE = 2.5 分`

---

## 4. 真实 TGCT / PVNS 代表性外科与靶向治疗方案库

供 SQLite `treatment_courses` 表、一图秀治疗泳道及顶部/底部「+ 新增治疗」`<dialog>` 弹窗标准预设使用：

| 方案类别 (`courseKind`) | 代表性方案名称 | 适用分型与 MDT 指征 | 标准术式 / 给药剂量与药代要点 | 核心风险与随访监测重点 |
|---|---|---|---|---|
| `surgery_arthroscopic` | **关节镜下病灶边缘完整切除 / 全滑膜清理术（Arthroscopic Synovectomy）** | **局限型 TGCT（L-TGCT）首选治愈手段**；部分前间室为主的早期关节内病变 | 多入路关节镜（如膝前内/前外/髌上囊入路）完整剥离结节及基底受累滑膜，术中彻底止血防止关节腔血肿 | 术后早期冰敷加压、踝泵与股四头肌等长收缩防深静脉血栓与关节粘连；D-TGCT 若合并后方或关节外浸润，单纯关节镜残留复发率高 |
| `surgery_open_combined` | **前后联合入路开放全滑膜切除术（Combined Anterior Arthroscopic / Open + Posterior Open Total Synovectomy）** | 可安全切除但累及前后多间室的弥漫型 TGCT（D-TGCT），或新辅助 CSF1R 靶向缩瘤后的降期保肢手术 | 分期或同期前路 + 后路 S 形切口显露腘血管神经束，精细剥离后关节囊、腓肠肌滑囊及腱鞘周围病变 | 严防腘动静脉、胫神经/腓总神经牵拉损伤及切口感染；术后必须衔接系统康复防止膝屈伸僵硬；每 6 个月复查 3.0T 增强+T2\* MRI 监测复发 |
| `csf1r_pimicotinib` | **匹米替尼（Pimicotinib / ABSK021）口服高选择性 CSF1R 抑制剂（MANEUVER 方案）** | 不可完整切除或手术致残/复发风险高的症状性 TGCT / PVNS 成人患者 | **50 mg 口服，每日 1 次（QD）**，空腹或随餐按说明书固定方式服用；高选择性抑制 CSF1R，对 c-KIT / PDGFR 抑制极弱 | **MANEUVER III 期研究证实第 25 周 ORR 达 54.0%（vs 安慰剂 3.2%），且未观察到胆汁淤积性肝毒性**；随访关注无症状性 CPK/AST 升高、1–2 级眶周水肿与皮疹/瘙痒 |
| `csf1r_vimseltinib` | **Vimseltinib（DCC-3014 / Romvimza）口服开关控制型 CSF1R 抑制剂（MOTION 方案）** | 不适合手术改善功能或伴高手术致残风险的症状性 TGCT 成人患者 | **30 mg 口服，每周 2 次（BIW，两次给药至少间隔 72 小时）**，可随餐或空腹服用；独特激酶开关口袋（Switch-control）高选择性结合 | **MOTION III 期研究证实无胆汁淤积性肝损伤信号**；常见轻中度眶周/下肢水肿、无症状 CPK 升高、乏力与皮疹；用药前及治疗期常规监测肝酶与周径水肿 |
| `csf1r_pexidartinib` | **培西达替尼（Pexidartinib / PLX3397 / Turalio）口服 CSF1R/KIT/FLT3 抑制剂（ENLIVEN 方案）** | 伴严重致残或功能受限且无法通过手术改善的症状性 TGCT（需严格肝功能筛查与密集监测） | **现行低脂餐修订剂量：250 mg 口服，每日 2 次（BID），必须随低脂餐（总热量约 11–14g 脂肪）同服**（高脂餐会使血药暴露量翻倍增加肝毒性！早期 ENLIVEN 空腹剂量为 400 mg BID） | **黑框警告（胆汁淤积性/混合性肝毒性与 VBDS）**：前 8 周每周查 `ALT/AST/TBIL/DBIL/ALP`，第 3 月每 2 周查；若 `ALT/AST >3×ULN` 伴 `TBIL >2×ULN` 或 `DBIL` 升高立即永久停药；另常见毛发变白（~70%）与味觉改变 |
| `csf1r_emactuzumab_mab` | **Emactuzumab（RG7155）抗 CSF1R 人源化单克隆抗体静脉输注（TANGENT 方案）** | 不可手术切除的症状性弥漫型 TGCT（探索短程静脉给药带来持久停药缓解） | **1000 mg 静脉输注，每 2 周 1 次（Q2W），共给药 5 个周期（约 10 周固定疗程）**，随后进入无药随访观察期 | 关注输注相关反应、颜面/眼睑水肿、皮肤瘙痒/红斑（狼疮样皮疹需皮肤科鉴别）及无症状肌酶升高；优势在于短疗程结束后缓解可长期维持 |

---

## 5. 精准临床试验快照与粗筛入排匹配规则（6 项真实 TGCT/PVNS 试验 + 硬性排除红线）

### 5.1 六项代表性 TGCT / PVNS 临床试验快照（供 `TRIAL_SAMPLES` 与 SQLite `trial_snapshots` 对齐）

| 序号 | NCT 编号 | 中文标题与英文原题 | 适应症 (`conditions`) | 干预方案 (`interventions`) | 分期与类型 | 中国中心 | 核心入排标准与随访关注点 |
|---:|---|---|---|---|---|---|---|
| **1** | `NCT05804045` | **匹米替尼（Pimicotinib / ABSK021）治疗不可切除症状性腱鞘巨细胞瘤（TGCT）的全球随机双盲安慰剂对照 III 期研究（MANEUVER）**<br>*A Phase 3, Randomized, Double-Blind, Placebo-Controlled Study to Assess the Efficacy and Safety of Pimicotinib (ABSK021) in Patients With Tenosynovial Giant Cell Tumor (MANEUVER)* | `Tenosynovial Giant Cell Tumor`、`Diffuse TGCT`、`Pigmented Villonodular Synovitis (PVNS)` | `Pimicotinib 50 mg QD` vs `Placebo`（双盲 24 周后开放标签扩展） | `PHASE3` · `INTERVENTIONAL` | **中国牵头全球多中心** (`hasChinaSite: true`) | **入组**：≥18 岁经组织病理确诊 TGCT、多学科（至少 2 名外科/肿瘤医师）评定手术切除会导致严重功能受限或高致残风险、RECIST v1.1 可测量病灶 `≥20 mm`、Worst Pain 或 Stiffness NRS `≥4 分`；**排除**：既往接受过抗 CSF1/CSF1R 系统治疗、活动性肝胆疾病或 `TBIL >1.5×ULN` |
| **2** | `NCT05059262` | **Vimseltinib（DCC-3014）治疗不适合手术切除的症状性腱鞘巨细胞瘤（TGCT）的国际多中心 III 期随机对照研究（MOTION）**<br>*A Phase 3, Randomized, Placebo-Controlled, Double-Blind Study of Vimseltinib to Assess the Efficacy and Safety in Patients With Tenosynovial Giant Cell Tumor (MOTION)* | `Tenosynovial Giant Cell Tumor`、`PVNS`、`Giant Cell Tumor of Tendon Sheath` | `Vimseltinib 30 mg BIW`（每周两次口服） vs `Placebo` | `PHASE3` · `INTERVENTIONAL` | 国际多中心 (`hasChinaSite: false`) | **入组**：≥18 岁确诊不适合手术的症状性 TGCT、至少 1 处 RECIST v1.1 `≥20 mm` 靶病灶、基线关节僵硬或疼痛 NRS `≥4 分`；主要终点为第 25 周 RECIST ORR，关键次要终点含 TVS ORR、Active ROM、PROMIS-PF 与 Worst Pain NRS |
| **3** | `NCT02371369` | **培西达替尼（Pexidartinib / PLX3397）治疗伴严重致残风险或功能受限症状性 TGCT 的 III 期随机双盲研究（ENLIVEN）**<br>*Phase 3, Two-Part, Multicenter, Randomized, Double-Blind, Placebo-Controlled Study of PLX3397 in Patients With Tenosynovial Giant Cell Tumor (ENLIVEN)* | `Tenosynovial Giant Cell Tumor`、`Pigmented Villonodular Synovitis`、`GCTTS` | `Pexidartinib` 口服 vs `Placebo` | `PHASE3` · `INTERVENTIONAL` | 欧美亚太中心 (`hasChinaSite: false`) | **入组**：组织学确诊 TGCT、手术预期引起严重关节功能恶化、Worst Pain 或 Stiffness NRS `≥4 分`；**硬性安全红线**：严格排除基线 `ALT/AST >1.5×ULN`、`TBIL >ULN` 或合并自身免疫性/淤胆性肝病者，执行密集胆红素+ALP 监测 |
| **4** | `NCT05417789` | **抗 CSF1R 单克隆抗体 Emactuzumab 静脉短程输注对比安慰剂治疗不可切除 TGCT 患者的随机双盲 III 期研究（TANGENT）**<br>*A Phase III, Multicentre, Randomised, Double-Blind Study to Assess the Safety and Efficacy of Emactuzumab vs. Placebo in Subjects With Tenosynovial Giant Cell Tumour (TANGENT)* | `Tenosynovial Giant Cell Tumour (TGCT)`、`Diffuse-Type TGCT`、`PVNS` | `Emactuzumab 1000 mg IV Q2W × 5 cycles` vs `Placebo` | `PHASE3` · `INTERVENTIONAL` | 国际多中心 (`hasChinaSite: false`) | **入组**：经活检确诊且外科 MDT 判定不适合手术切除的症状性 TGCT，探索 10 周静脉靶向清除 CSF1R+ 巨噬细胞后的长期无治疗缓解期与 PROMIS-PF 躯体功能改善 |
| **5** | `NCT04192344` | **高选择性口服 CSF1R 抑制剂 ABSK021（匹米替尼）在晚期实体瘤及腱鞘巨细胞瘤（TGCT）患者中的开放标签 Ib 期研究**<br>*A Phase 1, Open-Label, Dose-Escalation and Dose-Expansion Study of ABSK021 in Patients With Advanced Solid Tumors and Tenosynovial Giant Cell Tumor* | `Tenosynovial Giant Cell Tumor`、`Advanced Solid Tumors`、`PVNS` | `ABSK021 (Pimicotinib) 25 mg / 50 mg QD` | `PHASE1` / `PHASE2` · `INTERVENTIONAL` | **中国与美国多中心** (`hasChinaSite: true`) | **入组**：中国及美国中心 TGCT 剂量扩展队列，支持初治不可切除或术后多次复发 TGCT 长期安全性、药代动力学及持续缓解深度随访 |
| **6** | `NCT04731675` | **关节腔内局部注射抗 CSF1 单克隆抗体 AMB-05X 治疗膝关节腱鞘巨细胞瘤（TGCT）的开放标签 II 期临床研究**<br>*An Open-Label, Phase 2 Study of Intra-Articular AMB-05X Injections in Subjects With Tenosynovial Giant Cell Tumor of the Knee* | `Tenosynovial Giant Cell Tumor of Knee`、`Localized or Diffuse Knee TGCT` | `Intra-articular AMB-05X`（每 2 周膝关节腔内注射，共 12 周） | `PHASE2` · `INTERVENTIONAL` | 国际多中心 (`hasChinaSite: false`) | **入组**：病变局限于膝关节腔内的 TGCT 患者，旨在通过关节滑液局部高浓度中和 CSF1 配体，在缩小滑膜病灶的同时减少全身性眶周水肿、毛发变白及肌酶升高 |

---

### 5.2 临床试验粗筛纯函数规范（`public/trial-match.js` & `prototypes/v0.1/trial-match.js`）

`@tgct-builder` 实现 `trial-match.js` 时，必须挂载到 `globalThis.TRIAL_MATCH`（并同时兼容 `globalThis.TgctTrialMatch`），严格满足以下 **6 条硬性规则**（供 `test/trial-match.test.mjs` ESM `import '../public/trial-match.js'` 断言校验）：

1. **TGCT / PVNS 疾病相关性正则（硬性条件 `hard: true`）**：
   ```js
   var RELEVANT = /tenosynovial\s+giant\s+cell|\btgct\b|pigmented\s+villonodular|\bpvns\b|giant\s+cell\s+tumou?r\s+of\s+(?:the\s+)?tendon\s+sheath|\bgctts\b|nodular\s+tenosynovitis|csf[-\s]?1r|pimicotinib|absk021|vimseltinib|dcc[-\s]?3014|pexidartinib|plx3397|emactuzumab|amb[-\s]?05x|腱鞘巨细胞瘤|色素沉着绒毛结节性滑膜炎|巨细胞腱鞘瘤|滑膜巨细胞瘤/i
   ```
   若 `!facts.isTgctSpecific && !RELEVANT.test(haystack)`，该硬性条目判 `state: '✕', hard: true`。
2. **受试人群红线（健康志愿者 / 预防性疫苗硬性排除 `hard: true`）**：
   - 当 `facts.healthyVolunteers === true`，或标题/适应症命中 `/healthy\s+(volunteer|participant|female|male|adult|child|subject|women|men)s?|健康(人群|志愿者|受试者)/i`，或命中预防性疫苗研究（`/vaccin|疫苗/i` 且含 `/immunogenicity|prophylactic|preventive|phase\s*1\s*healthy|免疫原性|预防性/i` 且不含 `/therapeutic|treatment of|tenosynovial|\btgct\b|\bpvns\b|治疗性/i`）时：
   - 推入硬性失败项 `{ state: '✕', hard: true, label: '受试人群为腱鞘巨细胞瘤/PVNS 患者（非健康人群 / 预防性疫苗试验）', ... }`；
   - **`score()` 必须直接返回 `{ pct: 0, tier: '硬性条件不满足', ... }`**！
3. **研究类型（`prefs.type`）与地区偏好（`prefs.region === 'china'`）**：
   - 对照 `INTERVENTIONAL` / `OBSERVATIONAL` 与 `facts.hasChinaSite`（如 MANEUVER `NCT05804045` 与 ABSK021 Ib 期 `NCT04192344` 为 `hasChinaSite: true`）。
4. **TGCT 临床分型与治疗路径精准偏好（`prefs.subtype`）**：
   - `'tgct_oral_selective_csf1r'`：关注新一代高选择性口服 CSF1R 抑制剂（`pimicotinib|absk021|vimseltinib|dcc[-\s]?3014|maneuver|motion|匹米替尼`）；
   - `'tgct_diffuse_unresectable'`：关注不可切除/复发弥漫型 D-TGCT / PVNS 系统治疗（`diffuse|unresectable|pvns|pigmented\s+villonodular|pexidartinib|enliven|maneuver|motion|tangent|弥漫|不可切除`）；
   - `'tgct_mab_intraarticular'`：关注静脉单抗短程疗法或关节腔局部注射（`emactuzumab|tangent|amb[-\s]?05x|intra[-\s]?articular|monoclonal|antibody|单抗|关节腔`）；
   - `'tgct_perioperative_knee_ankle'`：关注膝/踝/髋大关节保肢与围术期随访（`knee|ankle|hip|synovectomy|resect|rom|tvs|膝|踝|髋|滑膜切除`）。
5. **待确认项（`state: '?'`）与分母红线**：
   - 实时招募与具体器官功能/既往抗 CSF1R 史入排资格始终推入 `state: '?'`（不进已对照分母 `checked`，按 0 符合计）；
   - 若无硬性失败但已对照项 `checked < 2`，返回 `pct: null, tier: '需补充信息'`；
   - 登记状态文案统一附带 `（登记状态，未核实 · 快照 2026-11-26）`。
6. **`score` 双签名兼容**：
   - `score(itemListOrFacts, prefs)` 自动判断首参是否为 `Array`，同时支持 `TRIAL_MATCH.score(facts, prefs)` 与 `TRIAL_MATCH.score(TRIAL_MATCH.items(facts, prefs))`，统一返回 `{ items, pct, tier, ok, matched, m, checked, unknown, reason, note }`。

---

## 6. 双演示患者档案与推荐 SQLite 专属临床表结构（供 Builder 一键落地）

### 6.1 双演示患者档案全景设定

1. **档案 A：`profile-a` · 周明远（34 岁男性 · 模拟档案 A）**
   - **侧栏标签 (`tag` / `meta`)**：`34岁男性 · 右膝弥漫型 TGCT/PVNS（CSF1::COL6A3）· 术后复发不可切除 · 匹米替尼靶向第8个月`
   - **全景客观摘要 (`headline`)**：`右膝弥漫型腱鞘巨细胞瘤（D-TGCT，旧称弥漫型 PVNS，RNA-seq 检出 CSF1::COL6A3 融合），前路关节镜术后 14 个月髌上囊与腘窝后关节囊弥漫复发并紧贴腘血管神经束，骨软组织肿瘤 MDT 原话评定为不可完整切除；口服匹米替尼（Pimicotinib 50 mg QD）32 周后，MRI TVS 从 48% 降至 11%（PR），右膝主动屈曲 ROM 从 85° 恢复至 132°，血性积液清零（0 级），TBIL/DBIL/ALP 全程正常（仅见 Kupffer 细胞相关轻度无症状 AST/CPK 波动与 1 级晨起眼睑浮肿）。`
   - **随访锚点 (`anchorDate` / `anchorLabel`)**：`2026-03-12` · `右膝复发 D-TGCT 启动匹米替尼（50mg QD）靶向随访起点`
   - **看板 4 张快捷 3D 翻转卡 (`dashKeys`)**：`['TVS_SCORE', 'JOINT_FLEX_ROM', 'PAIN_NRS', 'TBIL']`（同时展示连续缩瘤曲线、关节角度恢复曲线、离散疼痛散点与肝毒性防线胆红素！）
   - **主诊医嘱原话 (`actionPlan`)**：`【骨与软组织肿瘤 MDT 医嘱原话】1）继续匹米替尼 50 mg 每日一次固定时间口服；2）每 8–12 周复查肝功能五项（ALT/AST/TBIL/DBIL/ALP）与肌酸激酶 CPK，若出现尿色加深、巩膜黄染或大腿剧烈肌肉酸痛立即复诊；3）每日坚持股四头肌等长及直腿抬高训练，避免篮球/深蹲大重量负重冲击；4）每 16 周同机复查右膝 3.0T 增强 + T2* 梯度回波 MRI（评估 TVS 与骨侵蚀面）。`

2. **档案 B：`profile-b` · 沈知夏（29 岁女性 · 模拟档案 B）**
   - **侧栏标签 (`tag` / `meta`)**：`29岁女性 · 左踝及距下关节复发型 TGCT · 培西达替尼早期淤胆预警停药转 Vimseltinib 第6个月`
   - **全景客观摘要 (`headline`)**：`左踝胫距及距下关节复发型腱鞘巨细胞瘤（TGCT，FISH 示 1p13 CSF1 基因断裂重排阳性），2025 年前后联合滑膜切除术后距下深部复发，MDT 原话评定再次开放手术致距骨坏死与踝关节融合风险高；2026 年 3 月外院初用培西达替尼第 7 周监测捕捉到 ALT（138 U/L）合并 DBIL（11.6 μmol/L）及 ALP（186 U/L）早期淤胆信号后立即停药保肝复常，6 月起换用高选择性 Vimseltinib（30 mg BIW 每周两次），TVS 降至 10%（PR），左踝总主动活动度从 34° 提升至 60°，6MWD 达 548 m，胆红素与 ALP 持续正常。`
   - **随访锚点 (`anchorDate` / `anchorLabel`)**：`2026-03-18` · `左踝距下复发 TGCT 系统靶向与保踝康复随访起点`
   - **看板 4 张快捷 3D 翻转卡 (`dashKeys`)**：`['TVS_SCORE', 'ALP', 'PROMIS_PF_TSCORE', 'CSF1R_AE_GRADE']`
   - **主诊医嘱原话 (`actionPlan`)**：`【骨软组织肿瘤与肝病联合门诊医嘱原话】1）既往存在培西达替尼相关性转氨酶及直接胆红素/ALP 升高病史，终身禁用培西达替尼；2）现行 Vimseltinib 30 mg 每周两次（周二、周五固定服用，间隔 ≥72 小时），每 4–8 周严密复查 ALT/AST/TBIL/DBIL/ALP；3）配合运动医学科进行左踝弹力带背伸跖屈与单腿平衡垫本体感觉训练。`

### 6.2 推荐 TGCT 专属 SQLite 业务表清单（替代前任模板专属表，严守 0 判读列）

供 `@tgct-builder` 在 `schema/0001_initial.sql`、`schema/schema.sql`、`schema/freeze-contract.md` 与 `lib/db.mjs` 中建模：
1. `tgct_pathology_synovium`：受累关节部位（`joint_site`：右膝/左踝/髋/腕等）、生长分型原话（`growth_subtype_verbatim`：局限型 L-TGCT vs 弥漫型 D-TGCT / PVNS）、病理与滑膜特征原话（`histology_text`）、`CSF1` 分子检测原话（`csf1_rearrangement_text`：如 `CSF1::COL6A3` RNA-seq 或 `1p13 CSF1` FISH 断裂探针）、骨软组织肿瘤 MDT 可切除性评估原话（`resectability_verbatim`）。
2. `mri_tvs_assessments`：3.0T 关节增强 + T2\* GRE MRI 纵向评估记录（`assessed_on`、`timepoint_label`、`tvs_score_pct`、`max_tumor_diam_mm`、`effusion_hemosiderin_grade` 0–3、`synovial_thick_mm`、`bone_erosion_score`、`mri_note_verbatim`）。
3. `treatment_courses`：关节镜/前后联合开放全滑膜切除术与 CSF1R 靶向药物（匹米替尼、Vimseltinib、培西达替尼、Emactuzumab）疗程记录。
4. `joint_rom_pro_logs`：关节量角器活动度与患者报告结局随访日志（`flexion_rom_deg`、`ext_deficit_deg`、`circ_diff_cm`、`worst_pain_nrs`、`stiffness_nrs`、`promis_pf_tscore`、`womac_score`、`six_mwd_m`）。
5. `csf1r_liver_safety_logs`：CSF1R 抑制剂胆汁淤积性肝毒性防线与肌酶/毛发水肿耐受日志（`drug_regimen_text`、`alt_val`、`ast_val`、`tbil_val`、`dbil_val`、`alp_val`、`cpk_val`、`csf1r_ae_grade`、`dose_action_verbatim`）。
6. 标准家族公共表：`subjects`、`section_titles`、`metric_defs`、`metric_group_titles`、`lab_results`、`medications`、`visit_prep_items`、`feelings_logs`（`is_private` 默认为 `1`，经 `filterPublicRecords()` 三出口强制隔离）、`reports`、`raw_documents`、`care_teams`、`trial_snapshots`、`saved_trials`、`schema_migrations`。
