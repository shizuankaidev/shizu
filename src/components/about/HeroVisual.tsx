import { Box, Check, Code2, Database, Server } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import styles from './HeroVisual.module.css'

type Chip = {
  label: string
  icon: LucideIcon
  className: string
  delay: string
}

const chips: Chip[] = [
  { label: 'React', icon: Code2, className: styles.chipA, delay: '-1.4s' },
  { label: 'Nginx', icon: Server, className: styles.chipB, delay: '-3.2s' },
  { label: 'Docker', icon: Box, className: styles.chipC, delay: '-2.1s' },
  { label: 'PostgreSQL', icon: Database, className: styles.chipD, delay: '-4.6s' },
]

const lines = [
  'arquitetura orientada a segurança',
  'sistemas escaláveis e observáveis',
  'automação de ponta a ponta',
]

/**
 * Composição visual do hero: um "terminal de sistema" cercado por órbitas e
 * tecnologias. Construído em CSS puro para manter a performance.
 */
export function HeroVisual() {
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.orb} />

      <div className={styles.orbit}>
        <span className={styles.ringOuter} />
        <span className={styles.ringInner} />
        <span className={styles.orbitDot} />
        <span className={styles.orbitDotAlt} />
      </div>

      <div className={styles.frameWrap}>
        <div className={styles.frame}>
          <div className={styles.frameTop}>
            <span className={styles.dots}>
              <i />
              <i />
              <i />
            </span>
            <span className={styles.path}>shizu://core/status</span>
            <span className={styles.live}>
              <i />
              online
            </span>
          </div>

          <div className={styles.frameBody}>
            <p className={styles.cmd}>
              <span className={styles.prompt}>❯</span> profile --load
            </p>

            <div className={styles.results}>
              {lines.map((line) => (
                <p key={line} className={styles.result}>
                  <Check size={12} strokeWidth={3} />
                  {line}
                </p>
              ))}
            </div>

            <p className={styles.cmd}>
              <span className={styles.prompt}>❯</span> status
            </p>

            <div className={styles.status}>
              <span className={styles.pulse} />
              <span className={styles.statusText}>disponível para novos projetos</span>
              <span className={styles.caret} />
            </div>

            <div className={styles.frameFooter}>
              <span>django</span>
              <span>react</span>
              <span>docker</span>
              <span>linux</span>
            </div>
          </div>
        </div>

        <div className={styles.scanlines} />
      </div>

      {chips.map(({ label, icon: Icon, className, delay }) => (
        <div
          key={label}
          className={`${styles.chip} ${className}`}
          style={{ animationDelay: delay }}
        >
          <Icon size={14} />
          {label}
        </div>
      ))}

      <span className={`${styles.tag} ${styles.tagLeft}`}>secure_by_design</span>
      <span className={`${styles.tag} ${styles.tagRight}`}>api_rest / jwt</span>
    </div>
  )
}
