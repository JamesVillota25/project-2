import { Mail, Phone } from 'lucide-react'

const tenants = [
  { name: 'Juan Dela Cruz', room: '101', email: 'juan@example.com', phone: '0917 555 0101', lease: 'Dec 2026' },
  { name: 'Ana Reyes', room: '305', email: 'ana@example.com', phone: '0917 555 0305', lease: 'Mar 2027' },
  { name: 'Maria Santos', room: '118', email: 'maria@example.com', phone: '0917 555 0118', lease: 'Jun 2027' },
]

export function OwnerTenants() {
  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Tenant directory</span>
          <h1>Tenants</h1>
          <p>Keep tenant details and lease dates in one place.</p>
        </div>
      </div>

      <section className="portal-card-grid">
        {tenants.map((tenant) => (
          <article className="portal-person-card" key={tenant.email}>
            <div className="portal-person-heading">
              <span className="portal-avatar portal-avatar-large">{tenant.name.charAt(0)}</span>
              <span><h2>{tenant.name}</h2><small>Room {tenant.room}</small></span>
            </div>
            <div className="portal-contact-row"><Mail size={16} /><span>{tenant.email}</span></div>
            <div className="portal-contact-row"><Phone size={16} /><span>{tenant.phone}</span></div>
            <div className="portal-lease-row"><span>Lease ends</span><strong>{tenant.lease}</strong></div>
          </article>
        ))}
      </section>
    </div>
  )
}
