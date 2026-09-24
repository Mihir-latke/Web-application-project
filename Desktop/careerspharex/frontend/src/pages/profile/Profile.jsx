import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import * as profileService from '../../services/profileService'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import './Profile.css'

const EMPTY_FORM = {
  phone: '',
  dateOfBirth: '',
  location: '',
  education: '',
  degree: '',
  college: '',
  graduationYear: '',
  experienceYears: '',
  careerGoal: '',
  interests: '',
  bio: '',
}

export default function Profile() {
  const { token, user } = useAuth()
  const [form, setForm] = useState(EMPTY_FORM)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      try {
        const data = await profileService.getMyProfile(token)
        if (!cancelled) {
          setForm({
            phone: data.phone || '',
            dateOfBirth: data.dateOfBirth || '',
            location: data.location || '',
            education: data.education || '',
            degree: data.degree || '',
            college: data.college || '',
            graduationYear: data.graduationYear ?? '',
            experienceYears: data.experienceYears ?? '',
            careerGoal: data.careerGoal || '',
            interests: data.interests || '',
            bio: data.bio || '',
          })
        }
      } catch (err) {
        if (!cancelled) setError(err.message || 'Could not load your profile.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => { cancelled = true }
  }, [token])

  const handleChange = (e) => {
    setSaved(false)
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setSaved(false)
    try {
      await profileService.updateMyProfile(token, {
        ...form,
        graduationYear: form.graduationYear ? Number(form.graduationYear) : null,
        experienceYears: form.experienceYears ? Number(form.experienceYears) : 0,
        dateOfBirth: form.dateOfBirth || null,
      })
      setSaved(true)
    } catch (err) {
      setError(err.message || 'Could not save your profile.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p>Loading your profile…</p>

  return (
    <div>
      <span className="eyebrow">Your route</span>
      <h1 style={{ margin: '4px 0 4px' }}>Profile</h1>
      <p style={{ marginBottom: 'var(--space-6)' }}>
        {user?.name ? `${user.name}'s` : 'Your'} background — this feeds your career matches and recommendations.
      </p>

      {error && <p className="field-error" style={{ marginBottom: 'var(--space-4)' }}>{error}</p>}

      <form className="card" onSubmit={handleSubmit}>
        <div className="profile-grid">
          <Input id="phone" name="phone" label="Phone" value={form.phone} onChange={handleChange} />
          <Input id="dateOfBirth" name="dateOfBirth" type="date" label="Date of birth" value={form.dateOfBirth} onChange={handleChange} />
          <Input id="location" name="location" label="Location" placeholder="City, Country" value={form.location} onChange={handleChange} />
          <Input id="careerGoal" name="careerGoal" label="Career goal" placeholder="e.g. Backend Engineer" value={form.careerGoal} onChange={handleChange} />
          <Input id="education" name="education" label="Highest education" placeholder="e.g. Master's" value={form.education} onChange={handleChange} />
          <Input id="degree" name="degree" label="Degree" placeholder="e.g. MCA" value={form.degree} onChange={handleChange} />
          <Input id="college" name="college" label="College / University" value={form.college} onChange={handleChange} />
          <Input id="graduationYear" name="graduationYear" type="number" label="Graduation year" placeholder="2026" value={form.graduationYear} onChange={handleChange} />
          <Input id="experienceYears" name="experienceYears" type="number" step="0.5" min="0" label="Years of experience" value={form.experienceYears} onChange={handleChange} />

          <div className="field field-full">
            <label className="field-label" htmlFor="interests">Interests</label>
            <textarea
              id="interests"
              name="interests"
              className="profile-textarea"
              placeholder="What draws you — problem spaces, industries, technologies…"
              value={form.interests}
              onChange={handleChange}
            />
          </div>

          <div className="field field-full">
            <label className="field-label" htmlFor="bio">Bio</label>
            <textarea
              id="bio"
              name="bio"
              className="profile-textarea"
              placeholder="A short summary of where you've been and where you're headed."
              value={form.bio}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="profile-save-row">
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving…' : 'Save profile'}
          </Button>
          {saved && <span className="profile-saved-msg">Saved.</span>}
        </div>
      </form>
    </div>
  )
}
