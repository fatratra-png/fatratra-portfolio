import { useEffect, useRef } from 'react'

const COLORS = ['#7a5cff', '#9b85ff', '#7a5cff', '#f2f2f2', '#8a8a93']

type Petal = { x: number; y: number; r: number; vy: number; sway: number; phase: number; spin: number; angle: number; vx: number; color: string }

// Jacaranda petals drifting over the whole page; the pointer's movement blows them aside.
export default function Petals() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let w = 0
    let h = 0
    const dpr = Math.min(2, devicePixelRatio || 1)
    const resize = () => {
      w = innerWidth
      h = innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
    }
    resize()
    addEventListener('resize', resize)

    const count = w < 700 ? 22 : 46
    const make = (top: boolean): Petal => ({
      x: Math.random() * w,
      y: top ? -20 - Math.random() * h * 0.3 : Math.random() * h,
      r: 4 + Math.random() * 6,
      vy: 18 + Math.random() * 34,
      sway: 14 + Math.random() * 30,
      phase: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 2.4,
      angle: Math.random() * Math.PI,
      vx: 0,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    })
    const petals = Array.from({ length: count }, () => make(false))

    const wind = { x: 0, y: 0, vx: 0, vy: 0 }
    const onMove = (e: PointerEvent) => {
      wind.vx = e.clientX - wind.x
      wind.vy = e.clientY - wind.y
      wind.x = e.clientX
      wind.y = e.clientY
    }
    addEventListener('pointermove', onMove, { passive: true })

    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const t = now / 1000
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      for (const p of petals) {
        const dx = p.x - wind.x
        const dy = p.y - wind.y
        const d2 = dx * dx + dy * dy
        if (d2 < 140 * 140) {
          const f = 1 - Math.sqrt(d2) / 140
          p.vx += wind.vx * f * 0.9
          p.vy += Math.abs(wind.vy) * f * 0.2
        }
        p.vx *= 0.94
        p.vy += (26 - p.vy) * dt * 0.6
        p.x += (p.vx + Math.sin(t * 1.3 + p.phase) * p.sway) * dt
        p.y += p.vy * dt
        p.angle += (p.spin + p.vx * 0.01) * dt
        if (p.y > h + 20 || p.x < -40 || p.x > w + 40) Object.assign(p, make(true))
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.angle)
        ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(t * 2 + p.phase)))
        ctx.fillStyle = p.color
        ctx.globalAlpha = 0.85
        ctx.beginPath()
        ctx.ellipse(0, 0, p.r, p.r * 0.62, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
      wind.vx *= 0.8
      wind.vy *= 0.8
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    const onVisible = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', resize)
      removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  return <canvas ref={ref} className="petals" aria-hidden="true" />
}
