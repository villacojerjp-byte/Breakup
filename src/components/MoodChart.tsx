import type { JournalEntry } from '../types'
import { startOfDay, DAY } from '../lib/time'

/** Last-14-days mood line chart, rendered as a smooth SVG sparkline. */
export default function MoodChart({ entries, now }: { entries: JournalEntry[]; now: number }) {
  const days = 14
  const today = startOfDay(now)
  // average mood per day
  const buckets: (number | null)[] = Array.from({ length: days }, () => null)
  const counts: number[] = Array.from({ length: days }, () => 0)
  for (const e of entries) {
    const idx = days - 1 - Math.round((today - startOfDay(e.date)) / DAY)
    if (idx >= 0 && idx < days) {
      buckets[idx] = (buckets[idx] ?? 0) + e.mood
      counts[idx] += 1
    }
  }
  const avg = buckets.map((b, i) => (b !== null && counts[i] ? b / counts[i] : null))

  const W = 320
  const H = 120
  const pad = 10
  const innerW = W - pad * 2
  const innerH = H - pad * 2

  const points = avg
    .map((v, i) => {
      if (v === null) return null
      const x = pad + (innerW * i) / (days - 1)
      const y = pad + innerH * (1 - (v - 1) / 4)
      return { x, y, i }
    })
    .filter(Boolean) as { x: number; y: number; i: number }[]

  const hasData = points.length > 0

  // build a smooth-ish path
  let path = ''
  points.forEach((p, idx) => {
    if (idx === 0) path += `M ${p.x} ${p.y}`
    else {
      const prev = points[idx - 1]
      const cx = (prev.x + p.x) / 2
      path += ` C ${cx} ${prev.y} ${cx} ${p.y} ${p.x} ${p.y}`
    }
  })

  const areaPath = hasData
    ? `${path} L ${points[points.length - 1].x} ${H - pad} L ${points[0].x} ${H - pad} Z`
    : ''

  return (
    <div className="card">
      <div className="row-between" style={{ marginBottom: 4 }}>
        <span className="h3">Mood, last 14 days</span>
      </div>
      {!hasData ? (
        <div className="muted center" style={{ padding: '34px 0', fontSize: 14 }}>
          Check in a few times to see your mood trend appear here.
        </div>
      ) : (
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block', marginTop: 8 }}>
          <defs>
            <linearGradient id="mood-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(139,123,255,0.4)" />
              <stop offset="100%" stopColor="rgba(139,123,255,0)" />
            </linearGradient>
            <linearGradient id="mood-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7c6cff" />
              <stop offset="100%" stopColor="#f472b6" />
            </linearGradient>
          </defs>
          {/* gridlines */}
          {[0, 0.5, 1].map((g) => (
            <line
              key={g}
              x1={pad}
              x2={W - pad}
              y1={pad + innerH * g}
              y2={pad + innerH * g}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth={1}
            />
          ))}
          {areaPath && <path d={areaPath} fill="url(#mood-area)" />}
          <path d={path} fill="none" stroke="url(#mood-line)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          {points.map((p) => (
            <circle key={p.i} cx={p.x} cy={p.y} r={3.5} fill="#fff" stroke="#7c6cff" strokeWidth={2} />
          ))}
        </svg>
      )}
    </div>
  )
}
