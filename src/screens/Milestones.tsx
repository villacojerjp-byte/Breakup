import { useState } from 'react'
import { useApp } from '../store/AppContext'
import type { Milestone } from '../types'
import Sheet from '../components/Sheet'
import { IconLock, IconCheck } from '../components/Icon'
import { MILESTONES, milestoneStatus } from '../lib/milestones'
import { elapsedSince } from '../lib/time'
import { tap } from '../lib/haptics'

export default function Milestones() {
  const { state, now } = useApp()
  const el = elapsedSince(state.startDate, now)
  const totalDays = el.totalDays
  const { count, next } = milestoneStatus(totalDays)
  const [sel, setSel] = useState<Milestone | null>(null)

  const pct = Math.round((count / MILESTONES.length) * 100)

  return (
    <div className="screen has-nav">
      <div className="topbar">
        <div>
          <div className="title" style={{ fontSize: 22, fontWeight: 800 }}>
            Badges
          </div>
          <div className="sub">
            {count} of {MILESTONES.length} unlocked
          </div>
        </div>
      </div>

      <div className="screen-scroll page-pad">
        {/* hero summary */}
        <div className="card card-glow animate-rise" style={{ background: 'var(--grad-card)', borderColor: 'rgba(139,123,255,0.25)', marginTop: 6 }}>
          <div className="flex gap-12" style={{ alignItems: 'center' }}>
            <div style={{ fontSize: 46 }}>{count > 0 ? milestoneStatus(totalDays).last?.emoji : '🌱'}</div>
            <div style={{ flex: 1 }}>
              <div className="h3">
                {count > 0 ? milestoneStatus(totalDays).last?.title : 'Just getting started'}
              </div>
              <div className="muted" style={{ fontSize: 13, marginTop: 2 }}>
                {next
                  ? `${Math.max(0, Math.ceil(next.days - totalDays))} days to ${next.title}`
                  : 'You unlocked everything. Legend.'}
              </div>
            </div>
            <div className="center">
              <div className="h2 gradient-text">{pct}%</div>
            </div>
          </div>
          <div className="bar" style={{ marginTop: 14 }}>
            <i style={{ width: `${pct}%` }} />
          </div>
        </div>

        {/* badge grid */}
        <div className="section-head">
          <span className="h3">All milestones</span>
        </div>
        <div className="badge-grid animate-rise d1">
          {MILESTONES.map((m) => {
            const unlocked = totalDays >= m.days
            return (
              <button
                key={m.id}
                className={`badge ${unlocked ? 'unlocked' : ''}`}
                onClick={() => { tap(); setSel(m) }}
              >
                {unlocked ? (
                  <span className="lock" style={{ color: 'var(--green)' }}>
                    <IconCheck size={16} />
                  </span>
                ) : (
                  <span className="lock">
                    <IconLock size={15} />
                  </span>
                )}
                <span className="emoji">{m.emoji}</span>
                <span className="b-title">{m.title}</span>
                <span className="b-sub">{m.days === 365 ? '1 year' : `${m.days} days`}</span>
              </button>
            )
          })}
        </div>

        <p className="muted center" style={{ fontSize: 13, marginTop: 22, lineHeight: 1.5, padding: '0 12px' }}>
          Every badge is a version of you that didn't give up. Keep going — the next one is closer than
          it feels.
        </p>
      </div>

      {/* detail */}
      <Sheet open={sel !== null} onClose={() => setSel(null)}>
        {sel && (
          <div className="center">
            {(() => {
              const unlocked = totalDays >= sel.days
              return (
                <>
                  <div
                    className="animate-pop"
                    style={{
                      fontSize: 70,
                      marginBottom: 10,
                      filter: unlocked ? 'none' : 'grayscale(1) opacity(0.4)',
                    }}
                  >
                    {sel.emoji}
                  </div>
                  <div className="eyebrow" style={{ marginBottom: 6 }}>
                    {unlocked ? 'Unlocked' : `${sel.days === 365 ? '1 year' : `${sel.days} days`} milestone`}
                  </div>
                  <h2 className="h2" style={{ marginBottom: 10 }}>
                    {sel.title}
                  </h2>
                  <p className="dim" style={{ fontSize: 16, lineHeight: 1.55, marginBottom: 18 }}>
                    {sel.blurb}
                  </p>
                  {unlocked ? (
                    <div className="pill active" style={{ margin: '0 auto', display: 'inline-flex' }}>
                      <IconCheck size={15} /> Achieved
                    </div>
                  ) : (
                    <div className="card" style={{ background: 'var(--surface)' }}>
                      <div className="bar">
                        <i style={{ width: `${Math.min(100, (totalDays / sel.days) * 100)}%` }} />
                      </div>
                      <p className="muted" style={{ fontSize: 13.5, marginTop: 12 }}>
                        {Math.max(0, Math.ceil(sel.days - totalDays))} more days to unlock this badge.
                      </p>
                    </div>
                  )}
                </>
              )
            })()}
          </div>
        )}
      </Sheet>
    </div>
  )
}
