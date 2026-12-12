import { useState, type FormEvent } from 'react'
import { CheckCircle2, Clock3, Plus, Wrench } from 'lucide-react'
import { Modal } from '../../components/Modal'
import { useAuth } from '../../context/auth-context'
import {
  addMaintenance,
  CATEGORIES,
  prettyDate,
  resolveTenant,
  useStore,
  type MaintenancePriority,
  type MaintenanceStatus,
} from '../../data/store'

const statusClass: Record<MaintenanceStatus, string> = {
  Open: 'portal-status-available',
  'In progress': 'portal-status-reserved',
  Resolved: 'portal-status-paid',
}

export function TenantMaintenance() {
  const { user } = useAuth()
  const { tenants, rooms, maintenance } = useStore()
  const tenant = resolveTenant(user, tenants)
  const room = rooms.find((item) => item.id === tenant?.roomId)
  const mine = maintenance.filter((request) => request.tenantId === tenant?.id)
  const [open, setOpen] = useState(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!tenant) return
    const fd = new FormData(event.currentTarget)
    addMaintenance({
      tenantId: tenant.id,
      category: String(fd.get('category')),
      priority: fd.get('priority') as MaintenancePriority,
      description: String(fd.get('description')).trim(),
    })
    setOpen(false)
  }

  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Service requests</span>
          <h1>Maintenance</h1>
          <p>Report an issue in your room and track its progress.</p>
        </div>
        <button className="portal-primary-button" type="button" onClick={() => setOpen(true)}>
          <Plus size={16} /> New request
        </button>
      </div>

      {mine.length === 0 ? (
        <section className="portal-panel"><p className="portal-empty">You have not submitted any maintenance requests yet.</p></section>
      ) : (
        <section className="portal-card-grid">
          {mine.map((request) => (
            <article className="portal-person-card portal-room-card" key={request.id}>
              <div className="portal-room-heading">
                <span className="portal-room-name"><Wrench size={17} /> {request.category}</span>
                <span className={`portal-status ${statusClass[request.status]}`}>
                  {request.status === 'Resolved' ? <CheckCircle2 size={14} /> : <Clock3 size={14} />}{request.status}
                </span>
              </div>
              <p className="portal-room-meta">Room {request.roomNumber} · {request.priority} priority</p>
              <p className="portal-room-description">{request.description}</p>
              <div className="portal-lease-row">
                <span>Filed <strong>{prettyDate(request.createdAt)}</strong></span>
                <span>{request.updatedAt ? `Updated ${prettyDate(request.updatedAt)}` : 'Awaiting owner action'}</span>
              </div>
            </article>
          ))}
        </section>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="New maintenance request" description={tenant ? `Room ${room?.number ?? '—'} · ${tenant.name}` : ''}>
        <form className="modal-body" onSubmit={submit}>
          <div className="modal-row">
            <label className="modal-field">
              <span>Category</span>
              <select name="category" defaultValue="Plumbing" required>{CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select>
            </label>
            <label className="modal-field">
              <span>Priority</span>
              <select name="priority" defaultValue="Normal" required><option>Low</option><option>Normal</option><option>Urgent</option></select>
            </label>
          </div>
          <label className="modal-field"><span>Describe the issue</span><textarea name="description" required placeholder="What is wrong, and where in the room is it?" /></label>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary">Submit request</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
