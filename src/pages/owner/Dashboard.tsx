import { AlertCircle, ArrowRight, CheckCircle2, Clock3, CreditCard, DoorOpen, Inbox, Users, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import { peso, prettyDate, useStore } from '../../data/store'

export default function OwnerDashboard() {
  const { rooms, tenants, payments, applications, maintenance } = useStore()
  const available = rooms.filter((room) => room.status === 'Available').length
  const occupied = rooms.filter((room) => room.status === 'Occupied').length
  const occupancy = rooms.length ? Math.round((occupied / rooms.length) * 100) : 0
  const unpaid = payments.filter((payment) => payment.status !== 'Paid')
  const outstanding = unpaid.reduce((sum, payment) => sum + payment.amount, 0)
  const openJobs = maintenance.filter((request) => request.status !== 'Resolved')
  const urgent = openJobs.filter((request) => request.priority === 'Urgent').length
  const pending = applications.filter((application) => application.status === 'Pending')
  const december = payments.filter((payment) => payment.period === 'December 2026')
  const collected = december.filter((payment) => payment.status === 'Paid')
  const collectedTotal = collected.reduce((sum, payment) => sum + payment.amount, 0)

  const stats = [
    { label: 'Total rooms', value: String(rooms.length), sub: `${available} available · ${occupancy}% occupied`, icon: DoorOpen },
    { label: 'Active tenants', value: String(tenants.length), sub: `${tenants.filter((tenant) => tenant.balance > 0).length} with balance`, icon: Users },
    { label: 'Outstanding rent', value: peso(outstanding), sub: `${unpaid.length} unpaid billings`, icon: CreditCard },
    { label: 'Open maintenance', value: String(openJobs.length), sub: urgent ? `${urgent} urgent` : 'No urgent jobs', icon: Wrench },
  ]

  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Owner overview</span>
          <h1>Dashboard</h1>
          <p>Live figures from your rooms, tenants, collections, and service queue.</p>
        </div>
        <Link className="portal-primary-button" to="/owner/applications">
          <Inbox size={16} /> Applications {pending.length > 0 && <span className="portal-count">{pending.length}</span>}
        </Link>
      </div>

      <section className="portal-stat-grid portal-stat-grid-4">
        {stats.map(({ label, value, sub, icon: Icon }) => (
          <article className="portal-stat-card" key={label}>
            <span className="portal-stat-label">{label}</span>
            <span className="portal-stat-icon"><Icon size={19} /></span>
            <strong>{value}</strong>
            <small>{sub}</small>
          </article>
        ))}
      </section>

      <section className="portal-panel">
        <div className="portal-panel-heading">
          <div>
            <h2>December collections</h2>
            <p>{peso(collectedTotal)} collected from {collected.length} settled billings.</p>
          </div>
          <Link className="portal-text-link" to="/owner/tenants">View tenants <ArrowRight size={14} /></Link>
        </div>
        <div className="portal-meter" role="img" aria-label={`${collected.length} of ${december.length} billings settled`}>
          <span style={{ width: `${december.length ? (collected.length / december.length) * 100 : 0}%` }} />
        </div>
        <div className="portal-table-wrap">
          <table className="portal-table">
            <thead><tr><th>Tenant</th><th>Room</th><th>Amount</th><th>Settled</th><th>Status</th></tr></thead>
            <tbody>
              {december.slice(0, 6).map((payment) => (
                <tr key={payment.id}>
                  <td><strong>{payment.tenantName}</strong></td>
                  <td><span className="portal-room-name"><DoorOpen size={15} /> {payment.roomNumber}</span></td>
                  <td>{peso(payment.amount)}</td>
                  <td>{payment.paidDate ? prettyDate(payment.paidDate) : prettyDate(payment.dueDate)}</td>
                  <td>
                    <span className={`portal-status portal-status-${payment.status === 'Paid' ? 'paid' : payment.status === 'Overdue' ? 'overdue' : 'available'}`}>
                      {payment.status === 'Paid' ? <CheckCircle2 size={14} /> : payment.status === 'Overdue' ? <AlertCircle size={14} /> : <Clock3 size={14} />}
                      {payment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="portal-split">
        <section className="portal-panel">
          <div className="portal-panel-heading">
            <div><h2>Application queue</h2><p>{pending.length} awaiting your decision.</p></div>
            <Link className="portal-text-link" to="/owner/applications">Open <ArrowRight size={14} /></Link>
          </div>
          {pending.length === 0 ? (
            <p className="portal-empty">No pending applications right now.</p>
          ) : (
            <div className="portal-list">
              {pending.slice(0, 4).map((application) => (
                <div key={application.id}>
                  <span className="portal-list-dot" />
                  <p><strong>{application.name}</strong><small>{application.occupants} occupant(s) · move-in {prettyDate(application.moveInDate)} · filed {prettyDate(application.submittedAt)}</small></p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="portal-panel">
          <div className="portal-panel-heading">
            <div><h2>Service queue</h2><p>{openJobs.length} unresolved requests.</p></div>
            <Link className="portal-text-link" to="/owner/maintenance">Open <ArrowRight size={14} /></Link>
          </div>
          {openJobs.length === 0 ? (
            <p className="portal-empty">All maintenance requests are resolved.</p>
          ) : (
            <div className="portal-list">
              {openJobs.slice(0, 4).map((request) => (
                <div key={request.id}>
                  <span className={`portal-list-dot${request.priority === 'Urgent' ? ' portal-list-dot-urgent' : ''}`} />
                  <p><strong>{request.category} · Room {request.roomNumber}</strong><small>{request.tenantName} · {request.priority} · {request.status}</small></p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
