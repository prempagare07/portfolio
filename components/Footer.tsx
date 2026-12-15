'use client'
import { startTour } from '@/lib/events'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>© {new Date().getFullYear()} Prem Pagare. Built with Next.js, hosted on Vercel.</span>
        <button onClick={startTour}>Replay the site tour</button>
      </div>
    </footer>
  )
}
