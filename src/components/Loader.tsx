import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { content } from '../content'
import { play, startMusic } from '../lib/sound'
import Magnetic from './Magnetic'

const COLUMNS = 6
const MIN_MS = 2400
const EASE = [0.77, 0, 0.175, 1] as const
const STEPS: [number, string][] = [
  [0, 'Waking the servers'],
  [30, 'Shaking the jacarandas'],
  [60, 'Tuning the lo-fi'],
  [90, 'Almost there'],
  [100, 'Ready when you are'],
]

// The name is the progress bar: an outline that fills from the ground up.
// The press is the user gesture browsers require before any audio can play.
export default function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0)
  const reduced = useReducedMotion()
  const ready = pct >= 100
  const status = [...STEPS].reverse().find(([at]) => pct >= at)![1]

  useEffect(() => {
    const start = performance.now()
    let raf = 0
    const tick = () => {
      const t = Math.min(1, (performance.now() - start) / MIN_MS)
      // Hold at 99 until fonts and images are in.
      const done = document.readyState === 'complete' && document.fonts.status === 'loaded'
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
      setPct(Math.min(done ? 100 : 99, Math.round(eased * 100)))
      if (!(t >= 1 && done)) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const enter = () => {
    startMusic()
    play('start')
    onDone()
  }

  return (
    <motion.div className="loader" role="dialog" aria-modal="true" aria-label="Loading" exit={{ pointerEvents: 'none', transition: { duration: 1.3 } }}>
      {Array.from({ length: COLUMNS }, (_, i) => (
        <motion.span
          key={i}
          className="loader__col"
          style={{ left: `${(i / COLUMNS) * 100}%` }}
          exit={reduced ? { opacity: 0 } : { y: '-100%', transition: { duration: 0.8, ease: EASE, delay: 0.15 + i * 0.06 } }}
        />
      ))}

      <motion.div className="loader__inner" exit={{ opacity: 0, transition: { duration: 0.25 } }}>
        <div className="loader__top">
          <p className="loader__mark">{content.shortName}.</p>
          <p className="loader__role">
            {content.role}
            <br />
            {content.location}
          </p>
        </div>

        <motion.div
          className="loader__word"
          aria-hidden="true"
          initial={reduced ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="loader__outline">{content.shortName}</span>
          <span className="loader__fill" style={{ clipPath: `inset(${100 - pct}% 0 0 0)` }}>
            {content.shortName}
          </span>
        </motion.div>

        <div className="loader__bottom">
          <p className="loader__pct" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Loading">
            {String(pct).padStart(3, '0')}
          </p>
          <div className="loader__status" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={status}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
              >
                {status}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="loader__action">
            {ready && (
              <Magnetic strength={0.4}>
                <motion.button
                  type="button"
                  className="loader__enter"
                  data-sound="none"
                  data-cursor="enter"
                  onClick={enter}
                  autoFocus
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', duration: 0.5, bounce: 0.3 }}
                  whileTap={{ scale: 0.94 }}
                >
                  <span>Enter</span>
                  <small>sound on</small>
                </motion.button>
              </Magnetic>
            )}
          </div>
        </div>
        <span className="loader__bar" style={{ transform: `scaleX(${pct / 100})` }} aria-hidden="true" />
      </motion.div>
    </motion.div>
  )
}
