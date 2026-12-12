import { FileText, Printer } from 'lucide-react'
import { useAuth } from '../../context/auth-context'
import { LEASE } from '../../data/portalStore'
import { peso, prettyDate, resolveTenant, useStore } from '../../data/store'

export function TenantLease() {
  const { user } = useAuth()
  const { tenants, rooms } = useStore()
  const tenant = resolveTenant(user, tenants)
  const room = rooms.find((item) => item.id === tenant?.roomId)
  const contractNo = tenant ? `ABHMS-${tenant.moveInDate.slice(0, 4)}-${room?.number ?? '0000'}` : LEASE.contractNo
  const endDate = tenant
    ? `${Number(tenant.moveInDate.slice(0, 4)) + 2}${tenant.moveInDate.slice(4)}`
    : LEASE.endDate

  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Contract details</span>
          <h1>Lease Agreement</h1>
          <p>Review the terms of your current tenancy contract.</p>
        </div>
        <button className="portal-primary-button" type="button" onClick={() => window.print()}><Printer size={16} /> Print contract</button>
      </div>
      <section className="portal-panel">
        <div className="portal-panel-heading">
          <div><h2>{contractNo}</h2><p>{tenant?.name ?? '—'} · Room {room?.number ?? '—'}</p></div>
          <span className="portal-status portal-status-paid"><FileText size={14} /> {tenant?.status ?? 'Active'}</span>
        </div>
        <div className="portal-detail-grid">
          <div><span>Room</span><strong>{room ? `${room.number} · ${room.type}` : '—'}</strong></div>
          <div><span>Floor</span><strong>{room ? `Floor ${room.floor}` : '—'}</strong></div>
          <div><span>Monthly rent</span><strong>{peso(room?.price ?? 0)}</strong></div>
          <div><span>Security deposit</span><strong>{peso(room?.price ?? 0)}</strong></div>
          <div><span>Start date</span><strong>{prettyDate(tenant?.moveInDate ?? null)}</strong></div>
          <div><span>End date</span><strong>{prettyDate(endDate)}</strong></div>
          <div><span>Due every</span><strong>Day {LEASE.dueDay} of the month</strong></div>
          <div><span>Billing cycle</span><strong>Monthly</strong></div>
        </div>
      </section>
      <section className="portal-panel">
        <div className="portal-panel-heading"><div><h2>Terms &amp; conditions</h2><p>These are the conditions agreed upon at move-in.</p></div></div>
        <ol className="portal-terms">
          {LEASE.terms.map((term, index) => (
            <li key={index}><span className="portal-terms-num">{String(index + 1).padStart(2, '0')}</span><p>{term}</p></li>
          ))}
        </ol>
      </section>
      <section className="portal-panel">
        <div className="portal-panel-heading"><div><h2>Acknowledgement</h2><p>Signed by both parties at the start of the lease.</p></div></div>
        <div className="portal-sign-grid">
          <div><span className="portal-sign-line">{tenant?.name ?? '—'}</span><small>Tenant · {prettyDate(tenant?.moveInDate ?? null)}</small></div>
          <div><span className="portal-sign-line">Property Owner</span><small>Owner · {prettyDate(tenant?.moveInDate ?? null)}</small></div>
        </div>
      </section>
    </div>
  )
}
