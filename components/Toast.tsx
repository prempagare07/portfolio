'use client'
import { useEffect, useState } from 'react'
import { EVENTS } from '@/lib/events'

export function Toast() {
  const [msg, setMsg] = useState<string | null>(null)
  useEffect(() => {
    let t = 0
    const on = (e: Event) => {
      setMsg((e as CustomEvent<string>).detail)
      window.clearTimeout(t)
      t = window.setTimeout(() => setMsg(null), 2200)
    }
    window.addEventListener(EVENTS.toast, on)
    return () => window.removeEventListener(EVENTS.toast, on)
  }, [])
  return (
    <div aria-live="polite" className="sr-live">
      {msg && <div className="toast">{msg}</div>}
    </div>
  )
}
