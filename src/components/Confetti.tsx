import { useEffect, useState } from 'react'

const COLORS = ['#7c6cff', '#f472b6', '#34d3c0', '#fbbf24', '#a78bfa', '#fb7185']

/** lightweight CSS confetti burst; auto-unmounts after the animation */
export default function Confetti({ run, onDone }: { run: boolean; onDone?: () => void }) {
  const [pieces, setPieces] = useState<number[]>([])

  useEffect(() => {
    if (!run) return
    setPieces(Array.from({ length: 60 }, (_, i) => i))
    const t = setTimeout(() => {
      setPieces([])
      onDone?.()
    }, 2600)
    return () => clearTimeout(t)
  }, [run, onDone])

  if (!pieces.length) return null

  return (
    <div className="confetti">
      {pieces.map((i) => {
        // deterministic-ish spread based on index
        const left = (i * 37) % 100
        const delay = (i % 10) * 0.08
        const dur = 1.8 + ((i * 13) % 12) / 10
        const color = COLORS[i % COLORS.length]
        const rot = (i * 53) % 360
        return (
          <i
            key={i}
            style={{
              left: `${left}%`,
              background: color,
              animationDelay: `${delay}s`,
              animationDuration: `${dur}s`,
              transform: `rotate(${rot}deg)`,
            }}
          />
        )
      })}
    </div>
  )
}
