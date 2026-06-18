import { NavLink, useNavigate } from 'react-router-dom'
import { IconHome, IconJournal, IconChart, IconTrophy, IconShield } from './Icon'
import { tap, ImpactStyle } from '../lib/haptics'

const items = [
  { to: '/home', label: 'Home', Icon: IconHome },
  { to: '/journal', label: 'Journal', Icon: IconJournal },
  { to: '/progress', label: 'Progress', Icon: IconChart },
  { to: '/milestones', label: 'Badges', Icon: IconTrophy },
]

export default function BottomNav() {
  const nav = useNavigate()

  return (
    <nav className="bottom-nav">
      {items.slice(0, 2).map(({ to, label, Icon }) => (
        <NavLink key={to} to={to} className="nav-item" onClick={() => tap()}>
          {({ isActive }) => (
            <>
              <span className="nav-icon">
                <Icon size={23} strokeWidth={isActive ? 2.3 : 2} />
              </span>
              <span>{label}</span>
            </>
          )}
        </NavLink>
      ))}

      <div className="nav-fab">
        <button
          className="fab"
          aria-label="I need help now"
          onClick={() => {
            tap(ImpactStyle.Heavy)
            nav('/panic')
          }}
        >
          <IconShield size={26} strokeWidth={2.2} />
        </button>
      </div>

      {items.slice(2).map(({ to, label, Icon }) => (
        <NavLink key={to} to={to} className="nav-item" onClick={() => tap()}>
          {({ isActive }) => (
            <>
              <span className="nav-icon">
                <Icon size={23} strokeWidth={isActive ? 2.3 : 2} />
              </span>
              <span>{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
