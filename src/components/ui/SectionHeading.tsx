import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import styles from './SectionHeading.module.css'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  id?: string
  align?: 'split' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = 'split',
}: SectionHeadingProps) {
  return (
    <Reveal className={align === 'center' ? styles.center : undefined}>
      <header className={styles.head} id={id}>
        <div className={styles.top}>
          <span className="eyebrow">{eyebrow}</span>
          <span className={styles.rule} aria-hidden="true" />
        </div>
        <div className={styles.grid}>
          <h2 className={styles.title}>{title}</h2>
          {description ? <p className={styles.description}>{description}</p> : null}
        </div>
      </header>
    </Reveal>
  )
}
