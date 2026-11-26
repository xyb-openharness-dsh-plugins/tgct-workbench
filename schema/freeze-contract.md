# Schema 冻结契约（小腱宝 TgctPal · 罕见病 #77）

- 冻结迁移文件：`schema/0001_initial.sql`
- 全量镜像文件：`schema/schema.sql`
- SHA-256：`5fa36f44132537f93db067d07c3139cf92b5ad90314b265357188fcce5c3b77c`
- 冻结日期：`2026-11-26`

## 不可变契约

1. `0001_initial.sql` 冻结后禁止原地修改，后续变更只能新增 `0002_*.sql` 增量迁移。
2. `schema/schema.sql` 必须与 `schema/0001_initial.sql` 保持逐字节一致。
3. 全库 23 张表严禁出现任何判读类、分型推算类、手术指征推算类、因果归属类或入选资格类列名；L-TGCT/D-TGCT 分型、CSF1 重排、MDT 可切除性与 MRI TVS 结论仅原话照录。
4. 所有私密敏感表均带 `is_private` 字段（`feelings_logs` 缺省为 `1`），看板摘要 / 复诊导出 / AI 对话上下文三出口共享 `lib/privacy.mjs` 强制隔离。
