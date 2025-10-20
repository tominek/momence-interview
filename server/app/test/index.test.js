const { test, beforeEach, afterEach } = require('node:test')
const assert = require('node:assert/strict')
const http = require('node:http')

let originalFetch

beforeEach(() => {
  originalFetch = global.fetch
})

afterEach(() => {
  global.fetch = originalFetch
})

function getApp() {
  const mod = require('../dist/src/app.js')
  return mod.default || mod.app || mod
}

function listen(app) {
  return new Promise((resolve) => {
    const server = app.listen(0, () => {
      const address = server.address()
      resolve({ server, port: address.port })
    })
  })
}

function httpGet(port, path) {
  return new Promise((resolve, reject) => {
    const req = http.request({ hostname: '127.0.0.1', port, path, method: 'GET' }, (res) => {
      let data = ''
      res.setEncoding('utf8')
      res.on('data', (chunk) => { data += chunk })
      res.on('end', () => resolve({ statusCode: res.statusCode, headers: res.headers, body: data }))
    })
    req.on('error', reject)
    req.end()
  })
}

test('GET /api/conversion-rates returns upstream text/plain and sets CORS header', async () => {
  global.fetch = async (_url) => new Response('Hello world', { status: 200, headers: { 'Content-Type': 'text/plain' } })
  const app = getApp()
  const { server, port } = await listen(app)
  try {
    const res = await httpGet(port, '/api/conversion-rates')
    assert.equal(res.statusCode, 200)
    assert.equal(res.headers['access-control-allow-origin'], '*')
    const ct = res.headers['content-type'] || ''
    assert.ok(ct.startsWith('text/plain'))
    assert.equal(res.body, 'Hello world')
  } finally {
    await new Promise((r) => server.close(r))
  }
})

test('GET /api/conversion-rates returns 502 JSON when upstream fetch throws', async () => {
  global.fetch = async () => { throw new Error('boom') }
  const app = getApp()
  const { server, port } = await listen(app)
  try {
    const res = await httpGet(port, '/api/conversion-rates')
    assert.equal(res.statusCode, 502)
    const ct = res.headers['content-type'] || ''
    assert.ok(ct.includes('application/json'))
    assert.deepEqual(JSON.parse(res.body), { error: 'Upstream fetch failed' })
  } finally {
    await new Promise((r) => server.close(r))
  }
})
