import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { site } from '../../data/site'
import { getMailtoUrl, getWhatsAppUrl } from '../../lib/whatsapp'
import { scrollToTop } from '../../lib/scroll'
import { routeClick } from '../../lib/router'
import { useBudgetIntent } from '../../context/BudgetIntent'
import { Logo } from '../brand/Logo'
import { Reveal } from '../ui/Reveal'
import { WhatsAppIcon } from '../ui/icons'
import styles from './Footer.module.css'

type CopyState = 'idle' | 'copied' | 'error'

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      const result = document.execCommand('copy')
      document.body.removeChild(textarea)
      return result
    } catch {
      return false
    }
  }
}

export function Footer() {
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const timerRef = useRef<number | null>(null)
  const { requestBudget } = useBudgetIntent()
  const year = new Date().getFullYear()
  const mailto = getMailtoUrl('Contato pelo site — Shizu.inc')
  const whatsapp = getWhatsAppUrl()

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleCopy = async () => {
    const success = await copyText(site.email)
    setCopyState(success ? 'copied' : 'error')
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setCopyState('idle'), 2600)
  }

  return (
    <footer className={styles.footer}>
      <section id="contato" className={styles.contact} aria-labelledby="contact-title">
        <div className={styles.glow} aria-hidden="true" />
        <div className={`container ${styles.contactInner}`}>
          <Reveal className={styles.copy}>
            <span className="eyebrow">Contato</span>
            <h2 id="contact-title" className={styles.title}>
              Vamos tirar sua ideia <span className="gradient-text">do papel?</span>
            </h2>
            <p className={styles.text}>
              Me conte o que você precisa. Respondo diretamente pelo e-mail ou WhatsApp para
              entender o contexto e indicar o próximo passo.
            </p>

            <div className={styles.availability}>
              <span aria-hidden="true" />
              {site.availability}
            </div>

            <button
              type="button"
              className={`btn btn--ghost ${styles.budgetButton}`}
              onClick={() => requestBudget({ service: 'desenvolvimento' })}
            >
              Montar pedido de orçamento
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </Reveal>

          <Reveal delay={0.08} className={styles.cards}>
            <div className={styles.card}>
              <div className={styles.cardHead}>
                <span className={styles.icon}>
                  <Mail size={17} aria-hidden="true" />
                </span>
                <span className={styles.label}>E-mail</span>
                <span className={styles.cardIndex}>01</span>
              </div>
              <a href={mailto} className={styles.value}>
                {site.email}
              </a>
              <div className={styles.cardActions}>
                <button
                  type="button"
                  className={styles.copyButton}
                  onClick={handleCopy}
                  aria-label="Copiar endereço de e-mail"
                >
                  {copyState === 'copied' ? (
                    <Check size={13} aria-hidden="true" />
                  ) : (
                    <Copy size={13} aria-hidden="true" />
                  )}
                  {copyState === 'copied'
                    ? 'Copiado'
                    : copyState === 'error'
                      ? 'Selecione o e-mail'
                      : 'Copiar'}
                </button>
                <a href={mailto} className={styles.openLink}>
                  Enviar e-mail
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
              <span className="sr-only" role="status" aria-live="polite">
                {copyState === 'copied' ? 'E-mail copiado para a área de transferência.' : ''}
                {copyState === 'error' ? 'Não foi possível copiar o e-mail.' : ''}
              </span>
            </div>

            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.card} ${styles.whatsappCard}`}
            >
              <div className={styles.cardHead}>
                <span className={styles.icon}>
                  <WhatsAppIcon size={17} />
                </span>
                <span className={styles.label}>WhatsApp</span>
                <span className={styles.cardIndex}>02</span>
              </div>
              <span className={styles.value}>{site.whatsapp.display}</span>
              <span className={styles.openLink}>
                Abrir conversa
                <ArrowUpRight size={13} aria-hidden="true" />
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <a
            href={site.nav.about}
            className={styles.brand}
            aria-label="Shizu.inc — início"
            onClick={routeClick('sobre')}
          >
            <Logo size={26} />
            <span>
              {site.wordmark}
              <i>{site.wordmarkSuffix}</i>
            </span>
          </a>

          <nav className={styles.links} aria-label="Rodapé">
            <a href={site.nav.about} onClick={routeClick('sobre')}>
              Sobre mim
            </a>
            <a href={site.nav.services} onClick={routeClick('servicos')}>
              Serviços e projetos
            </a>
            <button
              type="button"
              onClick={() => requestBudget({ service: 'desenvolvimento' })}
            >
              Solicitar orçamento
            </button>
          </nav>

          <p className={styles.copyright}>
            © {year} {site.name}. Todos os direitos reservados.
          </p>

          <button
            type="button"
            className={styles.toTop}
            onClick={scrollToTop}
            aria-label="Voltar ao topo"
          >
            <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
