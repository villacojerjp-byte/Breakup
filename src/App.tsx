import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useApp } from './store/AppContext'
import BottomNav from './components/BottomNav'
import Onboarding from './screens/Onboarding'
import Home from './screens/Home'
import Panic from './screens/Panic'
import Journal from './screens/Journal'
import Progress from './screens/Progress'
import Milestones from './screens/Milestones'
import Settings from './screens/Settings'
import Affirmations from './screens/Affirmations'

const TAB_ROUTES = ['/home', '/journal', '/progress', '/milestones']

function Shell() {
  const location = useLocation()
  const showNav = TAB_ROUTES.includes(location.pathname)

  return (
    <div className="app-root">
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/milestones" element={<Milestones />} />
        <Route path="/panic" element={<Panic />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/affirmations" element={<Affirmations />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
      {showNav && <BottomNav />}
    </div>
  )
}

export default function App() {
  const { state, ready } = useApp()
  const location = useLocation()

  // scroll to top on route change
  useEffect(() => {
    const el = document.querySelector('.screen-scroll')
    if (el) el.scrollTop = 0
  }, [location.pathname])

  if (!ready) {
    return (
      <div className="app-root" style={{ display: 'grid', placeItems: 'center', minHeight: '100dvh' }}>
        <div className="breath-orb" style={{ width: 120, height: 120, animationDuration: '4s', fontSize: 13 }}>
          loading…
        </div>
      </div>
    )
  }

  if (!state.onboarded) {
    return (
      <div className="app-root">
        <Onboarding />
      </div>
    )
  }

  return <Shell />
}
