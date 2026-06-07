import { describe, expect, it } from 'vitest'
import { addDays, differenceInDays, eachDay, toDate } from '../src/utils/date.js'

describe('date utilities', () => {
  it('parses date-only strings in local time', () => {
    const date = toDate('2026-06-07')
    expect(date.getFullYear()).toBe(2026)
    expect(date.getMonth()).toBe(5)
    expect(date.getDate()).toBe(7)
  })

  it('calculates day differences across daylight-saving boundaries', () => {
    expect(differenceInDays('2026-03-09', '2026-03-07')).toBe(2)
  })

  it('creates an inclusive timeline', () => {
    const days = eachDay('2026-06-01', '2026-06-03')
    expect(days).toHaveLength(3)
    expect(addDays(days[0], 2)).toEqual(days[2])
  })
})
