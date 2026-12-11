import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { content } from '../content'
import { DROPS, Sticker } from './Preloader'

type Vars = CSSProperties & Record<`--${string}`, string | number>

// Where the stickers sit around the name: position, width, tilt and parallax depth.
const PLACED: { kind: string; x: string; y: string; w: string; r: number; dp: number }[] = [
  { kind: 'mug', x: '5%', y: '17%', w: 'clamp(72px, 11vw, 170px)', r: -10, dp: 14 },
  { kind: 'star', x: '33%', y: '9%', w: 'clamp(56px, 7vw, 110px)', r: -12, dp: -8 },
  { kind: 'hi', x: '76%', y: '13%', w: 'clamp(68px, 9vw, 140px)', r: 8, dp: -12 },
  { kind: 'bolt', x: '89%', y: '52%', w: 'clamp(48px, 6vw, 96px)', r: 14, dp: 10 },
  { kind: 'heart', x: '58%', y: '68%', w: 'clamp(50px, 6.5vw, 100px)', r: 12, dp: 8 },
  { kind: 'frog', x: '9%', y: '64%', w: 'clamp(70px, 10vw, 150px)', r: -6, dp: -16 },
]
const SLAPS = ['smile', 'heart', 'bolt', 'flower', 'star', 'hi', 'frog', 'waffle']
const MAX_SLAPS = 12

// The name, set like the preloader's sticker take, with stickers you can keep slapping down.
export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const raf = useRef(0)
  const [drops, setDrops] = useState<{ id: number; x: number; y: number; kind: string; rot: number }[]>([])

  const move = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse' || raf.current) return
    const b = el.getBoundingClientRect()
    const x = ((e.clientX - b.left) / b.width) * 2 - 1
    const y = ((e.clientY - b.top) / b.height) * 2 - 1
    raf.current = requestAnimationFrame(() => {
      raf.current = 0
      el.style.setProperty('--px', x.toFixed(3))
      el.style.setProperty('--py', y.toFixed(3))
    })
  }

  const slap = (e: PointerEvent<HTMLElement>) => {
    if ((e.target as Element).closest('a, button')) return
    const b = e.currentTarget.getBoundingClientRect()
    setDrops((d) => {
      const id = (d.length ? d[d.length - 1].id : 0) + 1
      const drop = {
        id,
        x: ((e.clientX - b.left) / b.width) * 100,
        y: ((e.clientY - b.top) / b.height) * 100,
        kind: SLAPS[(id - 1) % SLAPS.length],
        rot: Math.round(Math.random() * 36 - 18),
      }
      return [...d, drop].slice(-MAX_SLAPS)
    })
  }

  return (
    <section id="top" className="hero" ref={ref} onPointerMove={move} onPointerDown={slap} data-cursor="stick">
      <p className="hero__role">{content.role}</p>
      <p className="hero__place">{content.location}</p>

      <h1 className="hero__name">
        <span className="sr-only">{content.name}</span>
        <svg className="hero__arc" viewBox="0 0 200 40" aria-hidden="true">
          <path d="M8 30 C60 6 140 4 192 22" />
        </svg>
        <span className="hero__letters" aria-hidden="true">
          {Array.from(content.shortName).map((ch, i) => (
            <span key={i} className="hero__letter">
              <span>{ch}</span>
            </span>
          ))}
        </span>
        <span className="hero__note hero__pop" aria-hidden="true">
          backend &amp; mobile, from Tana
        </span>
      </h1>

      {PLACED.map((s) => (
        <span
          key={s.kind}
          className="hero__stk hero__pop"
          style={{ left: s.x, top: s.y, '--w': s.w, '--dp': s.dp } as Vars}
          aria-hidden="true"
        >
          <span className="hero__par">
            <Sticker art={DROPS[s.kind]} style={{ width: '100%', rotate: s.r + 'deg' }} />
          </span>
        </span>
      ))}

      {drops.map((d) => (
        <span key={d.id} className="hero__drop" style={{ left: d.x + '%', top: d.y + '%', rotate: d.rot + 'deg' }} aria-hidden="true">
          <Sticker art={DROPS[d.kind]} style={{ width: '100%' }} />
        </span>
      ))}

      <p className="hero__lede hero__pop">{content.lede}</p>
      <p className="hero__hint hero__pop" data-off={drops.length > 0} aria-hidden="true">
        Click anywhere to stick something
      </p>
      <a className="hero__scroll hero__pop" href="#about" data-cursor="scroll">
        Scroll
        <span aria-hidden="true" />
      </a>
    </section>
  )
}
