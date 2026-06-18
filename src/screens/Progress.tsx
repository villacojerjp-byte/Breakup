import { useMemo } from 'react'
import { useApp } from '../store/AppContext'
import MoodChart from '../components/MoodChart'
import { STAGES, stageForDay } from '../lib/content'
import { elapsedSince, compactDuration, formatDate, DAY } from '../lib/time'
import { IconFlame, IconCheck, IconShield, IconBook } from '../components/Icon'

export default function Progress() {
  const { state, now } = useApp()
  const el = elapsedSince(state.startDate, now)
  const totalDays = el.totalDays
  const currentStage = stageForDay(totalDays)

  const longestMs = Math.max(state.longestStreakMs, el.totalMs)
  const resisted = state.cravings.filter((c) => c.resisted).length

  // simple wellbeing trend: compare avg mood of recent half vs older half
  const trend = useMemo(() => {
    const j = [...state.journal].sort((a, b) => a.date - b.date)
    if (j.length < 4) return null
    const mid = Math.floor(j.length / 2)
    const older = j.slice(0, mid)
    const recent = j.slice(mid)
    const avg = (arr: typeof j) => arr.reduce((s, e) => s + e.mood, 0) / arr.length
    return avg(recent) - avg(older)
  }, [state.journal])

  return (
    <div className="screen has-nav">
      <div className="topbar">
        <div>
          <div className="title" style={{ fontSize: 22, fontWeight: 800 }}>
            Your progress
          </div>
          <div className="sub">Since {formatDate(state.startDate)}</div>
        </div>
      </div>

      <div className="screen-scroll page-pad">
        {/* stat grid */}
        <div className="stat-grid animate-rise" style={{ marginTop: 6 }}>
          <StatBig icon={<IconFlame size={18} />} value={`${el.days}`} label="Current streak (days)" highlight />
          <StatBig icon={<IconShield size={18} />} value={compactDuration(longestMs)} label="Longest streak" />
          <StatBig icon={<IconCheck size={18} />} value={`${resisted}`} label="Urges resisted" />
          <StatBig icon={<IconBook size={18} />} value={`${state.journal.length}`} label="Journal entries" />
        </div>

        {/* wellbeing trend note */}
        {trend !== null && (
          <div
            className="card animate-rise d1"
            style={{
              marginTop: 14,
              background: trend >= 0 ? 'rgba(74,222,128,0.1)' : 'var(--surface)',
              borderColor: trend >= 0 ? 'rgba(74,222,128,0.3)' : undefined,
            }}
          >
            <div className="flex gap-12" style={{ alignItems: 'center' }}>
              <span style={{ fontSize: 28 }}>{trend >= 0.3 ? '📈' : trend <= -0.3 ? '🌧️' : '➡️'}</span>
              <p style={{ fontSize: 14.5, lineHeight: 1.45 }}>
                {trend >= 0.3
                  ? 'Your mood is trending up compared to when you started. The work is paying off.'
                  : trend <= -0.3
                  ? "You've had some harder days lately. That's part of healing — be kind to yourself."
                  : 'Your mood is holding steady. Consistency is its own kind of progress.'}
              </p>
            </div>
          </div>
        )}

        {/* mood chart */}
        <div className="section-head">
          <span className="h3">Mood trend</span>
        </div>
        <div className="animate-rise d1">
          <MoodChart entries={state.journal} now={now} />
        </div>

        {/* recovery journey */}
        <div className="section-head">
          <span className="h3">Recovery journey</span>
          <span className="muted" style={{ fontSize: 12.5 }}>
            Day {el.days}
          </span>
        </div>
        <div className="animate-rise d2">
          {STAGES.map((s, i) => {
            const reached = totalDays >= s.minDay
            const isCurrent = s.key === currentStage.key
            const nextMin = STAGES[i + 1]?.minDay ?? Infinity
            const inThisStage = totalDays >= s.minDay && totalDays < nextMin
            const stageProg = inThisStage && nextMin !== Infinity
              ? Math.min(1, (totalDays - s.minDay) / (nextMin - s.minDay))
              : reached
              ? 1
              : 0
            return (
              <div key={s.key} className="flex gap-12" style={{ alignItems: 'stretch' }}>
                {/* timeline rail */}
                <div className="flex" style={{ flexDirection: 'column', alignItems: 'center', width: 28 }}>
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      display: 'grid',
                      placeItems: 'center',
                      fontSize: 14,
                      flex: '0 0 auto',
                      background: reached ? 'var(--grad-hero)' : 'var(--surface-2)',
                      border: isCurrent ? '2px solid #fff' : '1px solid var(--border)',
                      boxShadow: isCurrent ? '0 0 0 4px rgba(139,123,255,0.25)' : 'none',
                    }}
                  >
                    {reached ? <IconCheck size={15} className="" /> : <span className="muted" style={{ fontSize: 11 }}>{i + 1}</span>}
                  </div>
                  {i < STAGES.length - 1 && (
                    <div style={{ flex: 1, width: 2, background: reached ? 'rgba(139,123,255,0.5)' : 'var(--border)', minHeight: 16 }} />
                  )}
                </div>

                {/* content */}
                <div
                  className="card"
                  style={{
                    flex: 1,
                    marginBottom: 12,
                    padding: 16,
                    opacity: reached ? 1 : 0.6,
                    borderColor: isCurrent ? 'rgba(139,123,255,0.45)' : undefined,
                    background: isCurrent ? 'var(--grad-card)' : undefined,
                  }}
                >
                  <div className="row-between">
                    <span className="flex gap-8" style={{ alignItems: 'center' }}>
                      <span style={{ fontSize: 22 }}>{s.emoji}</span>
                      <span className="h3">{s.title}</span>
                    </span>
                    {isCurrent && (
                      <span className="pill active" style={{ padding: '4px 10px', fontSize: 11 }}>
                        You're here
                      </span>
                    )}
                  </div>
                  <div className="muted" style={{ fontSize: 12, marginTop: 4, fontWeight: 650, letterSpacing: 0.4 }}>
                    {s.range.toUpperCase()}
                  </div>
                  <p className="dim" style={{ fontSize: 13.5, lineHeight: 1.5, marginTop: 8 }}>
                    {s.body}
                  </p>
                  {inThisStage && nextMin !== Infinity && (
                    <div className="bar" style={{ marginTop: 12 }}>
                      <i style={{ width: `${stageProg * 100}%` }} />
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* relapse history */}
        {state.relapses.length > 0 && (
          <>
            <div className="section-head">
              <span className="h3">Resets</span>
              <span className="muted" style={{ fontSize: 12.5 }}>
                {state.relapses.length} total
              </span>
            </div>
            <div className="card animate-rise" style={{ padding: 16 }}>
              <p className="dim" style={{ fontSize: 13.5, lineHeight: 1.5, marginBottom: 14 }}>
                Every reset is data, not defeat. Look for the pattern — that's how you beat it.
              </p>
              <div className="stack-sm">
                {state.relapses.slice(0, 5).map((r) => (
                  <div key={r.id} className="flex gap-12" style={{ alignItems: 'flex-start' }}>
                    <span style={{ fontSize: 18, marginTop: 1 }}>🔁</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{formatDate(r.date)}</div>
                      <div className="muted" style={{ fontSize: 13 }}>
                        Lost a {compactDuration(r.lostMs)} streak
                        {r.note ? ` · "${r.note}"` : ''}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        <div style={{ height: 8 }} />
      </div>
    </div>
  )
}

function StatBig({
  icon,
  value,
  label,
  highlight,
}: {
  icon: React.ReactNode
  value: string
  label: string
  highlight?: boolean
}) {
  return (
    <div
      className="stat-tile"
      style={{
        background: highlight ? 'var(--grad-card)' : undefined,
        borderColor: highlight ? 'rgba(139,123,255,0.25)' : undefined,
      }}
    >
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: 10,
          display: 'grid',
          placeItems: 'center',
          background: 'var(--surface-2)',
          color: 'var(--violet-2)',
          marginBottom: 10,
        }}
      >
        {icon}
      </div>
      <div className="v" style={{ fontSize: 22 }}>
        {value}
      </div>
      <div className="k">{label}</div>
    </div>
  )
}
