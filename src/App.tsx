import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Preloader from './components/Preloader'
import GitHubInvite from './components/GitHubInvite'
import Cursor from './components/Cursor'
import { play, startMusic } from './lib/sound'
import { useSiteMotion } from './hooks/useSiteMotion'
import { content } from './content'

// One listener for every link and button; elements can pick a sound with data-sound.
function useClickSounds() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const el = (event.target as Element | null)?.closest<HTMLElement>('a, button')
      if (!el || el.dataset.sound === 'none') return
      play(el.dataset.sound === 'tab' ? 'tab' : 'click')
    }
    // Browsers only let audio start from a gesture: the first click anywhere, sticker slaps included.
    const onFirst = () => startMusic()
    document.addEventListener('click', onClick)
    document.addEventListener('pointerdown', onFirst, { once: true })
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('pointerdown', onFirst)
    }
  }, [])
}

export default function App() {
  const [entered, setEntered] = useState(false)
  useClickSounds()
  useSiteMotion(entered)

  useEffect(() => {
    if (entered) return
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [entered])

  return (
    <>
      {!entered && (
        <div className="gate">
          <Preloader
            word="FATRATRA"
            name="Ny Fatratra"
            discipline="Backend & Mobile"
            year="2026"
            period="Antananarivo — 2026"
            handle="github.com/fatratra-png"
            roles={['Backend', 'Mobile', 'Interfaces', 'AI tooling']}
            kicker="A Dev"
            tagline={content.role}
            motto="quiet systems loud interfaces"
            durationMs={5200}
            onComplete={() => setEntered(true)}
          />
        </div>
      )}
      <div className={entered ? 'site is-in' : 'site'} inert={!entered}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1}>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <GitHubInvite />
          <Contact />
        </main>
      </div>
      <Cursor />
    </>
  )
}
