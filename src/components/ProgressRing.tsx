interface ProgressRingProps {
  /** 0..1 */
  progress: number
  size?: number
  stroke?: number
  children?: React.ReactNode
  /** gradient id suffix to allow multiple rings */
  gid?: string
  trackColor?: string
}

export default function ProgressRing({
  progress,
  size = 250,
  stroke = 16,
  children,
  gid = 'ring',
  trackColor = 'rgba(255,255,255,0.07)',
}: ProgressRingProps) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const clamped = Math.min(1, Math.max(0, progress))
  const offset = c * (1 - clamped)

  return (
    <div className="ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id={`${gid}-grad`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7c6cff" />
            <stop offset="55%" stopColor="#b06cff" />
            <stop offset="100%" stopColor="#f472b6" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={trackColor} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={`url(#${gid}-grad)`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.22,1,0.36,1)' }}
        />
      </svg>
      <div className="ring-center">{children}</div>
    </div>
  )
}
