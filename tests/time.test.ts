import { describe, expect, it } from 'vitest'
import { months, duration, position, formatRange } from '@/lib/time'

describe('time helpers', () => {
  it('counts months between YYYY-MM strings', () => {
    expect(months('2018-07', '2022-05')).toBe(46)
  })
  it('formats durations', () => {
    expect(duration('2018-07', '2022-05')).toBe('3y 10m')
    expect(duration('2022-07', '2023-07')).toBe('1y')
    expect(duration('2026-09', '2026-12')).toBe('3m')
  })
  it('positions a span on a window as percentages', () => {
    expect(position('2020-01', '2021-01', '2019-01', '2023-01')).toEqual({ left: 25, width: 25 })
  })
  it('treats present as the current month', () => {
    expect(formatRange('2026-05', 'present')).toBe('May 2026 to present')
    expect(duration('2026-05', 'present', new Date('2026-12-15'))).toBe('7m')
  })
  it('formats a readable range', () => {
    expect(formatRange('2025-08', '2027-05')).toBe('Aug 2025 to May 2027')
  })
})
