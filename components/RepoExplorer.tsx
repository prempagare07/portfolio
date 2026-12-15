'use client'
import { useMemo, useState } from 'react'
import type { Repo } from '@/lib/github'

const LANG_COLORS: Record<string, string> = {
  Python: '#3572A5', JavaScript: '#d4b300', TypeScript: '#3178c6', Java: '#b07219', C: '#555c66',
  CSS: '#663399', PHP: '#4F5D95', TeX: '#3D6117', 'Jupyter Notebook': '#DA5B0B',
}

const LIMIT = 10

export function RepoExplorer({ repos, live, featured }: { repos: Repo[]; live: boolean; featured: string[] }) {
  const [q, setQ] = useState('')
  const [lang, setLang] = useState<string | null>(null)
  const [all, setAll] = useState(false)
  const featuredSet = useMemo(() => new Set(featured), [featured])

  const langs = useMemo(() => {
    const counts = new Map<string, number>()
    repos.forEach((r) => r.language && counts.set(r.language, (counts.get(r.language) ?? 0) + 1))
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([l]) => l)
  }, [repos])

  const shown = repos.filter((r) => {
    if (lang && r.language !== lang) return false
    if (!q) return true
    const hay = `${r.name} ${r.description ?? ''} ${r.topics.join(' ')}`.toLowerCase()
    return hay.includes(q.toLowerCase())
  })

  const filtering = q !== '' || lang !== null
  const visible = all || filtering ? shown : shown.slice(0, LIMIT)

  return (
    <div className="explorer" data-tour="explorer">
      <div className="explorer-head">
        <div>
          <h3>Everything on GitHub</h3>
          <p>
            {repos.length} public repositories, {live ? 'synced from GitHub every few hours' : 'from the last GitHub sync'}.
          </p>
        </div>
        <div className="explorer-controls">
          <label className="sr-only" htmlFor="repo-search">Search repositories</label>
          <input
            id="repo-search"
            className="search"
            type="search"
            placeholder="Search repositories"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
      </div>
      <div className="chips" role="group" aria-label="Filter by language">
        <button className="chip" aria-pressed={lang === null} onClick={() => setLang(null)}>All</button>
        {langs.map((l) => (
          <button key={l} className="chip" aria-pressed={lang === l} onClick={() => setLang(lang === l ? null : l)}>
            {l}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="empty">No repositories match that search. Clear the filter to see all {repos.length}.</p>
      ) : (
        <table className="repo-table">
          <thead>
            <tr>
              <th scope="col">Repository</th>
              <th scope="col" className="hide-sm">Language</th>
              <th scope="col">Last push</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => (
              <tr key={r.name}>
                <td className="repo-name">
                  <a href={r.url} target="_blank" rel="noreferrer">{r.name}</a>
                  {featuredSet.has(r.name) && (
                    <a className="badge" href={`#project-${r.name}`}>highlighted above</a>
                  )}
                  {r.homepage && (
                    <a className="badge" href={r.homepage} target="_blank" rel="noreferrer">live</a>
                  )}
                  {r.description && <div className="desc">{r.description}</div>}
                </td>
                <td className="hide-sm">
                  {r.language ? (
                    <span className="lang-dot" style={{ ['--c' as string]: LANG_COLORS[r.language] }}>{r.language}</span>
                  ) : (
                    <span className="num">n/a</span>
                  )}
                </td>
                <td className="num">{r.updated}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {!filtering && shown.length > LIMIT && (
        <div className="more-row">
          <button className="btn ghost" onClick={() => setAll((a) => !a)} aria-expanded={all}>
            {all ? 'Show recent repositories only' : `Show all ${shown.length} repositories`}
          </button>
        </div>
      )}
    </div>
  )
}
