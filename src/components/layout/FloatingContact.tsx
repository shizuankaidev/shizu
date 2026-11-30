import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { getWhatsAppUrl } from '../../lib/whatsapp'
import { WhatsAppIcon } from '../ui/icons'
import styles from './FloatingContact.module.css'

/** Botão flutuante de WhatsApp, discreto e sempre acessível. */
export function FloatingContact() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.button}
      aria-label="Falar com a Shizu.inc pelo WhatsApp"
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 12, scale: visible ? 1 : 0.9 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
    >
      <span className={styles.iconWrap}>
        <WhatsAppIcon size={22} />
      </span>
      <span className={styles.label}>Fale no WhatsApp</span>
      <span className={styles.ping} aria-hidden="true" />
    </motion.a>
  )
}
