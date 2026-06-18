import { useMemo, useState } from 'react'
import { useApp } from '../store/AppContext'
import type { JournalEntry, MoodValue } from '../types'
import CheckInSheet from '../components/CheckInSheet'
import Sheet from '../components/Sheet'
import { IconPlus, IconBook, IconTrash } from '../components/Icon'
import { relativeDay, formatTime, formatDate } from '../lib/time'
import { tap, warn } from '../lib/haptics'

const MOOD_META: Record<MoodValue, { e: string; l: string; c: string }> = {
  1: { e: '😢', l: 'Awful', c: '#fb7185' },
  2: { e: '😞', l: 'Low', c: '#f59e0b' },
  3: { e: '😐', l: 'Okay', c: '#a78bfa' },
  4: { e: '🙂', l: 'Good', c: '#34d3c0' },
  5: { e: '😄', l: 'Great', c: '#4ade80' },
}

export default function Journal() {
  const { state, now, deleteJournal } = useApp()
  const [addOpen, setAddOpen] = useState(false)
  const [detail, setDetail] = useState<JournalEntry | null>(null)

  const grouped = useMemo(() => {
    const groups: { label: string; items: JournalEntry[] }[] = []
    const map = new Map<string, JournalEntry[]>()
    for (const e of state.journal) {
      const label = relativeDay(e.date, now)
      if (!map.has(label)) map.set(label, [])
      map.get(label)!.push(e)
    }
    for (const [label, items] of map) groups.push({ label, items })
    return groups
  }, [state.journal, now])

  const avgMood = useMemo(() => {
    if (!state.journal.length) return 0
    return state.journal.reduce((a, e) => a + e.mood, 0) / state.journal.length
  }, [state.journal])

  return (
    <div className="screen has-nav">
      <div className="topbar">
        <div>
          <div className="title" style={{ fontSize: 22, fontWeight: 800 }}>
            Journal
          </div>
          <div className="sub">{state.journal.length} entries · your private record</div>
        </div>
        <button className="icon-btn" onClick={() => { tap(); setAddOpen(true) }} aria-label="New entry" style={{ background: 'var(--grad-hero)', color: '#fff', borderColor: 'transparent' }}>
          <IconPlus size={22} />
        </button>
      </div>

      <div className="screen-scroll page-pad">
        {state.journal.length > 0 && (
          <div className="stat-grid animate-rise" style={{ marginTop: 6 }}>
            <div className="stat-tile">
              <div className="v">{state.journal.length}</div>
              <div className="k">Total entries</div>
            </div>
            <div className="stat-tile">
              <div className="v" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {MOOD_META[(Math.round(avgMood) || 3) as MoodValue].e}
                <span style={{ fontSize: 18, fontWeight: 700 }}>{avgMood.toFixed(1)}</span>
              </div>
              <div className="k">Average mood</div>
            </div>
          </div>
        )}

        {state.journal.length === 0 ? (
          <EmptyState onAdd={() => { tap(); setAddOpen(true) }} />
        ) : (
          grouped.map((g, gi) => (
            <div key={g.label} className="animate-rise" style={{ animationDelay: `${0.05 * gi}s` }}>
              <div className="section-head">
                <span className="h3">{g.label}</span>
              </div>
              <div className="stack-sm">
                {g.items.map((e) => {
                  const m = MOOD_META[e.mood]
                  return (
                    <button
                      key={e.id}
                      className="row"
                      style={{ width: '100%', alignItems: 'flex-start' }}
                      onClick={() => { tap(); setDetail(e) }}
                    >
                      <div
                        className="row-icon"
                        style={{ background: `${m.c}22`, fontSize: 22, border: `1px solid ${m.c}44` }}
                      >
                        {m.e}
                      </div>
                      <div className="row-main">
                        <div className="row-between">
                          <span className="row-title">{m.l}</span>
                          <span className="muted" style={{ fontSize: 12 }}>
                            {formatTime(e.date)}
                          </span>
                        </div>
                        <div className="row-sub" style={{ whiteSpace: 'normal', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {e.text || (e.triggers.length ? `Triggers: ${e.triggers.join(', ')}` : 'No note added')}
                        </div>
                        {e.triggers.length > 0 && e.text && (
                          <div className="flex wrap gap-8" style={{ marginTop: 8 }}>
                            {e.triggers.slice(0, 3).map((t) => (
                              <span key={t} className="pill" style={{ padding: '4px 9px', fontSize: 11 }}>
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          ))
        )}
      </div>

      <CheckInSheet open={addOpen} onClose={() => setAddOpen(false)} />

      {/* entry detail */}
      <Sheet open={detail !== null} onClose={() => setDetail(null)}>
        {detail && (
          <>
            <div className="flex gap-12" style={{ alignItems: 'center', marginBottom: 16 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: `${MOOD_META[detail.mood].c}22`,
                  border: `1px solid ${MOOD_META[detail.mood].c}44`,
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 30,
                }}
              >
                {MOOD_META[detail.mood].e}
              </div>
              <div>
                <div className="h3">Feeling {MOOD_META[detail.mood].l.toLowerCase()}</div>
                <div className="muted" style={{ fontSize: 13 }}>
                  {formatDate(detail.date)} · {formatTime(detail.date)}
                </div>
              </div>
            </div>

            {detail.triggers.length > 0 && (
              <>
                <label className="label">Triggers</label>
                <div className="flex wrap gap-8" style={{ marginBottom: 18 }}>
                  {detail.triggers.map((t) => (
                    <span key={t} className="pill">
                      {t}
                    </span>
                  ))}
                </div>
              </>
            )}

            {detail.text ? (
              <div className="card" style={{ marginBottom: 18 }}>
                <p style={{ fontSize: 15.5, lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{detail.text}</p>
              </div>
            ) : (
              <p className="muted" style={{ marginBottom: 18 }}>
                No note was written for this entry.
              </p>
            )}

            <button
              className="btn btn-soft btn-block"
              style={{ color: 'var(--rose)' }}
              onClick={() => {
                warn()
                deleteJournal(detail.id)
                setDetail(null)
              }}
            >
              <IconTrash size={18} /> Delete entry
            </button>
          </>
        )}
      </Sheet>
    </div>
  )
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="center animate-rise" style={{ padding: '60px 20px' }}>
      <div
        style={{
          width: 86,
          height: 86,
          margin: '0 auto 20px',
          borderRadius: 26,
          background: 'var(--grad-card)',
          border: '1px solid rgba(139,123,255,0.25)',
          display: 'grid',
          placeItems: 'center',
          color: 'var(--violet-2)',
        }}
      >
        <IconBook size={40} />
      </div>
      <h2 className="h2" style={{ marginBottom: 10 }}>
        Start your journal
      </h2>
      <p className="dim" style={{ fontSize: 15, lineHeight: 1.5, maxWidth: 290, margin: '0 auto 24px' }}>
        Writing how you feel is one of the most proven ways to process a breakup. Even one line a day
        helps your mind heal.
      </p>
      <button className="btn btn-primary" style={{ margin: '0 auto' }} onClick={onAdd}>
        <IconPlus size={20} /> Write first entry
      </button>
    </div>
  )
}
