import { NavLink } from 'react-router-dom'
import LogoMark from '../common/LogoMark'
import './DashboardLayout.css'

const NAV_SECTIONS = [
  {
    label: 'Route',
    items: [
      { to: '/dashboard', label: 'Dashboard' },
      { to: '/profile', label: 'Profile' },
      { to: '/skills', label: 'Skills' },
    ],
  },
  {
    label: 'Plot',
    items: [
      { to: '/careers', label: 'Careers' },
      { to: '/roadmap', label: 'Learning roadmap' },
      { to: '/resume', label: 'Resume' },
    ],
  },
  {
    label: 'Pursue',
    items: [
      { to: '/jobs', label: 'Jobs' },
      { to: '/applications', label: 'Applications' },
      { to: '/interview', label: 'Interview prep' },
    ],
  },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <LogoMark size={24} />
        <span>CareerSphereX</span>
      </div>

      <nav className="sidebar-nav">
        {NAV_SECTIONS.map((section) => (
          <div className="sidebar-section" key={section.label}>
            <span className="sidebar-section-label">{section.label}</span>
            {section.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `sidebar-link${isActive ? ' is-active' : ''}`}
              >
                <span className="sidebar-link-dot" />
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  )
}
