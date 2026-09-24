import { useAuth } from '../../context/AuthContext'
import './DashboardLayout.css'

export default function Navbar() {
  const { user, logout } = useAuth()
  const initials = (user?.name || 'U')
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <header className="topbar">
      <div>
        <span className="eyebrow">Current heading</span>
        <h2 className="topbar-title">Welcome back{user?.name ? `, ${user.name.split(' ')[0]}` : ''}</h2>
      </div>

      <div className="topbar-user">
        <div className="topbar-avatar">{initials}</div>
        <div className="topbar-user-meta">
          <span className="topbar-user-name">{user?.name || 'Guest'}</span>
          <button className="topbar-logout" onClick={logout}>Sign out</button>
        </div>
      </div>
    </header>
  )
}
