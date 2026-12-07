import type { PointerEvent, ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { content } from '../content'
import Magnetic from './Magnetic'
import { ArrowUpRightIcon } from './icons'

const COLORS = ['dark', 'carbon']

// Each project is a full screen. On wide screens they slide sideways while the section is pinned.
export default function Projects() {
  const total = content.projects.length
  return (
    <section id="work" className="work">
      <h2 className="sr-only">Selected work</h2>
      <div className="work__pin">
        <div className="work__track">
          {content.projects.map((project, i) => (
            <article
              key={project.id}
              className={`project panel panel--${COLORS[i % COLORS.length]}`}
              aria-labelledby={`project-${project.id}`}
            >
              <div className="project__copy">
                <h3 className="project__title" id={`project-${project.id}`}>
                  {project.title}
                </h3>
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
          ))}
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
