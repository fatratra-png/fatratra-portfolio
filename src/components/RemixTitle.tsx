import type { CSSProperties } from 'react'
import { rtpJag, rtpRand, rtpShade } from './Preloader'

export type Take = 'felt' | 'script' | 'stretch' | 'vector' | 'sticker' | 'bubble' | 'cutout'

const FELT = ['#2f6bff', '#ff8a1e', '#ff4fa8', '#ffcf2e', '#8e4dff']
const BUBBLE = ['#ff7fdc', '#3d4dff', '#ffd43b', '#b98bff']
const CUT_FONTS = ['var(--rtp-cond)', 'var(--rtp-heavy)', 'var(--rtp-fat)', 'var(--rtp-serif)', 'var(--rtp-round)']

type Vars = CSSProperties & Record<`--${string}`, string | number>

// One word set the way one of the preloader's takes sets it. Letters are .rt-ch so motion can stagger them;
// the real text stays readable to screen readers through the sr-only copy.
export default function RemixTitle({
  text,
  take,
  seed = 1,
  as: Tag = 'h3',
  id,
  className = '',
}: {
  text: string
  take: Take
  seed?: number
  as?: 'h2' | 'h3' | 'span'
  id?: string
  className?: string
}) {
  const r = rtpRand(seed * 31 + text.length)
  const letters = Array.from(take === 'script' ? text : text.toUpperCase())

  const style = (k: number): Vars => {
    const tilt = (r() * 8 - 4).toFixed(1) + 'deg'
    if (take === 'felt') {
      const c = FELT[k % FELT.length]
      return { '--c': c, '--sh': rtpShade(c, 0.45), '--rz': tilt }
    }
    if (take === 'bubble') {
      const c = BUBBLE[k % BUBBLE.length]
      const sh = rtpShade(c, 0.42)
      const depth = Array.from({ length: 6 }, (_, d) => `${(d + 1) * 0.012}em ${(d + 1) * 0.014}em 0 ${sh}`).join(', ')
      return { '--c': c, '--ts': depth, '--rz': (r() * 12 - 6).toFixed(1) + 'deg' }
    }
    if (take === 'stretch') return { '--sy': (1.05 + r() * 0.8).toFixed(2), '--rz': (r() * 4 - 2).toFixed(1) + 'deg' }
    if (take === 'cutout') {
      return {
        '--clip': rtpJag(seed * 13 + k + 1, 6),
        '--rz': (r() * 9 - 4.5).toFixed(1) + 'deg',
        '--ty': (r() * 0.14 - 0.07).toFixed(2) + 'em',
        fontFamily: CUT_FONTS[Math.floor(r() * CUT_FONTS.length)],
        fontSize: (0.86 + r() * 0.3).toFixed(2) + 'em',
        // Every few scraps are cut from black paper instead of white.
        ...(k % 4 === 2 || r() < 0.1 ? { '--cut-bg': '#111', '--cut-fg': '#f5f3ee', boxShadow: 'inset 0 0 0 .05em #f5f3ee' } : {}),
      }
    }
    return {}
  }

  return (
    <Tag className={`rt rt--${take} ${className}`} id={id} style={{ '--len': Math.max(4, letters.length) } as Vars}>
      <span className="sr-only">{text}</span>
      <span className="rt__word" aria-hidden="true">
        {take === 'sticker' && (
          <svg className="rt__arc" viewBox="0 0 200 40">
            <path d="M8 30 C60 6 140 4 192 22" fill="none" strokeWidth="7" strokeLinecap="round" />
          </svg>
        )}
        {letters.map((ch, k) =>
          ch === ' ' ? (
            <span key={k} className="rt-sp">
              {' '}
            </span>
          ) : (
            <span key={k} className="rt-ch">
              <span className="rt-in" style={style(k)}>
                {ch}
              </span>
            </span>
          ),
        )}
        {take === 'vector' && (
          <span className="rt__bbox">
            <i />
            <i />
            <i />
            <i />
          </span>
        )}
      </span>
    </Tag>
  )
}
