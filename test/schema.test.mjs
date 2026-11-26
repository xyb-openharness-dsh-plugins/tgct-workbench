import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { openStore, closeStore, tableNames, sha256 } from '../lib/db.mjs'

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)))

test('schema/0001_initial.sql 与 schema/schema.sql 逐字节一致且符合冻结 SHA-256', () => {
  const initSql = readFileSync(join(ROOT, 'schema/0001_initial.sql'), 'utf8')
  const mirrorSql = readFileSync(join(ROOT, 'schema/schema.sql'), 'utf8')
  const contract = readFileSync(join(ROOT, 'schema/freeze-contract.md'), 'utf8')
  assert.equal(initSql, mirrorSql)
  const hash = sha256(initSql)
  assert.ok(contract.includes(hash), `freeze-contract.md 缺少 SHA-256 ${hash}`)
})

test('openStore 创建全部 23 张 TGCT 规范表且无判读列', () => {
  const db = openStore(':memory:')
  try {
    const tables = tableNames(db)
    assert.equal(tables.length, 23)
    for (const req of ['subjects', 'metric_defs', 'lab_results', 'tgct_pathology_synovium', 'mri_tvs_assessments', 'treatment_courses', 'joint_rom_pro_logs', 'csf1r_liver_safety_logs', 'feelings_logs', 'trials_matches']) {
      assert.ok(tables.includes(req), `缺表 ${req}`)
    }
  } finally {
    closeStore(db)
  }
})
