import assert from 'node:assert/strict'
import { test } from 'node:test'
import { webcrypto } from 'node:crypto'
import { createId } from './id.js'

test('uses native randomUUID with the correct crypto receiver when available', () => {
  const cryptoApi = { randomUUID() { assert.equal(this, cryptoApi); return 'native-id' } }
  assert.equal(createId(cryptoApi), 'native-id')
})

test('HTTP-compatible fallback creates a correctly formatted version 4 UUID', () => {
  const cryptoApi = { getRandomValues(bytes) { assert.equal(this, cryptoApi); bytes.fill(255); return bytes } }
  assert.equal(createId(cryptoApi), 'ffffffff-ffff-4fff-bfff-ffffffffffff')
})

test('fallback preserves random bytes and creates distinct IDs without randomUUID', () => {
  const httpCrypto = { getRandomValues: bytes => webcrypto.getRandomValues(bytes) }
  const ids = Array.from({ length: 1000 }, () => createId(httpCrypto))
  assert.equal(new Set(ids).size, ids.length)
  assert.ok(ids.every(id => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id)))
})

test('older environments without crypto still get distinct local record IDs', () => {
  const ids = Array.from({ length: 100 }, () => createId(null))
  assert.equal(new Set(ids).size, ids.length)
  assert.ok(ids.every(id => id.startsWith('local-')))
})
