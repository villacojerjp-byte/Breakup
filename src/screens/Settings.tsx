import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../store/AppContext'
import TopBar from '../components/TopBar'
import Sheet from '../components/Sheet'
import {
  IconCalendar,
  IconTarget,
  IconHeartCrack,
  IconBell,
  IconTrash,
  IconChevron,
  IconSparkle,
  IconShield,
} from '../components/Icon'
import { toLocalInput, fromLocalInput, formatDate } from '../lib/time'
import { REASON_SUGGESTIONS } from '../lib/content'
import { tap, warn, success } from '../lib/haptics'

type SheetKind = null | 'profile' | 'date' | 'goal' | 'reasons' | 'reset'

const GOAL_OPTIONS = [7, 14, 30, 60, 90, 180, 365]

export default function Settings() {
  const { state, setStartDate, setGoalDays, updateProfile, updateSettings, resetAll } = useApp()
  const nav = useNavigate()
  const [sheet, setSheet] = useState<SheetKind>(null)

  // local edit buffers
  const [name, setName] = useState(state.userName)
  const [ex, setEx] = useState(state.exName)
  const [dateInput, setDateInput] = useState(toLocalInput(state.startDate))
  const [goal, setGoal] = useState(state.goalDays)
  const [reasons, setReasons] = useState<string[]>(state.reasons)
  const [customReason, setCustomReason] = useState('')

  const open = (k: SheetKind) => {
    tap()
    // refresh buffers on open
    setName(state.userName)
    setEx(state.exName)
    setDateInput(toLocalInput(state.startDate))
    setGoal(state.goalDays)
    setReasons(state.reasons)
    setSheet(k)
  }

  const toggleReason = (r: string) => {
    tap()
    setReasons((c) => (c.includes(r) ? c.filter((x) => x !== r) : [...c, r]))
  }

  const allReasons = Array.from(new Set([...REASON_SUGGESTIONS, ...reasons]))

  return (
    <div className="screen">
      <TopBar title="Settings" back onBack={() => nav('/home')} />

      <div className="screen-scroll page-pad">
        {/* profile card */}
        <button
          className="card card-row animate-rise"
          style={{ width: '100%', textAlign: 'left', marginTop: 6, background: 'var(--grad-card)', borderColor: 'rgba(139,123,255,0.22)' }}
          onClick={() => open('profile')}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 18,
              background: 'var(--grad-hero)',
              display: 'grid',
              placeItems: 'center',
              fontSize: 24,
              fontWeight: 800,
              color: '#fff',
            }}
          >
            {state.userName ? state.userName[0].toUpperCase() : '🌱'}
          </div>
          <div className="row-main">
            <div className="h3">{state.userName || 'Your profile'}</div>
            <div className="muted" style={{ fontSize: 13 }}>
              {state.exName ? `No contact with ${state.exName}` : 'Tap to edit your details'}
            </div>
          </div>
          <IconChevron size={20} className="chev" />
        </button>

        {/* journey group */}
        <div className="section-head">
          <span className="eyebrow">Your journey</span>
        </div>
        <div className="stack-sm animate-rise d1">
          <SettingRow
            icon={<IconCalendar size={20} />}
            title="No-contact start"
            value={formatDate(state.startDate)}
            onClick={() => open('date')}
          />
          <SettingRow
            icon={<IconTarget size={20} />}
            title="Goal"
            value={`${state.goalDays} days`}
            onClick={() => open('goal')}
          />
          <SettingRow
            icon={<IconHeartCrack size={20} />}
            title="My reasons"
            value={`${state.reasons.length} listed`}
            onClick={() => open('reasons')}
          />
        </div>

        {/* preferences */}
        <div className="section-head">
          <span className="eyebrow">Preferences</span>
        </div>
        <div className="stack-sm animate-rise d2">
          <ToggleRow
            icon={<IconBell size={20} />}
            title="Daily reminders"
            sub="A gentle nudge to check in"
            value={state.settings.notifications}
            onChange={(v) => { tap(); updateSettings({ notifications: v }) }}
          />
          <ToggleRow
            icon={<IconSparkle size={20} />}
            title="Haptics"
            sub="Vibration feedback"
            value={state.settings.haptics}
            onChange={(v) => { tap(); updateSettings({ haptics: v }) }}
          />
        </div>

        {/* about */}
        <div className="section-head">
          <span className="eyebrow">About</span>
        </div>
        <div className="card animate-rise d3" style={{ padding: 18 }}>
          <div className="flex gap-12" style={{ alignItems: 'center', marginBottom: 12 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 13,
                background: 'var(--grad-hero)',
                display: 'grid',
                placeItems: 'center',
                color: '#fff',
              }}
            >
              <IconShield size={22} />
            </div>
            <div>
              <div className="h3">No Contact</div>
              <div className="muted" style={{ fontSize: 12.5 }}>
                Breakup Recovery · v1.0.0
              </div>
            </div>
          </div>
          <p className="dim" style={{ fontSize: 13.5, lineHeight: 1.5 }}>
            Everything you write stays on your device. No accounts, no tracking, no judgement — just a
            quiet place to heal. You've got this. 💜
          </p>
        </div>

        {/* danger */}
        <button
          className="btn btn-soft btn-block animate-rise d4"
          style={{ marginTop: 22, color: 'var(--rose)' }}
          onClick={() => { warn(); setSheet('reset') }}
        >
          <IconTrash size={18} /> Reset all data
        </button>
      </div>

      {/* ===== Sheets ===== */}
      <Sheet open={sheet === 'profile'} onClose={() => setSheet(null)}>
        <h2 className="h2" style={{ marginBottom: 18 }}>
          Edit profile
        </h2>
        <label className="label">Your name</label>
        <input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your first name" />
        <div style={{ height: 14 }} />
        <label className="label">Going no contact with</label>
        <input className="field" value={ex} onChange={(e) => setEx(e.target.value)} placeholder="Their name or initial" />
        <button
          className="btn btn-primary btn-block"
          style={{ marginTop: 22 }}
          onClick={() => { success(); updateProfile({ userName: name, exName: ex }); setSheet(null) }}
        >
          Save
        </button>
      </Sheet>

      <Sheet open={sheet === 'date'} onClose={() => setSheet(null)}>
        <h2 className="h2" style={{ marginBottom: 8 }}>
          No-contact start
        </h2>
        <p className="muted" style={{ fontSize: 14, marginBottom: 18 }}>
          Adjust when your current streak began. This changes your day count.
        </p>
        <input
          className="field"
          type="datetime-local"
          value={dateInput}
          max={toLocalInput(Date.now())}
          onChange={(e) => setDateInput(e.target.value)}
        />
        <button
          className="btn btn-primary btn-block"
          style={{ marginTop: 22 }}
          onClick={() => { success(); setStartDate(fromLocalInput(dateInput)); setSheet(null) }}
        >
          Save
        </button>
      </Sheet>

      <Sheet open={sheet === 'goal'} onClose={() => setSheet(null)}>
        <h2 className="h2" style={{ marginBottom: 18 }}>
          Set your goal
        </h2>
        <div className="flex wrap gap-12">
          {GOAL_OPTIONS.map((g) => (
            <button
              key={g}
              className={`pill ${goal === g ? 'active' : ''}`}
              style={{ padding: '10px 16px', fontSize: 15 }}
              onClick={() => { tap(); setGoal(g) }}
            >
              {g >= 365 ? '1 year' : `${g} days`}
            </button>
          ))}
        </div>
        <button
          className="btn btn-primary btn-block"
          style={{ marginTop: 24 }}
          onClick={() => { success(); setGoalDays(goal); setSheet(null) }}
        >
          Save goal
        </button>
      </Sheet>

      <Sheet open={sheet === 'reasons'} onClose={() => setSheet(null)}>
        <h2 className="h2" style={{ marginBottom: 8 }}>
          My reasons
        </h2>
        <p className="muted" style={{ fontSize: 14, marginBottom: 18 }}>
          These show up on the panic screen when you need them most.
        </p>
        <div className="flex wrap gap-8" style={{ marginBottom: 16 }}>
          {allReasons.map((r) => (
            <button key={r} className={`pill ${reasons.includes(r) ? 'active' : ''}`} onClick={() => toggleReason(r)}>
              {r}
            </button>
          ))}
        </div>
        <div className="flex gap-8">
          <input
            className="field"
            placeholder="Add a reason"
            value={customReason}
            onChange={(e) => setCustomReason(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && customReason.trim()) {
                setReasons((c) => [...c, customReason.trim()])
                setCustomReason('')
              }
            }}
          />
          <button
            className="btn btn-soft btn-sm"
            style={{ flex: '0 0 auto' }}
            onClick={() => {
              if (customReason.trim()) {
                setReasons((c) => [...c, customReason.trim()])
                setCustomReason('')
                tap()
              }
            }}
          >
            Add
          </button>
        </div>
        <button
          className="btn btn-primary btn-block"
          style={{ marginTop: 22 }}
          onClick={() => { success(); updateProfile({ reasons }); setSheet(null) }}
        >
          Save reasons
        </button>
      </Sheet>

      <Sheet open={sheet === 'reset'} onClose={() => setSheet(null)}>
        <div className="center" style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 50, marginBottom: 8 }}>⚠️</div>
          <h2 className="h2" style={{ marginBottom: 10 }}>
            Reset everything?
          </h2>
          <p className="dim" style={{ fontSize: 15, lineHeight: 1.5 }}>
            This permanently erases your streak, journal, badges and all settings. This cannot be
            undone.
          </p>
        </div>
        <div className="stack" style={{ marginTop: 18 }}>
          <button className="btn btn-soft btn-block" onClick={() => setSheet(null)}>
            Keep my progress
          </button>
          <button
            className="btn btn-danger btn-block"
            onClick={() => {
              warn()
              resetAll()
              setSheet(null)
              nav('/home')
            }}
          >
            Erase everything
          </button>
        </div>
      </Sheet>
    </div>
  )
}

function SettingRow({
  icon,
  title,
  value,
  onClick,
}: {
  icon: React.ReactNode
  title: string
  value: string
  onClick: () => void
}) {
  return (
    <button className="row" style={{ width: '100%' }} onClick={onClick}>
      <div className="row-icon" style={{ background: 'var(--surface-2)', color: 'var(--violet-2)' }}>
        {icon}
      </div>
      <div className="row-main">
        <div className="row-title">{title}</div>
      </div>
      <span className="muted" style={{ fontSize: 14, marginRight: 4 }}>
        {value}
      </span>
      <IconChevron size={18} className="chev" />
    </button>
  )
}

function ToggleRow({
  icon,
  title,
  sub,
  value,
  onChange,
}: {
  icon: React.ReactNode
  title: string
  sub: string
  value: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <div className="row" style={{ width: '100%' }}>
      <div className="row-icon" style={{ background: 'var(--surface-2)', color: 'var(--violet-2)' }}>
        {icon}
      </div>
      <div className="row-main">
        <div className="row-title">{title}</div>
        <div className="row-sub">{sub}</div>
      </div>
      <button
        role="switch"
        aria-checked={value}
        onClick={() => onChange(!value)}
        style={{
          width: 52,
          height: 31,
          borderRadius: 999,
          padding: 3,
          background: value ? 'var(--grad-hero)' : 'var(--surface-strong)',
          transition: 'background .25s',
          flex: '0 0 auto',
          display: 'flex',
          justifyContent: value ? 'flex-end' : 'flex-start',
        }}
      >
        <span
          style={{
            width: 25,
            height: 25,
            borderRadius: '50%',
            background: '#fff',
            boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
            transition: 'all .25s',
          }}
        />
      </button>
    </div>
  )
}
