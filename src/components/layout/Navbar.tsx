import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Mail, Menu, X } from 'lucide-react'
import { site } from '../../data/site'
import { getWhatsAppUrl } from '../../lib/whatsapp'
import { scrollToSection, scrollToTop } from '../../lib/scroll'
import { routeClick } from '../../lib/router'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import type { Route } from '../../hooks/useRoute'
import { useBudgetIntent } from '../../context/BudgetIntent'
import { Logo } from '../brand/Logo'
import { WhatsAppIcon } from '../ui/icons'
import styles from './Navbar.module.css'

const navItems: { route: Route; href: string; index: string; label: string }[] = [
  { route: 'sobre', href: site.nav.about, index: '01', label: 'Sobre mim' },
  { route: 'servicos', href: site.nav.services, index: '02', label: 'Serviços e projetos' },
]

export function Navbar({ route }: { route: Route }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { requestBudget } = useBudgetIntent()

  useBodyScrollLock(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [route])

  useEffect(() => {
    if (!open) return

    const toggle = toggleRef.current
    const panel = menuRef.current
    const getFocusable = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [],
      )

    const focusTimer = window.setTimeout(() => getFocusable()[0]?.focus(), 80)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle?.focus()
        return
      }

      if (event.key !== 'Tab') return

      const items = getFocusable()
      if (items.length === 0) return

      const first = items[0]
      const last = items[items.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  const goContact = () => {
    const wasOpen = open
    closeMenu()
    scrollToSection('contato', wasOpen ? 160 : 0)
  }

  const goBudget = () => {
    closeMenu()
    requestBudget({ service: 'desenvolvimento' })
  }

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a
          href={site.nav.about}
          className={styles.brand}
          onClick={routeClick('sobre', () => {
            closeMenu()
            if (route === 'sobre') scrollToTop()
          })}
          aria-label="Shizu.inc — ir para o início"
        >
          <span className={styles.logoWrap}>
            <Logo size={34} />
          </span>
          <span className={styles.wordmark}>
            {site.wordmark}
            <span>{site.wordmarkSuffix}</span>
          </span>
        </a>

        <nav className={styles.desktopNav} aria-label="Navegação principal">
          {navItems.map((item) => {
            const active = route === item.route
            return (
              <a
                key={item.route}
                href={item.href}
                className={styles.tab}
                aria-current={active ? 'page' : undefined}
                onClick={routeClick(item.route)}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-pill"
                    className={styles.pill}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                ) : null}
                <span className={styles.tabIndex}>{item.index}</span>
                <span>{item.label}</span>
              </a>
            )
          })}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={`btn btn--ghost btn--sm ${styles.contact}`}
            onClick={goContact}
          >
            Entrar em contato
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-mobile"
            ref={menuRef}
            className={styles.overlay}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <div className={`container ${styles.overlayInner}`}>
              <nav className={styles.mobileNav} aria-label="Navegação mobile">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.route}
                    href={item.href}
                    className={styles.mobileLink}
                    aria-current={route === item.route ? 'page' : undefined}
                    onClick={routeClick(item.route, closeMenu)}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + index * 0.06, duration: 0.4 }}
                  >
                    <span className={styles.mobileIndex}>{item.index}</span>
                    <span>{item.label}</span>
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </motion.a>
                ))}
              </nav>

              <div className={styles.mobileContact}>
                <span className={styles.mobileLabel}>Contato direto</span>
                <a href={`mailto:${site.email}`}>
                  <Mail size={16} aria-hidden="true" />
                  {site.email}
                </a>
                <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={16} />
                  {site.whatsapp.display}
                </a>
                <button
                  type="button"
                  className={`btn btn--primary btn--block ${styles.mobileCta}`}
                  onClick={goBudget}
                >
                  Solicitar orçamento
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
                <p className={styles.mobileStatus}>
                  <span aria-hidden="true" />
                  {site.availability}
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
