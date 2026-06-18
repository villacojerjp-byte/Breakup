import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../store/AppContext'
import ProgressRing from '../components/ProgressRing'
import { IconSettings, IconShield, IconSparkle, IconBook, IconFlame, IconChevron } from '../components/Icon'
import { elapsedSince, pad, DAY, daysBetween } from '../lib/time'
import { nextMilestoneProgress, milestoneStatus } from '../lib/milestones'
import { stageForDay, AFFIRMATIONS, dailyIndex } from '../lib/content'
import CheckInSheet from '../components/CheckInSheet'
import { tap, ImpactStyle } from '../lib/haptics'

export default function Home() {
  const { state, now } = useApp()
  const nav = useNavigate()
  const [checkInOpen, setCheckInOpen] = useState(false)

  const el = elapsedSince(state.startDate, now)
  const totalDays = el.totalDays
  const { progress, next } = nextMilestoneProgress(totalDays)
  const { count } = milestoneStatus(totalDays)
  const stage = stageForDay(totalDays)

  const daySeed = Math.floor(now / DAY)
  const affirmation = AFFIRMATIONS[dailyIndex(AFFIRMATIONS.length, daySeed)]

  const goalProgress = Math.min(1, totalDays / state.goalDays)

  const checkedInToday = useMemo(
    () => (state.lastCheckIn ? daysBetween(state.lastCheckIn, now) === 0 : false),
    [state.lastCheckIn, now],
  )

  const greeting = useMemo(() => {
    const h = new Date(now).getHours()
    const part = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
    return state.userName ? `${part}, ${state.userName}` : part
  }, [now, state.userName])

  return (
    <div className="screen has-nav">
      <div className="topbar">
        <div>
          <div className="sub" style={{ fontSize: 13 }}>
            {greeting}
          </div>
          <div className="title">You're staying strong 🔥</div>
        </div>
        <button className="icon-btn" onClick={() => { tap(); nav('/settings') }} aria-label="Settings">
          <IconSettings size={22} />
        </button>
      </div>

      <div className="screen-scroll page-pad">
        {/* HERO RING */}
        <div className="center animate-rise" style={{ marginTop: 8, marginBottom: 6 }}>
          <ProgressRing progress={goalProgress} size={262} stroke={16} gid="home">
            <div className="eyebrow" style={{ marginBottom: 2 }}>
              No contact for
            </div>
            <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1, letterSpacing: '-2px' }}>
              {el.days}
            </div>
            <div className="muted" style={{ fontWeight: 650, marginTop: 2, fontSize: 14 }}>
              {el.days === 1 ? 'day' : 'days'} strong
            </div>
            <div
              className="flex gap-8"
              style={{ marginTop: 12, justifyContent: 'center', fontVariantNumeric: 'tabular-nums' }}
            >
              <TimeChip v={pad(el.hours)} l="hrs" />
              <TimeChip v={pad(el.minutes)} l="min" />
              <TimeChip v={pad(el.seconds)} l="sec" />
            </div>
          </ProgressRing>
        </div>

        {/* goal line */}
        <div className="card animate-rise d1" style={{ padding: '15px 18px', marginTop: 4 }}>
          <div className="row-between" style={{ marginBottom: 10 }}>
            <span className="flex gap-8" style={{ alignItems: 'center', fontSize: 14, fontWeight: 650 }}>
              <IconFlame size={18} className="" />
              Goal: {state.goalDays} days
            </span>
            <span className="muted" style={{ fontSize: 13, fontWeight: 650 }}>
              {Math.round(goalProgress * 100)}%
            </span>
          </div>
          <div className="bar">
            <i style={{ width: `${goalProgress * 100}%` }} />
          </div>
          {next && (
            <div className="muted" style={{ fontSize: 12.5, marginTop: 10 }}>
              Next badge <b style={{ color: 'var(--text-2)' }}>{next.emoji} {next.title}</b> in{' '}
              {Math.max(0, Math.ceil(next.days - totalDays))} days
            </div>
          )}
        </div>

        {/* check-in prompt */}
        {!checkedInToday && (
          <button
            className="card animate-rise d1 card-row"
            style={{
              width: '100%',
              marginTop: 12,
              textAlign: 'left',
              background: 'var(--grad-card)',
              borderColor: 'rgba(139,123,255,0.25)',
            }}
            onClick={() => { tap(); setCheckInOpen(true) }}
          >
            <div className="row-icon" style={{ background: 'rgba(139,123,255,0.2)', color: 'var(--violet-2)' }}>
              <IconBook size={22} />
            </div>
            <div className="row-main">
              <div className="row-title">How are you feeling today?</div>
              <div className="row-sub">Take 30 seconds to check in with yourself</div>
            </div>
            <IconChevron size={20} className="chev" />
          </button>
        )}

        {/* quick actions */}
        <div className="stat-grid animate-rise d2" style={{ marginTop: 12 }}>
          <ActionTile
            color="var(--grad-panic)"
            icon={<IconShield size={22} />}
            title="I miss them"
            sub="Panic button"
            onClick={() => { tap(ImpactStyle.Heavy); nav('/panic') }}
          />
          <ActionTile
            color="linear-gradient(150deg,#34d3c0,#22a3c9)"
            icon={<IconSparkle size={22} />}
            title="Affirmations"
            sub="Daily boost"
            onClick={() => { tap(); nav('/affirmations') }}
          />
        </div>

        {/* daily affirmation */}
        <div className="section-head">
          <span className="h3">Today's affirmation</span>
        </div>
        <div className="quote-card animate-rise d3" onClick={() => { tap(); nav('/affirmations') }}>
          <div className="q-mark">“</div>
          <div className="q-text" style={{ marginTop: -10 }}>
            {affirmation}
          </div>
        </div>

        {/* stage */}
        <div className="section-head">
          <span className="h3">Where you are</span>
          <span className="link" onClick={() => { tap(); nav('/progress') }}>
            Journey →
          </span>
        </div>
        <div className="card animate-rise d4 card-row" onClick={() => { tap(); nav('/progress') }} style={{ cursor: 'pointer' }}>
          <div style={{ fontSize: 40 }}>{stage.emoji}</div>
          <div className="row-main">
            <div className="muted" style={{ fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>
              {stage.range.toUpperCase()}
            </div>
            <div className="h3" style={{ marginTop: 1 }}>
              {stage.title}
            </div>
            <p className="dim" style={{ fontSize: 13.5, marginTop: 6, lineHeight: 1.45 }}>
              {stage.body}
            </p>
          </div>
        </div>

        {/* mini stats */}
        <div className="stat-grid animate-rise d5" style={{ marginTop: 16 }}>
          <div className="stat-tile">
            <div className="v gradient-text">{count}</div>
            <div className="k">Badges earned</div>
          </div>
          <div className="stat-tile">
            <div className="v">{state.cravings.filter((c) => c.resisted).length}</div>
            <div className="k">Urges resisted</div>
          </div>
        </div>
      </div>

      <CheckInSheet open={checkInOpen} onClose={() => setCheckInOpen(false)} />
    </div>
  )
}

function TimeChip({ v, l }: { v: string; l: string }) {
  return (
    <div style={{ textAlign: 'center', minWidth: 38 }}>
      <div style={{ fontSize: 20, fontWeight: 750 }}>{v}</div>
      <div className="muted" style={{ fontSize: 10, fontWeight: 650, letterSpacing: 0.5 }}>
        {l}
      </div>
    </div>
  )
}

function ActionTile({
  color,
  icon,
  title,
  sub,
  onClick,
}: {
  color: string
  icon: React.ReactNode
  title: string
  sub: string
  onClick: () => void
}) {
  return (
    <button className="stat-tile" style={{ textAlign: 'left' }} onClick={onClick}>
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 13,
          display: 'grid',
          placeItems: 'center',
          background: color,
          color: '#fff',
          marginBottom: 12,
        }}
      >
        {icon}
      </div>
      <div className="h3">{title}</div>
      <div className="k" style={{ marginTop: 1 }}>
        {sub}
      </div>
    </button>
  )
}
