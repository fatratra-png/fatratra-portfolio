import type { CSSProperties, PointerEvent, ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { content } from '../content'
import Magnetic from './Magnetic'
import RemixTitle, { type Take } from './RemixTitle'
import { ArrowUpRightIcon } from './icons'

// Every project is remixed like one of the preloader's takes: its colours and the way its name is set.
// bg: field, fg: body text, title: the name's ink, ac: tape and the main button.
const TAKES: { take: Take; bg: string; fg: string; title: string; ac: string }[] = [
  { take: 'felt', bg: '#15135c', fg: '#ffffff', title: '#ffffff', ac: '#ff8a1e' },
  { take: 'script', bg: '#3c80ee', fg: '#141414', title: '#141414', ac: '#f3f3f1' },
  { take: 'stretch', bg: '#7b4bd6', fg: '#ffffff', title: '#111014', ac: '#ffd23f' },
  { take: 'vector', bg: '#2d2b7d', fg: '#ffffff', title: '#d8f03c', ac: '#d8f03c' },
  { take: 'sticker', bg: '#161514', fg: '#f4f0e6', title: '#f4f0e6', ac: '#e5432f' },
  { take: 'bubble', bg: '#19191b', fg: '#ffffff', title: '#ffffff', ac: '#ff7fdc' },
  { take: 'cutout', bg: '#0d0d0d', fg: '#f5f3ee', title: '#0d0d0d', ac: '#f5f3ee' },
]

// Each project is a full screen. On wide screens they slide sideways while the section is pinned.
export default function Projects() {
  const total = content.projects.length
  return (
    <section id="work" className="work">
      <h2 className="sr-only">Selected work</h2>
      <div className="work__pin">
        <div className="work__track">
          {content.projects.map((project, i) => {
            const t = TAKES[i % TAKES.length]
            return (
            <article
              key={project.id}
              className="project"
              style={{ '--bg': t.bg, '--fg': t.fg, '--title': t.title, '--ac': t.ac, '--tilt': (i % 2 ? 3 : -3) + 'deg' } as CSSProperties}
              aria-labelledby={`project-${project.id}`}
            >
              <div className="project__copy">
                <RemixTitle take={t.take} text={project.title} seed={project.id} id={`project-${project.id}`} className="project__title" />
                <p className="project__desc">{project.description}</p>
                <ul className="project__tags" aria-label="Built with">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="project__links">
                  {project.liveUrl && (
                    <Magnetic>
                      <a
                        className="btn btn--solid"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="visit"
                        aria-label={`${project.liveLabel ?? 'Visit the live site'} — ${project.title}`}
                      >
                        {project.liveLabel ?? 'Visit site'}
                        <ArrowUpRightIcon className="icon icon--sm" />
                      </a>
                    </Magnetic>
                  )}
                  <Magnetic>
                    <a
                      className="btn"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="code"
                      aria-label={`View the code for ${project.title}`}
                    >
                      View code
                      <ArrowUpRightIcon className="icon icon--sm" />
                    </a>
                  </Magnetic>
                </div>
              </div>
              <Tilt>
                {project.logo ? (
                  <img
                    src={project.logo}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none'
                    }}
                  />
                ) : (
                  <HavenMock />
                )}
              </Tilt>
              <p className="project__index" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
                <span>/{String(total).padStart(2, '0')}</span>
              </p>
            </article>
            )
          })}
        </div>
        <div className="work__progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  )
}

// The screenshot leans toward the pointer, like a card held in the hand.
function Tilt({ children }: { children: ReactNode }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 180, damping: 18 })
  const sry = useSpring(ry, { stiffness: 180, damping: 18 })
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 16)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 16)
  }
  return (
    <div className="project__stage">
      <motion.div
        className="project__shot"
        style={{ rotateX: srx, rotateY: sry }}
        onPointerMove={move}
        onPointerLeave={() => {
          rx.set(0)
          ry.set(0)
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}

function HavenMock() {
  return (
    <div className="api-cover" aria-hidden="true">
      <div className="api-cover__head">
        <span className="api-cover__name">haven-api</span>
        <span className="api-cover__meta">
          <span className="api-cover__dot" />
          OAS 3.0 / v1
        </span>
      </div>

      <ul className="api-cover__routes">
        <li>
          <span className="api-cover__method">GET</span>
          <code>/api/quotes/today</code>
          <span className="api-cover__code-status">200</span>
        </li>
        <li>
          <span className="api-cover__method">GET</span>
          <code>/api/journal</code>
          <span className="api-cover__code-status">200</span>
        </li>
        <li>
          <span className="api-cover__method api-cover__method--post">POST</span>
          <code>/api/journal</code>
          <span className="api-cover__code-status">201</span>
        </li>
      </ul>

      <div className="api-cover__response">
        <span className="api-cover__response-label">Response / today</span>
        <pre className="api-cover__code">
          <code>
            {'{\n  '}
            <span className="api-cover__key">&quot;quote&quot;</span>
            {': '}
            <span className="api-cover__string">
              &quot;Rest is part of the work.&quot;
            </span>
            {',\n  '}
            <span className="api-cover__key">&quot;mood&quot;</span>
            {': '}
            <span className="api-cover__string">&quot;calm&quot;</span>
            {'\n}'}
          </code>
        </pre>
      </div>
    </div>
  )
}
