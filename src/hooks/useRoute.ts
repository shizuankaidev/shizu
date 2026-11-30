import { useEffect, useState } from 'react'

export type Route = 'sobre' | 'servicos'

const pageTitles: Record<Route, string> = {
  sobre: 'Shizu.inc — Desenvolvimento, infraestrutura e segurança',
  servicos: 'Serviços e projetos — Shizu.inc',
}

function readRoute(): Route {
  const hash = window.location.hash.replace(/^#\/?/, '')
  return hash.startsWith('servicos') ? 'servicos' : 'sobre'
}

/**
 * Roteamento leve por hash.
 *
 * Funciona em qualquer subdiretório e sobrevive a um refresh mesmo se o
 * fallback do servidor não estiver configurado — sem depender de basename.
 */
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(readRoute)

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/sobre')
    }

    const handleHashChange = () => {
      setRoute(readRoute())
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    document.title = pageTitles[route]
  }, [route])

  return route
}
