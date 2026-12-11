import { ArrowUpRight, Building2, CircleDollarSign, Users } from 'lucide-react'
import { Link } from 'react-router-dom'

const metrics = [
  { label: 'Total rooms', value: '24', detail: '3 available', icon: Building2 },
  { label: 'Active tenants', value: '18', detail: '75% occupancy', icon: Users },
  { label: 'Monthly income', value: '₱168,000', detail: '+8% this month', icon: CircleDollarSign },
]

export function OwnerDashboard() {
  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Owner overview</span>
          <h1>Good day, owner.</h1>
          <p>Monitor your properties, tenants, and monthly performance.</p>
        </div>
        <Link className="portal-primary-button" to="/owner/rooms">
          Manage rooms <ArrowUpRight size={16} />
        </Link>
      </div>

      <section aria-label="Property metrics" className="portal-stat-grid">
        {metrics.map(({ label, value, detail, icon: Icon }) => (
          <article className="portal-stat-card" key={label}>
            <span className="portal-stat-icon"><Icon size={20} /></span>
            <span className="portal-stat-label">{label}</span>
            <strong>{value}</strong>
            <small>{detail}</small>
          </article>
        ))}
      </section>

      <section className="portal-panel">
        <div className="portal-panel-heading">
          <div>
            <h2>Recent activity</h2>
            <p>The latest updates across your properties.</p>
          </div>
        </div>
        <div className="portal-list">
          <div><span className="portal-list-dot" /><p><strong>Room 204 was marked available</strong><small>Today, 9:30 AM</small></p></div>
          <div><span className="portal-list-dot" /><p><strong>Maria Santos renewed her lease</strong><small>Yesterday, 4:15 PM</small></p></div>
          <div><span className="portal-list-dot" /><p><strong>Monthly payment received from Room 118</strong><small>December 10, 10:05 AM</small></p></div>
        </div>
      </section>
    </div>
  )
}
