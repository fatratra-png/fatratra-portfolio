import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { content } from '../content'
import { play } from '../lib/sound'
import Magnetic from './Magnetic'
import { CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon } from './icons'

type CopyStatus = 'idle' | 'copied' | 'error'

export default function Contact() {
  const [status, setStatus] = useState<CopyStatus>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => window.clearTimeout(timer.current)
  }, [])

  const copyEmail = async () => {
    window.clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(content.email)
      setStatus('copied')
      play('success')
    } catch {
      setStatus('error')
    }
    timer.current = window.setTimeout(() => setStatus('idle'), 2500)
  }

  return (
    <section id="contact" className="contact panel panel--light">
      <h2 className="contact__title" aria-label="Let's talk">
        <span className="contact__line" aria-hidden="true">
          <span>Let&apos;s</span>
        </span>
        <span className="contact__line" aria-hidden="true">
          <span>talk.</span>
        </span>
      </h2>

      <div className="contact__foot">
        <p className="contact__intro">
          Tell me what you&apos;re building. The messier the idea, the better.
        </p>
        <div className="contact__mail">
          <a className="contact__email" href={`mailto:${content.email}`} data-cursor="write" onPointerEnter={scramble}>
            {content.email}
          </a>
          <Magnetic>
            <button
              type="button"
              className="contact__copy"
              onClick={copyEmail}
              data-sound="none"
              data-cursor="copy"
              aria-label="Copy email address"
            >
              {status === 'copied' ? <CheckIcon className="icon" /> : <CopyIcon className="icon" />}
            </button>
          </Magnetic>
          <span className="contact__status" role="status" aria-live="polite">
            {status === 'copied' && 'Copied'}
            {status === 'error' && 'Copy failed — select the address'}
          </span>
        </div>
        <div className="contact__socials">
          {content.socials.map((social) => (
            <Magnetic key={social.label}>
              <a className="btn" href={social.url} target="_blank" rel="noopener noreferrer">
                {social.label === 'GitHub' ? <GitHubIcon className="icon icon--sm" /> : <LinkedInIcon className="icon icon--sm" />}
                {social.label}
              </a>
            </Magnetic>
          ))}
        </div>
        <p className="contact__legal">© {new Date().getFullYear()} {content.name}</p>
      </div>
    </section>
  )
}

const GLYPHS = 'abcdefghijklmnopqrstuvwxyz@.'

// Letters shuffle and settle back into the address; text content is restored, so links and copy are unaffected.
function scramble(event: PointerEvent<HTMLAnchorElement>) {
  const el = event.currentTarget
  if (el.dataset.busy || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const final = content.email
  el.dataset.busy = '1'
  let frame = 0
  const timer = window.setInterval(() => {
    frame++
    el.textContent = Array.from(final, (ch, i) => (i < frame * 1.4 ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join('')
    if (frame * 1.4 >= final.length) {
      window.clearInterval(timer)
      el.textContent = final
      delete el.dataset.busy
    }
  }, 28)
}
