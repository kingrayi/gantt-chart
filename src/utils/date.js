const DAY_IN_MS = 24 * 60 * 60 * 1000

export function toDate(value) {
  if (value instanceof Date) {
    return new Date(value.getFullYear(), value.getMonth(), value.getDate())
  }

  if (typeof value === 'string') {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
    if (match) {
      return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    }
  }

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    throw new TypeError(`Invalid date value: ${String(value)}`)
  }

  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function addDays(value, amount) {
  const date = toDate(value)
  date.setDate(date.getDate() + amount)
  return date
}

export function differenceInDays(later, earlier) {
  const end = toDate(later)
  const start = toDate(earlier)
  const utcEnd = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate())
  const utcStart = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate())
  return Math.round((utcEnd - utcStart) / DAY_IN_MS)
}

export function eachDay(start, end) {
  const count = Math.max(0, differenceInDays(end, start))
  return Array.from({ length: count + 1 }, (_, index) => addDays(start, index))
}

export function formatDay(value, locale = 'zh-CN') {
  return new Intl.DateTimeFormat(locale, {
    month: 'numeric',
    day: 'numeric'
  }).format(toDate(value))
}

export function formatWeekday(value, locale = 'zh-CN') {
  return new Intl.DateTimeFormat(locale, {
    weekday: 'short'
  }).format(toDate(value))
}

export function isSameDay(left, right) {
  return differenceInDays(left, right) === 0
}
