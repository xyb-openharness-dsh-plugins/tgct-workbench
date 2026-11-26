import { test } from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, readBootstrap, createSubject, deleteSubject, addRecord, listSubjects } from '../lib/db.mjs'

test('SQLite 演示种子播种 + 9 组 22 指标 + 新建/写入/删除闭环', () => {
  const db = openStore(':memory:')
  try {
    const res = seedDemoData(db)
    assert.equal(res.skipped, false)
    assert.equal(res.profiles, 2)

    const boot = readBootstrap(db)
    assert.equal(boot.METRIC_GROUPS.length, 9)
    assert.equal(boot.METRIC_DEFS.length, 22)
    assert.equal(boot.profiles[0].pathology.jointSite.includes('右膝'), true)

    const created = createSubject(db, { name: '林安', ageYears: 31, tag: '左膝局限型 L-TGCT', jointSite: '左膝髌下脂肪垫' })
    assert.equal(created.ok, true)
    assert.equal(listSubjects(db).length, 3)

    const labRes = addRecord(db, { kind: 'lab', profileKey: created.profileKey, payload: { metricKey: 'TVS_SCORE', value: 12, unit: '%', date: '2026-11-26' } })
    assert.equal(labRes.ok, true)
    const trRes = addRecord(db, { kind: 'treatment', profileKey: created.profileKey, payload: { courseKind: 'surgery_arthroscopic', title: '关节镜边缘完整切除', startDate: '2026-11-26' } })
    assert.equal(trRes.ok, true)
    const liverRes = addRecord(db, { kind: 'liver_safety', profileKey: created.profileKey, payload: { assessedOn: '2026-11-26', drugRegimenText: '匹米替尼 50mg QD', altVal: 24, tbilVal: 11.5 } })
    assert.equal(liverRes.ok, true)

    const del = deleteSubject(db, created.profileKey)
    assert.equal(del.ok, true)
    assert.equal(listSubjects(db).length, 2)
  } finally {
    closeStore(db)
  }
})
