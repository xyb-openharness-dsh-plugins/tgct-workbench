import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'
import { Workbench } from '../dsh/workbench.js'
import { createHandler, resolveStatic, checkDataDir, injectTokens } from '../dsh/server.js'

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)))
const PUBLIC = join(ROOT, 'public')

function callHandler(handler, { url, method = 'GET', body = null }) {
  return new Promise((resolve) => {
    let status = 0
    let out = ''
    const req = {
      url,
      method,
      on(ev, fn) {
        if (ev === 'data' && body != null) fn(Buffer.from(JSON.stringify(body)))
        if (ev === 'end') fn()
      },
    }
    const res = {
      writeHead(code) { status = code },
      end(chunk) { out += chunk || ''; resolve({ status, body: out }) },
    }
    handler(req, res)
  })
}

test('HTTP 层：/api/health、/api/bootstrap、路径穿越拦截、新建档案与写入记录', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'tgct-http-'))
  const wb = new Workbench({ root: dir })
  wb.open()
  const handler = createHandler({
    apiBase: '',
    publicDir: join(ROOT, 'public'),
    services: {
      version: '0.1.0',
      displayVersion: 'v0.1.0',
      buildDate: '2026-11-26',
      capabilities: ['health', 'bootstrap', 'subjects', 'records'],
      bootstrap: () => wb.bootstrap(),
      listSubjects: () => wb.listSubjects(),
      createSubject: (i) => wb.createSubject(i),
      deleteSubject: (k) => wb.deleteSubject(k),
      addRecord: (i) => wb.addRecord(i),
    },
  })

  try {
    const h = await callHandler(handler, { url: '/api/health' })
    assert.equal(h.status, 200)
    assert.equal(JSON.parse(h.body).ok, true)

    const b = await callHandler(handler, { url: '/api/bootstrap' })
    assert.equal(b.status, 200)
    const boot = JSON.parse(b.body)
    assert.equal(boot.profiles.length, 2)
    assert.equal(boot.METRIC_GROUPS.length, 9)

    assert.equal(resolveStatic(PUBLIC, '/../../package.json'), null)
    assert.equal(resolveStatic(PUBLIC, '/index.html\0.png'), null)
    assert.ok(resolveStatic(PUBLIC, '/index.html')?.endsWith('index.html'))
    assert.equal(checkDataDir('/Users/alice').ok, false)
    assert.equal(checkDataDir('/Users/alice/Documents/tgct-data').ok, true)
    assert.equal(injectTokens('a=__API_BASE__ v=__VERSION_DISPLAY__', { apiBase: '/api/tgct', displayVersion: 'v0.1.0' }), 'a=/api/tgct v=v0.1.0')

    const cr = await callHandler(handler, {
      url: '/api/subjects',
      method: 'POST',
      body: { name: '测试患者', ageYears: 30, tag: '右膝 L-TGCT' },
    })
    assert.equal(cr.status, 200)
    const created = JSON.parse(cr.body)
    assert.equal(created.ok, true)
  } finally {
    wb.close()
    rmSync(dir, { recursive: true, force: true })
  }
})
