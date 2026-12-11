import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP)

const EASE_OUT = 'power4.out'

// All scroll and pointer motion, started once the loader has gone.
// Triggers are built in page order: the pinned sections add scroll space every later one depends on.
export function useSiteMotion(entered: boolean) {
  useGSAP(
    () => {
      if (!entered) return
      const mm = gsap.matchMedia()

      mm.add(
        { motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 821px)', mouse: '(hover: hover) and (pointer: fine)' },
        (context) => {
          const { motion, wide, mouse } = context.conditions as { motion: boolean; wide: boolean; mouse: boolean }
          if (!motion) return

          // ---- Hero: the name is already there as the moodboard scatters off it; the stickers slap down on top.
          const letters = gsap.utils.toArray<HTMLElement>('.hero__letter')
          gsap
            .timeline({ delay: 0.1 })
            .fromTo('.hero__arc path', { strokeDashoffset: 220 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' })
            .fromTo(
              '.hero__stk',
              { opacity: 0, scale: 1.9, rotation: -18 },
              { opacity: 1, scale: 1, rotation: 0, duration: 0.55, ease: 'back.out(2.2)', stagger: 0.09 },
              0.15,
            )
            .fromTo(
              '.hero__note, .hero__lede, .hero__hint, .hero__scroll',
              { opacity: 0, y: 18 },
              { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.8)', stagger: 0.07 },
              0.5,
            )

          // Letters stretch upward near the pointer, like keys being pressed from above.
          if (mouse) {
            const hero = document.querySelector<HTMLElement>('.hero')
            const setters = letters.map((el) => gsap.quickTo(el, 'scaleY', { duration: 0.5, ease: 'power3.out' }))
            const onMove = (e: PointerEvent) => {
              const reach = innerWidth * 0.16
              letters.forEach((el, i) => {
                const r = el.getBoundingClientRect()
                const d = Math.abs(e.clientX - (r.left + r.width / 2))
                setters[i](1 + 0.3 * Math.max(0, 1 - d / reach))
              })
            }
            const onLeave = () => setters.forEach((set) => set(1))
            hero?.addEventListener('pointermove', onMove)
            hero?.addEventListener('pointerleave', onLeave)
            context.add(() => () => {
              hero?.removeEventListener('pointermove', onMove)
              hero?.removeEventListener('pointerleave', onLeave)
            })
          }

          // Scrolling away scatters the letters at different speeds.
          const drift = [-18, 26, -8, 34, -24, 12, 40, -14]
          gsap.to(letters, {
            yPercent: (i) => drift[i % drift.length],
            ease: 'none',
            scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
          })

          // ---- Colour fields open from a rounded card to full bleed as they arrive.
          const opening = (el: Element) =>
            gsap.fromTo(
              el,
              { clipPath: 'inset(5% 4% 0% 4% round 48px)' },
              { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 25%', scrub: true } },
            )

          // Letters paste down one at a time, each with its own overshoot.
          const paste = (targets: string | Element[], trigger: Element | string, from: gsap.TweenVars) =>
            gsap.from(targets, { ...from, duration: 0.7, ease: 'back.out(2)', stagger: 0.06, scrollTrigger: { trigger, start: 'top 70%' } })

          // ---- About: the ransom-note hello, then the words light up in reading order while pinned.
          opening(document.querySelector('.about')!)
          paste('.about__hello .rt-ch', '.about', { scale: 1.7, rotation: -12, opacity: 0 })
          gsap.fromTo(
            '.about__word',
            { opacity: 0.12 },
            {
              opacity: 1,
              ease: 'none',
              stagger: 0.1,
              scrollTrigger: { trigger: '.about', start: 'top top', end: '+=130%', pin: true, scrub: 0.5 },
            },
          )

          // ---- Work.
          const panels = gsap.utils.toArray<HTMLElement>('.project')
          if (wide && panels.length > 1) {
            const track = document.querySelector<HTMLElement>('.work__track')!
            const steps = panels.length - 1
            const slide = gsap.to(track, {
              x: () => -steps * innerWidth,
              ease: 'none',
              scrollTrigger: {
                trigger: '.work__pin',
                pin: true,
                start: 'top top',
                end: () => '+=' + steps * innerWidth,
                scrub: 0.8,
                snap: { snapTo: 1 / steps, duration: { min: 0.2, max: 0.6 }, ease: 'power2.inOut' },
                invalidateOnRefresh: true,
                onUpdate: (self) => gsap.set('.work__progress span', { scaleX: self.progress }),
              },
            })
            panels.forEach((panel) => {
              const range = { trigger: panel, containerAnimation: slide, start: 'left right', end: 'left 20%', scrub: true }
              gsap.from(panel.querySelector('.project__shot'), { scale: 0.7, rotation: 10, yPercent: 15, ease: 'none', scrollTrigger: range })
              gsap.from(panel.querySelectorAll('.project__title .rt-ch'), { yPercent: 110, rotation: 12, opacity: 0, stagger: 0.04, ease: 'none', scrollTrigger: range })
              gsap.from(panel.querySelectorAll('.project__desc, .project__tags, .project__links'), { x: 120, opacity: 0, stagger: 0.05, ease: 'none', scrollTrigger: range })
            })
          } else {
            panels.forEach((panel) => {
              opening(panel)
              gsap.from(panel.querySelector('.project__shot'), {
                scale: 0.85,
                rotation: -6,
                opacity: 0,
                duration: 0.9,
                ease: EASE_OUT,
                scrollTrigger: { trigger: panel, start: 'top 70%' },
              })
              paste(Array.from(panel.querySelectorAll('.project__title .rt-ch')), panel, { yPercent: 110, rotation: 12, opacity: 0 })
            })
          }

          // ---- Stack: the tools rain down into a pile.
          opening(document.querySelector('.stack')!)
          gsap.from('.stack__title .rt-ch', {
            y: () => -innerHeight * 0.5,
            scaleX: 0.85,
            scaleY: 1.25,
            opacity: 0,
            duration: 0.9,
            ease: 'bounce.out',
            stagger: 0.07,
            scrollTrigger: { trigger: '.stack', start: 'top 60%' },
          })
          gsap.from('.stack__drop', {
            y: () => -innerHeight * gsap.utils.random(0.7, 1.2),
            rotation: () => gsap.utils.random(-120, 120),
            duration: () => gsap.utils.random(1, 1.5),
            ease: 'bounce.out',
            stagger: { amount: 0.9, from: 'random' },
            scrollTrigger: { trigger: '.stack__pile', start: 'top 80%' },
          })

          // ---- GitHub: the word rises into its selection box, then the box draws around it.
          opening(document.querySelector('.gh')!)
          paste('.gh__word .rt-ch', '.gh', { yPercent: 40, opacity: 0, filter: 'blur(8px)' })
          gsap.from('.gh__word .rt__bbox', { clipPath: 'inset(0 100% 0 0)', duration: 0.6, ease: 'power2.inOut', scrollTrigger: { trigger: '.gh', start: 'top 45%' } })
          gsap.from('.gh__kicker', { clipPath: 'inset(0 100% 0 0)', duration: 0.7, ease: 'steps(12)', scrollTrigger: { trigger: '.gh', start: 'top 70%' } })

          // ---- Contact: the script letters rise and settle.
          opening(document.querySelector('.contact')!)
          paste('.contact__title .rt-ch', '.contact', { yPercent: 60, rotation: -10, scale: 0.8, opacity: 0 })
          gsap.from('.contact__foot > *', { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.07, scrollTrigger: { trigger: '.contact__foot', start: 'top 90%' } })

          // ---- Big type leans with scroll speed, then settles.
          const skewTargets = '.project__title, .stack__title, .contact__title'
          const skew = gsap.quickTo(skewTargets, 'skewY', { duration: 0.6, ease: 'power3.out' })
          ScrollTrigger.create({
            onUpdate: (self) => skew(gsap.utils.clamp(-6, 6, self.getVelocity() / -400)),
          })
          const settle = () => skew(0)
          ScrollTrigger.addEventListener('scrollEnd', settle)
          context.add(() => () => ScrollTrigger.removeEventListener('scrollEnd', settle))
        },
      )

      // In-page links glide with GSAP (CSS smooth scrolling would fight the work section's snap).
      const onAnchor = (e: MouseEvent) => {
        const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
        const target = link && document.querySelector<HTMLElement>(link.hash)
        if (!target) return
        e.preventDefault()
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches
        gsap.to(window, { scrollTo: target, duration: still ? 0 : 1.1, ease: 'power3.inOut', overwrite: true })
        target.focus({ preventScroll: true })
        history.replaceState(null, '', link.hash)
      }
      document.addEventListener('click', onAnchor)

      void document.fonts.ready.then(() => ScrollTrigger.refresh())
      return () => document.removeEventListener('click', onAnchor)
    },
    { dependencies: [entered] },
  )
}
