import { ArrowUpRight } from 'lucide-react'
import { site } from '../../data/site'
import { useBudgetIntent } from '../../context/BudgetIntent'
import { routeClick, routePath } from '../../lib/router'
import { Reveal } from '../ui/Reveal'
import styles from './AboutCta.module.css'

export function AboutCta() {
  const { requestBudget } = useBudgetIntent()

  return (
    <section className="section--tight" aria-labelledby="about-cta-title">
      <div className="container">
        <Reveal>
          <div className={styles.panel}>
            <div className={styles.glow} aria-hidden="true" />
            <div className={styles.grid} aria-hidden="true" />

            <div className={styles.copy}>
              <span className="eyebrow">Próximo passo</span>
              <h2 id="about-cta-title" className={styles.title}>
                Seu próximo projeto <span className="gradient-text">começa aqui.</span>
              </h2>
              <p className={styles.text}>
                Tem um problema para resolver, uma ideia para construir ou uma infraestrutura
                para organizar? Vamos conversar sobre o caminho mais direto até a solução.
              </p>
            </div>

            <div className={styles.actions}>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => requestBudget({ service: 'desenvolvimento' })}
              >
                Solicitar orçamento
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <a
                href={routePath('servicos')}
                className="btn btn--ghost"
                onClick={routeClick('servicos')}
              >
                Ver serviços e projetos
              </a>
              <span className={styles.status}>
                <i aria-hidden="true" />
                {site.availability}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
