import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import * as appService from '../../services/applicationService'
import * as jobService from '../../services/jobService'
import './Dashboard.css'

const TIPS = [
  "Sunday prep: Research one company you'd love to work for.",
  "Monday momentum: Apply to at least 3 roles today.",
  "Tuesday tip: Update your resume with quantifiable achievements.",
  "Wednesday wisdom: Reach out to a recruiter or connection on LinkedIn.",
  "Thursday thoughts: Practice the STAR method for behavioral interviews.",
  "Friday focus: Follow up on any pending job applications.",
  "Saturday skill-up: Spend 30 minutes learning a new technical concept."
]

export default function Dashboard() {
  const { user, token } = useAuth()
  const [stats, setStats] = useState({ apps: 0, saved: 0 })
  const [recentApps, setRecentApps] = useState([])
  const [loading, setLoading] = useState(true)
  const tip = TIPS[new Date().getDay()]

  useEffect(() => {
    async function loadData() {
      try {
        const [appsData, savedData] = await Promise.all([
          appService.getMyApplications(token),
          jobService.getSavedJobs(token)
        ])
        
        const allApps = appsData || []
        setStats({ apps: allApps.length, saved: (savedData || []).length })
        setRecentApps(allApps.slice(0, 3)) // Show top 3 recent
      } catch (err) {
        console.error("Failed to load dashboard data", err)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [token])

  return (
    <div className="dash-page">
      <header className="dash-header">
        <h1 className="dash-title">Welcome back, {user?.name?.split(' ')[0] || 'User'} 👋</h1>
        <p className="dash-date">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      </header>

      <div className="dash-grid">
        {/* Main Stats */}
        <div className="dash-stats">
          <div className="stat-card">
            <div className="stat-icon">📄</div>
            <div className="stat-value">{stats.apps}</div>
            <div className="stat-label">Applications Sent</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-value">{stats.saved}</div>
            <div className="stat-label">Saved Jobs</div>
          </div>
        </div>

        {/* Tip of the day */}
        <div className="tip-card card">
          <div className="tip-icon">💡</div>
          <div>
            <h3 className="tip-title">Tip of the Day</h3>
            <p className="tip-text">{tip}</p>
          </div>
        </div>
      </div>

      <div className="dash-lower-grid">
        {/* Recent Applications */}
        <div className="dash-section card">
          <div className="dash-section-header">
            <h2 className="dash-section-title">Recent Applications</h2>
            <Link to="/applications" className="dash-section-link">View all</Link>
          </div>
          
          {loading ? (
            <div className="dash-loading">Loading recent activity...</div>
          ) : recentApps.length === 0 ? (
            <div className="dash-empty">
              <span className="dash-empty-icon">📭</span>
              <p>No recent applications.</p>
              <Link to="/jobs" className="btn btn-primary" style={{marginTop: '10px'}}>Find a Job</Link>
            </div>
          ) : (
            <div className="dash-app-list">
              {recentApps.map(app => (
                <div key={app.applicationId} className="dash-app-item">
                  <div className="dash-app-info">
                    <strong>{app.jobTitle}</strong>
                    <span>{app.companyName}</span>
                  </div>
                  <span className={`dash-app-status status-${app.status.toLowerCase()}`}>
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="dash-section card">
          <h2 className="dash-section-title" style={{ marginBottom: '16px' }}>Quick Actions</h2>
          <div className="quick-actions">
            <Link to="/jobs" className="qa-btn">
              <span className="qa-icon">💼</span> Browse Open Roles
            </Link>
            <Link to="/profile" className="qa-btn">
              <span className="qa-icon">👤</span> Update Profile
            </Link>
            {user?.role === 'RECRUITER' && (
              <Link to="/jobs/post" className="qa-btn qa-btn-accent">
                <span className="qa-icon">➕</span> Post a New Job
              </Link>
            )}
            <Link to="/interview" className="qa-btn">
              <span className="qa-icon">🎙️</span> Practice Interview
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
