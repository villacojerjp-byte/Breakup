import { useState } from 'react'
import Sheet from './Sheet'
import { useApp } from '../store/AppContext'
import type { MoodValue } from '../types'
import { TRIGGER_OPTIONS } from '../lib/content'
import { tap, success } from '../lib/haptics'
import { IconCheck } from './Icon'

const MOODS: { v: MoodValue; e: string; l: string }[] = [
  { v: 1, e: '😢', l: 'Awful' },
  { v: 2, e: '😞', l: 'Low' },
  { v: 3, e: '😐', l: 'Okay' },
  { v: 4, e: '🙂', l: 'Good' },
  { v: 5, e: '😄', l: 'Great' },
]

export default function CheckInSheet({
  open,
  onClose,
  onSaved,
}: {
  open: boolean
  onClose: () => void
  onSaved?: () => void
}) {
  const { addJournal } = useApp()
  const [mood, setMood] = useState<MoodValue | null>(null)
  const [text, setText] = useState('')
  const [triggers, setTriggers] = useState<string[]>([])

  const reset = () => {
    setMood(null)
    setText('')
    setTriggers([])
  }

  const close = () => {
    onClose()
    setTimeout(reset, 250)
  }

  const toggleTrigger = (t: string) => {
    tap()
    setTriggers((c) => (c.includes(t) ? c.filter((x) => x !== t) : [...c, t]))
  }

  const save = () => {
    if (!mood) return
    addJournal({ mood, text, triggers })
    success()
    onSaved?.()
    close()
  }

  return (
    <Sheet open={open} onClose={close}>
      <h2 className="h2" style={{ marginBottom: 4 }}>
        Daily check-in
      </h2>
      <p className="muted" style={{ fontSize: 14, marginBottom: 20 }}>
        Naming how you feel takes its power back.
      </p>

      <label className="label">How do you feel right now?</label>
      <div className="mood-row" style={{ marginBottom: 22 }}>
        {MOODS.map((m) => (
          <button
            key={m.v}
            className={`mood-btn ${mood === m.v ? 'sel' : ''}`}
            onClick={() => { tap(); setMood(m.v) }}
            aria-label={m.l}
          >
            {m.e}
          </button>
        ))}
      </div>

      <label className="label">Anything tug at you today? (optional)</label>
      <div className="flex wrap gap-8" style={{ marginBottom: 20 }}>
        {TRIGGER_OPTIONS.map((t) => (
          <button
            key={t}
            className={`pill ${triggers.includes(t) ? 'active' : ''}`}
            onClick={() => toggleTrigger(t)}
          >
            {triggers.includes(t) && <IconCheck size={13} />}
            {t}
          </button>
        ))}
      </div>

      <label className="label">Write it out (optional)</label>
      <textarea
        className="field"
        placeholder="What's on your mind today?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        className="btn btn-primary btn-block"
        style={{ marginTop: 20 }}
        disabled={!mood}
        onClick={save}
      >
        Save check-in
      </button>
    </Sheet>
  )
}
