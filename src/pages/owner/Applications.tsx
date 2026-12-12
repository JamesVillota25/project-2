import { useState, type FormEvent } from 'react'
import { CheckCircle2, Clock3, DoorOpen, Plus, UserCheck, XCircle } from 'lucide-react'
import { Modal } from '../../components/Modal'
import {
  addApplication,
  approveApplication,
  rejectApplication,
  peso,
  prettyDate,
  useStore,
  type Application,
  type ApplicationStatus,
} from '../../data/store'

type Filter = 'All' | ApplicationStatus

const statusClass: Record<ApplicationStatus, string> = {
  Pending: 'portal-status-available',
  Approved: 'portal-status-paid',
  Rejected: 'portal-status-overdue',
}

export default function Applications() {
  const { applications, rooms } = useStore()
  const [filter, setFilter] = useState<Filter>('Pending')
  const [review, setReview] = useState<Application | null>(null)
  const [rejecting, setRejecting] = useState<Application | null>(null)
  const [showNew, setShowNew] = useState(false)
  const visible = filter === 'All' ? applications : applications.filter((application) => application.status === filter)
  const openRooms = rooms.filter((room) => room.status === 'Available' || room.status === 'Reserved')
  const pendingCount = applications.filter((application) => application.status === 'Pending').length

  function submitNew(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fd = new FormData(event.currentTarget)
    addApplication({
      name: String(fd.get('name') ?? '').trim(),
      email: String(fd.get('email') ?? '').trim(),
      phone: String(fd.get('phone') ?? '').trim(),
      roomId: String(fd.get('roomId') ?? ''),
      moveInDate: String(fd.get('moveInDate')),
      occupants: Number(fd.get('occupants')),
      message: String(fd.get('message') ?? '').trim(),
    })
    setShowNew(false)
  }

  function submitApprove(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!review) return
    const fd = new FormData(event.currentTarget)
    approveApplication(review.id, String(fd.get('roomId')))
    setReview(null)
  }

  function submitReject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!rejecting) return
    const fd = new FormData(event.currentTarget)
    rejectApplication(rejecting.id, String(fd.get('note') ?? '').trim() || 'Application declined.')
    setRejecting(null)
  }

  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Leasing pipeline</span>
          <h1>Applications</h1>
          <p>{pendingCount} pending · {applications.length} total received</p>
        </div>
        <button className="portal-primary-button" type="button" onClick={() => setShowNew(true)}>
          <Plus size={16} /> Log application
        </button>
      </div>

      <div className="portal-filter-row" role="group" aria-label="Filter applications">
        {(['Pending', 'Approved', 'Rejected', 'All'] as Filter[]).map((filterOption) => (
          <button
            key={filterOption}
            type="button"
            aria-pressed={filter === filterOption}
            className={`portal-filter-chip${filter === filterOption ? ' portal-filter-chip-active' : ''}`}
            onClick={() => setFilter(filterOption)}
          >
            {filterOption}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <section className="portal-panel"><p className="portal-empty">No applications for this status.</p></section>
      ) : (
        <section className="portal-card-grid">
          {visible.map((application) => {
            const room = rooms.find((item) => item.id === application.roomId)
            return (
              <article className="portal-person-card portal-room-card" key={application.id}>
                <div className="portal-room-heading">
                  <span className="portal-room-name"><UserCheck size={17} /> {application.name}</span>
                  <span className={`portal-status ${statusClass[application.status]}`}>
                    {application.status === 'Approved' ? <CheckCircle2 size={14} /> : application.status === 'Rejected' ? <XCircle size={14} /> : <Clock3 size={14} />}
                    {application.status}
                  </span>
                </div>
                <p className="portal-room-meta">{application.email} · {application.phone}</p>
                <p className="portal-room-description">{application.message || 'No message provided.'}</p>
                <div className="portal-detail-grid portal-detail-grid-tight">
                  <div><span>Preferred room</span><strong>{room ? `${room.number} · ${room.type}` : 'Not assigned'}</strong></div>
                  <div><span>Move-in</span><strong>{prettyDate(application.moveInDate)}</strong></div>
                  <div><span>Occupants</span><strong>{application.occupants}</strong></div>
                  <div><span>Filed</span><strong>{prettyDate(application.submittedAt)}</strong></div>
                </div>
                {application.note && <p className="portal-note">{application.note}</p>}
                <div className="portal-lease-row">
                  {application.status === 'Pending' ? (
                    <>
                      <button type="button" className="portal-inline-action portal-inline-danger" onClick={() => setRejecting(application)}>Reject</button>
                      <button type="button" className="portal-inline-action portal-inline-primary" onClick={() => setReview(application)}>
                        <DoorOpen size={14} /> Review &amp; approve
                      </button>
                    </>
                  ) : (
                    <>
                      <span>Decided {prettyDate(application.decidedAt)}</span>
                      <span>{room ? `Room ${room.number}` : '—'}</span>
                    </>
                  )}
                </div>
              </article>
            )
          })}
        </section>
      )}

      <Modal open={showNew} onClose={() => setShowNew(false)} title="Log an application" description="Record a walk-in or phone inquiry.">
        <form className="modal-body" onSubmit={submitNew}>
          <label className="modal-field"><span>Applicant name</span><input name="name" required /></label>
          <div className="modal-row">
            <label className="modal-field"><span>Email</span><input name="email" type="email" required /></label>
            <label className="modal-field"><span>Phone</span><input name="phone" required /></label>
          </div>
          <div className="modal-row">
            <label className="modal-field">
              <span>Preferred room</span>
              <select name="roomId" defaultValue="" required>
                <option value="" disabled>Select a room</option>
                {openRooms.map((room) => <option key={room.id} value={room.id}>Room {room.number} · {room.type} · {peso(room.price)}</option>)}
              </select>
            </label>
            <label className="modal-field"><span>Occupants</span><input name="occupants" type="number" min={1} max={6} defaultValue={1} required /></label>
          </div>
          <label className="modal-field"><span>Target move-in</span><input name="moveInDate" type="date" defaultValue="2026-12-20" required /></label>
          <label className="modal-field"><span>Message</span><textarea name="message" placeholder="Notes from the inquiry" /></label>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setShowNew(false)}>Cancel</button>
            <button type="submit" className="btn-primary">Save application</button>
          </div>
        </form>
      </Modal>

      <Modal open={!!review} onClose={() => setReview(null)} title="Approve application" description={review ? `${review.name} · ${review.email}` : ''}>
        <form className="modal-body" onSubmit={submitApprove}>
          <p className="portal-modal-note">Approving creates a tenant record, marks the room occupied, and opens the December billing.</p>
          <label className="modal-field">
            <span>Assign room</span>
            <select name="roomId" defaultValue={review?.roomId ?? ''} required>
              <option value="" disabled>Select an available room</option>
              {openRooms.map((room) => <option key={room.id} value={room.id}>Room {room.number} · {room.type} · {peso(room.price)}/mo</option>)}
            </select>
          </label>
          {openRooms.length === 0 && <p className="portal-modal-warn">No available rooms. Free up a unit first.</p>}
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setReview(null)}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={openRooms.length === 0}>Approve &amp; move in</button>
          </div>
        </form>
      </Modal>

      <Modal open={!!rejecting} onClose={() => setRejecting(null)} title="Reject application" description={rejecting?.name}>
        <form className="modal-body" onSubmit={submitReject}>
          <label className="modal-field"><span>Reason</span><textarea name="note" required placeholder="Let the applicant know why." /></label>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setRejecting(null)}>Cancel</button>
            <button type="submit" className="btn-primary">Reject application</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
