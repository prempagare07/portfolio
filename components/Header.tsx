'use client'
import { useEffect, useState } from 'react'
import { openPalette, startTour, toggleTheme } from '@/lib/events'
import { Compass, Search, SunMoon } from './Icons'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [mac, setMac] = useState(true)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- platform is only known on the client
    setMac(/Mac|iPhone|iPad/.test(navigator.platform))
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    links.forEach((l) => {
      const el = document.querySelector(l.href)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="wrap header-row">
        <a className="brand" href="#top" aria-label="Prem Pagare, back to top">
          <span className="logo" aria-hidden="true">PP</span>
          <span className="brand-name">PREM PAGARE</span>
        </a>
        <nav className="nav" aria-label="Sections">
          {links.map((l) => (
            <a key={l.href} href={l.href} aria-current={active === l.href ? 'true' : undefined}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="header-tools">
          <button className="palette-trigger" onClick={openPalette} data-tour="palette" aria-label="Open quick navigation">
            <Search size={15} />
            <span className="label">Jump to</span>
            <kbd>{mac ? '⌘K' : 'Ctrl K'}</kbd>
          </button>
          <button className="icon-btn" onClick={startTour} aria-label="Take the site tour" title="Take the site tour">
            <Compass />
          </button>
          <button className="icon-btn" onClick={toggleTheme} aria-label="Switch light or dark theme" title="Switch theme">
            <SunMoon />
          </button>
        </div>
      </div>
    </header>
  )
}
