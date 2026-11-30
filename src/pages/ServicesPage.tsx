import { ServicesHero } from '../components/services/ServicesHero'
import { Projects } from '../components/projects/Projects'
import { Services } from '../components/services/Services'
import { Budget } from '../components/budget/Budget'

export function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <Projects />
      <Services />
      <Budget />
    </>
  )
}
