import { content } from '../content'
import RemixTitle from './RemixTitle'

// A ransom-note hello, then one statement whose words light up as you scroll through it (useSiteMotion).
export default function About() {
  const words = content.about.join(' ').split(/\s+/)
  return (
    <section id="about" className="about">
      <div className="about__pin">
        <RemixTitle as="h2" take="cutout" text="Hello!" seed={4} className="about__hello" />
        <p className="about__text">
          {words.map((word, i) => (
            <span key={i} className="about__word">
              {word}{' '}
            </span>
          ))}
        </p>
        <p className="about__sign" aria-hidden="true">
          — {content.shortName}
        </p>
      </div>
    </section>
  )
}
