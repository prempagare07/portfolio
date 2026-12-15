'use client'
import Image from 'next/image'
import { useCallback, useState } from 'react'
import type { Span } from '@/lib/content'
import { useRevealOnHash } from '@/lib/reveal'
import { Chevron } from './Icons'

export type CareerRow = Span & { range: string; dur: string }

const kindColor = { education: 'var(--teal)', work: 'var(--amber)' } as const

export function Career({ rows }: { rows: CareerRow[] }) {
  const [open, setOpen] = useState<Set<string>>(() => new Set())
  const toggle = (id: string) =>
    setOpen((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
  const allOpen = open.size === rows.length

  const match = useCallback((h: string) => h.startsWith('career-'), [])
  const reveal = useCallback((h: string) => setOpen((s) => new Set(s).add(h.slice('career-'.length))), [])
  useRevealOnHash(match, reveal)

  return (
    <>
      <div className="expand-bar">
        <button
          type="button"
          className="btn ghost"
          onClick={() => setOpen(allOpen ? new Set() : new Set(rows.map((r) => r.id)))}
        >
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      <ol className="career-list" reversed>
        {rows.map((c) => {
          const isOpen = open.has(c.id)
          const panel = `career-panel-${c.id}`
          return (
            <li key={c.id} id={`career-${c.id}`} className="career-item" style={{ ['--c' as string]: kindColor[c.kind] }}>
              <div className="career-rail" aria-hidden="true">
                <span className={`org-logo${c.logo.wide ? ' wide' : ''}${c.logo.full ? ' full' : ''}`}>
                  <Image src={c.logo.src} alt="" width={96} height={96} />
                </span>
              </div>
              <div className="career-card" data-open={isOpen}>
                <div className="career-top">
                  <div>
                    <p className="career-when">
                      <span>{c.range}</span>
                      <span className="dot" aria-hidden="true" />
                      <span>{c.dur}</span>
                      {c.end === 'present' && <span className="now-pill">Current</span>}
                    </p>
                    <h3>{c.title}</h3>
                    <p className="career-org">
                      <span className="sr-only">{c.logo.alt}. </span>
                      {c.org}, {c.place}
                    </p>
                  </div>
                  <div className="career-metric">
                    <strong>{c.metric.value}</strong>
                    <span>{c.metric.label}</span>
                  </div>
                </div>
                <p className="career-summary">{c.summary}</p>
                <div className="collapse" id={panel} data-open={isOpen} inert={!isOpen}>
                  <div>
                    <ul className="career-points">
                      {c.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                    <ul className="career-tags" aria-label="Tools and topics">
                      <li className="kind">{c.kind === 'work' ? 'Work' : 'School'}</li>
                      {c.tags.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  </div>
                </div>
                <button
                  type="button"
                  className="expand-toggle"
                  aria-expanded={isOpen}
                  aria-controls={panel}
                  onClick={() => toggle(c.id)}
                >
                  {isOpen ? 'Show less' : `Show details (${c.points.length})`}
                  <Chevron />
                </button>
              </div>
            </li>
          )
        })}
      </ol>
    </>
  )
}
