export const GITHUB_USER = 'prempagare07'

export type RawRepo = {
  name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  fork: boolean
  archived: boolean
  pushed_at: string
  homepage: string | null
  topics?: string[]
}

export type Repo = {
  name: string
  title: string
  url: string
  description: string | null
  language: string | null
  stars: number
  updated: string
  homepage: string | null
  topics: string[]
}

const HIDDEN = new Set(['portfolio'])

function titleFrom(name: string) {
  return name
    .replace(/[-_]master$/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function safeUrl(u: string | null) {
  const v = u?.trim()
  if (!v) return null
  try {
    const url = new URL(v)
    return url.protocol === 'https:' || url.protocol === 'http:' ? v : null
  } catch {
    return null
  }
}

export function normalizeRepos(raw: RawRepo[]): Repo[] {
  return raw
    .filter((r) => !r.fork && !r.archived && !HIDDEN.has(r.name))
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
    .map((r) => ({
      name: r.name,
      title: titleFrom(r.name),
      url: r.html_url,
      description: r.description?.trim() || null,
      language: r.language,
      stars: r.stargazers_count,
      updated: r.pushed_at.slice(0, 10),
      homepage: safeUrl(r.homepage),
      topics: r.topics ?? [],
    }))
}

/**
 * Server-only. Fetches public repos from GitHub and caches them for 6 hours (ISR).
 * Falls back to the snapshot committed in lib/repos-snapshot.json if GitHub is unreachable
 * or rate-limited, so a build never fails because of GitHub.
 */
export async function getRepos(): Promise<{ repos: Repo[]; live: boolean }> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio-site',
  }
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed&type=owner`,
      { headers, next: { revalidate: 21600 } },
    )
    if (!res.ok) throw new Error(`GitHub ${res.status}`)
    const data = (await res.json()) as RawRepo[]
    return { repos: normalizeRepos(data), live: true }
  } catch {
    const snapshot = (await import('./repos-snapshot.json')).default as RawRepo[]
    return { repos: normalizeRepos(snapshot), live: false }
  }
}
