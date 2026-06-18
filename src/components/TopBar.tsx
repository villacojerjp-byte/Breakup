import { useNavigate } from 'react-router-dom'
import { IconBack } from './Icon'
import { tap } from '../lib/haptics'

interface TopBarProps {
  title?: string
  sub?: string
  back?: boolean
  onBack?: () => void
  right?: React.ReactNode
  large?: boolean
}

export default function TopBar({ title, sub, back, onBack, right, large }: TopBarProps) {
  const nav = useNavigate()
  const handleBack = () => {
    tap()
    if (onBack) onBack()
    else nav(-1)
  }

  return (
    <div className="topbar">
      <div className="flex gap-12" style={{ alignItems: 'center', minWidth: 0 }}>
        {back && (
          <button className="icon-btn" onClick={handleBack} aria-label="Back">
            <IconBack size={22} />
          </button>
        )}
        {(title || sub) && (
          <div style={{ minWidth: 0 }}>
            <div className={large ? 'h2' : 'title'} style={{ fontWeight: large ? 800 : 750 }}>
              {title}
            </div>
            {sub && <div className="sub">{sub}</div>}
          </div>
        )}
      </div>
      {right && <div className="flex gap-8">{right}</div>}
    </div>
  )
}
