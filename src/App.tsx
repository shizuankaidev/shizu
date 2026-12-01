import type { MouseEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { BudgetIntentProvider } from './context/BudgetIntent'
import { useRoute } from './hooks/useRoute'
import { Navbar } from './components/layout/Navbar'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { Footer } from './components/layout/Footer'
import { FloatingContact } from './components/layout/FloatingContact'
import { AboutPage } from './pages/AboutPage'
import { ServicesPage } from './pages/ServicesPage'

function skipToContent(event: MouseEvent<HTMLAnchorElement>) {
  // Evita que o href auxiliar altere a URL: a navegação usa a History API.
  event.preventDefault()
  const main = document.getElementById('conteudo')
  if (!main) return
  main.focus({ preventScroll: true })
  main.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function Shell() {
  const route = useRoute()
  const reduced = useReducedMotion()

  return (
    <>
      <a className="skip-link" href="#conteudo" onClick={skipToContent}>
        Pular para o conteúdo
      </a>

      <ScrollProgress />
      <Navbar route={route} />

      <main id="conteudo" tabIndex={-1}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={route}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduced ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            {route === 'sobre' ? <AboutPage /> : <ServicesPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <FloatingContact />
    </>
  )
}

export default function App() {
  return (
    <BudgetIntentProvider>
      <Shell />
    </BudgetIntentProvider>
  )
}
