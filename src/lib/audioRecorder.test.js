import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createAudioRecorder, microphoneErrorMessage, recordingSupportMessage, selectAudioMimeType } from './audioRecorder.js'

function fakeTrack() {
  const track = new EventTarget()
  track.readyState = 'live'
  track.stopCount = 0
  track.stop = () => { track.stopCount++; track.readyState = 'ended' }
  return track
}
function setup(t, { empty = false, getUserMedia, Recorder: suppliedRecorder } = {}) {
  let time = 0
  const track = fakeTrack()
  const stream = { getTracks: () => [track] }
  const updates = [], errors = []
  let requests = 0
  class FakeRecorder extends EventTarget {
    static isTypeSupported(type) { return type === 'audio/ogg;codecs=opus' }
    constructor(source, options) { super(); this.stream = source; this.mimeType = options?.mimeType ?? 'audio/ogg'; this.state = 'inactive' }
    start() { this.state = 'recording' }
    stop() {
      this.state = 'inactive'
      const data = new Event('dataavailable')
      data.data = new Blob(empty ? [] : ['audio bytes'], { type: this.mimeType })
      this.dispatchEvent(data)
      this.dispatchEvent(new Event('stop'))
    }
  }
  const controller = createAudioRecorder({
    Recorder: suppliedRecorder ?? FakeRecorder,
    getUserMedia: getUserMedia ?? (async () => { requests++; return stream }),
    onChange: (state) => updates.push(state), onError: (message) => errors.push(message),
    now: () => time, wallNow: () => '2026-10-10T10:00:00.000Z',
  })
  t.after(() => controller.dispose())
  return { controller, track, stream, FakeRecorder, updates, errors, advance(ms) { time += ms }, requests: () => requests }
}

test('permission is requested only on record; overlapping recordings are rejected', async (t) => {
  const { controller, requests, advance } = setup(t)
  assert.equal(requests(), 0)
  const first = controller.record()
  assert.equal(await controller.record(), false)
  await first
  advance(1500)
  assert.equal(controller.snapshot().elapsedMs, 1500)
  assert.equal(requests(), 1)
  assert.equal(await controller.record(), false)
})

test('stop captures bytes and metadata, stops all microphone tracks, and prevents preview replacement', async (t) => {
  const { controller, track, advance } = setup(t)
  await controller.record(); advance(2500); controller.stop()
  const state = controller.snapshot()
  assert.equal(state.status, 'preview')
  assert.ok(state.preview.blob.size > 0)
  assert.equal(state.preview.blob.type, 'audio/ogg;codecs=opus')
  assert.equal(state.preview.durationSeconds, 2.5)
  assert.equal(state.preview.createdAt, '2026-10-10T10:00:00.000Z')
  assert.equal(track.readyState, 'ended')
  advance(10000)
  assert.equal(controller.snapshot().elapsedMs, 2500)
  assert.equal(controller.stop(), false)
  assert.equal(await controller.record(), false)
  controller.discard()
  assert.equal(controller.snapshot().status, 'idle')
  assert.equal(controller.snapshot().preview, null)
})

test('empty recordings cannot become saveable previews', async (t) => {
  const { controller, advance, errors, track } = setup(t, { empty: true })
  await controller.record(); advance(2000); controller.stop()
  assert.equal(controller.snapshot().status, 'idle')
  assert.equal(controller.snapshot().preview, null)
  assert.match(errors.at(-1), /No audio/)
  assert.equal(track.readyState, 'ended')
})

test('unmount during permission request stops a late stream without updating UI', async (t) => {
  let resolve
  const { controller, stream, track, updates } = setup(t, { getUserMedia: () => new Promise((done) => { resolve = done }) })
  const pending = controller.record()
  controller.dispose()
  const count = updates.length
  resolve(stream)
  await pending
  assert.equal(track.readyState, 'ended')
  assert.equal(updates.length, count)
})

test('cancelled permission requests release late streams and allow retry', async (t) => {
  let resolve
  const { controller, stream, track } = setup(t, { getUserMedia: () => new Promise((done) => { resolve = done }) })
  const pending = controller.record()
  controller.cancelRequest()
  assert.equal(controller.snapshot().status, 'idle')
  resolve(stream); await pending
  assert.equal(track.readyState, 'ended')
  assert.equal(controller.snapshot().preview, null)
})

test('disposing an active recorder stops tracks and suppresses late callbacks', async (t) => {
  const { controller, track, updates, advance } = setup(t)
  await controller.record(); advance(500)
  const count = updates.length
  controller.dispose()
  assert.equal(track.readyState, 'ended')
  assert.equal(updates.length, count)
})

test('denied and unavailable microphones produce useful messages and leave recorder idle', async (t) => {
  for (const name of ['NotAllowedError', 'NotFoundError', 'NotReadableError']) {
    const { controller, errors } = setup(t, { getUserMedia: async () => { throw { name } } })
    await controller.record()
    assert.equal(controller.snapshot().status, 'idle')
    assert.equal(errors.at(-1), microphoneErrorMessage({ name }))
  }
})

test('MIME negotiation can choose a non-WebM format or let the browser choose', () => {
  assert.equal(selectAudioMimeType({ isTypeSupported: type => type === 'audio/mp4' }), 'audio/mp4')
  assert.equal(selectAudioMimeType({ isTypeSupported: () => false }), '')
  assert.equal(selectAudioMimeType({}), '')
  assert.match(recordingSupportMessage({ isSecureContext: false }), /localhost or HTTPS/)
  assert.match(recordingSupportMessage({ isSecureContext: true, navigator: {} }), /does not support/)
})

test('constructor fallback uses the browser default and still stops tracks', async (t) => {
  class DefaultOnlyRecorder extends EventTarget {
    static isTypeSupported() { return true }
    constructor(stream, options) { super(); if (options) throw new Error('Unsupported option'); this.state = 'inactive'; this.mimeType = 'audio/mp4' }
    start() { this.state = 'recording' }
    stop() { this.state = 'inactive'; const event = new Event('dataavailable'); event.data = new Blob(['bytes']); this.dispatchEvent(event); this.dispatchEvent(new Event('stop')) }
  }
  const { controller, track, advance } = setup(t, { Recorder: DefaultOnlyRecorder })
  await controller.record(); advance(1000); controller.stop()
  assert.equal(controller.snapshot().preview.blob.type, 'audio/mp4')
  assert.equal(track.readyState, 'ended')
})
