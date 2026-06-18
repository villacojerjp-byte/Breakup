import { useMemo, useState } from 'react'
import { useApp } from '../store/AppContext'
import { REASON_SUGGESTIONS } from '../lib/content'
import { toLocalInput, fromLocalInput } from '../lib/time'
import { tap, success, ImpactStyle } from '../lib/haptics'
import { IconHeartCrack, IconShield, IconSparkle, IconTarget, IconCheck, IconBack } from '../components/Icon'

type Step = 0 | 1 | 2 | 3 | 4 | 5

const GOALS = [
  { days: 7, label: '7 days', sub: 'Start small' },
  { days: 30, label: '30 days', sub: 'Most popular', hot: true },
  { days: 90, label: '90 days', sub: 'Rewire your brain' },
  { days: 365, label: '1 year', sub: 'Full transformation' },
]

export default function Onboarding() {
  const { completeOnboarding } = useApp()
  const [step, setStep] = useState<Step>(0)
  const [userName, setUserName] = useState('')
  const [exName, setExName] = useState('')
  const [reasons, setReasons] = useState<string[]>([])
  const [customReason, setCustomReason] = useState('')
  const [startInput, setStartInput] = useState(() => toLocalInput(Date.now()))
  const [goalDays, setGoalDays] = useState(30)

  const totalSteps = 5
  const progress = step / totalSteps

  const next = () => {
    tap()
    setStep((s) => Math.min(5, (s + 1)) as Step)
  }
  const back = () => {
    tap()
    setStep((s) => Math.max(0, (s - 1)) as Step)
  }

  const toggleReason = (r: string) => {
    tap()
    setReasons((cur) => (cur.includes(r) ? cur.filter((x) => x !== r) : [...cur, r]))
  }

  const addCustom = () => {
    const v = customReason.trim()
    if (!v) return
    if (!reasons.includes(v)) setReasons((c) => [...c, v])
    setCustomReason('')
    tap()
  }

  const finish = () => {
    success()
    completeOnboarding({
      userName,
      exName,
      startDate: fromLocalInput(startInput),
      goalDays,
      reasons,
    })
  }

  const allReasons = useMemo(
    () => Array.from(new Set([...REASON_SUGGESTIONS, ...reasons])),
    [reasons],
  )

  return (
    <div className="screen">
      {/* progress bar */}
      {step > 0 && (
        <div style={{ padding: '14px 20px 0', display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="icon-btn" onClick={back} aria-label="Back">
            <IconBack size={20} />
          </button>
          <div className="bar" style={{ flex: 1 }}>
            <i style={{ width: `${progress * 100}%` }} />
          </div>
          <span className="muted" style={{ fontSize: 12.5, fontWeight: 650, width: 30, textAlign: 'right' }}>
            {step}/{totalSteps}
          </span>
        </div>
      )}

      <div className="screen-scroll" style={{ paddingTop: 24 }}>
        {step === 0 && <Welcome onStart={next} />}

        {step === 1 && (
          <Pane
            icon={<IconHeartCrack size={30} />}
            eyebrow="A fresh start"
            title="What should we call you?"
            desc="This is your private space. No accounts, no sharing — just you healing."
          >
            <input
              className="field"
              placeholder="Your first name (optional)"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              autoFocus
            />
            <div style={{ height: 14 }} />
            <label className="label">Who are you going no contact with?</label>
            <input
              className="field"
              placeholder="Their name or initial (optional)"
              value={exName}
              onChange={(e) => setExName(e.target.value)}
            />
          </Pane>
        )}

        {step === 2 && (
          <Pane
            icon={<IconShield size={30} />}
            eyebrow="Your why"
            title="Why are you doing this?"
            desc="On hard days, these reasons are your anchor. Pick the ones that feel true."
          >
            <div className="flex wrap gap-8">
              {allReasons.map((r) => (
                <button
                  key={r}
                  className={`pill ${reasons.includes(r) ? 'active' : ''}`}
                  onClick={() => toggleReason(r)}
                >
                  {reasons.includes(r) && <IconCheck size={14} />}
                  {r}
                </button>
              ))}
            </div>
            <div style={{ height: 16 }} />
            <div className="flex gap-8">
              <input
                className="field"
                placeholder="Add your own reason"
                value={customReason}
                onChange={(e) => setCustomReason(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addCustom()}
              />
              <button className="btn btn-soft btn-sm" style={{ flex: '0 0 auto' }} onClick={addCustom}>
                Add
              </button>
            </div>
          </Pane>
        )}

        {step === 3 && (
          <Pane
            icon={<IconSparkle size={30} />}
            eyebrow="The clock"
            title="When did no contact begin?"
            desc="We'll track every second you stay strong from this moment."
          >
            <input
              className="field"
              type="datetime-local"
              value={startInput}
              max={toLocalInput(Date.now())}
              onChange={(e) => setStartInput(e.target.value)}
            />
            <div className="card mt-16" style={{ background: 'var(--grad-card)', borderColor: 'rgba(139,123,255,0.22)' }}>
              <div className="flex gap-12" style={{ alignItems: 'flex-start' }}>
                <span style={{ fontSize: 22 }}>💡</span>
                <p className="dim" style={{ fontSize: 14.5, lineHeight: 1.5 }}>
                  Just decided right now? Keep it as today. Already a few days in? Set the date you last
                  reached out — your streak starts from there.
                </p>
              </div>
            </div>
          </Pane>
        )}

        {step === 4 && (
          <Pane
            icon={<IconTarget size={30} />}
            eyebrow="Your goal"
            title="Set your first milestone"
            desc="A target gives your mind something to fight for. You can change this anytime."
          >
            <div className="stack-sm">
              {GOALS.map((g) => (
                <button
                  key={g.days}
                  className="row"
                  style={{
                    borderColor: goalDays === g.days ? 'rgba(139,123,255,0.6)' : undefined,
                    background: goalDays === g.days ? 'rgba(139,123,255,0.16)' : undefined,
                  }}
                  onClick={() => {
                    tap()
                    setGoalDays(g.days)
                  }}
                >
                  <div
                    className="row-icon"
                    style={{ background: 'var(--surface-2)', fontSize: 18, fontWeight: 800 }}
                  >
                    {g.days >= 365 ? '∞' : g.days}
                  </div>
                  <div className="row-main">
                    <div className="row-title">
                      {g.label}{' '}
                      {g.hot && (
                        <span style={{ fontSize: 11, color: 'var(--violet-2)', fontWeight: 700 }}>★ popular</span>
                      )}
                    </div>
                    <div className="row-sub">{g.sub}</div>
                  </div>
                  <div
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      border: `2px solid ${goalDays === g.days ? 'var(--violet-2)' : 'var(--border-strong)'}`,
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    {goalDays === g.days && (
                      <span style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--violet-2)' }} />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </Pane>
        )}

        {step === 5 && (
          <Ready userName={userName} reasons={reasons} goalDays={goalDays} />
        )}
      </div>

      {/* footer CTA */}
      <div style={{ padding: '12px 20px calc(18px + var(--safe-bottom))' }}>
        {step === 0 && (
          <button className="btn btn-primary btn-block" onClick={next}>
            Begin my recovery
          </button>
        )}
        {step >= 1 && step <= 3 && (
          <button className="btn btn-primary btn-block" onClick={next}>
            Continue
          </button>
        )}
        {step === 4 && (
          <button className="btn btn-primary btn-block" onClick={next}>
            Almost there
          </button>
        )}
        {step === 5 && (
          <button
            className="btn btn-primary btn-block"
            onClick={() => {
              tap(ImpactStyle.Heavy)
              finish()
            }}
          >
            Start Day One →
          </button>
        )}
      </div>
    </div>
  )
}

function Pane({
  icon,
  eyebrow,
  title,
  desc,
  children,
}: {
  icon: React.ReactNode
  eyebrow: string
  title: string
  desc: string
  children: React.ReactNode
}) {
  return (
    <div className="animate-rise">
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 20,
          display: 'grid',
          placeItems: 'center',
          background: 'var(--grad-card)',
          border: '1px solid rgba(139,123,255,0.25)',
          color: 'var(--violet-2)',
          marginBottom: 18,
        }}
      >
        {icon}
      </div>
      <div className="eyebrow" style={{ marginBottom: 8 }}>
        {eyebrow}
      </div>
      <h1 className="h1" style={{ marginBottom: 10 }}>
        {title}
      </h1>
      <p className="dim" style={{ fontSize: 15.5, marginBottom: 24, lineHeight: 1.5 }}>
        {desc}
      </p>
      {children}
    </div>
  )
}

function Welcome({ onStart }: { onStart: () => void }) {
  return (
    <div className="center animate-rise" style={{ paddingTop: 24 }}>
      <div
        style={{
          width: 110,
          height: 110,
          margin: '0 auto 28px',
          borderRadius: 34,
          display: 'grid',
          placeItems: 'center',
          background: 'var(--grad-hero)',
          boxShadow: 'var(--shadow-glow)',
        }}
      >
        <IconShield size={56} strokeWidth={1.8} className="" />
      </div>
      <div className="eyebrow" style={{ marginBottom: 12 }}>
        No Contact
      </div>
      <h1 className="h1" style={{ fontSize: 34, marginBottom: 14 }}>
        Heal from the
        <br />
        <span className="gradient-text">breakup.</span>
      </h1>
      <p className="dim" style={{ fontSize: 16, lineHeight: 1.55, maxWidth: 320, margin: '0 auto' }}>
        Stay strong, track your no-contact streak, and rebuild yourself one day at a time. You are not
        going back. You are moving on.
      </p>

      <div className="stack-sm" style={{ marginTop: 30, textAlign: 'left' }}>
        {[
          { e: '🔥', t: 'Track every second you stay strong' },
          { e: '🛡️', t: 'A panic button for when you miss them' },
          { e: '🦋', t: 'Watch yourself heal, stage by stage' },
        ].map((f) => (
          <div className="row" key={f.t} style={{ background: 'var(--surface)' }}>
            <div className="row-icon" style={{ background: 'var(--surface-2)', fontSize: 20 }}>
              {f.e}
            </div>
            <div className="row-title">{f.t}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Ready({
  userName,
  reasons,
  goalDays,
}: {
  userName: string
  reasons: string[]
  goalDays: number
}) {
  return (
    <div className="center animate-pop">
      <div style={{ fontSize: 64, marginBottom: 10 }}>🌱</div>
      <div className="eyebrow" style={{ marginBottom: 8 }}>
        You're ready
      </div>
      <h1 className="h1" style={{ marginBottom: 12 }}>
        {userName ? `Let's go, ${userName}.` : "Let's begin."}
      </h1>
      <p className="dim" style={{ fontSize: 15.5, lineHeight: 1.5, marginBottom: 22 }}>
        Your {goalDays}-day journey starts now. We'll be here every step — especially the hard ones.
      </p>

      {reasons.length > 0 && (
        <div className="card" style={{ textAlign: 'left', background: 'var(--grad-card)', borderColor: 'rgba(139,123,255,0.22)' }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>
            Remember why
          </div>
          <div className="stack-sm">
            {reasons.slice(0, 4).map((r) => (
              <div key={r} className="flex gap-8" style={{ alignItems: 'flex-start' }}>
                <IconCheck size={18} className="" />
                <span style={{ fontSize: 14.5 }}>{r}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
