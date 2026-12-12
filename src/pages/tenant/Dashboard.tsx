import { ArrowRight, CreditCard, FileText, Home, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/auth-context'

export function TenantDashboard() {
  const { user } = useAuth()

  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Tenant overview</span>
          <h1>Welcome back, {user?.name || 'Tenant'}.</h1>
          <p>Here is a summary of your balance, room, and lease.</p>
        </div>
        <Link className="portal-primary-button" to="/tenant/payments">
          Pay rent <CreditCard size={16} />
        </Link>
      </div>

      <section className="portal-tenant-grid">
        <article className="portal-feature-card portal-feature-card-green">
          <span className="portal-stat-icon"><CreditCard size={20} /></span>
          <small>Current balance</small>
          <h2>₱4,500</h2>
          <p>Due: December 15, 2026</p>
        </article>
        <article className="portal-feature-card">
          <span className="portal-stat-icon"><Home size={20} /></span>
          <small>Room assigned</small>
          <h2>Room 102</h2>
          <p>Standard · Floor 1</p>
        </article>
        <article className="portal-feature-card">
          <span className="portal-stat-icon"><FileText size={20} /></span>
          <small>Lease status</small>
          <h2>Active</h2>
          <p>Expires: July 15, 2027</p>
        </article>
      </section>

      <section aria-labelledby="tenant-quick-actions" className="portal-panel">
        <div className="portal-panel-heading">
          <div><h2 id="tenant-quick-actions">Quick actions</h2><p>Manage your essential tenant services.</p></div>
        </div>
        <div className="portal-list">
          <Link className="portal-nav-link" to="/tenant/payments">
            <CreditCard size={17} /> View payments <ArrowRight size={15} />
          </Link>
          <Link className="portal-nav-link" to="/tenant/lease">
            <FileText size={17} /> View lease agreement <ArrowRight size={15} />
          </Link>
          <Link className="portal-nav-link" to="/tenant/maintenance">
            <Wrench size={17} /> Submit maintenance request <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  )
}
