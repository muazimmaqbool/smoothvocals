import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createTimerSound, TIMER_BEEP_SECONDS } from './timerSound.js'

function setup() {
  const contexts = [], tones = []
  class Context {
    constructor() { this.state = 'suspended'; this.currentTime = 10; this.destination = {}; contexts.push(this) }
    async resume() { this.state = 'running' }
    async close() { this.state = 'closed' }
    createOscillator() { const tone = { frequency: { setValueAtTime() {} }, connect() {}, disconnect() { this.disconnected = true }, start(t) { this.started = t }, stop(t) { this.stopped = t } }; tones.push(tone); return tone }
    createGain() { return { gain: { setValueAtTime() {}, linearRampToValueAtTime() {} }, connect() {}, disconnect() {} } }
  }
  return { contexts, tones, sound: createTimerSound(Context) }
}
test('sound is only prepared on demand and plays for 2.5 seconds', async () => {
  const { sound, contexts, tones } = setup()
  assert.equal(contexts.length, 0); assert.equal(sound.play(), false)
  assert.equal(await sound.prepare(), true); assert.equal(contexts.length, 1)
  assert.equal(sound.play(), true)
  assert.equal(tones[0].stopped - tones[0].started, TIMER_BEEP_SECONDS)
  tones[0].onended(); assert.equal(tones[0].disconnected, true)
  sound.dispose(); assert.equal(contexts[0].state, 'closed')
})
test('reset/muting stops a tone, repeat playback cannot overlap, and dispose blocks late sounds', async () => {
  const { sound, tones } = setup(); await sound.prepare(); sound.play(); sound.play()
  assert.equal(tones[0].disconnected, true)
  sound.stop(); assert.equal(tones[1].disconnected, true)
  sound.dispose(); assert.equal(sound.play(), false); assert.equal(await sound.prepare(), false)
})
test('unsupported or blocked audio does not throw or affect the countdown', async () => {
  const unsupported = createTimerSound(null); assert.equal(await unsupported.prepare(), false); assert.equal(unsupported.play(), false)
  class Blocked { constructor() { throw new Error('audio unavailable') } }
  const blocked = createTimerSound(Blocked); assert.equal(await blocked.prepare(), false); assert.equal(blocked.play(), false)
})
