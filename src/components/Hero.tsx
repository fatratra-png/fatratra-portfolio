import { content } from '../content'

// The name runs edge to edge; each letter stretches as the pointer passes over it (useSiteMotion).
export default function Hero() {
  return (
    <section id="top" className="hero panel panel--dark">
      <p className="hero__role">{content.role}</p>
      <p className="hero__place">{content.location}</p>
      <h1 className="hero__name">
        <span className="sr-only">{content.name}</span>
        <span className="hero__letters" aria-hidden="true">
          {Array.from(content.shortName).map((ch, i) => (
            <span key={i} className="hero__letter">
              <span>{ch}</span>
            </span>
          ))}
        </span>
      </h1>
      <p className="hero__lede">{content.lede}</p>
      <a className="hero__scroll" href="#about" data-cursor="scroll">
        Scroll
        <span aria-hidden="true" />
      </a>
    </section>
  )
}
