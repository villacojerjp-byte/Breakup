import type { Milestone } from '../types'

export const MILESTONES: Milestone[] = [
  { id: 'm1', days: 1, title: 'Day One', emoji: '🌱', blurb: 'The hardest step is the first. You took it.' },
  { id: 'm3', days: 3, title: '72 Hours', emoji: '🌤️', blurb: 'The fog is starting to lift.' },
  { id: 'm7', days: 7, title: 'One Week', emoji: '🌿', blurb: 'A full week of choosing yourself.' },
  { id: 'm14', days: 14, title: 'Two Weeks', emoji: '💪', blurb: 'Your new normal is forming.' },
  { id: 'm21', days: 21, title: '21 Days', emoji: '🔁', blurb: 'They say it takes 21 days to build a habit.' },
  { id: 'm30', days: 30, title: 'One Month', emoji: '🌙', blurb: 'A whole month. Look how far you came.' },
  { id: 'm60', days: 60, title: 'Two Months', emoji: '⭐', blurb: 'Steady, strong, and still going.' },
  { id: 'm90', days: 90, title: '90 Days', emoji: '🔥', blurb: 'The science says your brain has rewired.' },
  { id: 'm180', days: 180, title: 'Half a Year', emoji: '🦋', blurb: 'You are not who you were. You transformed.' },
  { id: 'm365', days: 365, title: 'One Year', emoji: '👑', blurb: 'A full year free. You are unrecognizable — in the best way.' },
]

export function milestoneStatus(totalDays: number) {
  const reached = MILESTONES.filter((m) => totalDays >= m.days)
  const next = MILESTONES.find((m) => totalDays < m.days) ?? null
  const last = reached[reached.length - 1] ?? null
  return { reached, next, last, count: reached.length }
}

/** progress (0..1) toward the next milestone, measured from the previous one */
export function nextMilestoneProgress(totalDays: number): { progress: number; next: Milestone | null } {
  const { next, last } = milestoneStatus(totalDays)
  if (!next) return { progress: 1, next: null }
  const floor = last ? last.days : 0
  const span = next.days - floor
  const progress = Math.min(1, Math.max(0, (totalDays - floor) / span))
  return { progress, next }
}
