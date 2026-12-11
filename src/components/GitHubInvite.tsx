import { useRef, type PointerEvent } from 'react'
import { content } from '../content'
import Magnetic from './Magnetic'
import RemixTitle from './RemixTitle'
import { GitHubIcon } from './icons'

const github = content.socials.find((s) => s.label === 'GitHub')!.url

// The vector take: the word sits in a selection box on a dotted canvas, and a drawing-tool arrow follows the pointer.
export default function GitHubInvite() {
  const ref = useRef<HTMLElement>(null)
  const raf = useRef(0)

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

  return (
    <section id="github" className="gh" ref={ref} onPointerMove={move}>
      <h2 className="gh__title">
        <span className="gh__kicker">There&apos;s more on</span>
        <RemixTitle as="span" take="vector" text="GitHub" className="gh__word" />
      </h2>
      <p className="gh__text">
        Hackathon builds, side projects and experiments I haven&apos;t written up yet. Have a look around, and star whatever you&apos;d use.
      </p>
      <Magnetic>
        <a className="btn btn--solid" href={github} target="_blank" rel="noopener noreferrer" data-cursor="open">
          <GitHubIcon className="icon icon--sm" />
          Open my GitHub
        </a>
      </Magnetic>

      <svg className="gh__seal" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path id="gh-seal-ring" d="M50 12 a38 38 0 1 1 -0.01 0" />
        </defs>
        <circle cx="50" cy="50" r="47" />
        <g className="gh__spin">
          <text fontSize="8.6" letterSpacing=".4">
            <textPath href="#gh-seal-ring" textLength="236" lengthAdjust="spacing">
              SIDE PROJECTS • HACKATHONS • EXPERIMENTS •
            </textPath>
          </text>
        </g>
        <circle cx="50" cy="50" r="5" className="gh__dot" />
      </svg>

      <span className="gh__cursor" aria-hidden="true">
        <svg viewBox="0 0 20 28">
          <path d="M2 2 L2 23 L7.6 17.6 L11.4 26 L15.4 24.2 L11.6 16 L19 16 Z" />
        </svg>
      </span>
    </section>
  )
}
