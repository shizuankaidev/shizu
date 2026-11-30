import { useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronRight, Code2, Layers, ServerCog, ShieldCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { skillCategories, type SkillIcon } from '../../data/skills'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './Skills.module.css'

const icons: Record<SkillIcon, LucideIcon> = {
  code: Code2,
  server: ServerCog,
  shield: ShieldCheck,
  layers: Layers,
}

export function Skills() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const reduced = useReducedMotion()
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const active = skillCategories[activeIndex]
  const ActiveIcon = icons[active.icon]

  const selectTab = (index: number) => {
    setActiveIndex(index)
    tabRefs.current[index]?.focus()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = skillCategories.length - 1
    let next: number | null = null

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = activeIndex === last ? 0 : activeIndex + 1
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = activeIndex === 0 ? last : activeIndex - 1
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = last

    if (next === null) return
    event.preventDefault()
    selectTab(next)
  }

  return (
    <section className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          eyebrow="Especialidades técnicas"
          id="skills-title"
          title={
            <>
              Uma stack escolhida pelo problema, não pelo{' '}
              <span className="gradient-text">hype.</span>
            </>
          }
          description="Quatro frentes que se conectam no dia a dia: construir, publicar, proteger e operar. Explore cada área."
        />

        <Reveal>
          <div className={styles.explorer}>
            <div
              className={styles.tabs}
              role="tablist"
              aria-label="Categorias de especialidades"
              aria-orientation="vertical"
              onKeyDown={onKeyDown}
            >
              {skillCategories.map((category, index) => {
                const Icon = icons[category.icon]
                const selected = index === activeIndex
                return (
                  <button
                    key={category.id}
                    ref={(element) => {
                      tabRefs.current[index] = element
                    }}
                    type="button"
                    role="tab"
                    id={`${baseId}-tab-${category.id}`}
                    aria-selected={selected}
                    aria-controls={`${baseId}-panel-${category.id}`}
                    tabIndex={selected ? 0 : -1}
                    className={`${styles.tab} ${selected ? styles.tabActive : ''}`}
                    onClick={() => setActiveIndex(index)}
                  >
                    <span className={styles.tabIcon}>
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <span className={styles.tabText}>
                      <span className={styles.tabTitle}>{category.title}</span>
                      <span className={styles.tabCount}>{category.skills.length} itens</span>
                    </span>
                    <ChevronRight className={styles.tabChevron} size={15} aria-hidden="true" />
                  </button>
                )
              })}
            </div>

            <div className={styles.panelWrap}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id}
                  id={`${baseId}-panel-${active.id}`}
                  role="tabpanel"
                  aria-labelledby={`${baseId}-tab-${active.id}`}
                  tabIndex={0}
                  className={styles.panel}
                  initial={reduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className={styles.panelIndex} aria-hidden="true">
                    {active.index}
                  </span>

                  <header className={styles.panelHead}>
                    <span className={styles.panelIcon}>
                      <ActiveIcon size={21} aria-hidden="true" />
                    </span>
                    <div className={styles.panelHeading}>
                      <span className={styles.panelKicker}>
                        {active.index} / {active.title}
                      </span>
                      <p className={styles.panelSummary}>{active.summary}</p>
                    </div>
                    <span className={styles.panelCount}>{active.skills.length} tecnologias</span>
                  </header>

                  <ul className={styles.skills} aria-label={`Tecnologias de ${active.title}`}>
                    {active.skills.map((skill) => (
                      <li key={skill} className={styles.skill}>
                        <span className={styles.skillDot} aria-hidden="true" />
                        {skill}
                      </li>
                    ))}
                  </ul>

                  <footer className={styles.panelFoot}>
                    <span className={styles.footLabel}>Na prática</span>
                    <p>{active.context}</p>
                  </footer>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <p className={styles.note}>
            A stack é definida pelo contexto de cada projeto. Estas são as ferramentas que uso
            com mais frequência.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
