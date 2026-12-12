import { useState } from 'react'
import { AlertCircle, CheckCircle2, Clock3, DoorOpen, Plus, type LucideIcon } from 'lucide-react'
import { TENANTS, ROOMS, formatCurrency, type Tenant } from '../../data/mockData'

const statusMeta: Record<Tenant['status'], { icon: LucideIcon; className: string }> = {
  Active: { icon: CheckCircle2, className: 'portal-status-active' },
  Overdue: { icon: AlertCircle, className: 'portal-status-overdue' },
  Pending: { icon: Clock3, className: 'portal-status-pending' },
}

export default function Tenants() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredTenants = TENANTS.filter(tenant =>
    tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tenant.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getRoomNumber = (roomId: string) => {
    const room = ROOMS.find(r => r.id === roomId)
    return room ? room.number : 'N/A'
  }

  const pendingCount = TENANTS.filter(t => t.balance > 0).length

  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Tenant directory</span>
          <h1>Tenants</h1>
          <p>{TENANTS.length} active tenants · {pendingCount} with pending balance</p>
        </div>
        <button className="portal-primary-button" type="button">
          <Plus size={16} /> Add Tenant
        </button>
      </div>

      <div className="portal-toolbar">
        <input
          aria-label="Search tenants by name or email"
          className="portal-search"
          placeholder="Search by name or email..."
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <section className="portal-panel">
        <div className="portal-table-wrap">
          <table className="portal-table">
            <thead>
              <tr>
                <th>Tenant</th>
                <th>Room</th>
                <th>Contact</th>
                <th>Move-in Date</th>
                <th>Balance</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTenants.map((tenant) => {
                const { icon: StatusIcon, className } = statusMeta[tenant.status]
                return (
                  <tr key={tenant.id}>
                    <td>
                      <span className="portal-cell-person">
                        <strong>{tenant.name}</strong>
                        <small>{tenant.email}</small>
                      </span>
                    </td>
                    <td>
                      <span className="portal-room-name"><DoorOpen size={15} /> Room {getRoomNumber(tenant.roomId)}</span>
                    </td>
                    <td>{tenant.phone}</td>
                    <td>{tenant.moveInDate}</td>
                    <td>
                      <span className={tenant.balance > 0 ? 'portal-balance-due' : 'portal-balance'}>
                        {formatCurrency(tenant.balance)}
                      </span>
                    </td>
                    <td>
                      <span className={`portal-status ${className}`}>
                        <StatusIcon size={14} /> {tenant.status}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        {filteredTenants.length === 0 && (
          <p className="portal-empty">No tenants found matching your search.</p>
        )}
      </section>
    </div>
  )
}