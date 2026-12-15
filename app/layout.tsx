import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/500.css'
import '@fontsource/ibm-plex-sans/600.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import './globals.css'
import { profile } from '@/lib/content'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio-black-six-fp8yw5hirs.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name}, applied AI engineer`,
  description: `${profile.fullName}: applied AI engineer working on ${profile.focus.toLowerCase()}. M.S. Computer Science at Arizona State University.`,
  openGraph: {
    title: `${profile.name}, applied AI engineer`,
    description: profile.focus,
    type: 'website',
    images: ['/images/prem.jpeg'],
  },
  icons: { icon: '/icon.svg' },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#EDF0F4' },
    { media: '(prefers-color-scheme: dark)', color: '#0D1220' },
  ],
}

// Applies the saved theme before paint so there is no flash.
const themeScript = `try{var t=localStorage.getItem('pp-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  )
}
