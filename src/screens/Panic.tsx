import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../store/AppContext'
import TopBar from '../components/TopBar'
import Sheet from '../components/Sheet'
import { IconClose, IconWind, IconCheck, IconHeartCrack, IconChevron } from '../components/Icon'
import { PANIC_REMINDERS, DISTRACTIONS } from '../lib/content'
import { elapsedSince, compactDuration } from '../lib/time'
import { tap, success, warn, ImpactStyle } from '../lib/haptics'

type Mode = 'menu' | 'breathe'

export default function Panic() {
  const { state, now, logCraving, relapse } = useApp()
  const nav = useNavigate()
  const [mode, setMode] = useState<Mode>('menu')
  const [reminderIdx, setReminderIdx] = useState(0)
  const [openDistraction, setOpenDistraction] = useState<number | null>(null)
  const [relapseOpen, setRelapseOpen] = useState(false)
  const [stayedOpen, setStayedOpen] = useState(false)

  const el = elapsedSince(state.startDate, now)

  // rotate reminders
  useEffect(() => {
    if (mode !== 'menu') return
    const t = setInterval(() => setReminderIdx((i) => (i + 1) % PANIC_REMINDERS.length), 6500)
    return () => clearInterval(t)
  }, [mode])

  const handleStayed = () => {
    logCraving(true)
    success()
    setStayedOpen(true)
  }

  if (mode === 'breathe') {
    return <Breathe onDone={() => { tap(); setMode('menu') }} />
  }

  return (
    <div className="screen" style={{ background: 'radial-gradient(120% 60% at 50% 0%, rgba(251,113,133,0.22), transparent 60%)' }}>
      <TopBar
        right={
          <button className="icon-btn" onClick={() => { tap(); nav('/home') }} aria-label="Close">
            <IconClose size={22} />
          </button>
        }
      />

      <div className="screen-scroll page-pad">
        <div className="center animate-rise" style={{ marginTop: 6 }}>
          <div className="eyebrow" style={{ color: 'var(--rose)' }}>
            Breathe — you're safe
          </div>
          <h1 className="h1" style={{ marginTop: 10, fontSize: 30 }}>
            This urge will pass.
          </h1>
          <p className="dim" style={{ fontSize: 15.5, marginTop: 10, lineHeight: 1.5 }}>
            You've stayed strong for <b style={{ color: 'var(--text)' }}>{compactDuration(el.totalMs)}</b>.
            Don't let one moment undo it.
          </p>
        </div>

        {/* rotating reminder */}
        <div
          className="quote-card animate-rise d1"
          style={{ marginTop: 22, background: 'var(--grad-panic)', border: 'none', minHeight: 132 }}
          onClick={() => { tap(); setReminderIdx((i) => (i + 1) % PANIC_REMINDERS.length) }}
        >
          <div className="q-text" style={{ color: '#fff', fontSize: 18.5 }}>
            {PANIC_REMINDERS[reminderIdx]}
          </div>
          <div className="flex gap-8" style={{ marginTop: 16, justifyContent: 'center' }}>
            {PANIC_REMINDERS.map((_, i) => (
              <span
                key={i}
                style={{
                  width: i === reminderIdx ? 18 : 6,
                  height: 6,
                  borderRadius: 99,
                  background: i === reminderIdx ? '#fff' : 'rgba(255,255,255,0.4)',
                  transition: 'all .3s',
                }}
              />
            ))}
          </div>
        </div>

        {/* breathe CTA */}
        <button
          className="row animate-rise d2"
          style={{ width: '100%', marginTop: 16, background: 'var(--surface-2)' }}
          onClick={() => { tap(ImpactStyle.Medium); setMode('breathe') }}
        >
          <div className="row-icon" style={{ background: 'var(--grad-calm)', color: '#fff' }}>
            <IconWind size={22} />
          </div>
          <div className="row-main">
            <div className="row-title">Breathe with me</div>
            <div className="row-sub">A 1-minute exercise to calm your body</div>
          </div>
          <IconChevron size={20} className="chev" />
        </button>

        {/* your reasons */}
        {state.reasons.length > 0 && (
          <>
            <div className="section-head">
              <span className="h3">Remember why you left</span>
            </div>
            <div className="card animate-rise d2" style={{ background: 'var(--grad-card)', borderColor: 'rgba(139,123,255,0.22)' }}>
              <div className="stack-sm">
                {state.reasons.map((r) => (
                  <div key={r} className="flex gap-12" style={{ alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--rose)', marginTop: 1 }}>
                      <IconHeartCrack size={18} />
                    </span>
                    <span style={{ fontSize: 15 }}>{r}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* distractions */}
        <div className="section-head">
          <span className="h3">Do this instead</span>
        </div>
        <div className="stack-sm animate-rise d3">
          {DISTRACTIONS.map((d, i) => (
            <button key={d.label} className="row" style={{ width: '100%' }} onClick={() => { tap(); setOpenDistraction(i) }}>
              <div className="row-icon" style={{ background: 'var(--surface-2)', fontSize: 20 }}>
                {d.emoji}
              </div>
              <div className="row-main">
                <div className="row-title">{d.label}</div>
                <div className="row-sub">{d.detail}</div>
              </div>
              <IconChevron size={20} className="chev" />
            </button>
          ))}
        </div>

        {/* outcome buttons */}
        <div className="stack" style={{ marginTop: 28 }}>
          <button className="btn btn-primary btn-block" onClick={handleStayed}>
            <IconCheck size={20} /> I stayed strong
          </button>
          <button
            className="btn btn-ghost btn-block"
            style={{ color: 'var(--text-3)', height: 48 }}
            onClick={() => { warn(); setRelapseOpen(true) }}
          >
            I broke no contact…
          </button>
        </div>
      </div>

      {/* distraction detail */}
      <Sheet open={openDistraction !== null} onClose={() => setOpenDistraction(null)}>
        {openDistraction !== null && (
          <>
            <div style={{ fontSize: 50, textAlign: 'center', marginBottom: 8 }}>
              {DISTRACTIONS[openDistraction].emoji}
            </div>
            <h2 className="h2 center" style={{ marginBottom: 10 }}>
              {DISTRACTIONS[openDistraction].label}
            </h2>
            <p className="dim center" style={{ fontSize: 16, lineHeight: 1.55, marginBottom: 22 }}>
              {DISTRACTIONS[openDistraction].detail}
            </p>
            <button className="btn btn-primary btn-block" onClick={() => { tap(); setOpenDistraction(null) }}>
              On it
            </button>
          </>
        )}
      </Sheet>

      {/* stayed strong celebration */}
      <Sheet open={stayedOpen} onClose={() => { setStayedOpen(false); nav('/home') }}>
        <div className="center">
          <div className="animate-pop" style={{ fontSize: 60, marginBottom: 8 }}>
            💪
          </div>
          <h2 className="h2" style={{ marginBottom: 10 }}>
            That's a win.
          </h2>
          <p className="dim" style={{ fontSize: 15.5, lineHeight: 1.5, marginBottom: 8 }}>
            You felt the urge and you didn't act on it. That's exactly how the craving loses its grip —
            one resisted moment at a time.
          </p>
          <p className="muted" style={{ fontSize: 14, marginBottom: 22 }}>
            Urges resisted: <b style={{ color: 'var(--violet-2)' }}>{state.cravings.filter((c) => c.resisted).length}</b>
          </p>
          <button className="btn btn-primary btn-block" onClick={() => { tap(); setStayedOpen(false); nav('/home') }}>
            Back to my streak
          </button>
        </div>
      </Sheet>

      {/* relapse confirm */}
      <RelapseSheet
        open={relapseOpen}
        streakLabel={compactDuration(el.totalMs)}
        onClose={() => setRelapseOpen(false)}
        onConfirm={(note) => {
          relapse(note)
          warn()
          setRelapseOpen(false)
          nav('/home')
        }}
      />
    </div>
  )
}

function RelapseSheet({
  open,
  streakLabel,
  onClose,
  onConfirm,
}: {
  open: boolean
  streakLabel: string
  onClose: () => void
  onConfirm: (note: string) => void
}) {
  const [note, setNote] = useState('')
  return (
    <Sheet open={open} onClose={onClose}>
      <h2 className="h2" style={{ marginBottom: 8 }}>
        Be honest — no shame.
      </h2>
      <p className="dim" style={{ fontSize: 15, lineHeight: 1.5, marginBottom: 16 }}>
        Slips happen, and they don't erase your progress. Logging it resets the clock but keeps your
        record so you can learn from it. You've still grown.
      </p>
      <div className="card" style={{ background: 'rgba(248,113,133,0.1)', borderColor: 'rgba(248,113,133,0.3)', marginBottom: 16 }}>
        <p style={{ fontSize: 14 }}>
          This will reset your <b>{streakLabel}</b> streak to zero. Your longest streak is still saved.
        </p>
      </div>
      <label className="label">What happened? (optional — for your eyes only)</label>
      <textarea
        className="field"
        placeholder="What triggered it? What can you do differently next time?"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        style={{ minHeight: 90 }}
      />
      <div className="stack" style={{ marginTop: 18 }}>
        <button className="btn btn-soft btn-block" onClick={onClose}>
          Actually, I'm staying strong
        </button>
        <button className="btn btn-danger btn-block" onClick={() => onConfirm(note)}>
          Reset my streak
        </button>
      </div>
    </Sheet>
  )
}

function Breathe({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<'in' | 'hold' | 'out'>('in')
  const [secs, setSecs] = useState(0)

  // cycle: 4s in, 3s hold, 4s out = 11s (matches CSS keyframes)
  useEffect(() => {
    const t = setInterval(() => setSecs((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const m = secs % 11
    if (m < 4) setPhase('in')
    else if (m < 7) setPhase('hold')
    else setPhase('out')
  }, [secs])

  const label = phase === 'in' ? 'Breathe in' : phase === 'hold' ? 'Hold' : 'Breathe out'
  const cycles = Math.floor(secs / 11)

  return (
    <div className="screen" style={{ background: 'radial-gradient(120% 70% at 50% 30%, rgba(124,108,255,0.25), transparent 60%)' }}>
      <TopBar
        right={
          <button className="icon-btn" onClick={onDone} aria-label="Close">
            <IconClose size={22} />
          </button>
        }
      />
      <div className="screen-scroll" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="breath-stage" style={{ flex: 1, justifyContent: 'center' }}>
          <div className="eyebrow">Follow the circle</div>
          <div className="breath-orb">{label}</div>
          <div className="center">
            <div className="muted" style={{ fontSize: 14 }}>
              {cycles} {cycles === 1 ? 'breath' : 'breaths'} taken
            </div>
            <p className="dim" style={{ fontSize: 15, marginTop: 14, maxWidth: 280, lineHeight: 1.5 }}>
              In through your nose… hold… and slowly out through your mouth. Let your shoulders drop.
            </p>
          </div>
        </div>
        <div style={{ padding: '0 0 calc(20px + var(--safe-bottom))' }}>
          <button className="btn btn-soft btn-block" onClick={onDone}>
            I feel calmer
          </button>
        </div>
      </div>
    </div>
  )
}
