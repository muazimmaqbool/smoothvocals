import assert from 'node:assert/strict'
import { test } from 'node:test'
import { cameraErrorMessage, cameraSupportMessage, createCameraMirror } from './cameraMirror.js'

function fakeStream() {
  const track = new EventTarget()
  track.readyState = 'live'
  track.stop = () => { track.readyState = 'ended' }
  return { track, getTracks: () => [track], getVideoTracks: () => [track] }
}
function setup(t, getUserMedia) {
  const updates = [], errors = []
  const camera = createCameraMirror({ getUserMedia, onChange: state => updates.push(state), onError: error => errors.push(error) })
  t.after(() => camera.dispose())
  return { camera, updates, errors }
}

test('camera requests happen only on open, prefer front video, exclude audio, and reject duplicates', async t => {
  let resolve, requests = 0
  const stream = fakeStream()
  const { camera } = setup(t, constraints => {
    requests++
    assert.deepEqual(constraints, { video: { facingMode: { ideal: 'user' } }, audio: false })
    return new Promise(done => { resolve = done })
  })
  assert.equal(requests, 0)
  const pending = camera.open()
  assert.equal(camera.snapshot().status, 'opening')
  assert.equal(await camera.open(), false)
  resolve(stream)
  assert.equal(await pending, true)
  assert.equal(camera.snapshot().stream, stream)
  assert.equal(await camera.open(), false)
  assert.equal(requests, 1)
  camera.close()
  assert.equal(stream.track.readyState, 'ended')
  assert.equal(camera.snapshot().stream, null)
})

test('closing a pending request stops a late stream and prevents another overlapping prompt', async t => {
  let resolve
  const late = fakeStream(), next = fakeStream()
  let requests = 0
  const { camera } = setup(t, () => ++requests === 1 ? new Promise(done => { resolve = done }) : Promise.resolve(next))
  const pending = camera.open()
  camera.close()
  assert.equal(camera.snapshot().status, 'closed')
  assert.equal(camera.snapshot().pending, true)
  assert.equal(await camera.open(), false)
  resolve(late)
  assert.equal(await pending, false)
  assert.equal(late.track.readyState, 'ended')
  assert.equal(camera.snapshot().stream, null)
  assert.equal(camera.snapshot().pending, false)
  assert.equal(await camera.open(), true)
  assert.equal(camera.snapshot().stream, next)
})

test('unmount during permission request releases a late stream without publishing updates', async t => {
  let resolve
  const stream = fakeStream()
  const { camera, updates } = setup(t, () => new Promise(done => { resolve = done }))
  const pending = camera.open()
  camera.dispose()
  const count = updates.length
  resolve(stream)
  await pending
  assert.equal(stream.track.readyState, 'ended')
  assert.equal(updates.length, count)
})

test('unmount stops active tracks and removes ended listeners', async t => {
  const stream = fakeStream()
  const { camera, updates, errors } = setup(t, async () => stream)
  await camera.open()
  camera.dispose()
  const count = updates.length, errorCount = errors.length
  stream.track.dispatchEvent(new Event('ended'))
  assert.equal(stream.track.readyState, 'ended')
  assert.equal(updates.length, count)
  assert.equal(errors.length, errorCount)
})

test('denied, missing, busy and unsupported cameras produce useful errors and allow retry', async t => {
  for (const [name, message] of [['NotAllowedError', /permission was denied/], ['NotFoundError', /No camera/], ['NotReadableError', /in use/], ['NotSupportedError', /supported live preview/]]) {
    let failed = false
    const stream = fakeStream()
    const { camera, errors } = setup(t, async () => { if (!failed) { failed = true; throw Object.assign(new Error(), { name }) } return stream })
    assert.equal(await camera.open(), false)
    assert.match(errors.at(-1), message)
    assert.equal(camera.snapshot().pending, false)
    assert.equal(camera.snapshot().status, 'closed')
    assert.equal(await camera.open(), true)
  }
  assert.match(cameraSupportMessage({ isSecureContext: false }), /HTTPS or localhost/)
  assert.match(cameraSupportMessage({ isSecureContext: true }), /does not support/)
  assert.equal(cameraSupportMessage({ isSecureContext: true, navigator: { mediaDevices: { getUserMedia() {} } } }), '')
  assert.match(cameraErrorMessage({ name: 'AbortError' }), /interrupted/)
})

test('disconnection and preview failure stop tracks and clear the live stream', async t => {
  const stream = fakeStream()
  const { camera, errors } = setup(t, async () => stream)
  await camera.open()
  stream.track.dispatchEvent(new Event('ended'))
  assert.equal(camera.snapshot().status, 'closed')
  assert.equal(stream.track.readyState, 'ended')
  assert.match(errors.at(-1), /disconnected/)
  const second = fakeStream()
  const other = setup(t, async () => second)
  await other.camera.open()
  other.camera.previewFailed()
  assert.equal(second.track.readyState, 'ended')
  assert.equal(other.camera.snapshot().stream, null)
  assert.match(other.errors.at(-1), /could not be played/)
})

test('a denied response after closing does not overwrite the closed state with an error', async t => {
  let reject
  const { camera, errors } = setup(t, () => new Promise((_, fail) => { reject = fail }))
  const pending = camera.open()
  camera.close()
  reject(Object.assign(new Error(), { name: 'NotAllowedError' }))
  await pending
  assert.equal(camera.snapshot().status, 'closed')
  assert.equal(camera.snapshot().pending, false)
  assert.ok(errors.every(error => !error))
})
