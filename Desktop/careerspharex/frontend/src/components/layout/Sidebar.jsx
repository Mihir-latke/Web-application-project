import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import * as authService from '../../services/authService'
import LogoMark from '../common/LogoMark'

const CANDIDATE_SECTIONS = [
  { path: '/dashboard', label: 'Dashboard', icon: '◱' },
  { path: '/jobs', label: 'Job Search', icon: '🔍' },
  { path: '/applications', label: 'Applications', icon: '📝' },
  { path: '/profile', label: 'Profile', icon: '👤' },
  { path: '/careers', label: 'Careers', icon: '🧭' },
  { path: '/roadmap', label: 'Roadmap', icon: '🗺️' },
  { path: '/resume', label: 'Resume', icon: '📄' },
  { path: '/interview', label: 'Interview Prep', icon: '🎙️' }
]

const RECRUITER_SECTIONS = [
  { path: '/dashboard', label: 'Dashboard', icon: '◱' },
  { path: '/jobs', label: 'Job Search', icon: '🔍' },
  { path: '/jobs/post', label: 'Post Job', icon: '➕' },
  { path: '/jobs/recruiter', label: 'My Listings', icon: '📋' },
  { path: '/profile', label: 'Profile', icon: '👤' }
]

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout, token } = useAuth()
  const navigate = useNavigate()
  const sections = user?.role === 'RECRUITER' ? RECRUITER_SECTIONS : CANDIDATE_SECTIONS

  const handleRoleSwitch = async () => {
    try {
      const newRole = user?.role === 'RECRUITER' ? 'USER' : 'RECRUITER'
      // Requires the backend endpoint PATCH /api/users/me/role
      await fetch(`http://localhost:8080/api/users/me/role?role=${newRole}`, {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}` }
      })
      logout()
      navigate('/login')
    } catch (err) {
      console.error("Failed to switch role", err)
      alert("Error switching role")
    }
  }

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <button className="sidebar-close" onClick={onClose}>×</button>
      
      <div className="sidebar-header">
        <LogoMark />
        <span className="sidebar-brand">CareerSphereX</span>
      </div>

      <nav className="sidebar-nav">
        {sections.map(s => (
          <NavLink 
            key={s.path} 
            to={s.path} 
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            onClick={onClose}
          >
            <span className="sidebar-link-icon">{s.icon}</span>
            {s.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-role-info">
          <span>Logged in as:</span>
          <strong>{user?.role === 'RECRUITER' ? 'Recruiter' : 'Candidate'}</strong>
        </div>
        <button onClick={handleRoleSwitch} className="btn btn-ghost btn-sm btn-block" style={{ marginBottom: '8px' }}>
          Switch to {user?.role === 'RECRUITER' ? 'Candidate' : 'Recruiter'}
        </button>
        <button onClick={() => { logout(); onClose(); }} className="btn btn-ghost btn-sm btn-block">
          Log Out
        </button>
      </div>
    </aside>
  )
}
