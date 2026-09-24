import { NavLink } from 'react-router-dom'
import LogoMark from '../common/LogoMark'
import { useAuth } from '../../context/AuthContext'
import './DashboardLayout.css'

const CANDIDATE_SECTIONS = [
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
      { to: '/applications', label: 'My applications' },
      { to: '/interview', label: 'Interview prep' },
    ],
  },
]

const RECRUITER_SECTIONS = [
  {
    label: 'Route',
    items: [
      { to: '/dashboard', label: 'Dashboard' },
      { to: '/profile', label: 'Profile' },
    ],
  },
  {
    label: 'Recruit',
    items: [
      { to: '/jobs', label: 'Browse jobs' },
      { to: '/recruiter/jobs', label: 'My listings' },
      { to: '/jobs/post', label: 'Post a job' },
    ],
  },
]

export default function Sidebar() {
  const { user } = useAuth()
  const sections = user?.role === 'RECRUITER' ? RECRUITER_SECTIONS : CANDIDATE_SECTIONS

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <LogoMark size={24} />
        <span>CareerSphereX</span>
      </div>

      {user && (
        <div className="sidebar-role-badge">
          {user.role === 'RECRUITER' ? '🏢 Recruiter' : '👤 Candidate'}
        </div>
      )}

      <nav className="sidebar-nav">
        {sections.map((section) => (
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
