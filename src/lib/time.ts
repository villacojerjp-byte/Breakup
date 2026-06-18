export const SECOND = 1000
export const MINUTE = 60 * SECOND
export const HOUR = 60 * MINUTE
export const DAY = 24 * HOUR

export interface Elapsed {
  days: number
  hours: number
  minutes: number
  seconds: number
  totalMs: number
  totalDays: number
}

export function elapsedSince(start: number, now: number): Elapsed {
  const totalMs = Math.max(0, now - start)
  const days = Math.floor(totalMs / DAY)
  const hours = Math.floor((totalMs % DAY) / HOUR)
  const minutes = Math.floor((totalMs % HOUR) / MINUTE)
  const seconds = Math.floor((totalMs % MINUTE) / SECOND)
  return { days, hours, minutes, seconds, totalMs, totalDays: totalMs / DAY }
}

export function pad(n: number): string {
  return n < 10 ? `0${n}` : `${n}`
}

/** "3d 04h 22m" style compact label */
export function compactDuration(ms: number): string {
  const e = elapsedSince(0, ms)
  if (e.days > 0) return `${e.days}d ${pad(e.hours)}h ${pad(e.minutes)}m`
  if (e.hours > 0) return `${e.hours}h ${pad(e.minutes)}m`
  return `${e.minutes}m`
}

export function startOfDay(ts: number): number {
  const d = new Date(ts)
  d.setHours(0, 0, 0, 0)
  return d.getTime()
}

export function daysBetween(a: number, b: number): number {
  return Math.round((startOfDay(b) - startOfDay(a)) / DAY)
}

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

export function formatDate(ts: number): string {
  const d = new Date(ts)
  return `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`
}

export function formatTime(ts: number): string {
  const d = new Date(ts)
  let h = d.getHours()
  const m = d.getMinutes()
  const ap = h >= 12 ? 'PM' : 'AM'
  h = h % 12 || 12
  return `${h}:${pad(m)} ${ap}`
}

export function relativeDay(ts: number, now: number): string {
  const diff = daysBetween(ts, now)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Yesterday'
  if (diff < 7) return `${diff} days ago`
  return formatDate(ts)
}

/** for <input type="datetime-local"> */
export function toLocalInput(ts: number): string {
  const d = new Date(ts)
  const off = d.getTimezoneOffset()
  const local = new Date(ts - off * MINUTE)
  return local.toISOString().slice(0, 16)
}

export function fromLocalInput(value: string): number {
  return new Date(value).getTime()
}
