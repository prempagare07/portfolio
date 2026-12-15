export const dynamic = 'force-dynamic'

export function GET() {
  return Response.json({ ok: true, time: new Date().toISOString(), commit: process.env.VERCEL_GIT_COMMIT_SHA ?? 'local' })
}
