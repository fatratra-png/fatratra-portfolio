// Every sound on the site is synthesised with Web Audio: a generative lo-fi loop and
// 8-bit click blips. No audio files to load, nothing to license.
const KEY = 'sound'
let ctx: AudioContext | null = null
let master: GainNode | null = null
let muted = localStorage.getItem(KEY) === 'off'
const MUSIC_VOLUME = 0.22

export const isMuted = () => muted

function audio() {
  if (typeof AudioContext === 'undefined') return null
  ctx ??= new AudioContext()
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

export function setMuted(value: boolean) {
  muted = value
  localStorage.setItem(KEY, value ? 'off' : 'on')
  if (ctx && master) master.gain.setTargetAtTime(value ? 0 : MUSIC_VOLUME, ctx.currentTime, 0.3)
  if (!value) startMusic()
}

// ---- click sounds ---------------------------------------------------------

type Note = { from: number; to: number; ms: number; wave: OscillatorType; gain: number; delay?: number }

const SOUNDS: Record<'click' | 'tab' | 'success' | 'toggle' | 'start', Note[]> = {
  click: [{ from: 660, to: 330, ms: 70, wave: 'square', gain: 0.05 }],
  tab: [{ from: 990, to: 740, ms: 55, wave: 'triangle', gain: 0.12 }],
  success: [
    { from: 660, to: 660, ms: 80, wave: 'square', gain: 0.045 },
    { from: 990, to: 990, ms: 120, wave: 'square', gain: 0.045, delay: 80 },
  ],
  toggle: [{ from: 440, to: 880, ms: 90, wave: 'triangle', gain: 0.12 }],
  start: [
    { from: 523, to: 523, ms: 90, wave: 'square', gain: 0.05 },
    { from: 659, to: 659, ms: 90, wave: 'square', gain: 0.05, delay: 90 },
    { from: 784, to: 784, ms: 90, wave: 'square', gain: 0.05, delay: 180 },
    { from: 1047, to: 1047, ms: 220, wave: 'square', gain: 0.05, delay: 270 },
  ],
}

export function play(name: keyof typeof SOUNDS) {
  const c = muted ? null : audio()
  if (!c) return
  for (const n of SOUNDS[name]) {
    const t = c.currentTime + (n.delay ?? 0) / 1000
    const end = t + n.ms / 1000
    const osc = c.createOscillator()
    const amp = c.createGain()
    osc.type = n.wave
    osc.frequency.setValueAtTime(n.from, t)
    osc.frequency.exponentialRampToValueAtTime(n.to, end)
    amp.gain.setValueAtTime(n.gain, t)
    amp.gain.exponentialRampToValueAtTime(0.0001, end)
    osc.connect(amp).connect(c.destination)
    osc.start(t)
    osc.stop(end)
  }
}

// ---- lo-fi loop -------------------------------------------------------------

const BPM = 72
const EIGHTH = 60 / BPM / 2
const SWING = EIGHTH * 0.16
// Fmaj7 → Em7 → Dm7 → Cmaj7, one bar each.
const CHORDS = [
  [53, 57, 60, 64],
  [52, 55, 59, 62],
  [50, 53, 57, 60],
  [48, 52, 55, 59],
]
const MELODY = [72, 74, 76, 79, 81, 84]
const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

let noise: AudioBuffer | null = null
let started = false

function noiseBuffer(c: AudioContext) {
  noise ??= (() => {
    const b = c.createBuffer(1, c.sampleRate * 2, c.sampleRate)
    const d = b.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    return b
  })()
  return noise
}

function tone(c: AudioContext, out: AudioNode, freq: number, t: number, len: number, gain: number, wave: OscillatorType, detune = 0) {
  const osc = c.createOscillator()
  const amp = c.createGain()
  osc.type = wave
  osc.frequency.value = freq
  osc.detune.value = detune
  amp.gain.setValueAtTime(0.0001, t)
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.03)
  amp.gain.exponentialRampToValueAtTime(0.0001, t + len)
  osc.connect(amp).connect(out)
  osc.start(t)
  osc.stop(t + len + 0.05)
}

function hit(c: AudioContext, out: AudioNode, t: number, type: BiquadFilterType, freq: number, gain: number, len: number) {
  const src = c.createBufferSource()
  src.buffer = noiseBuffer(c)
  const f = c.createBiquadFilter()
  f.type = type
  f.frequency.value = freq
  const amp = c.createGain()
  amp.gain.setValueAtTime(gain, t)
  amp.gain.exponentialRampToValueAtTime(0.0001, t + len)
  src.connect(f).connect(amp).connect(out)
  src.start(t, Math.random())
  src.stop(t + len)
}

function kick(c: AudioContext, out: AudioNode, t: number) {
  const osc = c.createOscillator()
  const amp = c.createGain()
  osc.frequency.setValueAtTime(110, t)
  osc.frequency.exponentialRampToValueAtTime(42, t + 0.14)
  amp.gain.setValueAtTime(0.8, t)
  amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.32)
  osc.connect(amp).connect(out)
  osc.start(t)
  osc.stop(t + 0.35)
}

/** Starts the loop once; safe to call from every user gesture. */
export function startMusic() {
  if (started || muted) return
  const c = audio()
  if (!c) return
  started = true

  master = c.createGain()
  master.gain.setValueAtTime(0.0001, c.currentTime)
  master.gain.exponentialRampToValueAtTime(MUSIC_VOLUME, c.currentTime + 2.5)
  // Everything goes through a dull low-pass: that muffled tape sound is most of "lo-fi".
  const warm = c.createBiquadFilter()
  warm.type = 'lowpass'
  warm.frequency.value = 1600
  master.connect(warm).connect(c.destination)

  // Vinyl crackle: sparse clicks over a faint hiss, looped.
  const crackle = c.createBuffer(1, c.sampleRate * 3, c.sampleRate)
  const d = crackle.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.015 + (Math.random() < 0.0004 ? Math.random() * 0.6 : 0)
  const vinyl = c.createBufferSource()
  vinyl.buffer = crackle
  vinyl.loop = true
  const vinylGain = c.createGain()
  vinylGain.gain.value = 0.5
  vinyl.connect(vinylGain).connect(master)
  vinyl.start()

  let step = 0
  let next = c.currentTime + 0.1
  const schedule = () => {
    while (next < c.currentTime + 0.4) {
      const t = next + (step % 2 ? SWING : 0)
      const beat = step % 8
      const chord = CHORDS[Math.floor(step / 8) % CHORDS.length]
      if (beat === 0) {
        chord.forEach((n, i) => {
          tone(c, master!, hz(n), t + i * 0.012, EIGHTH * 7.5, 0.05, 'triangle', -6)
          tone(c, master!, hz(n), t + i * 0.012, EIGHTH * 7.5, 0.04, 'sine', 7)
        })
      }
      if (beat === 0 || beat === 5) tone(c, master!, hz(chord[0] - 12), t, EIGHTH * 2.5, 0.16, 'sine')
      if (beat === 0 || beat === 5) kick(c, master!, t)
      if (beat === 2 || beat === 6) hit(c, master!, t, 'bandpass', 1800, 0.22, 0.18)
      hit(c, master!, t, 'highpass', 7000, beat % 2 ? 0.03 : 0.05, 0.05)
      if (Math.random() < 0.28) tone(c, master!, hz(MELODY[Math.floor(Math.random() * MELODY.length)]), t, EIGHTH * 2, 0.035, 'sine')
      next += EIGHTH
      step++
    }
  }
  schedule()
  window.setInterval(schedule, 120)
  // Background tabs throttle timers; pause rather than stutter.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) void c.suspend()
    else {
      void c.resume()
      next = Math.max(next, c.currentTime + 0.1)
    }
  })
}
