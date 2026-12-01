import { useEffect, useState } from 'react'
import { readRoute, subscribeToRoute, type Route } from '../lib/router'

export type { Route } from '../lib/router'

const pageTitles: Record<Route, string> = {
  sobre: 'Shizu.inc — Desenvolvimento, infraestrutura e segurança',
  servicos: 'Serviços e projetos — Shizu.inc',
}

/**
 * Roteamento leve pela History API, equivalente a um BrowserRouter.
 * A URL permanece limpa: /shizuPortifolio/ e /shizuPortifolio/servicos.
 */
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(readRoute)

  useEffect(() => {
    const syncRoute = () => {
      setRoute(readRoute())
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }

    return subscribeToRoute(syncRoute)
  }, [])

  useEffect(() => {
    document.title = pageTitles[route]
  }, [route])

  return route
}
