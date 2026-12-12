import { useState } from 'react'
import { CheckCircle2, Clock3, DoorOpen, Plus, Wrench, type LucideIcon } from 'lucide-react'
import { ROOMS, formatCurrency, type RoomStatus } from '../../data/mockData'

type FilterType = 'All' | RoomStatus

const statusIcons: Record<RoomStatus, LucideIcon> = {
  Occupied: CheckCircle2,
  Available: DoorOpen,
  Maintenance: Wrench,
  Reserved: Clock3,
}

export default function Rooms() {
  const [filter, setFilter] = useState<FilterType>('All')

  const filteredRooms = filter === 'All'
    ? ROOMS
    : ROOMS.filter(room => room.status === filter)

  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Property inventory</span>
          <h1>Rooms Management</h1>
          <p>Manage your property inventory and unit status.</p>
        </div>
        <button className="portal-primary-button" type="button">
          <Plus size={16} /> Add New Room
        </button>
      </div>

      <div aria-label="Filter rooms by status" className="portal-filter-row" role="group">
        {(['All', 'Occupied', 'Available', 'Maintenance', 'Reserved'] as FilterType[]).map((status) => (
          <button
            key={status}
            aria-pressed={filter === status}
            className={`portal-filter-chip${filter === status ? ' portal-filter-chip-active' : ''}`}
            type="button"
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      {filteredRooms.length > 0 ? (
        <section className="portal-card-grid">
          {filteredRooms.map((room) => {
            const StatusIcon = statusIcons[room.status]
            return (
              <article className="portal-person-card portal-room-card" key={room.id}>
                <div className="portal-room-heading">
                  <span className="portal-room-name"><DoorOpen size={17} /> Room {room.number}</span>
                  <span className={`portal-status portal-status-${room.status.toLowerCase()}`}>
                    <StatusIcon size={14} /> {room.status}
                  </span>
                </div>
                <p className="portal-room-meta">{room.type} · Floor {room.floor}</p>
                <p className="portal-room-description">{room.description}</p>
                <div className="portal-lease-row">
                  <span><strong>{formatCurrency(room.price)}</strong> /mo</span>
                  <span>{room.amenities.length} amenities</span>
                </div>
              </article>
            )
          })}
        </section>
      ) : (
        <section className="portal-panel">
          <p className="portal-empty">No rooms found for this status.</p>
        </section>
      )}
    </div>
  )
}