import { useState, type FormEvent } from 'react'
import { ArrowRight, CreditCard, FileText, Home, Mail, Pencil, Phone, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Modal } from '../../components/Modal'
import { useAuth } from '../../context/auth-context'
import { peso, prettyDate, resolveTenant, updateTenantProfile, useStore } from '../../data/store'

export function TenantDashboard() {
  const { user } = useAuth()
  const { tenants, rooms, payments, maintenance } = useStore()
  const tenant = resolveTenant(user, tenants)
  const room = rooms.find((item) => item.id === tenant?.roomId)
  const myPayments = payments.filter((payment) => payment.tenantId === tenant?.id)
  const due = myPayments.filter((payment) => payment.status !== 'Paid')
  const balance = due.reduce((sum, payment) => sum + payment.amount, 0)
  const nextDue = due[0]
  const myJobs = maintenance.filter((request) => request.tenantId === tenant?.id && request.status !== 'Resolved')
  const [editing, setEditing] = useState(false)

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!tenant) return
    const fd = new FormData(event.currentTarget)
    updateTenantProfile(tenant.id, {
      name: String(fd.get('name')).trim(),
      email: String(fd.get('email')).trim(),
      phone: String(fd.get('phone')).trim(),
    })
    setEditing(false)
  }

  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Tenant overview</span>
          <h1>Welcome back, {tenant?.name ?? user?.name ?? 'Tenant'}.</h1>
          <p>Here is a summary of your balance, room, and lease.</p>
        </div>
        <span className="portal-heading-actions">
          <button className="portal-secondary-button" type="button" onClick={() => setEditing(true)}><Pencil size={15} /> Edit profile</button>
          <Link className="portal-primary-button" to="/tenant/payments">Pay rent <CreditCard size={16} /></Link>
        </span>
      </div>

      <section className="portal-tenant-grid">
        <article className={`portal-feature-card${balance > 0 ? ' portal-feature-card-green' : ''}`}>
          <span className="portal-stat-icon"><CreditCard size={20} /></span>
          <small>Current balance</small>
          <h2>{peso(balance)}</h2>
          <p>{nextDue ? `Due: ${prettyDate(nextDue.dueDate)}` : 'All billings settled'}</p>
        </article>
        <article className="portal-feature-card">
          <span className="portal-stat-icon"><Home size={20} /></span>
          <small>Room assigned</small>
          <h2>Room {room?.number ?? '—'}</h2>
          <p>{room ? `${room.type} · Floor ${room.floor}` : 'No unit assigned'}</p>
        </article>
        <article className="portal-feature-card">
          <span className="portal-stat-icon"><FileText size={20} /></span>
          <small>Lease status</small>
          <h2>{tenant?.status ?? 'Active'}</h2>
          <p>Move-in: {prettyDate(tenant?.moveInDate ?? null)}</p>
        </article>
      </section>

      <section className="portal-panel">
        <div className="portal-panel-heading">
          <div><h2>My profile</h2><p>These details appear on your lease and service requests.</p></div>
          <button className="portal-text-link" type="button" onClick={() => setEditing(true)}>Edit <Pencil size={13} /></button>
        </div>
        <div className="portal-detail-grid">
          <div><span>Full name</span><strong>{tenant?.name ?? '—'}</strong></div>
          <div><span>Email</span><strong>{tenant?.email ?? '—'}</strong></div>
          <div><span>Phone</span><strong>{tenant?.phone ?? '—'}</strong></div>
          <div><span>Monthly rent</span><strong>{peso(room?.price ?? 0)}</strong></div>
        </div>
        <div className="portal-contact-row"><Mail size={14} /> {tenant?.email ?? '—'}</div>
        <div className="portal-contact-row"><Phone size={14} /> {tenant?.phone ?? '—'}</div>
      </section>

      <section aria-labelledby="tenant-quick-actions" className="portal-panel">
        <div className="portal-panel-heading">
          <div><h2 id="tenant-quick-actions">Quick actions</h2><p>Manage your essential tenant services.</p></div>
        </div>
        <div className="portal-list">
          <Link className="portal-nav-link" to="/tenant/payments"><CreditCard size={17} /> View payments <ArrowRight size={15} /></Link>
          <Link className="portal-nav-link" to="/tenant/lease"><FileText size={17} /> View lease agreement <ArrowRight size={15} /></Link>
          <Link className="portal-nav-link" to="/tenant/maintenance"><Wrench size={17} /> Submit maintenance request <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="portal-panel">
        <div className="portal-panel-heading">
          <div><h2>Open service requests</h2><p>{myJobs.length} unresolved item(s) in your room.</p></div>
          <Link className="portal-text-link" to="/tenant/maintenance">Manage <ArrowRight size={14} /></Link>
        </div>
        {myJobs.length === 0 ? (
          <p className="portal-empty">Nothing pending. Your room is all clear.</p>
        ) : (
          <div className="portal-list">
            {myJobs.map((request) => (
              <div key={request.id}>
                <span className={`portal-list-dot${request.priority === 'Urgent' ? ' portal-list-dot-urgent' : ''}`} />
                <p><strong>{request.category}</strong><small>{request.priority} priority · {request.status} · filed {prettyDate(request.createdAt)}</small></p>
              </div>
            ))}
          </div>
        )}
      </section>

      <Modal open={editing} onClose={() => setEditing(false)} title="Edit my profile" description="Update your contact details.">
        <form className="modal-body" onSubmit={saveProfile}>
          <label className="modal-field"><span>Full name</span><input name="name" defaultValue={tenant?.name} required /></label>
          <div className="modal-row">
            <label className="modal-field"><span>Email</span><input name="email" type="email" defaultValue={tenant?.email} required /></label>
            <label className="modal-field"><span>Phone</span><input name="phone" defaultValue={tenant?.phone} required /></label>
          </div>
          <p className="portal-modal-note">Room assignment, rent, and billing are managed by the property owner.</p>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setEditing(false)}>Cancel</button>
            <button type="submit" className="btn-primary">Save profile</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
