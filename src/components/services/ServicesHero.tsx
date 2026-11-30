import { ArrowDown, ArrowUpRight, Boxes, Calculator, Coffee, Layers3 } from 'lucide-react'
import { useBudgetIntent } from '../../context/BudgetIntent'
import { scrollToSection } from '../../lib/scroll'
import { Reveal } from '../ui/Reveal'
import styles from './ServicesHero.module.css'

const meta = [
  { icon: Boxes, label: '01 projeto ativo' },
  { icon: Layers3, label: '03 frentes de serviço' },
  { icon: Calculator, label: 'Orçamento personalizado' },
]

export function ServicesHero() {
  const { requestBudget } = useBudgetIntent()

  return (
    <section className={styles.hero} aria-labelledby="services-hero-title">
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.gridLines} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <Reveal>
            <span className="eyebrow">Serviços e projetos</span>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 id="services-hero-title" className={styles.title}>
              Não entregamos apenas código.{' '}
              <span className="gradient-text">Construímos soluções.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className={styles.lead}>
              Sistemas personalizados, consultoria técnica e aulas particulares. Estratégia,
              desenvolvimento e infraestrutura para transformar uma necessidade real em um
              produto funcionando.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className={styles.actions}>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => requestBudget({ service: 'desenvolvimento' })}
              >
                Solicitar orçamento
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => scrollToSection('projetos')}
              >
                Ver projeto ativo
                <ArrowDown size={15} aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <ul className={styles.meta} aria-label="Resumo do que está disponível">
              {meta.map(({ icon: Icon, label }) => (
                <li key={label}>
                  <Icon size={14} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.14} className={styles.asideWrap}>
          <aside className={styles.aside} aria-label="Atalhos desta página">
            <div className={styles.asideHead}>
              <span>Nesta página</span>
              <span className={styles.asideCode}>02 / comercial</span>
            </div>

            <button
              type="button"
              className={styles.asideRow}
              onClick={() => scrollToSection('projetos')}
            >
              <span className={styles.asideIndex}>01</span>
              <span className={styles.asideBody}>
                <span className={styles.asideTitle}>Projeto ativo</span>
                <span className={styles.asideMeta}>ShizuCRM · gestão empresarial</span>
              </span>
              <span className={styles.asideStatus}>
                <i aria-hidden="true" />
                Ativo
              </span>
            </button>

            <button
              type="button"
              className={styles.asideRow}
              onClick={() => scrollToSection('servicos')}
            >
              <span className={styles.asideIndex}>02</span>
              <span className={styles.asideBody}>
                <span className={styles.asideTitle}>Serviços</span>
                <span className={styles.asideMeta}>Desenvolvimento · Consultoria · Aulas</span>
              </span>
              <ArrowDown className={styles.asideArrow} size={15} aria-hidden="true" />
            </button>

            <button
              type="button"
              className={`${styles.asideRow} ${styles.asideRowCta}`}
              onClick={() => requestBudget({ service: 'desenvolvimento' })}
            >
              <span className={styles.asideIndex}>03</span>
              <span className={styles.asideBody}>
                <span className={styles.asideTitle}>Orçamento</span>
                <span className={styles.asideMeta}>Descreva o que precisa</span>
              </span>
              <ArrowUpRight className={styles.asideArrow} size={15} aria-hidden="true" />
            </button>

            <div className={styles.asideFoot}>
              <Coffee size={14} aria-hidden="true" />
              <span>Uma conversa direta, sem intermediários.</span>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}
