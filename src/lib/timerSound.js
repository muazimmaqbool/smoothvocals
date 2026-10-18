export const TIMER_BEEP_SECONDS = 2.5

/** Sound is prepared by a user gesture; no permission, downloads, or microphone access. */
export function createTimerSound(AudioContext = globalThis.AudioContext ?? globalThis.webkitAudioContext) {
  let context = null
  let active = null
  let disposed = false
  function stop() {
    if (!active) return
    const { oscillator, gain } = active
    active = null
    oscillator.onended = null
    try { oscillator.stop() } catch { /* The tone may already have ended. */ }
    oscillator.disconnect(); gain.disconnect()
  }
  return {
    async prepare() {
      if (disposed || typeof AudioContext !== 'function') return false
      try {
        if (!context || context.state === 'closed') context = new AudioContext()
        if (context.state !== 'running') await context.resume()
        return !disposed && context.state === 'running'
      } catch { return false }
    },
    play() {
      if (disposed || !context || context.state !== 'running') return false
      stop()
      try {
        const oscillator = context.createOscillator()
        const gain = context.createGain()
        active = { oscillator, gain }
        const start = context.currentTime
        oscillator.type = 'sine'
        oscillator.frequency.setValueAtTime(660, start)
        gain.gain.setValueAtTime(0, start)
        gain.gain.linearRampToValueAtTime(0.12, start + 0.03)
        gain.gain.setValueAtTime(0.12, start + TIMER_BEEP_SECONDS - 0.15)
        gain.gain.linearRampToValueAtTime(0, start + TIMER_BEEP_SECONDS)
        oscillator.connect(gain); gain.connect(context.destination)
        oscillator.onended = () => {
          oscillator.disconnect(); gain.disconnect()
          if (active?.oscillator === oscillator) active = null
        }
        oscillator.start(start)
        oscillator.stop(start + TIMER_BEEP_SECONDS)
        return true
      } catch { stop(); return false }
    },
    stop,
    dispose() {
      disposed = true; stop()
      if (context && context.state !== 'closed') { try { void context.close().catch(() => {}) } catch { /* Browser already released audio. */ } }
    },
  }
}
