import { useAuth } from '../../context/AuthContext'
import { Link } from 'react-router-dom'
import './Dashboard.css'

// Placeholder data — replace with calls to recommendationService,
// skillGapService, roadmapService, applicationService, interviewService.
const CAREER_MATCHES = [
  { name: 'Backend Engineer', match: 84 },
  { name: 'Data Analyst', match: 71 },
  { name: 'Product Manager', match: 63 },
]

const SKILL_GAPS = [
  { skill: 'System Design', status: 'Needs improvement' },
  { skill: 'SQL', status: 'Completed' },
  { skill: 'Docker', status: 'Missing' },
]

const ROADMAP_STEPS = [
  { title: 'Foundations of Java', done: true },
  { title: 'Spring Boot APIs', done: true },
  { title: 'System design basics', done: false },
]

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <div className="dash-grid">
      <section className="card dash-welcome">
        <span className="eyebrow">Your route today</span>
        <h1 className="card-headline">
          {user?.name ? `Good to see you, ${user.name.split(' ')[0]}.` : 'Good to see you.'}
        </h1>
        <p>
          Your profile is charted, your top matched role is trending upward, and one roadmap
          milestone is ready to complete. Keep going.
        </p>
        <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-3)' }}>
          <Link to="/skills" className="btn btn-primary">Add skills</Link>
          <Link to="/profile" className="btn btn-ghost">Complete profile</Link>
        </div>
      </section>

      <section className="card dash-progress">
        <div className="dash-card-title">Profile completeness</div>
        <div className="stat-row">
          <span className="stat-number">72%</span>
          <span className="stat-label">charted</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: '72%' }} />
        </div>
        <p style={{ margin: 0, fontSize: 'var(--fs-caption)' }}>
          Add your experience and certifications to improve recommendations.
        </p>
      </section>

      <section className="card dash-match">
        <div className="dash-card-title">Career matches</div>
        {CAREER_MATCHES.map((c) => (
          <div className="match-item" key={c.name}>
            <span>{c.name}</span>
            <span className="match-pct">{c.match}%</span>
          </div>
        ))}
      </section>

      <section className="card dash-gap">
        <div className="dash-card-title">Skill gaps</div>
        {SKILL_GAPS.map((g) => (
          <div className="match-item" key={g.skill}>
            <span>{g.skill}</span>
            <span style={{ fontSize: 'var(--fs-caption)', color: 'var(--color-ink-faint)' }}>{g.status}</span>
          </div>
        ))}
      </section>

      <section className="card dash-roadmap">
        <div className="dash-card-title">Learning roadmap</div>
        {ROADMAP_STEPS.map((s) => (
          <div className="roadmap-step" key={s.title}>
            <span className={`waypoint-dot ${s.done ? 'is-complete' : 'is-pending'}`} />
            <span>{s.title}</span>
          </div>
        ))}
      </section>

      <section className="card dash-apps">
        <div className="dash-card-title">Application stats</div>
        <div className="stat-row">
          <span className="stat-number">12</span>
          <span className="stat-label">applications sent</span>
        </div>
        <div className="stat-row">
          <span className="stat-number">3</span>
          <span className="stat-label">interviews scheduled</span>
        </div>
      </section>

      <section className="card dash-interview">
        <div className="dash-card-title">Interview readiness</div>
        <div className="stat-row">
          <span className="stat-number">78</span>
          <span className="stat-label">avg. mock score</span>
        </div>
        <p style={{ margin: 0, fontSize: 'var(--fs-caption)' }}>
          Last session: Medium difficulty, Technical questions.
        </p>
      </section>
    </div>
  )
}
