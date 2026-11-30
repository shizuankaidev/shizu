import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import type { Project } from '../../data/projects'
import { useBudgetIntent } from '../../context/BudgetIntent'
import { useSpotlight } from '../../hooks/useSpotlight'
import { Reveal } from '../ui/Reveal'
import { ProjectMockup } from './ProjectMockup'
import styles from './FeaturedProject.module.css'

type FeaturedProjectProps = {
  project: Project
  onOpen: () => void
}

export function FeaturedProject({ project, onOpen }: FeaturedProjectProps) {
  const { requestBudget } = useBudgetIntent()
  const spotlight = useSpotlight()

  return (
    <Reveal>
      <article
        className={styles.card}
        aria-labelledby={`project-title-${project.id}`}
        {...spotlight}
      >
        <div className={styles.visual}>
          <ProjectMockup />
        </div>

        <div className={styles.content}>
          <div className={styles.top}>
            <span className={styles.status}>
              <i aria-hidden="true" />
              {project.status}
            </span>
            <span className={styles.index}>01 / em destaque</span>
          </div>

          <h3 id={`project-title-${project.id}`} className={styles.name}>
            {project.name}
          </h3>
          <p className={styles.tagline}>{project.tagline}</p>

          <p className={styles.description}>{project.summary}</p>

          <ul className={styles.features} aria-label={`Recursos do ${project.name}`}>
            {project.features.map((feature) => (
              <li key={feature}>
                <Check size={12} strokeWidth={3} aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>

          <div className={styles.stack} aria-label="Tecnologias utilizadas">
            {project.stack.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>

          <div className={styles.actions}>
            <button type="button" className="btn btn--primary" onClick={onOpen}>
              {project.cta}
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() =>
                requestBudget({
                  service: 'desenvolvimento',
                  project: project.name,
                })
              }
            >
              Solicitar orçamento
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  )
}
