import { useState, type FormEvent } from 'react'
import { AlertCircle, CheckCircle2, Clock3, CreditCard, DoorOpen, Pencil, Plus, Trash2 } from 'lucide-react'
import { Modal } from '../../components/Modal'
import { addTenant, deleteTenant, markPaid, peso, prettyDate, updateTenant, useStore, type Tenant } from '../../data/store'

const statusMeta: Record<Tenant['status'], { icon: typeof CheckCircle2; className: string }> = {
  Active: { icon: CheckCircle2, className: 'portal-status-paid' },
  Overdue: { icon: AlertCircle, className: 'portal-status-overdue' },
  Pending: { icon: Clock3, className: 'portal-status-available' },
}

export default function Tenants() {
  const { tenants, rooms, payments } = useStore()
  const [search, setSearch] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [editing, setEditing] = useState<Tenant | null>(null)
  const [settling, setSettling] = useState<Tenant | null>(null)
  const [removing, setRemoving] = useState<Tenant | null>(null)
  const term = search.trim().toLowerCase()
  const visible = tenants.filter((tenant) => !term || tenant.name.toLowerCase().includes(term) || tenant.email.toLowerCase().includes(term))
  const openRooms = rooms.filter((room) => room.status === 'Available' || room.status === 'Reserved')
  const roomOf = (id: string) => rooms.find((room) => room.id === id)
  const billsOf = (id: string) => payments.filter((payment) => payment.tenantId === id && payment.status !== 'Paid')

  function submitAdd(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fd = new FormData(event.currentTarget)
    addTenant({
      name: String(fd.get('name')).trim(),
      email: String(fd.get('email')).trim(),
      phone: String(fd.get('phone')).trim(),
      roomId: String(fd.get('roomId')),
      moveInDate: String(fd.get('moveInDate')),
    })
    setShowAdd(false)
  }

  function submitEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!editing) return
    const fd = new FormData(event.currentTarget)
    updateTenant(editing.id, {
      name: String(fd.get('name')).trim(),
      email: String(fd.get('email')).trim(),
      phone: String(fd.get('phone')).trim(),
      roomId: String(fd.get('roomId')),
      moveInDate: String(fd.get('moveInDate')),
    })
    setEditing(null)
  }

  const editingRoom = editing ? roomOf(editing.roomId) : undefined
  const editRoomOptions = editing
    ? [...(editingRoom ? [editingRoom] : []), ...openRooms.filter((room) => room.id !== editing.roomId)]
    : []
  const settlingBills = settling ? billsOf(settling.id) : []

  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Tenant directory</span>
          <h1>Tenants</h1>
          <p>{tenants.length} residents · {tenants.filter((tenant) => tenant.balance > 0).length} with outstanding balance</p>
        </div>
        <button className="portal-primary-button" type="button" onClick={() => setShowAdd(true)}>
          <Plus size={16} /> Add Tenant
        </button>
      </div>

      <div className="portal-toolbar">
        <input className="portal-search" placeholder="Search by name or email..." value={search}
          aria-label="Search tenants" onChange={(event) => setSearch(event.target.value)} />
      </div>

      <section className="portal-panel">
        <div className="portal-table-wrap">
          <table className="portal-table">
            <thead><tr><th>Tenant</th><th>Room</th><th>Contact</th><th>Move-in</th><th>Balance</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {visible.map((tenant) => {
                const { icon: Icon, className } = statusMeta[tenant.status]
                const room = roomOf(tenant.roomId)
                const due = billsOf(tenant.id).length
                return (
                  <tr key={tenant.id}>
                    <td><span className="portal-cell-person"><strong>{tenant.name}</strong><small>{tenant.email}</small></span></td>
                    <td><span className="portal-room-name"><DoorOpen size={15} /> {room?.number ?? '—'}</span></td>
                    <td>{tenant.phone}</td>
                    <td>{prettyDate(tenant.moveInDate)}</td>
                    <td><span className={tenant.balance > 0 ? 'portal-balance-due' : 'portal-balance'}>{peso(tenant.balance)}</span></td>
                    <td><span className={`portal-status ${className}`}><Icon size={14} /> {tenant.status}</span></td>
                    <td>
                      <span className="portal-row-actions">
                        <button type="button" className="portal-icon-button" aria-label={`Edit ${tenant.name}`} onClick={() => setEditing(tenant)}><Pencil size={15} /></button>
                        <button type="button" className="portal-icon-button portal-icon-button-accent" disabled={due === 0}
                          aria-label={`Record payment for ${tenant.name}`} onClick={() => setSettling(tenant)}><CreditCard size={15} /></button>
                        <button type="button" className="portal-icon-button" aria-label={`Move out ${tenant.name}`} onClick={() => setRemoving(tenant)}><Trash2 size={15} /></button>
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {visible.length === 0 && <p className="portal-empty">No tenants found matching your search.</p>}
      </section>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add Tenant" description="Register a resident and assign an open unit.">
        <form className="modal-body" onSubmit={submitAdd}>
          <label className="modal-field"><span>Full name</span><input name="name" required /></label>
          <div className="modal-row">
            <label className="modal-field"><span>Email</span><input name="email" type="email" required /></label>
            <label className="modal-field"><span>Phone</span><input name="phone" required /></label>
          </div>
          <div className="modal-row">
            <label className="modal-field">
              <span>Assign room</span>
              <select name="roomId" defaultValue="" required>
                <option value="" disabled>Select an open room</option>
                {openRooms.map((room) => <option key={room.id} value={room.id}>Room {room.number} · {room.type} · {peso(room.price)}</option>)}
              </select>
            </label>
            <label className="modal-field"><span>Move-in date</span><input name="moveInDate" type="date" defaultValue="2026-12-15" required /></label>
          </div>
          {openRooms.length === 0 && <p className="portal-modal-warn">No open rooms. Set a unit to Available first.</p>}
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setShowAdd(false)}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={openRooms.length === 0}>Add tenant</button>
          </div>
        </form>
      </Modal>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit tenant" description={editing ? `Record ${editing.id}` : ''}>
        <form className="modal-body" onSubmit={submitEdit}>
          <label className="modal-field"><span>Full name</span><input name="name" defaultValue={editing?.name} required /></label>
          <div className="modal-row">
            <label className="modal-field"><span>Email</span><input name="email" type="email" defaultValue={editing?.email} required /></label>
            <label className="modal-field"><span>Phone</span><input name="phone" defaultValue={editing?.phone} required /></label>
          </div>
          <div className="modal-row">
            <label className="modal-field">
              <span>Room assignment</span>
              <select name="roomId" defaultValue={editing?.roomId} required>
                {editRoomOptions.map((room) => (
                  <option key={room.id} value={room.id}>Room {room.number} · {room.type} · {peso(room.price)}{room.id === editing?.roomId ? ' (current)' : ''}</option>
                ))}
              </select>
            </label>
            <label className="modal-field"><span>Move-in date</span><input name="moveInDate" type="date" defaultValue={editing?.moveInDate} required /></label>
          </div>
          <div className="portal-readonly-grid">
            <div><span>Outstanding balance</span><strong>{peso(editing?.balance ?? 0)}</strong></div>
            <div><span>Account status</span><strong>{editing?.status}</strong></div>
          </div>
          <p className="portal-modal-note">Balance and status are computed from billing records. Use the payment action to settle a bill.</p>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setEditing(null)}>Cancel</button>
            <button type="submit" className="btn-primary">Save changes</button>
          </div>
        </form>
      </Modal>

      <Modal open={!!settling} onClose={() => setSettling(null)} title="Record payment" description={settling ? `${settling.name} · ${settlingBills.length} unpaid bill(s)` : ''}>
        <div className="modal-body">
          {settlingBills.length === 0 ? (
            <p className="portal-empty">All billings are settled.</p>
          ) : (
            settlingBills.map((payment) => (
              <div className="portal-bill-row" key={payment.id}>
                <span><strong>{payment.period}</strong><small>Due {prettyDate(payment.dueDate)} · {payment.status}</small></span>
                <span className="portal-bill-amount">{peso(payment.amount)}</span>
                <button type="button" className="portal-inline-action portal-inline-primary" onClick={() => markPaid(payment.id, 'Owner recorded')}>Mark paid</button>
              </div>
            ))
          )}
          <div className="modal-footer"><button type="button" className="btn-ghost" onClick={() => setSettling(null)}>Close</button></div>
        </div>
      </Modal>

      <Modal open={!!removing} onClose={() => setRemoving(null)} title="Move out tenant" description={removing ? `${removing.name} will be removed and the unit freed.` : ''}>
        <div className="modal-body">
          <p className="portal-modal-warn">Their billing history will be cleared and the room returns to Available.</p>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setRemoving(null)}>Cancel</button>
            <button type="button" className="btn-primary" onClick={() => { if (removing) deleteTenant(removing.id); setRemoving(null) }}>Confirm move-out</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
