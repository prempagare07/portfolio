import { useEffect } from 'react'

/**
 * Calls open(id) when the URL hash points at an element inside a collapsed
 * section, so palette and trace links still land on hidden content.
 */
export function useRevealOnHash(match: (hash: string) => boolean, open: (hash: string) => void) {
  useEffect(() => {
    const check = () => {
      const h = decodeURIComponent(location.hash.slice(1))
      if (!h || !match(h)) return
      open(h)
      requestAnimationFrame(() => document.getElementById(h)?.scrollIntoView({ block: 'start' }))
    }
    check()
    window.addEventListener('hashchange', check)
    return () => window.removeEventListener('hashchange', check)
  }, [match, open])
}
