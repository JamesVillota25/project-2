import { CalendarDays, CreditCard, Home, Wifi } from 'lucide-react'
import { Link } from 'react-router-dom'

export function TenantDashboard() {
  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Tenant overview</span>
          <h1>Welcome home.</h1>
          <p>View your room details, rent schedule, and recent payments.</p>
        </div>
        <Link className="portal-primary-button" to="/tenant/payments">
          View payments <CreditCard size={16} />
        </Link>
      </div>

      <section className="portal-tenant-grid">
        <article className="portal-feature-card portal-feature-card-green">
          <span className="portal-stat-icon"><Home size={20} /></span>
          <small>Your room</small>
          <h2>Room 101</h2>
          <p>Studio · 2nd floor</p>
        </article>
        <article className="portal-feature-card">
          <span className="portal-stat-icon"><CalendarDays size={20} /></span>
          <small>Next payment</small>
          <h2>December 15</h2>
          <p>₱8,500 due</p>
        </article>
        <article className="portal-feature-card">
          <span className="portal-stat-icon"><Wifi size={20} /></span>
          <small>Utilities</small>
          <h2>Active</h2>
          <p>Water, electricity, and Wi-Fi</p>
        </article>
      </section>

      <section className="portal-panel">
        <div className="portal-panel-heading">
          <div><h2>Current lease</h2><p>Your lease information and important dates.</p></div>
        </div>
        <div className="portal-detail-grid">
          <div><span>Lease start</span><strong>June 15, 2026</strong></div>
          <div><span>Lease end</span><strong>June 14, 2027</strong></div>
          <div><span>Monthly rent</span><strong>₱8,500</strong></div>
          <div><span>Payment schedule</span><strong>Every 15th</strong></div>
        </div>
      </section>
    </div>
  )
}
