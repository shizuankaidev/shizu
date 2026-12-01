import type { MouseEvent } from 'react'

export type Route = 'sobre' | 'servicos'

/** O Vite já publica o base com barra final: /shizuPortifolio/. */
const BASENAME = import.meta.env.BASE_URL
const ROUTE_CHANGE_EVENT = 'shizu:routechange'

const paths: Record<Route, string> = {
  sobre: BASENAME,
  servicos: `${BASENAME}servicos`,
}

/** URL pública de uma rota, sem '#'. */
export function routePath(route: Route): string {
  return paths[route]
}

function routeFromPathname(pathname: string): Route {
  const baseWithoutSlash = BASENAME.replace(/\/$/, '')
  const relative =
    pathname === baseWithoutSlash ? '' : pathname.slice(BASENAME.length)
  return relative.replace(/^\/+/, '').startsWith('servicos') ? 'servicos' : 'sobre'
}

/** Lê a rota diretamente do pathname, o que mantém deep links e refresh funcionando. */
export function readRoute(): Route {
  return routeFromPathname(window.location.pathname)
}

function isSamePath(left: string, right: string): boolean {
  return left === right || left.replace(/\/+$/, '') === right.replace(/\/+$/, '')
}

/** Navega com a History API: SEM recarregar a página e SEM '#'. */
export function navigate(route: Route, options: { replace?: boolean } = {}): void {
  const path = routePath(route)
  if (isSamePath(window.location.pathname, path)) return

  if (options.replace) {
    window.history.replaceState(null, '', path)
  } else {
    window.history.pushState(null, '', path)
  }

  window.dispatchEvent(new Event(ROUTE_CHANGE_EVENT))
}

/** Escuta voltas/avanços do navegador e navegações internas. */
export function subscribeToRoute(listener: () => void): () => void {
  window.addEventListener('popstate', listener)
  window.addEventListener(ROUTE_CHANGE_EVENT, listener)

  return () => {
    window.removeEventListener('popstate', listener)
    window.removeEventListener(ROUTE_CHANGE_EVENT, listener)
  }
}

/** Handler para links internas: preserva clique com Ctrl/Cmd, botão médio etc. */
export function routeClick(route: Route, onNavigate?: () => void) {
  return (event: MouseEvent<HTMLAnchorElement>): void => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.currentTarget.target === '_blank'
    ) {
      return
    }

    event.preventDefault()
    navigate(route)
    onNavigate?.()
  }
}
