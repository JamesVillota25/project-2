import { useState, type FormEvent } from 'react'
import { DoorOpen, Pencil, Plus, Trash2 } from 'lucide-react'
import { Modal } from '../../components/Modal'
import { addRoom, deleteRoom, peso, setRoomStatus, updateRoom, useStore, type Room, type RoomStatus } from '../../data/store'

type Filter = 'All' | RoomStatus

export default function Rooms() {
  const { rooms, tenants } = useStore()
  const [filter, setFilter] = useState<Filter>('All')
  const [showAdd, setShowAdd] = useState(false)
  const [editing, setEditing] = useState<Room | null>(null)
  const [removing, setRemoving] = useState<Room | null>(null)
  const visible = filter === 'All' ? rooms : rooms.filter((room) => room.status === filter)
  const occupantOf = (id: string | null) => tenants.find((tenant) => tenant.id === id)

  function submitAdd(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fd = new FormData(event.currentTarget)
    addRoom({
      number: String(fd.get('number')).trim(),
      type: fd.get('type') as Room['type'],
      floor: Number(fd.get('floor')),
      price: Number(fd.get('price')),
      amenities: String(fd.get('amenities') ?? '').split(',').map((item) => item.trim()).filter(Boolean),
      description: String(fd.get('description') ?? '').trim(),
    })
    setShowAdd(false)
  }

  function submitEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!editing) return
    const fd = new FormData(event.currentTarget)
    updateRoom(editing.id, {
      number: String(fd.get('number')).trim(),
      type: fd.get('type') as Room['type'],
      floor: Number(fd.get('floor')),
      price: Number(fd.get('price')),
      amenities: String(fd.get('amenities') ?? '').split(',').map((item) => item.trim()).filter(Boolean),
      description: String(fd.get('description') ?? '').trim(),
    })
    setEditing(null)
  }

  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Property inventory</span>
          <h1>Rooms Management</h1>
          <p>{rooms.length} rooms · {rooms.filter((room) => room.status === 'Available').length} available now</p>
        </div>
        <button className="portal-primary-button" type="button" onClick={() => setShowAdd(true)}><Plus size={16} /> Add New Room</button>
      </div>
      <div className="portal-filter-row" role="group" aria-label="Filter rooms by status">
        {(['All', 'Occupied', 'Available', 'Maintenance', 'Reserved'] as Filter[]).map((filterOption) => (
          <button key={filterOption} type="button" aria-pressed={filter === filterOption}
            className={`portal-filter-chip${filter === filterOption ? ' portal-filter-chip-active' : ''}`}
            onClick={() => setFilter(filterOption)}>{filterOption}</button>
        ))}
      </div>
      {visible.length === 0 ? (
        <section className="portal-panel"><p className="portal-empty">No rooms found for this status.</p></section>
      ) : (
        <section className="portal-card-grid">
          {visible.map((room) => {
            const occupant = occupantOf(room.tenantId)
            return (
              <article className="portal-person-card portal-room-card" key={room.id}>
                <div className="portal-room-heading">
                  <span className="portal-room-name"><DoorOpen size={17} /> Room {room.number}</span>
                  <span className={`portal-status portal-status-${room.status.toLowerCase()}`}>{room.status}</span>
                </div>
                <p className="portal-room-meta">{room.type} · Floor {room.floor}{occupant ? ` · ${occupant.name}` : ''}</p>
                <p className="portal-room-description">{room.description || 'No description provided.'}</p>
                <div className="portal-lease-row"><span><strong>{peso(room.price)}</strong> /mo</span><span>{room.amenities.length} amenities</span></div>
                <div className="portal-card-actions">
                  <select className="portal-inline-select" value={room.status} aria-label={`Status for room ${room.number}`}
                    onChange={(event) => setRoomStatus(room.id, event.target.value as RoomStatus)}>
                    <option>Available</option><option>Reserved</option><option>Occupied</option><option>Maintenance</option>
                  </select>
                  <span className="portal-row-actions">
                    <button type="button" className="portal-icon-button" aria-label={`Edit room ${room.number}`} onClick={() => setEditing(room)}><Pencil size={15} /></button>
                    <button type="button" className="portal-icon-button" aria-label={`Remove room ${room.number}`} onClick={() => setRemoving(room)}><Trash2 size={15} /></button>
                  </span>
                </div>
              </article>
            )
          })}
        </section>
      )}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Room" description="Create a new unit in your inventory.">
        <form className="modal-body" onSubmit={submitAdd}>
          <div className="modal-row">
            <label className="modal-field"><span>Room number</span><input name="number" placeholder="e.g. 306" required /></label>
            <label className="modal-field"><span>Floor</span><input name="floor" type="number" min={1} defaultValue={1} required /></label>
          </div>
          <div className="modal-row">
            <label className="modal-field"><span>Room type</span><select name="type" defaultValue="Standard" required><option>Standard</option><option>Deluxe</option><option>Premium</option></select></label>
            <label className="modal-field"><span>Monthly rent (₱)</span><input name="price" type="number" min={0} step={500} defaultValue={4500} required /></label>
          </div>
          <label className="modal-field"><span>Amenities</span><input name="amenities" placeholder="Bed, Desk, CR, Aircon" /></label>
          <label className="modal-field"><span>Description</span><textarea name="description" placeholder="Brief description of the unit" /></label>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setShowAdd(false)}>Cancel</button>
            <button type="submit" className="btn-primary">Add room</button>
          </div>
        </form>
      </Modal>
      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit room" description={editing ? `Room ${editing.number}` : ''}>
        <form className="modal-body" onSubmit={submitEdit}>
          <div className="modal-row">
            <label className="modal-field"><span>Room number</span><input name="number" defaultValue={editing?.number} required /></label>
            <label className="modal-field"><span>Floor</span><input name="floor" type="number" min={1} defaultValue={editing?.floor} required /></label>
          </div>
          <div className="modal-row">
            <label className="modal-field"><span>Room type</span><select name="type" defaultValue={editing?.type} required><option>Standard</option><option>Deluxe</option><option>Premium</option></select></label>
            <label className="modal-field"><span>Monthly rent (₱)</span><input name="price" type="number" min={0} step={500} defaultValue={editing?.price} required /></label>
          </div>
          <label className="modal-field"><span>Amenities</span><input name="amenities" defaultValue={editing?.amenities.join(', ')} /></label>
          <label className="modal-field"><span>Description</span><textarea name="description" defaultValue={editing?.description} /></label>
          <p className="portal-modal-note">Rent changes apply to future billings. Existing records keep their original amount.</p>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setEditing(null)}>Cancel</button>
            <button type="submit" className="btn-primary">Save changes</button>
          </div>
        </form>
      </Modal>
      <Modal open={!!removing} onClose={() => setRemoving(null)} title="Remove room" description={removing ? `Room ${removing.number} will be deleted from the inventory.` : ''}>
        <div className="modal-body">
          <p className="portal-modal-warn">This cannot be undone. Move the tenant out first if the unit is occupied.</p>
          <div className="modal-footer">
            <button type="button" className="btn-ghost" onClick={() => setRemoving(null)}>Cancel</button>
            <button type="button" className="btn-primary" onClick={() => { if (removing) deleteRoom(removing.id); setRemoving(null) }}>Remove room</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
