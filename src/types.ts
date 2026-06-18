export type MoodValue = 1 | 2 | 3 | 4 | 5

export interface JournalEntry {
  id: string
  date: number // epoch ms
  mood: MoodValue
  text: string
  triggers: string[]
}

export interface RelapseEvent {
  id: string
  date: number
  note: string
  /** streak length (ms) that was lost */
  lostMs: number
}

export interface CravingEvent {
  id: string
  date: number
  /** true if the user resisted, false if they relapsed */
  resisted: boolean
}

export interface Settings {
  notifications: boolean
  haptics: boolean
  dailyReminderHour: number
}

export interface AppState {
  onboarded: boolean
  /** user's first name (optional) */
  userName: string
  /** name/initial of the ex (optional) */
  exName: string
  /** epoch ms — when the current no-contact streak started */
  startDate: number
  /** the streak the user is aiming for, in days */
  goalDays: number
  /** the reasons the user listed for going no contact */
  reasons: string[]
  journal: JournalEntry[]
  relapses: RelapseEvent[]
  cravings: CravingEvent[]
  /** longest streak ever achieved, in ms */
  longestStreakMs: number
  settings: Settings
  /** ms epoch of last daily check-in done, to gate the prompt */
  lastCheckIn: number
  createdAt: number
}

export interface Milestone {
  id: string
  days: number
  title: string
  emoji: string
  blurb: string
}
