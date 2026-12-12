import { useState } from 'react'
import { AlertCircle, CheckCircle2, Clock3, Wrench } from 'lucide-react'
import { prettyDate, setMaintenanceStatus, useStore, type MaintenanceRequest, type MaintenanceStatus } from '../../data/store'

type Filter = 'All' | MaintenanceStatus

const statusClass: Record<MaintenanceStatus, string> = {
  Open: 'portal-status-available',
  'In progress': 'portal-status-reserved',
  Resolved: 'portal-status-paid',
}
const priorityClass: Record<MaintenanceRequest['priority'], string> = {
  Urgent: 'portal-status-overdue',
  Normal: 'portal-status-available',
  Low: 'portal-status-paid',
}

export default function OwnerMaintenance() {
  const { maintenance } = useStore()
  const [filter, setFilter] = useState<Filter>('All')
  const visible = filter === 'All' ? maintenance : maintenance.filter((request) => request.status === filter)
  const open = maintenance.filter((request) => request.status !== 'Resolved').length
  const urgent = maintenance.filter((request) => request.priority === 'Urgent' && request.status !== 'Resolved').length

  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Operations</span>
          <h1>Maintenance</h1>
          <p>{open} active requests · {urgent} urgent</p>
        </div>
      </div>

      <div className="portal-filter-row" role="group" aria-label="Filter by status">
        {(['All', 'Open', 'In progress', 'Resolved'] as Filter[]).map((filterOption) => (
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

      <section className="portal-panel">
        <div className="portal-table-wrap">
          <table className="portal-table">
            <thead><tr><th>Issue</th><th>Tenant</th><th>Room</th><th>Priority</th><th>Filed</th><th>Status</th><th>Update</th></tr></thead>
            <tbody>
              {visible.map((request) => (
                <tr key={request.id}>
                  <td><span className="portal-cell-person"><strong>{request.category}</strong><small className="portal-cell-wrap">{request.description}</small></span></td>
                  <td>{request.tenantName}</td>
                  <td><span className="portal-room-name"><Wrench size={15} /> {request.roomNumber}</span></td>
                  <td>
                    <span className={`portal-status ${priorityClass[request.priority]}`}>
                      {request.priority === 'Urgent' ? <AlertCircle size={14} /> : <Clock3 size={14} />}{request.priority}
                    </span>
                  </td>
                  <td>{prettyDate(request.createdAt)}</td>
                  <td>
                    <span className={`portal-status ${statusClass[request.status]}`}>
                      {request.status === 'Resolved' ? <CheckCircle2 size={14} /> : <Clock3 size={14} />}{request.status}
                    </span>
                  </td>
                  <td>
                    <select
                      className="portal-inline-select"
                      value={request.status}
                      aria-label={`Update status for ${request.category}`}
                      onChange={(event) => setMaintenanceStatus(request.id, event.target.value as MaintenanceStatus)}
                    >
                      <option>Open</option><option>In progress</option><option>Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {visible.length === 0 && <p className="portal-empty">No requests for this status.</p>}
      </section>
    </div>
  )
}
