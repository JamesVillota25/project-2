import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, BadgeCheck, Home, ShieldCheck } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/auth-context'
import { rooms } from '../data/rooms'

export function RegisterPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [errorMessage, setErrorMessage] = useState('')
  const [isComplete, setIsComplete] = useState(false)
  const selectedRoom = rooms.find((room) => room.id === searchParams.get('room'))

  function register(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')
    const confirmPassword = String(formData.get('confirmPassword') ?? '')

    if (password !== confirmPassword) {
      setErrorMessage('Your passwords do not match. Please try again.')
      return
    }

    try {
      login({ name, email, password, role: 'applicant' })
      setIsComplete(true)
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'We could not create your profile. Please try again.',
      )
    }
  }

  if (isComplete) {
    return (
      <section className="registration-page">
        <div className="registration-success">
          <span className="success-icon"><BadgeCheck size={29} /></span>
          <span className="eyebrow">You’re all set</span>
          <h1>Welcome to Habi Homes.</h1>
          <p>Your applicant profile is saved on this device. You can now browse rooms and send an enquiry.</p>
          {selectedRoom && <p className="success-room">You were looking at <strong>{selectedRoom.title}</strong>.</p>}
          <button
            className="button button-primary"
            type="button"
            onClick={() => navigate('/rooms')}
          >
            Browse rooms <ArrowRight size={16} />
          </button>
          <p className="demo-note">This is a demo account. Your password is not stored.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="registration-page">
      <div className="registration-aside">
        <Link className="back-link" to={selectedRoom ? '/rooms' : '/'}>
          <ArrowLeft size={16} /> {selectedRoom ? 'Back to rooms' : 'Back to home'}
        </Link>
        <div className="registration-aside-copy">
          <span className="eyebrow">A new place, a fresh start</span>
          <h1>Let’s find a place that feels like <em>you.</em></h1>
          <p>Set up your applicant profile to keep exploring rooms and let our team know what you’re looking for.</p>
          <div className="registration-promise">
            <span><ShieldCheck size={18} /> Your details stay on this device for this demo.</span>
            <span><Home size={18} /> Start as an applicant. No commitment.</span>
          </div>
        </div>
        {selectedRoom && (
          <div className="selected-room-card">
            <img src={selectedRoom.image} alt={selectedRoom.imageAlt} />
            <div>
              <small>Your room of interest</small>
              <strong>{selectedRoom.title}</strong>
              <span>{selectedRoom.location}</span>
            </div>
          </div>
        )}
      </div>

      <div className="registration-form-panel">
        <div className="registration-form-heading">
          <span className="eyebrow">Create your profile</span>
          <h2>Start with the basics</h2>
          <p>It only takes a moment. You can share more about your search later.</p>
        </div>
        <form className="registration-form" onSubmit={register}>
          <label className="form-field">
            <span>Full name</span>
            <input
              autoComplete="name"
              name="name"
              placeholder="e.g. Alex Santos"
              required
            />
          </label>
          <label className="form-field">
            <span>Email address</span>
            <input
              autoComplete="email"
              name="email"
              placeholder="you@example.com"
              required
              type="email"
            />
          </label>
          <label className="form-field">
            <span>Password</span>
            <input
              autoComplete="new-password"
              minLength={8}
              name="password"
              placeholder="At least 8 characters"
              required
              type="password"
            />
          </label>
          <label className="form-field">
            <span>Confirm password</span>
            <input
              autoComplete="new-password"
              minLength={8}
              name="confirmPassword"
              placeholder="Enter your password again"
              required
              type="password"
            />
          </label>
          <div className="role-note">
            <span className="role-note-icon"><Home size={17} /></span>
            <span><strong>Account type: Applicant</strong><small>Looking for a room to rent</small></span>
            <BadgeCheck size={17} aria-label="Applicant role selected" />
          </div>
          {errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}
          <button className="button button-primary registration-submit" type="submit">
            Create applicant profile <ArrowRight size={16} />
          </button>
          <p className="form-footnote">Mock registration only. No account data is sent to a server.</p>
        </form>
        <p className="registration-signin-link">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </section>
  )
}
