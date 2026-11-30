/** Rolagem para uma seção interna, respeitando prefers-reduced-motion. */
export function scrollToSection(id: string, delay = 0): void {
  const run = () => {
    const element = document.getElementById(id)
    if (!element) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  if (delay > 0) {
    window.setTimeout(run, delay)
    return
  }

  run()
}

export function scrollToTop(): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
}
