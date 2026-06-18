import { useState } from 'react'
import TopBar from '../components/TopBar'
import { AFFIRMATIONS, QUOTES } from '../lib/content'
import { IconSparkle, IconHeart, IconChevron } from '../components/Icon'
import { tap, success } from '../lib/haptics'

interface Card {
  kind: 'affirmation' | 'quote'
  text: string
  author?: string
}

const DECK: Card[] = [
  ...AFFIRMATIONS.map((t) => ({ kind: 'affirmation' as const, text: t })),
  ...QUOTES.map((q) => ({ kind: 'quote' as const, text: q.text, author: q.author })),
]

const GRADS = [
  'linear-gradient(160deg,#7c6cff,#b06cff,#f472b6)',
  'linear-gradient(160deg,#4f46e5,#7c3aed,#db2777)',
  'linear-gradient(160deg,#0ea5e9,#6366f1,#8b5cf6)',
  'linear-gradient(160deg,#34d3c0,#3b82f6,#7c3aed)',
  'linear-gradient(160deg,#f59e0b,#ef4444,#ec4899)',
]

export default function Affirmations() {
  const [idx, setIdx] = useState(0)
  const [liked, setLiked] = useState<Set<number>>(new Set())
  const [anim, setAnim] = useState(0)

  const card = DECK[idx]
  const grad = GRADS[idx % GRADS.length]

  const next = () => {
    tap()
    setIdx((i) => (i + 1) % DECK.length)
    setAnim((a) => a + 1)
  }

  const toggleLike = () => {
    success()
    setLiked((s) => {
      const n = new Set(s)
      if (n.has(idx)) n.delete(idx)
      else n.add(idx)
      return n
    })
  }

  return (
    <div className="screen">
      <TopBar title="Affirmations" sub={`${idx + 1} of ${DECK.length}`} back />

      <div className="screen-scroll" style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingBottom: 20 }}>
          <div
            key={anim}
            className="animate-pop"
            style={{
              borderRadius: 30,
              padding: '40px 28px',
              minHeight: 340,
              background: grad,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              boxShadow: '0 20px 60px rgba(124,108,255,0.35)',
              position: 'relative',
              overflow: 'hidden',
            }}
            onClick={next}
          >
            <div style={{ position: 'absolute', top: -30, right: -10, fontSize: 160, opacity: 0.12, fontFamily: 'Georgia, serif' }}>
              “
            </div>
            <div className="flex" style={{ marginBottom: 18 }}>
              <span
                className="pill"
                style={{ background: 'rgba(255,255,255,0.18)', borderColor: 'rgba(255,255,255,0.25)', color: '#fff' }}
              >
                <IconSparkle size={14} />
                {card.kind === 'affirmation' ? 'Affirmation' : 'Reminder'}
              </span>
            </div>
            <p style={{ fontSize: 26, fontWeight: 750, lineHeight: 1.3, color: '#fff', letterSpacing: '-0.3px' }}>
              {card.text}
            </p>
            {card.author && (
              <p style={{ marginTop: 16, color: 'rgba(255,255,255,0.8)', fontSize: 14, fontWeight: 600 }}>
                — {card.author}
              </p>
            )}
            <p style={{ marginTop: 24, color: 'rgba(255,255,255,0.65)', fontSize: 13 }}>
              Tap for the next one
            </p>
          </div>

          {/* controls */}
          <div className="flex gap-12" style={{ marginTop: 22, justifyContent: 'center', alignItems: 'center' }}>
            <button
              className="icon-btn"
              style={{
                width: 56,
                height: 56,
                borderRadius: 18,
                background: liked.has(idx) ? 'rgba(244,114,182,0.2)' : 'var(--surface)',
                color: liked.has(idx) ? 'var(--pink)' : 'var(--text-2)',
                borderColor: liked.has(idx) ? 'rgba(244,114,182,0.4)' : undefined,
              }}
              onClick={toggleLike}
              aria-label="Save"
            >
              <IconHeart size={24} />
            </button>
            <button className="btn btn-primary" style={{ flex: 1, maxWidth: 220 }} onClick={next}>
              Next <IconChevron size={20} />
            </button>
          </div>

          <p className="muted center" style={{ fontSize: 13, marginTop: 22, lineHeight: 1.5, padding: '0 20px' }}>
            Read it slowly. Say it out loud if you can. Your brain believes what you repeat.
          </p>
        </div>
      </div>
    </div>
  )
}
