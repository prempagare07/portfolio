'use client'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { EVENTS, startTour } from '@/lib/events'
import { Compass } from './Icons'
import { markTour, nextIndex, shouldOfferTour, type TourOutcome } from '@/lib/tour'

type Step = { target: string; title: string; body: string }

const STEPS: Step[] = [
  {
    target: '[data-tour="trace"]',
    title: 'My career, drawn as a trace',
    body: 'Each bar is a stretch of school, work or a project, laid out the way an observability tool draws a request. Select any bar to read the details.',
  },
  {
    target: '#projects .showcase-item',
    title: 'Projects and how they work',
    body: 'Each project has its own image, the pipeline it runs from first input to final action, and links to the code and any live demo.',
  },
  {
    target: '[data-tour="explorer"] .explorer-head',
    title: 'Every public repository',
    body: 'This list syncs from GitHub automatically, so new work shows up here without a redeploy. Search it or filter by language.',
  },
  {
    target: '[data-tour="contact"]',
    title: 'Get in touch',
    body: 'Send a message straight from here, or copy my email address with one click.',
  },
  {
    target: '[data-tour="palette"]',
    title: 'Jump anywhere',
    body: 'Press ⌘K, or Ctrl K on Windows, to jump to a section, copy my email, switch theme or replay this tour.',
  },
]

type Rect = { top: number; left: number; width: number; height: number }
const PAD = 8

function measure(sel: string): Rect | null {
  const el = document.querySelector(sel)
  if (!el) return null
  const r = el.getBoundingClientRect()
  const top = Math.max(r.top - PAD, 8)
  const bottom = Math.min(r.bottom + PAD, window.innerHeight - 8)
  return { top, left: r.left - PAD, width: r.width + PAD * 2, height: Math.max(bottom - top, 24) }
}

export function Tour() {
  const [offer, setOffer] = useState(false)
  const [step, setStep] = useState(-1)
  const [rect, setRect] = useState<Rect | null>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const [cardH, setCardH] = useState(200)

  // First visit: offer the tour after the hero has had a moment to land.
  useEffect(() => {
    const t = window.setTimeout(() => {
      if (shouldOfferTour(localStorage)) setOffer(true)
    }, 1400)
    const start = () => {
      setOffer(false)
      setStep(0)
    }
    window.addEventListener(EVENTS.tour, start)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener(EVENTS.tour, start)
    }
  }, [])

  const end = useCallback((outcome: TourOutcome) => {
    markTour(localStorage, outcome)
    setOffer(false)
    setStep(-1)
    setRect(null)
  }, [])

  const go = useCallback(
    (delta: 1 | -1) => {
      const n = nextIndex(step, delta, STEPS.length)
      if (n === -1) end('done')
      else setStep(n)
    },
    [step, end],
  )

  // Scroll the current target into view, then keep the spotlight aligned.
  useEffect(() => {
    if (step < 0) return
    const sel = STEPS[step].target
    const el = document.querySelector(sel)
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (el && sel !== '[data-tour="palette"]') {
      const tall = el.getBoundingClientRect().height > window.innerHeight * 0.55
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: tall ? 'start' : 'center' })
    }
    let raf = 0
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setRect(measure(sel)))
    }
    update()
    const settle = window.setTimeout(update, 450)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    cardRef.current?.focus({ preventScroll: true })
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(settle)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [step])

  useLayoutEffect(() => {
    if (cardRef.current) setCardH(cardRef.current.offsetHeight)
  }, [step, rect])

  useEffect(() => {
    if (step < 0 && !offer) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') end('skipped')
      if (step < 0) return
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [step, offer, go, end])

  if (offer && step < 0) {
    return (
      <aside className="tour-offer" role="dialog" aria-labelledby="tour-offer-title">
        <h2 id="tour-offer-title">First time here?</h2>
        <p>A five-step tour shows you how this site is laid out. It takes about thirty seconds.</p>
        <div className="actions">
          <button className="btn" onClick={() => { setOffer(false); setStep(0) }}>Show me around</button>
          <button className="btn quiet" onClick={() => end('skipped')}>Skip</button>
        </div>
      </aside>
    )
  }

  if (step < 0) return null
  const s = STEPS[step]
  const vw = typeof window === 'undefined' ? 1024 : window.innerWidth
  const vh = typeof window === 'undefined' ? 768 : window.innerHeight
  const cardW = Math.min(352, vw - 32)
  let top = vh / 2 - cardH / 2
  let left = vw / 2 - cardW / 2
  if (rect) {
    const below = rect.top + rect.height + 14
    const above = rect.top - cardH - 14
    if (below + cardH < vh - 8) top = below
    else if (above > 8) top = above
    else top = Math.max(8, vh - cardH - 16)
    left = Math.min(Math.max(16, rect.left), vw - cardW - 16)
  }

  return (
    <div className="tour-layer" role="dialog" aria-modal="true" aria-labelledby="tour-title">
      {rect && <div className="tour-hole" style={rect} />}
      <div className="tour-card" ref={cardRef} tabIndex={-1} style={{ top, left }}>
        <h2 id="tour-title">{s.title}</h2>
        <p>{s.body}</p>
        <div className="tour-foot">
          <div className="tour-progress" aria-label={`Step ${step + 1} of ${STEPS.length}`}>
            {STEPS.map((_, i) => (
              <i key={i} data-on={i === step} />
            ))}
          </div>
          <button className="btn quiet" onClick={() => end('skipped')}>Skip tour</button>
          {step > 0 && (
            <button className="btn ghost" onClick={() => go(-1)}>Back</button>
          )}
          <button className="btn" onClick={() => go(1)} autoFocus>
            {step === STEPS.length - 1 ? 'Finish' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  )
}

/** A visible way back into the tour, for people who skipped the first offer. */
export function TourButton() {
  return (
    <button type="button" className="btn outline-light" onClick={startTour}>
      <Compass size={16} />
      Take the tour
    </button>
  )
}
