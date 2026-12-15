import { getRepos } from '@/lib/github'

export const revalidate = 21600

/** Public JSON of the repositories shown on the site. Handy for future widgets. */
export async function GET() {
  const { repos, live } = await getRepos()
  return Response.json({ live, count: repos.length, repos })
}
