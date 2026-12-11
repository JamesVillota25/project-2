import { useState, type FormEvent } from 'react'
import { ArrowRight, Building2, Home, ShieldCheck } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/auth-context'
import type { AuthRole } from '../context/auth-context'

type PortalRole = Extract<AuthRole, 'owner' | 'tenant'>

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const requestedRole = searchParams.get('role')
  const [role, setRole] = useState<PortalRole>(
    requestedRole === 'tenant' ? 'tenant' : 'owner',
  )
  const [errorMessage, setErrorMessage] = useState('')

  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')

    try {
      login({ email, password, role })
      navigate(role === 'owner' ? '/owner' : '/tenant', { replace: true })
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'We could not sign you in.',
      )
    }
  }

  return (
    <section className="login-page">
      <div className="login-card">
        <Link className="brand login-brand" to="/">
          <span className="brand-mark" aria-hidden="true">
            <Home size={19} strokeWidth={2.2} />
          </span>
          <span>habi<span className="brand-light">homes</span></span>
        </Link>

        <div className="login-heading">
          <span className="eyebrow">Portal sign in</span>
          <h1>Welcome back.</h1>
          <p>Sign in to manage your rooms or view your tenant account.</p>
        </div>

        <div className="login-role-tabs" aria-label="Choose portal">
          <button
            className={role === 'owner' ? 'login-role-active' : ''}
            type="button"
            onClick={() => setRole('owner')}
          >
            <Building2 size={17} /> Owner
          </button>
          <button
            className={role === 'tenant' ? 'login-role-active' : ''}
            type="button"
            onClick={() => setRole('tenant')}
          >
            <Home size={17} /> Tenant
          </button>
        </div>

        <form className="login-form" onSubmit={signIn}>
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
              autoComplete="current-password"
              name="password"
              placeholder="Enter your password"
              required
              type="password"
            />
          </label>
          {errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}
          <button className="button button-primary login-submit" type="submit">
            Sign in as {role} <ArrowRight size={16} />
          </button>
        </form>

        <p className="login-demo-note">
          <ShieldCheck size={15} />
          Demo sign-in only. Your password is not stored.
        </p>
        <Link className="login-back-link" to="/">Back to Habi Homes</Link>
      </div>
    </section>
  )
}
