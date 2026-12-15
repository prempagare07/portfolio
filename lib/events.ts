'use client'
export const EVENTS = { tour: 'pp:tour', palette: 'pp:palette', toast: 'pp:toast' } as const

export const startTour = () => window.dispatchEvent(new Event(EVENTS.tour))
export const openPalette = () => window.dispatchEvent(new Event(EVENTS.palette))
export const toast = (message: string) => window.dispatchEvent(new CustomEvent(EVENTS.toast, { detail: message }))

export function toggleTheme() {
  const root = document.documentElement
  const current = root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  const next = current === 'dark' ? 'light' : 'dark'
  root.dataset.theme = next
  try {
    localStorage.setItem('pp-theme', next)
  } catch {}
}

export async function copyEmail(email: string) {
  try {
    await navigator.clipboard.writeText(email)
    toast('Email copied')
  } catch {
    window.location.href = `mailto:${email}`
  }
}
