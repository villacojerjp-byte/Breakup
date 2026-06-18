import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import type { ReactNode } from 'react'
import type {
  AppState,
  JournalEntry,
  MoodValue,
  RelapseEvent,
  CravingEvent,
  Settings,
} from '../types'
import { loadRaw, saveRaw, removeRaw } from '../lib/storage'

const STORAGE_KEY = 'nocontact.state.v1'

function uid(): string {
  return (
    Math.random().toString(36).slice(2, 10) +
    Math.random().toString(36).slice(2, 6)
  )
}

function makeInitialState(now: number): AppState {
  return {
    onboarded: false,
    userName: '',
    exName: '',
    startDate: now,
    goalDays: 30,
    reasons: [],
    journal: [],
    relapses: [],
    cravings: [],
    longestStreakMs: 0,
    settings: {
      notifications: true,
      haptics: true,
      dailyReminderHour: 20,
    },
    lastCheckIn: 0,
    createdAt: now,
  }
}

interface AppContextValue {
  state: AppState
  ready: boolean
  /** live clock — updates every second */
  now: number
  // onboarding / setup
  completeOnboarding: (data: {
    userName: string
    exName: string
    startDate: number
    goalDays: number
    reasons: string[]
  }) => void
  // mutations
  setStartDate: (ts: number) => void
  setGoalDays: (days: number) => void
  updateProfile: (data: { userName?: string; exName?: string; reasons?: string[] }) => void
  addJournal: (entry: { mood: MoodValue; text: string; triggers: string[] }) => void
  deleteJournal: (id: string) => void
  logCraving: (resisted: boolean) => void
  relapse: (note: string) => void
  updateSettings: (patch: Partial<Settings>) => void
  resetAll: () => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => makeInitialState(Date.now()))
  const [ready, setReady] = useState(false)
  const [now, setNow] = useState(() => Date.now())
  const hydrated = useRef(false)

  // hydrate from storage
  useEffect(() => {
    let alive = true
    ;(async () => {
      const raw = await loadRaw(STORAGE_KEY)
      if (alive && raw) {
        try {
          const parsed = JSON.parse(raw) as Partial<AppState>
          setState((prev) => ({ ...prev, ...parsed, settings: { ...prev.settings, ...parsed.settings } }))
        } catch {
          /* ignore corrupt state */
        }
      }
      hydrated.current = true
      if (alive) setReady(true)
    })()
    return () => {
      alive = false
    }
  }, [])

  // persist whenever state changes (after hydration)
  useEffect(() => {
    if (!hydrated.current) return
    saveRaw(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  // live clock
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  const completeOnboarding = useCallback<AppContextValue['completeOnboarding']>((data) => {
    setState((s) => ({
      ...s,
      onboarded: true,
      userName: data.userName.trim(),
      exName: data.exName.trim(),
      startDate: data.startDate,
      goalDays: data.goalDays,
      reasons: data.reasons,
    }))
  }, [])

  const setStartDate = useCallback<AppContextValue['setStartDate']>((ts) => {
    setState((s) => ({ ...s, startDate: ts }))
  }, [])

  const setGoalDays = useCallback<AppContextValue['setGoalDays']>((days) => {
    setState((s) => ({ ...s, goalDays: days }))
  }, [])

  const updateProfile = useCallback<AppContextValue['updateProfile']>((data) => {
    setState((s) => ({
      ...s,
      userName: data.userName !== undefined ? data.userName : s.userName,
      exName: data.exName !== undefined ? data.exName : s.exName,
      reasons: data.reasons !== undefined ? data.reasons : s.reasons,
    }))
  }, [])

  const addJournal = useCallback<AppContextValue['addJournal']>((entry) => {
    const e: JournalEntry = {
      id: uid(),
      date: Date.now(),
      mood: entry.mood,
      text: entry.text.trim(),
      triggers: entry.triggers,
    }
    setState((s) => ({ ...s, journal: [e, ...s.journal], lastCheckIn: Date.now() }))
  }, [])

  const deleteJournal = useCallback<AppContextValue['deleteJournal']>((id) => {
    setState((s) => ({ ...s, journal: s.journal.filter((j) => j.id !== id) }))
  }, [])

  const logCraving = useCallback<AppContextValue['logCraving']>((resisted) => {
    const c: CravingEvent = { id: uid(), date: Date.now(), resisted }
    setState((s) => ({ ...s, cravings: [c, ...s.cravings] }))
  }, [])

  const relapse = useCallback<AppContextValue['relapse']>((note) => {
    setState((s) => {
      const lostMs = Math.max(0, Date.now() - s.startDate)
      const event: RelapseEvent = { id: uid(), date: Date.now(), note: note.trim(), lostMs }
      return {
        ...s,
        startDate: Date.now(),
        longestStreakMs: Math.max(s.longestStreakMs, lostMs),
        relapses: [event, ...s.relapses],
        cravings: [{ id: uid(), date: Date.now(), resisted: false }, ...s.cravings],
      }
    })
  }, [])

  const updateSettings = useCallback<AppContextValue['updateSettings']>((patch) => {
    setState((s) => ({ ...s, settings: { ...s.settings, ...patch } }))
  }, [])

  const resetAll = useCallback<AppContextValue['resetAll']>(() => {
    removeRaw(STORAGE_KEY)
    setState(makeInitialState(Date.now()))
  }, [])

  const value = useMemo<AppContextValue>(
    () => ({
      state,
      ready,
      now,
      completeOnboarding,
      setStartDate,
      setGoalDays,
      updateProfile,
      addJournal,
      deleteJournal,
      logCraving,
      relapse,
      updateSettings,
      resetAll,
    }),
    [
      state,
      ready,
      now,
      completeOnboarding,
      setStartDate,
      setGoalDays,
      updateProfile,
      addJournal,
      deleteJournal,
      logCraving,
      relapse,
      updateSettings,
      resetAll,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
