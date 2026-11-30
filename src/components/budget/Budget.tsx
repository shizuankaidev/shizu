import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Lock,
  Mail,
  ShoppingBag,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Code2, Compass, GraduationCap } from 'lucide-react'
import { services, type ServiceId } from '../../data/services'
import { buildBudgetMessage, getMailtoUrl, getWhatsAppUrl } from '../../lib/whatsapp'
import { useBudgetIntent } from '../../context/BudgetIntent'
import { scrollToSection } from '../../lib/scroll'
import { site } from '../../data/site'
import { Reveal } from '../ui/Reveal'
import { WhatsAppIcon } from '../ui/icons'
import styles from './Budget.module.css'

const serviceIcons: Record<ServiceId, LucideIcon> = {
  desenvolvimento: Code2,
  consultoria: Compass,
  aulas: GraduationCap,
}

type FieldName = 'name' | 'contact' | 'message'
type Errors = Partial<Record<FieldName, string>>
type Generated = { url: string; mailto: string; text: string }

function isValidContact(value: string): boolean {
  const trimmed = value.trim()
  if (trimmed.includes('@')) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)
  }
  const digits = trimmed.replace(/\D/g, '')
  return digits.length >= 10 && digits.length <= 13
}

function validate(name: string, contact: string, message: string): Errors {
  const errors: Errors = {}

  if (name.trim().length < 2) {
    errors.name = 'Informe seu nome (mínimo 2 caracteres).'
  }

  if (!contact.trim()) {
    errors.contact = 'Informe um e-mail ou WhatsApp para contato.'
  } else if (!isValidContact(contact)) {
    errors.contact = 'Digite um e-mail válido ou um WhatsApp com DDD.'
  }

  if (message.trim().length < 10) {
    errors.message = 'Descreva sua necessidade com pelo menos 10 caracteres.'
  }

  return errors
}

const steps = [
  {
    index: '01',
    title: 'Escolha o serviço',
    text: 'Desenvolvimento, consultoria técnica ou aulas particulares.',
  },
  {
    index: '02',
    title: 'Conte o que precisa',
    text: 'Seu nome, um contato e uma descrição objetiva do contexto.',
  },
  {
    index: '03',
    title: 'Envie pelo WhatsApp',
    text: 'A mensagem é montada no seu navegador. Nada é armazenado.',
  },
]

export function Budget() {
  const { intent } = useBudgetIntent()
  const [service, setService] = useState<ServiceId>('desenvolvimento')
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [message, setMessage] = useState('')
  const [project, setProject] = useState<string | null>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [generated, setGenerated] = useState<Generated | null>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const contactRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const selectedService = services.find((item) => item.id === service) ?? services[0]
  const serviceLabel = selectedService.name

  const previewMessage = useMemo(
    () =>
      buildBudgetMessage({
        serviceLabel,
        name: name.trim() || 'Seu nome',
        contact: contact.trim() || 'Seu e-mail ou WhatsApp',
        message: message.trim() || 'Descreva aqui o que você precisa.',
        project,
      }),
    [serviceLabel, name, contact, message, project],
  )

  useEffect(() => {
    if (!intent) return

    setService(intent.service)
    setProject(intent.project ?? null)
    if (intent.message) setMessage(intent.message)
    setErrors({})
    setSubmitted(false)
    setGenerated(null)

    const timer = window.setTimeout(() => scrollToSection('orcamento'), 380)
    return () => window.clearTimeout(timer)
  }, [intent])

  const handleServiceChange = (next: ServiceId) => {
    setService(next)
    if (next !== 'desenvolvimento') setProject(null)
    setSubmitted(false)
  }

  const clearError = (field: FieldName) => {
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = validate(name, contact, message)
    setErrors(nextErrors)

    const firstError = (['name', 'contact', 'message'] as const).find(
      (field) => nextErrors[field],
    )

    if (firstError) {
      const refs = { name: nameRef, contact: contactRef, message: messageRef }
      refs[firstError].current?.focus()
      setSubmitted(false)
      return
    }

    const text = buildBudgetMessage({
      serviceLabel,
      name,
      contact,
      message,
      project,
    })

    const url = getWhatsAppUrl(text)
    const mailto = getMailtoUrl('Solicitação de orçamento — Shizu.inc', text)

    setGenerated({ url, mailto, text })
    setSubmitted(true)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const resetForm = () => {
    setSubmitted(false)
    setGenerated(null)
    window.setTimeout(() => nameRef.current?.focus(), 80)
  }

  return (
    <section id="orcamento" className={styles.section} aria-labelledby="budget-title">
      <div className={styles.ambient} aria-hidden="true" />
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <Reveal>
            <span className="eyebrow">Orçamento</span>
            <h2 id="budget-title" className={styles.title}>
              Vamos tirar sua ideia <span className="gradient-text">do papel?</span>
            </h2>
            <p className={styles.text}>
              Descreva o que você precisa em poucos passos. A mensagem é montada aqui e aberta
              no WhatsApp para você revisar antes de enviar.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <ol className={styles.steps}>
              {steps.map((step) => (
                <li key={step.index} className={styles.step}>
                  <span className={styles.stepIndex}>{step.index}</span>
                  <div>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p className={styles.stepText}>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.14}>
            <div className={styles.direct}>
              <span className={styles.directLabel}>Prefere falar direto?</span>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.directLink}
              >
                <span className={styles.directIcon}>
                  <WhatsAppIcon size={15} />
                </span>
                {site.whatsapp.display}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={getMailtoUrl('Contato pelo site — Shizu.inc')}
                className={styles.directLink}
              >
                <span className={styles.directIcon}>
                  <Mail size={15} aria-hidden="true" />
                </span>
                {site.email}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.06}>
          <div className={styles.panel}>
            <div className={styles.panelHead}>
              <div>
                <span className={styles.panelKicker}>Pedido de orçamento</span>
                <h3 className={styles.panelTitle}>
                  {submitted ? 'Mensagem pronta' : 'Solicitar orçamento'}
                </h3>
              </div>
              <span className={styles.panelBadge}>
                <WhatsAppIcon size={13} />
                Direto no WhatsApp
              </span>
            </div>

            {submitted && generated ? (
              <div className={styles.success} aria-live="polite">
                <span className={styles.successIcon}>
                  <Check size={22} aria-hidden="true" />
                </span>
                <h4 className={styles.successTitle}>Mensagem pronta para envio</h4>
                <p className={styles.successText}>
                  O WhatsApp foi aberto em outra aba com os dados preenchidos. Se não abriu,
                  use um dos botões abaixo — a mensagem continua pronta.
                </p>
                <div className={styles.successActions}>
                  <a
                    href={generated.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                  >
                    Abrir WhatsApp
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <a href={generated.mailto} className="btn btn--ghost">
                    <Mail size={15} aria-hidden="true" />
                    Enviar por e-mail
                  </a>
                </div>

                <details className={styles.preview}>
                  <summary className={styles.previewSummary}>
                    Revisar mensagem gerada
                    <ChevronDown size={14} aria-hidden="true" />
                  </summary>
                  <pre className={styles.previewText}>{generated.text}</pre>
                </details>

                <button type="button" className={styles.reviewButton} onClick={resetForm}>
                  Voltar e ajustar os dados
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <fieldset className={styles.fieldset}>
                  <legend className={styles.legend}>
                    <span>01</span> Serviço desejado
                  </legend>
                  <div className={styles.options}>
                    {services.map((item) => {
                      const Icon = serviceIcons[item.id]
                      const active = service === item.id
                      const priceText =
                        item.id === 'aulas'
                          ? `${item.price.label} / 3 aulas`
                          : item.price.label
                      return (
                        <label
                          key={item.id}
                          className={`${styles.option} ${active ? styles.optionActive : ''}`}
                        >
                          <input
                            type="radio"
                            name="service"
                            value={item.id}
                            checked={active}
                            onChange={() => handleServiceChange(item.id)}
                            className={styles.radio}
                          />
                          <span className={styles.optionIcon}>
                            <Icon size={15} aria-hidden="true" />
                          </span>
                          <span className={styles.optionBody}>
                            <span className={styles.optionName}>{item.shortName}</span>
                            <span className={styles.optionPrice}>{priceText}</span>
                          </span>
                          <span className={styles.optionDot} aria-hidden="true" />
                        </label>
                      )
                    })}
                  </div>
                </fieldset>

                {project ? (
                  <div className={styles.projectChip}>
                    <ShoppingBag size={13} aria-hidden="true" />
                    Projeto de interesse: <strong>{project}</strong>
                    <button
                      type="button"
                      onClick={() => setProject(null)}
                      aria-label={`Remover ${project} do pedido`}
                    >
                      <X size={13} aria-hidden="true" />
                    </button>
                  </div>
                ) : null}

                <div className={styles.fields}>
                  <div className={styles.field}>
                    <label htmlFor="budget-name">
                      Seu nome <span className={styles.required}>*</span>
                    </label>
                    <input
                      ref={nameRef}
                      id="budget-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Como posso te chamar?"
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value)
                        clearError('name')
                      }}
                      aria-required="true"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'budget-name-error' : undefined}
                    />
                    {errors.name ? (
                      <span id="budget-name-error" className={styles.error} role="alert">
                        {errors.name}
                      </span>
                    ) : null}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="budget-contact">
                      E-mail ou WhatsApp <span className={styles.required}>*</span>
                    </label>
                    <input
                      ref={contactRef}
                      id="budget-contact"
                      name="contact"
                      type="text"
                      autoComplete="email"
                      placeholder="voce@email.com ou (DD) 90000-0000"
                      value={contact}
                      onChange={(event) => {
                        setContact(event.target.value)
                        clearError('contact')
                      }}
                      aria-required="true"
                      aria-invalid={Boolean(errors.contact)}
                      aria-describedby={errors.contact ? 'budget-contact-error' : undefined}
                    />
                    {errors.contact ? (
                      <span id="budget-contact-error" className={styles.error} role="alert">
                        {errors.contact}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="budget-message">
                    O que você precisa? <span className={styles.required}>*</span>
                  </label>
                  <textarea
                    ref={messageRef}
                    id="budget-message"
                    name="message"
                    rows={5}
                    maxLength={1200}
                    placeholder="Conte o objetivo, o contexto e o que já existe hoje. Se for sobre um projeto, descreva o problema que precisa resolver."
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value)
                      clearError('message')
                    }}
                    aria-required="true"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'budget-message-error' : undefined}
                  />
                  <div className={styles.fieldFoot}>
                    {errors.message ? (
                      <span id="budget-message-error" className={styles.error} role="alert">
                        {errors.message}
                      </span>
                    ) : (
                      <span className={styles.hint}>
                        Quanto mais contexto, mais precisa será a resposta.
                      </span>
                    )}
                    <span className={styles.counter}>{message.length}/1200</span>
                  </div>
                </div>

                <details className={styles.preview}>
                  <summary className={styles.previewSummary}>
                    Ver prévia da mensagem
                    <ChevronDown size={14} aria-hidden="true" />
                  </summary>
                  <pre className={styles.previewText}>{previewMessage}</pre>
                </details>

                <button type="submit" className={`btn btn--primary btn--block ${styles.submit}`}>
                  <WhatsAppIcon size={17} />
                  Solicitar orçamento no WhatsApp
                </button>

                <p className={styles.privacy}>
                  <Lock size={11} aria-hidden="true" />
                  Nenhum dado é armazenado neste site. A mensagem é montada apenas no seu
                  navegador.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
