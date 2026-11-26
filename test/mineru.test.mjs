import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { Workbench } from '../dsh/workbench.js'

test('MinerU 本机文本抽取 → 候选待核对(in_use=0) → 核对入库与重复冲突分流', () => {
  const dir = mkdtempSync(join(tmpdir(), 'tgct-mineru-'))
  const wb = new Workbench({ root: dir })
  wb.open()
  try {
    const imp = wb.mineruImport({ profileKey: 'profile-a', files: [{ name: 'tgct_lab.txt', size: 120 }] })
    assert.equal(imp.ok, true)
    assert.equal(imp.accepted.length, 1)

    const ext = wb.mineruExtractLocal({
      batchRowId: imp.batchRowId,
      name: 'tgct_lab.txt',
      text: '2026-11-25\nTVS评分: 9 %\n总胆红素: 11.0 μmol/L\n碱性磷酸酶: 66 U/L\n肌酸激酶: 295 U/L',
    })
    assert.equal(ext.ok, true)
    assert.equal(ext.candidates.length, 4)

    const ids = ext.candidates.map((c) => c.candidateId)
    const v1 = wb.mineruVerify({ profileKey: 'profile-a', acceptIds: ids })
    assert.equal(v1.accepted.length, 4)
    assert.equal(v1.conflicts.length, 0)

    const imp2 = wb.mineruImport({ profileKey: 'profile-a', files: [{ name: 'dup.txt', size: 80 }] })
    const ext2 = wb.mineruExtractLocal({
      batchRowId: imp2.batchRowId,
      name: 'dup.txt',
      text: '2026-11-25\nTVS评分: 9 %',
    })
    const v2 = wb.mineruVerify({ profileKey: 'profile-a', acceptIds: ext2.candidates.map((c) => c.candidateId) })
    assert.equal(v2.accepted.length, 0)
    assert.equal(v2.conflicts.length, 1)
  } finally {
    wb.close()
    rmSync(dir, { recursive: true, force: true })
  }
})
