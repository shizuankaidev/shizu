import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Check, X } from 'lucide-react'
import type { Project } from '../../data/projects'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import { useBudgetIntent } from '../../context/BudgetIntent'
import styles from './ProjectModal.module.css'

type ProjectModalProps = {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()
  const { requestBudget } = useBudgetIntent()

  useBodyScrollLock(Boolean(project))

  useEffect(() => {
    if (!project) return

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 70)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const panel = dialogRef.current
      if (!panel) return

      const focusables = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null)

      if (focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus()
    }
  }, [project, onClose])

  const handleBudget = () => {
    if (!project) return
    onClose()
    requestBudget({ service: 'desenvolvimento', project: project.name })
  }

  return createPortal(
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal"
          className={styles.root}
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />

          <motion.div
            ref={dialogRef}
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`project-modal-title-${project.id}`}
            aria-describedby={`project-modal-desc-${project.id}`}
            initial={reduced ? false : { opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              ref={closeRef}
              type="button"
              className={styles.close}
              onClick={onClose}
              aria-label="Fechar detalhes do projeto"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div className={styles.scroll}>
              <div className={styles.head}>
                <span className={styles.status}>
                  <i aria-hidden="true" />
                  {project.status}
                </span>
                <span className={styles.kicker}>Projeto / {project.name}</span>
              </div>

              <h2 id={`project-modal-title-${project.id}`} className={styles.title}>
                {project.name}
              </h2>
              <p className={styles.tagline}>{project.tagline}</p>
              <p id={`project-modal-desc-${project.id}`} className={styles.description}>
                {project.description}
              </p>

              <div className={styles.columns}>
                <section aria-labelledby="modal-features-title">
                  <h3 id="modal-features-title" className={styles.sectionTitle}>
                    O que o sistema entrega
                  </h3>
                  <ul className={styles.features}>
                    {project.features.map((feature) => (
                      <li key={feature}>
                        <Check size={12} strokeWidth={3} aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </section>

                <section aria-labelledby="modal-architecture-title">
                  <h3 id="modal-architecture-title" className={styles.sectionTitle}>
                    Arquitetura
                  </h3>
                  <dl className={styles.architecture}>
                    {project.architecture.map((item) => (
                      <div key={item.label}>
                        <dt>{item.label}</dt>
                        <dd>{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              </div>

              <div className={styles.stackSection}>
                <h3 className={styles.sectionTitle}>Tecnologias</h3>
                <div className={styles.stack}>
                  {project.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <p className={styles.note}>
                A interface exibida no site é um mockup ilustrativo. Nenhum dado de cliente é
                apresentado.
              </p>
            </div>

            <div className={styles.footer}>
              <button type="button" className="btn btn--primary" onClick={handleBudget}>
                Solicitar orçamento sobre o {project.name}
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>
              <button type="button" className="btn btn--ghost" onClick={onClose}>
                Fechar
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
