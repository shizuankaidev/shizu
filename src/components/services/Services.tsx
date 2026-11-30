import {
  ArrowRight,
  Check,
  Code2,
  Compass,
  GraduationCap,
  Mail,
  MessagesSquare,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { services, type Service, type ServiceId } from '../../data/services'
import { getMailtoUrl, getWhatsAppUrl } from '../../lib/whatsapp'
import { useBudgetIntent } from '../../context/BudgetIntent'
import { useSpotlight } from '../../hooks/useSpotlight'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { WhatsAppIcon } from '../ui/icons'
import styles from './Services.module.css'

const icons: Record<Service['icon'], LucideIcon> = {
  code: Code2,
  compass: Compass,
  graduation: GraduationCap,
}

const itemsLabel: Record<ServiceId, string> = {
  desenvolvimento: 'O que pode incluir',
  consultoria: 'Atuação',
  aulas: 'Conteúdos',
}

const intentMessage: Partial<Record<ServiceId, string>> = {
  aulas: 'Olá! Gostaria de saber mais sobre as aulas particulares de programação e tecnologia.',
  consultoria: 'Olá! Gostaria de contratar uma consultoria técnica.',
}

const layoutClass: Record<ServiceId, string> = {
  desenvolvimento: styles.dev,
  consultoria: styles.consultoria,
  aulas: styles.aulas,
}

function ServiceCard({ service }: { service: Service }) {
  const { requestBudget } = useBudgetIntent()
  const spotlight = useSpotlight()
  const Icon = icons[service.icon]
  const featured = service.id === 'desenvolvimento'

  return (
    <Reveal className={layoutClass[service.id]}>
      <article
        className={`${styles.card} ${featured ? styles.featured : ''}`}
        aria-labelledby={`service-${service.id}`}
        {...spotlight}
      >
        <div className={styles.top}>
          <span className={styles.number}>{service.index}</span>
          <span className={styles.icon}>
            <Icon size={19} aria-hidden="true" />
          </span>
          <span className={styles.kind}>
            {service.id === 'desenvolvimento'
              ? 'Projeto sob medida'
              : service.id === 'consultoria'
                ? 'Apoio técnico'
                : 'Individual'}
          </span>
        </div>

        <h3 id={`service-${service.id}`} className={styles.name}>
          {service.name}
        </h3>
        <p className={styles.summary}>{service.summary}</p>
        <p className={styles.description}>{service.description}</p>

        <div className={styles.itemsWrap}>
          <span className={styles.itemsLabel}>{itemsLabel[service.id]}</span>
          <ul
            className={`${styles.items} ${
              featured ? styles.itemsGrid : styles.itemsChips
            }`}
          >
            {service.items.map((item) => (
              <li key={item}>
                {featured ? (
                  <>
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                    {item}
                  </>
                ) : (
                  item
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.foot}>
          <div className={styles.price}>
            <span className={styles.priceLabel}>{service.price.label}</span>
            {service.price.unit ? (
              <span className={styles.priceUnit}>{service.price.unit}</span>
            ) : null}
            {service.price.note ? (
              <span className={styles.priceNote}>{service.price.note}</span>
            ) : null}
          </div>

          <button
            type="button"
            className={`btn ${featured ? 'btn--primary' : 'btn--ghost'} btn--sm`}
            onClick={() =>
              requestBudget({ service: service.id, message: intentMessage[service.id] })
            }
          >
            {service.cta}
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>

        <span className={styles.glow} aria-hidden="true" />
      </article>
    </Reveal>
  )
}

export function Services() {
  return (
    <section id="servicos" className={`section ${styles.section}`} aria-labelledby="services-title">
      <div className="container">
        <SectionHeading
          eyebrow="Serviços"
          id="services-title"
          title={
            <>
              O formato certo para o seu{' '}
              <span className="gradient-text">momento.</span>
            </>
          }
          description="Projeto completo, uma consultoria pontual ou aulas individuais. Escolha a frente que resolve o que você precisa agora."
        />

        <div className={styles.grid}>
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}

          <Reveal className={styles.helpCol}>
            <aside className={styles.help} aria-labelledby="help-title">
              <span className={styles.helpIcon}>
                <MessagesSquare size={20} aria-hidden="true" />
              </span>
              <span className="eyebrow eyebrow--muted">Não sabe por onde começar?</span>
              <h3 id="help-title" className={styles.helpTitle}>
                Me conte o contexto. Eu ajudo a definir o caminho.
              </h3>
              <p className={styles.helpText}>
                Se o problema ainda não está claro, a primeira conversa serve para organizar a
                necessidade e indicar a frente mais adequada — sem compromisso.
              </p>
              <div className={styles.helpActions}>
                <a
                  href={getWhatsAppUrl(
                    'Olá! Vim pelo site da Shizu.inc e preciso de ajuda para entender qual solução faz sentido para o meu caso.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--sm"
                >
                  <WhatsAppIcon size={15} />
                  Falar no WhatsApp
                </a>
                <a
                  href={getMailtoUrl('Preciso de ajuda para definir uma solução — Shizu.inc')}
                  className="btn btn--ghost btn--sm"
                >
                  <Mail size={15} aria-hidden="true" />
                  Enviar e-mail
                </a>
              </div>
              <p className={styles.helpNote}>Atendimento direto com o desenvolvedor.</p>
              <span className={styles.helpWatermark} aria-hidden="true">
                ?
              </span>
            </aside>
          </Reveal>
        </div>

        <Reveal>
          <p className={styles.footnote}>
            Desenvolvimento é orçado conforme o escopo. Consultoria e aulas têm valores fixos,
            conforme indicado acima.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
