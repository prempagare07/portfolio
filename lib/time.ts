const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const idx = (ym: string) => {
  const [y, m] = ym.split('-').map(Number)
  return y * 12 + (m - 1)
}

/** Resolves 'present' to the current month. */
export const resolve = (ym: string, now = new Date()) => (ym === 'present' ? nowYm(now) : ym)

export const months = (a: string, b: string) => idx(b) - idx(a)

export function duration(a: string, b: string, now = new Date()) {
  const n = months(a, resolve(b, now))
  const y = Math.floor(n / 12)
  const m = n % 12
  return [y ? `${y}y` : '', m ? `${m}m` : ''].filter(Boolean).join(' ') || '<1m'
}

export function position(start: string, end: string, from: string, to: string) {
  const total = months(from, to)
  return {
    left: (months(from, start) / total) * 100,
    width: (months(start, end) / total) * 100,
  }
}

export const label = (ym: string) => {
  const [y, m] = ym.split('-').map(Number)
  return `${MONTHS[m - 1]} ${y}`
}

export const formatRange = (a: string, b: string) => `${label(a)} to ${b === 'present' ? 'present' : label(b)}`

export function nowYm(d = new Date()) {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`
}
