import { motion, useScroll, useSpring } from 'motion/react'
import styles from './ScrollProgress.module.css'

/** Barra de progresso da leitura, proporcional à página ativa. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  })

  return (
    <div className={styles.track} aria-hidden="true">
      <motion.div className={styles.bar} style={{ scaleX }} />
    </div>
  )
}
