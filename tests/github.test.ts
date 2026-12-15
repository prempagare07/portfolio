import { describe, expect, it } from 'vitest'
import { normalizeRepos, type RawRepo } from '@/lib/github'

const raw = (over: Partial<RawRepo>): RawRepo => ({
  name: 'x', html_url: 'https://github.com/prempagare07/x', description: null, language: null,
  stargazers_count: 0, fork: false, archived: false, pushed_at: '2025-01-01T00:00:00Z', homepage: null, topics: [],
  ...over,
})

describe('normalizeRepos', () => {
  it('sorts by most recent push and maps fields', () => {
    const out = normalizeRepos([
      raw({ name: 'old', pushed_at: '2020-01-01T00:00:00Z', language: 'C' }),
      raw({ name: 'new', pushed_at: '2026-12-01T00:00:00Z', description: 'hi', homepage: 'https://a.dev' }),
    ])
    expect(out.map((r) => r.name)).toEqual(['new', 'old'])
    expect(out[0]).toMatchObject({ description: 'hi', homepage: 'https://a.dev', updated: '2026-12-01' })
    expect(out[1].language).toBe('C')
  })

  it('drops forks, archived repos, the portfolio itself and blank homepages', () => {
    const out = normalizeRepos([
      raw({ name: 'fork', fork: true }),
      raw({ name: 'arch', archived: true }),
      raw({ name: 'portfolio' }),
      raw({ name: 'keep', homepage: '   ' }),
    ])
    expect(out.map((r) => r.name)).toEqual(['keep'])
    expect(out[0].homepage).toBeNull()
  })

  it('turns repo names into readable titles', () => {
    const [r] = normalizeRepos([raw({ name: 'Pathfinding-Visualizer-master' })])
    expect(r.title).toBe('Pathfinding Visualizer')
  })

  it('ignores non-http homepages', () => {
    const [r] = normalizeRepos([raw({ homepage: 'javascript:alert(1)' })])
    expect(r.homepage).toBeNull()
  })
})
