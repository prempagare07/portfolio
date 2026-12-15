export const TOUR_KEY = 'pp-tour-v2'
export type TourOutcome = 'done' | 'skipped'

type StorageLike = { getItem(k: string): string | null; setItem(k: string, v: string): void }

export function shouldOfferTour(s: StorageLike): boolean {
  try {
    return s.getItem(TOUR_KEY) === null
  } catch {
    return false
  }
}

export function markTour(s: StorageLike, outcome: TourOutcome) {
  try {
    s.setItem(TOUR_KEY, outcome)
  } catch {
    /* storage unavailable: the offer simply returns next visit */
  }
}

/** Returns the next step index, or -1 when stepping past the last step. */
export function nextIndex(current: number, delta: 1 | -1, total: number): number {
  const n = current + delta
  if (n >= total) return -1
  return Math.max(0, n)
}
