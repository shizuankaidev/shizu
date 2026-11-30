import type { MouseEvent } from 'react'

/**
 * Iluminação que segue o cursor em cards.
 * Usa apenas variáveis CSS — sem estado React e sem re-render por movimento.
 */
export function useSpotlight() {
  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const target = event.currentTarget
    const rect = target.getBoundingClientRect()
    target.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    target.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  return { onMouseMove: handleMouseMove }
}
