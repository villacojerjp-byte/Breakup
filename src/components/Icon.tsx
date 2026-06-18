interface IconProps {
  size?: number
  strokeWidth?: number
  className?: string
}

const base = (size: number, sw: number, children: React.ReactNode, className?: string) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={sw}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
)

export const IconHome = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
    </>
  ), className)

export const IconJournal = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <path d="M5 4a2 2 0 0 1 2-2h11v18H7a2 2 0 0 0-2 2z" />
      <path d="M5 20a2 2 0 0 0 2 2h11" />
      <path d="M9 7h6M9 11h6" />
    </>
  ), className)

export const IconChart = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <path d="M4 20V4" />
      <path d="M4 20h16" />
      <path d="M8 16v-3M12 16V9M16 16v-6M20 16V7" />
    </>
  ), className)

export const IconTrophy = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <path d="M7 4h10v4a5 5 0 0 1-10 0z" />
      <path d="M7 5H4v1a3 3 0 0 0 3 3M17 5h3v1a3 3 0 0 1-3 3" />
      <path d="M12 13v3M9 20h6M10 20v-2h4v2" />
    </>
  ), className)

export const IconShield = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <path d="M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z" />
      <path d="m9.5 12 1.8 1.8L15 10" />
    </>
  ), className)

export const IconSettings = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z" />
    </>
  ), className)

export const IconHeartCrack = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <path d="M12 20.5C7 17 3.5 13.5 3.5 9.3 3.5 6.6 5.6 4.5 8.2 4.5c1.6 0 3 .8 3.8 2" />
      <path d="M12 6.5c.8-1.2 2.2-2 3.8-2 2.6 0 4.7 2.1 4.7 4.8 0 4.2-3.5 7.7-8.5 11.2" />
      <path d="m12 6.5-2 3 3 2-2 3" />
    </>
  ), className)

export const IconFlame = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <path d="M12 3c1 3 4 4.5 4 8a4 4 0 0 1-8 0c0-1 .3-1.8.8-2.5C9 9.8 9 11 10 11.5 9.2 9 11 5.5 12 3z" />
      <path d="M8.5 13.5A3.5 3.5 0 0 0 12 21a3.5 3.5 0 0 0 3.5-3.5c0-1.4-.8-2.3-1.6-3.1" />
    </>
  ), className)

export const IconPlus = ({ size = 24, strokeWidth = 2.4, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ), className)

export const IconChevron = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, <path d="m9 6 6 6-6 6" />, className)

export const IconBack = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, <path d="m15 6-6 6 6 6" />, className)

export const IconClose = ({ size = 24, strokeWidth = 2.2, className }: IconProps) =>
  base(size, strokeWidth, <path d="M6 6l12 12M18 6 6 18" />, className)

export const IconLock = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ), className)

export const IconBell = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <path d="M18 9a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7" />
      <path d="M10.5 20a1.8 1.8 0 0 0 3 0" />
    </>
  ), className)

export const IconCalendar = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 3v4M16 3v4" />
    </>
  ), className)

export const IconTarget = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="0.6" fill="currentColor" />
    </>
  ), className)

export const IconWind = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <path d="M3 8h10a2.5 2.5 0 1 0-2.5-2.5" />
      <path d="M3 12h15a2.5 2.5 0 1 1-2.5 2.5" />
      <path d="M3 16h8a2 2 0 1 1-2 2" />
    </>
  ), className)

export const IconSparkle = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <path d="M12 3l1.6 4.8L18.5 9l-4.9 1.2L12 15l-1.6-4.8L5.5 9l4.9-1.2z" />
      <path d="M18 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z" />
    </>
  ), className)

export const IconTrash = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
      <path d="M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13" />
      <path d="M10 11v6M14 11v6" />
    </>
  ), className)

export const IconCheck = ({ size = 24, strokeWidth = 2.2, className }: IconProps) =>
  base(size, strokeWidth, <path d="m5 12 5 5L20 6" />, className)

export const IconHeart = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <path d="M12 20.5C7 17 3.5 13.5 3.5 9.3 3.5 6.6 5.6 4.5 8.2 4.5c1.6 0 3 .8 3.8 2 .8-1.2 2.2-2 3.8-2 2.6 0 4.7 2.1 4.7 4.8 0 4.2-3.5 7.7-8.5 11.2z" />
  ), className)

export const IconBook = ({ size = 24, strokeWidth = 2, className }: IconProps) =>
  base(size, strokeWidth, (
    <>
      <path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z" />
      <path d="M4 19a2 2 0 0 0 2 2h12" />
    </>
  ), className)
