'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { featured, profile, projectId } from '@/lib/content'
import { EVENTS, copyEmail, startTour, toggleTheme } from '@/lib/events'

type Item = { label: string; group: string; run: () => void }

const go = (hash: string) => () => {
  location.hash = hash
}

export function Palette() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const items: Item[] = useMemo(
    () => [
      { label: 'Career', group: 'Section', run: go('work') },
      { label: 'Projects', group: 'Section', run: go('projects') },
      { label: 'All GitHub repositories', group: 'Section', run: go('repos') },
      { label: 'Skills', group: 'Section', run: go('skills') },
      { label: 'Contact', group: 'Section', run: go('contact') },
      ...featured.map((p) => ({ label: p.title, group: 'Project', run: go(projectId(p)) })),
      { label: 'Copy email address', group: 'Action', run: () => copyEmail(profile.email) },
      { label: 'Open GitHub profile', group: 'Link', run: () => window.open(profile.github, '_blank', 'noopener') },
      { label: 'Open LinkedIn profile', group: 'Link', run: () => window.open(profile.linkedin, '_blank', 'noopener') },
      { label: 'Switch light or dark theme', group: 'Action', run: toggleTheme },
      { label: 'Take the site tour', group: 'Action', run: startTour },
    ],
    [],
  )

  const shown = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener(EVENTS.palette, onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(EVENTS.palette, onOpen)
    }
  }, [])

  useEffect(() => {
    if (open) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reset the query each time the palette opens
      setQ('')
      setSel(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  if (!open) return null

  const run = (i: Item | undefined) => {
    if (!i) return
    setOpen(false)
    i.run()
  }

  return (
    <div className="palette-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Quick navigation">
        <input
          ref={inputRef}
          placeholder="Where to?"
          value={q}
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={shown[sel] ? `pi-${sel}` : undefined}
          onChange={(e) => {
            setQ(e.target.value)
            setSel(0)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setOpen(false)
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              setSel((s) => Math.min(s + 1, shown.length - 1))
            }
            if (e.key === 'ArrowUp') {
              e.preventDefault()
              setSel((s) => Math.max(s - 1, 0))
            }
            if (e.key === 'Enter') run(shown[sel])
          }}
        />
        <ul id="palette-list" role="listbox">
          {shown.map((i, idx) => (
            <li
              key={i.group + i.label}
              id={`pi-${idx}`}
              role="option"
              aria-selected={idx === sel}
              onMouseEnter={() => setSel(idx)}
              onClick={() => run(i)}
            >
              <span>{i.label}</span>
              <span className="group">{i.group}</span>
            </li>
          ))}
          {shown.length === 0 && <li role="presentation">Nothing matches “{q}”.</li>}
        </ul>
        <div className="hint">
          <span><kbd>↑</kbd> <kbd>↓</kbd> to move</span>
          <span><kbd>Enter</kbd> to open</span>
          <span><kbd>Esc</kbd> to close</span>
        </div>
      </div>
    </div>
  )
}
