import { useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Loader from './components/Loader'
import Petals from './components/Petals'
import Cursor from './components/Cursor'
import { play } from './lib/sound'
import { useSiteMotion } from './hooks/useSiteMotion'

// One listener for every link and button; elements can pick a sound with data-sound.
function useClickSounds() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const el = (event.target as Element | null)?.closest<HTMLElement>('a, button')
      if (!el || el.dataset.sound === 'none') return
      play(el.dataset.sound === 'tab' ? 'tab' : 'click')
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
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
      <AnimatePresence>{!entered && <Loader onDone={() => setEntered(true)} />}</AnimatePresence>
      <div inert={!entered}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1}>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>
      </div>
      <Petals />
      <Cursor />
    </>
  )
}
