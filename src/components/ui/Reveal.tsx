import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  /** Atraso em segundos. */
  delay?: number
  /** Deslocamento inicial em pixels. */
  y?: number
  className?: string
}

/**
 * Scroll reveal leve: apenas opacidade e translate.
 * Com prefers-reduced-motion o conteúdo aparece imediatamente.
 */
export function Reveal({ children, delay = 0, y = 22, className }: RevealProps) {
  const reduced = useReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-72px 0px -40px 0px' }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
