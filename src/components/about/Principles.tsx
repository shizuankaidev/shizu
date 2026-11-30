import { ArrowUpRight, Layers3, Scale, ShieldCheck, Sparkles, Workflow } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { principles, type PrincipleIcon } from '../../data/principles'
import { useBudgetIntent } from '../../context/BudgetIntent'
import { Reveal } from '../ui/Reveal'
import styles from './Principles.module.css'

const icons: Record<PrincipleIcon, LucideIcon> = {
  shield: ShieldCheck,
  scale: Scale,
  workflow: Workflow,
  sparkles: Sparkles,
  server: Layers3,
}

export function Principles() {
  const { requestBudget } = useBudgetIntent()

  return (
    <section className={styles.section} aria-labelledby="principles-title">
      <div className={styles.glow} aria-hidden="true" />
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.intro}>
            <Reveal>
              <span className="eyebrow">Como trabalho</span>
              <h2 id="principles-title" className={styles.title}>
                Princípios que guiam cada{' '}
                <span className="gradient-text">entrega.</span>
              </h2>
              <p className={styles.description}>
                Não são diferenciais de vitrine. São critérios usados para tomar decisões
                técnicas ao longo de todo o projeto.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className={styles.sideNote}>
                <ShieldCheck size={18} aria-hidden="true" />
                <p>Segurança, escalabilidade e experiência não são extras. Fazem parte do escopo.</p>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => requestBudget({ service: 'desenvolvimento' })}
              >
                Conversar sobre seu projeto
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
            </Reveal>
          </div>

          <ol className={styles.list}>
            {principles.map((principle, index) => {
              const Icon = icons[principle.icon]
              return (
                <li key={principle.index} className={styles.item}>
                  <Reveal delay={index * 0.05}>
                    <article className={styles.row}>
                      <span className={styles.index}>{principle.index}</span>
                      <div className={styles.body}>
                        <h3 className={styles.rowTitle}>{principle.title}</h3>
                        <p className={styles.rowText}>{principle.description}</p>
                      </div>
                      <span className={styles.icon}>
                        <Icon size={18} aria-hidden="true" />
                      </span>
                    </article>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
