import { Building2, CheckCircle2, Clock3 } from 'lucide-react'

const rooms = [
  { number: '101', type: 'Studio', tenant: 'Juan Dela Cruz', status: 'Occupied', rent: '₱8,500' },
  { number: '204', type: 'Single', tenant: 'Available', status: 'Available', rent: '₱7,000' },
  { number: '305', type: 'Twin', tenant: 'Ana Reyes', status: 'Occupied', rent: '₱9,500' },
  { number: '402', type: 'Studio', tenant: 'Maintenance', status: 'Maintenance', rent: '₱8,500' },
]

export function OwnerRooms() {
  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Property management</span>
          <h1>Rooms</h1>
          <p>Review availability, occupancy, and rental rates.</p>
        </div>
        <button className="portal-primary-button" type="button">Add room</button>
      </div>

      <section className="portal-panel">
        <div className="portal-table-wrap">
          <table className="portal-table">
            <thead><tr><th>Room</th><th>Type</th><th>Tenant</th><th>Status</th><th>Monthly rent</th></tr></thead>
            <tbody>
              {rooms.map((room) => (
                <tr key={room.number}>
                  <td><span className="portal-room-name"><Building2 size={17} /> Room {room.number}</span></td>
                  <td>{room.type}</td>
                  <td>{room.tenant}</td>
                  <td>
                    <span className={`portal-status portal-status-${room.status.toLowerCase()}`}>
                      {room.status === 'Occupied' && <CheckCircle2 size={14} />}
                      {room.status === 'Available' && <Clock3 size={14} />}
                      {room.status}
                    </span>
                  </td>
                  <td><strong>{room.rent}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
