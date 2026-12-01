import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import { Reveal } from '../ui/Reveal'
import { scrollToSection } from '../../lib/scroll'
import { routeClick, routePath } from '../../lib/router'
import { HeroVisual } from './HeroVisual'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.gridLines} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <Reveal>
            <span className="eyebrow">Desenvolvimento · Infraestrutura · Segurança</span>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 id="hero-title" className={styles.title}>
              Transformando ideias em{' '}
              <span className="gradient-text">soluções inteligentes.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className={styles.lead}>
              Desenvolvimento de software, automação, segurança e infraestrutura para
              transformar problemas reais em sistemas confiáveis, bem construídos e prontos
              para crescer.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className={styles.actions}>
              <a
                href={routePath('servicos')}
                className="btn btn--primary"
                onClick={routeClick('servicos')}
              >
                Conhecer meu trabalho
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => scrollToSection('contato')}
              >
                Entrar em contato
                <Mail size={16} aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <ul className={styles.focus} aria-label="Áreas de atuação">
              <li>Sistemas sob medida</li>
              <li>Infraestrutura e deploy</li>
              <li>Segurança aplicada</li>
              <li className={styles.focusMore}>
                <a
                  href={routePath('servicos')}
                  className={styles.focusLink}
                  onClick={routeClick('servicos')}
                >
                  Ver serviços
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </Reveal>
        </div>

        <HeroVisual />
      </div>

      <div className={`container ${styles.bottom}`}>
        <span className={styles.scrollHint}>
          <ArrowDown size={14} aria-hidden="true" />
          Role para explorar
        </span>
        <span className={styles.signature}>
          <span className={styles.statusDot} aria-hidden="true" />
          Construído com foco em performance, segurança e clareza.
        </span>
      </div>
    </section>
  )
}
