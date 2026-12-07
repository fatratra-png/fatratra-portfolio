import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

// A ring that trails the pointer and grows over anything interactive, naming the action (data-cursor).
export default function Cursor() {
  const [enabled] = useState(() => matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [label, setLabel] = useState<string | null>(null)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 })

  useEffect(() => {
    if (!enabled) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const over = (e: PointerEvent) => {
      const el = (e.target as Element).closest<HTMLElement>('a, button, [data-cursor]')
      setLabel(el ? (el.dataset.cursor ?? '') : null)
    }
    addEventListener('pointermove', move, { passive: true })
    addEventListener('pointerover', over, { passive: true })
    return () => {
      removeEventListener('pointermove', move)
      removeEventListener('pointerover', over)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  const active = label !== null
  return (
    <motion.div className="cursor" style={{ x: sx, y: sy }} aria-hidden="true">
      <motion.div
        className="cursor__ring"
        animate={{ scale: active ? (label ? 2.6 : 1.8) : 1 }}
        transition={{ type: 'spring', duration: 0.35, bounce: 0.2 }}
      >
        {label && <span>{label}</span>}
      </motion.div>
    </motion.div>
  )
}
