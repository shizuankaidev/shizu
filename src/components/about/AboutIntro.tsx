import { Code2, Server, ShieldCheck } from 'lucide-react'
import { site } from '../../data/site'
import { Logo } from '../brand/Logo'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import styles from './AboutIntro.module.css'

const pillars = [
  {
    index: '01',
    title: 'Abordagem',
    text: 'Entender o problema antes de escrever código. Requisitos, dados, permissões e operação entram no desenho da solução desde o início.',
  },
  {
    index: '02',
    title: 'Visão de tecnologia',
    text: 'Tecnologia precisa reduzir atrito e sustentar o negócio. Complexidade só se justifica quando resolve algo real — e precisa ser mantenível.',
  },
  {
    index: '03',
    title: 'Do problema à solução',
    text: 'Transformo necessidades difusas em sistemas claros: fluxos bem definidos, APIs previsíveis, interface objetiva e infraestrutura reproduzível.',
  },
]

export function AboutIntro() {
  return (
    <section className="section" aria-labelledby="sobre-title">
      <div className={styles.glow} aria-hidden="true" />
      <div className="container">
        <SectionHeading
          eyebrow="Sobre mim"
          id="sobre-title"
          title={
            <>
              Software bem construído começa por uma boa{' '}
              <span className="gradient-text">arquitetura.</span>
            </>
          }
          description="Desenvolvimento, infraestrutura e segurança não são etapas separadas. São partes do mesmo sistema — e precisam ser pensadas juntas."
        />

        <div className={styles.grid}>
          <Reveal>
            <aside className={styles.card} aria-label="Cartão de apresentação da Shizu.inc">
              <div className={styles.cardGrid} aria-hidden="true" />
              <div className={styles.cardHead}>
                <Logo size={46} />
                <span className={styles.status}>
                  <i aria-hidden="true" />
                  {site.availability}
                </span>
              </div>

              <p className={styles.brandName}>
                {site.wordmark}
                <span>{site.wordmarkSuffix}</span>
              </p>
              <p className={styles.brandRole}>{site.tagline}</p>

              <div className={styles.cardRule} />

              <ul className={styles.focusList}>
                <li>
                  <Code2 size={15} aria-hidden="true" />
                  Software & APIs
                </li>
                <li>
                  <Server size={15} aria-hidden="true" />
                  Infraestrutura & deploy
                </li>
                <li>
                  <ShieldCheck size={15} aria-hidden="true" />
                  Segurança aplicada
                </li>
              </ul>

              <div className={styles.cardFoot}>
                <span className={styles.footLabel}>Disponibilidade</span>
                <span className={styles.footValue}>Projetos & consultoria</span>
              </div>

              <span className={styles.watermark} aria-hidden="true">
                S
              </span>
            </aside>
          </Reveal>

          <div className={styles.content}>
            <Reveal>
              <p className={styles.statement}>
                Sou desenvolvedor e atuo na interseção entre software, infraestrutura e
                segurança. Pensar o sistema inteiro muda a qualidade da solução: como o
                código é organizado, como a aplicação é publicada e como ela se mantém
                confiável depois da entrega.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className={styles.text}>
                Meu trabalho parte da compreensão do problema — não de uma stack pronta.
                A partir dele, modelo os dados, desenho a arquitetura, implemento, testo e
                acompanho a operação. O objetivo é entregar algo que outra pessoa consiga
                entender, operar e evoluir sem depender de improviso.
              </p>
            </Reveal>

            <div className={styles.pillars}>
              {pillars.map((pillar, index) => (
                <Reveal key={pillar.index} delay={0.1 + index * 0.06}>
                  <article className={styles.pillar}>
                    <span className={styles.pillarIndex}>{pillar.index}</span>
                    <div>
                      <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                      <p className={styles.pillarText}>{pillar.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
