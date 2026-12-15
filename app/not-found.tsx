import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="wrap" style={{ padding: '20vh 0' }}>
      <h1 style={{ fontSize: 'var(--step-3)' }}>This page doesn&apos;t exist</h1>
      <p style={{ marginTop: '1rem', color: 'var(--mute)' }}>
        The link may be out of date. <Link href="/">Go to the home page</Link>.
      </p>
    </main>
  )
}
