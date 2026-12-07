import { content } from '../content'

// One statement, set huge; words light up one by one as you scroll through it (useSiteMotion).
export default function About() {
  const words = content.about.join(' ').split(/\s+/)
  return (
    <section id="about" className="about panel panel--light">
      <div className="about__pin">
        <h2 className="sr-only">About</h2>
        <p className="about__text">
          {words.map((word, i) => (
            <span key={i} className="about__word">
              {word}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
