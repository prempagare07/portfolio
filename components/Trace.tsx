import { career } from '@/lib/content'
import { duration, nowYm, position, resolve } from '@/lib/time'

const FROM = '2018-01'
const TO = '2027-09'

type Row = { label: string; sub?: string; start: string; end: string; color: string; href: string; depth: number }

const kindColor = { education: 'var(--teal)', work: 'var(--amber-bar)' } as const

// Project spans nested under the current degree. Dates are approximate (from commit activity).
const children: Row[] = [
  { label: 'margin', sub: ' LA Hacks win', start: '2026-04', end: '2026-05', color: 'var(--cobalt)', href: '#project-margin', depth: 2 },
  { label: 'BYTE', sub: ' award', start: '2026-08', end: '2026-12', color: 'var(--cobalt)', href: '#project-Adaptive-Context-for-LLM-Based-Software-Debugging', depth: 2 },
  { label: 'soc-triage-agent', start: '2026-09', end: '2026-12', color: 'var(--cobalt)', href: '#project-soc-triage-agent', depth: 2 },
  { label: 'way-out', start: '2026-11', end: '2026-12', color: 'var(--cobalt)', href: '#project-way-out', depth: 2 },
]

export function Trace() {
  const now = nowYm()
  const chronological = [...career].sort((x, y) => x.start.localeCompare(y.start))
  const rows: Row[] = chronological.flatMap((s) => {
    const row: Row = {
      label: s.id,
      sub: s.kind === 'work' ? ' work' : ' school',
      start: s.start,
      end: resolve(s.end),
      color: kindColor[s.kind],
      href: `#career-${s.id}`,
      depth: 0,
    }
    return s.id === 'asu' ? [row, ...children] : [row]
  })
  const nowPos = position(FROM, now, FROM, TO).width
  const years = Array.from({ length: 10 }, (_, i) => 2018 + i)

  return (
    <figure className="trace" data-tour="trace" aria-labelledby="trace-caption">
      <figcaption className="trace-bar" id="trace-caption">
        <span>
          trace <b>prem.pagare</b>
        </span>
        <span>
          spans <b>{rows.length}</b>
        </span>
        <span>
          role <b>applied AI engineer</b>
        </span>
        <span className="trace-legend" aria-hidden="true">
          <span style={{ ['--c' as string]: 'var(--teal)' }}>school</span>
          <span style={{ ['--c' as string]: 'var(--amber-bar)' }}>work</span>
          <span style={{ ['--c' as string]: 'var(--cobalt)' }}>projects</span>
        </span>
      </figcaption>
      <div className="trace-body">
        {rows.map((r, i) => {
          const { left, width } = position(r.start, r.end, FROM, TO)
          const flip = left + width > 82
          return (
            <a
              key={r.label}
              href={r.href}
              className="trace-row"
              aria-label={`${r.label}: ${duration(r.start, r.end)}`}
              style={{ ['--depth' as string]: r.depth }}
            >
              <span className="trace-label">
                {r.depth ? '└ ' : ''}
                {r.label}
                {r.sub && <span className="sub">{r.sub}</span>}
              </span>
              <span className="trace-track">
                <span
                  className="span-bar"
                  data-child={r.depth > 0}
                  data-flip={flip}
                  style={{
                    left: `${left}%`,
                    width: `max(${width}%, 6px)`,
                    ['--c' as string]: r.color,
                    ['--delay' as string]: `${0.15 + i * 0.12}s`,
                  }}
                >
                  <span className="dur">{duration(r.start, r.end)}</span>
                </span>
              </span>
            </a>
          )
        })}
        <div className="trace-axis" aria-hidden="true">
          <span />
          <div className="ticks">
            {years.map((y) => (
              <span key={y} style={{ left: `${position(FROM, `${y}-01`, FROM, TO).width}%` }}>
                {y}
              </span>
            ))}
          </div>
        </div>
        <NowLine pct={nowPos} />
      </div>
    </figure>
  )
}

function NowLine({ pct }: { pct: number }) {
  return (
    <div className="trace-now" aria-hidden="true">
      <span />
      <div className="trace-now-track">
        <div className="now-line" style={{ left: `${pct}%` }}>
          <span>now</span>
        </div>
      </div>
    </div>
  )
}
