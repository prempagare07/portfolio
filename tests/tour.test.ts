import { describe, expect, it } from 'vitest'
import { TOUR_KEY, shouldOfferTour, markTour, nextIndex } from '@/lib/tour'

function memoryStorage() {
  const m = new Map<string, string>()
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }
}

describe('tour state', () => {
  it('offers the tour on a first visit only', () => {
    const s = memoryStorage()
    expect(shouldOfferTour(s)).toBe(true)
    markTour(s, 'skipped')
    expect(shouldOfferTour(s)).toBe(false)
    expect(s.getItem(TOUR_KEY)).toBe('skipped')
  })

  it('does not offer when storage throws (private mode)', () => {
    const s = { getItem: () => { throw new Error('denied') }, setItem: () => { throw new Error('denied') } }
    expect(shouldOfferTour(s)).toBe(false)
    expect(() => markTour(s, 'done')).not.toThrow()
  })

  it('clamps step navigation and signals the end', () => {
    expect(nextIndex(0, -1, 5)).toBe(0)
    expect(nextIndex(2, 1, 5)).toBe(3)
    expect(nextIndex(4, 1, 5)).toBe(-1)
  })
})
