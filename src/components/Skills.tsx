import { useRef } from 'react'
import { motion } from 'motion/react'
import { content, type SkillGroup } from '../content'
import RemixTitle from './RemixTitle'

const colors: Record<SkillGroup, string> = {
  Backend: 'tomato',
  Mobile: 'cobalt',
  Interfaces: 'pink',
  AI: 'lime',
  Tools: 'paper',
}

const techIcons: Record<string, string> = {
  TypeScript: 'typescript',
  React: 'react',
  'Next.js': 'nextdotjs',
  Java: 'java',
  'Spring Boot': 'springboot',
  Express: 'express',
  'REST APIs': 'swagger',
  PostgreSQL: 'postgresql',
  Supabase: 'supabase',
  Neon: 'neon',
  Python: 'python',
  'React Native': 'react',
  Kotlin: 'kotlin',
  Dart: 'dart',
  Claude: 'claude',
  Codex: 'openai',
  Git: 'git',
  GitHub: 'github',
  Vercel: 'vercel',
}

// Fixed tilts, so the pile looks the same on every visit.
const tilts = [-8, 5, -3, 9, -6, 2, 7, -10, 4, -2, 8, -5, 3, -7, 6, -4, 10, -9, 1]

// The tools are die-cut stickers that fall into a pile when you arrive (useSiteMotion); grab and throw them around.
export default function Skills() {
  const box = useRef<HTMLDivElement>(null)
  return (
    <section id="stack" className="stack">
      <RemixTitle as="h2" take="bubble" text="Stack" seed={2} className="stack__title" />
      <ul className="stack__legend" aria-label="Colour key">
        {(Object.keys(colors) as SkillGroup[]).map((group) => (
          <li key={group} className={`chip chip--${colors[group]}`}>
            {group}
          </li>
        ))}
      </ul>
      <div className="stack__pile" ref={box}>
        <ul aria-label="Tools I use">
          {content.skills.map((skill, i) => (
            <li key={skill.name} className="stack__drop">
              <motion.span
                className={`chip chip--big chip--${colors[skill.group]}`}
                style={{ rotate: tilts[i % tilts.length] }}
                drag
                dragConstraints={box}
                dragElastic={0.25}
                dragTransition={{ power: 0.35, timeConstant: 260 }}
                whileHover={{ scale: 1.06 }}
                whileDrag={{ scale: 1.12, rotate: 0, zIndex: 5 }}
                data-cursor="drag"
              >
                <span
                  className="chip__icon"
                  aria-hidden="true"
                  style={{
                    maskImage: `url(/assets/tech/${techIcons[skill.name]}.svg)`,
                    WebkitMaskImage: `url(/assets/tech/${techIcons[skill.name]}.svg)`,
                  }}
                />
                {skill.name}
              </motion.span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
