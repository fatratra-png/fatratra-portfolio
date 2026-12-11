import { content } from '../content'
import { useActiveSection } from '../hooks/useActiveSection'
import SoundToggle from './SoundToggle'

const links = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
]

// 'top' is watched too, so no link stays lit once you're back on the hero.
const sectionIds = ['top', ...links.map((link) => link.id)]

// Blend mode "difference" keeps the bar legible over every colour field.
export default function Navbar() {
  const active = useActiveSection(sectionIds)

  return (
    <header className="nav">
      <a className="nav__mark" href="#top" aria-label={`${content.shortName} — back to top`}>
        {content.shortName}.
      </a>
      <nav className="nav__links" aria-label="Primary">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`nav__link${active === link.id ? ' is-active' : ''}`}
            aria-current={active === link.id ? 'true' : undefined}
            data-sound="tab"
          >
            {link.label}
          </a>
        ))}
      </nav>
      <SoundToggle />
    </header>
  )
}
