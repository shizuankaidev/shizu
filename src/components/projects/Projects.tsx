import { useCallback, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projects, type Project } from '../../data/projects'
import { useBudgetIntent } from '../../context/BudgetIntent'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { FeaturedProject } from './FeaturedProject'
import { ProjectModal } from './ProjectModal'
import styles from './Projects.module.css'

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const close = useCallback(() => setSelected(null), [])
  const { requestBudget } = useBudgetIntent()
  const [featured, ...others] = projects

  return (
    <section id="projetos" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          eyebrow="Projetos"
          id="projects-title"
          title={
            <>
              Soluções em <span className="gradient-text">operação.</span>
            </>
          }
          description="Projetos ativos construídos de ponta a ponta: produto, API, interface e infraestrutura. Cada solução nasce de uma necessidade concreta."
        />

        {featured ? (
          <FeaturedProject project={featured} onOpen={() => setSelected(featured)} />
        ) : null}

        {others.length > 0 ? (
          <div className={styles.grid}>
            {others.map((project) => (
              <Reveal key={project.id}>
                <article className={styles.smallCard}>
                  <div className={styles.smallTop}>
                    <span className={styles.smallStatus}>
                      <i aria-hidden="true" />
                      {project.status}
                    </span>
                    <span className={styles.smallStack}>{project.stack.slice(0, 3).join(' · ')}</span>
                  </div>
                  <h3 className={styles.smallTitle}>{project.name}</h3>
                  <p className={styles.smallText}>{project.summary}</p>
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => setSelected(project)}
                  >
                    Conhecer o projeto
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        ) : null}

        <Reveal>
          <div className={styles.next}>
            <div className={styles.nextCopy}>
              <span className="eyebrow eyebrow--muted">Próximo projeto</span>
              <h3 className={styles.nextTitle}>Seu projeto pode ser o próximo.</h3>
              <p className={styles.nextText}>
                Tem um sistema em mente ou um processo que precisa sair da planilha? A conversa
                começa pelo problema — e termina em uma proposta clara.
              </p>
            </div>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => requestBudget({ service: 'desenvolvimento' })}
            >
              Começar uma conversa
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>

      <ProjectModal project={selected} onClose={close} />
    </section>
  )
}
