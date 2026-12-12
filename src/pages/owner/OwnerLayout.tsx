import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  DoorOpen,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Users,
  Wrench,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/auth-context'
import Rooms from './Rooms'
import Tenants from './Tenants'
import '../Portal.css'

const ownerLinks = [
  { to: '/owner', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/owner/rooms', label: 'Rooms Management', icon: DoorOpen },
  { to: '/owner/tenants', label: 'Tenants', icon: Users },
]

export function OwnerLayout() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="portal-shell">
      <aside className={`portal-sidebar${menuOpen ? ' portal-sidebar-open' : ''}`}>
        <div className="portal-brand-row">
          <Link className="portal-brand" to="/" onClick={() => setMenuOpen(false)}>
            <span className="portal-brand-mark"><Home size={20} /></span>
            <span>habi<span>homes</span></span>
          </Link>
          <button
            aria-label="Close owner navigation"
            className="portal-menu-close"
            type="button"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="portal-role-label">Owner portal</div>

        <nav aria-label="Owner navigation" className="portal-nav">
          {ownerLinks.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              className={({ isActive }) =>
                `portal-nav-link${isActive ? ' portal-nav-link-active' : ''}`
              }
              end={end}
              to={to}
              onClick={() => setMenuOpen(false)}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="portal-sidebar-footer">
          <div className="portal-user">
            <span className="portal-avatar">{user?.name.charAt(0).toUpperCase() ?? 'O'}</span>
            <span>
              <strong>{user?.name ?? 'Owner'}</strong>
              <small>Owner account</small>
            </span>
          </div>
          <button className="portal-logout" type="button" onClick={logout}>
            <LogOut size={17} /> Sign out
          </button>
        </div>
      </aside>

      {menuOpen && (
        <button
          aria-label="Close owner navigation"
          className="portal-overlay"
          type="button"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <div className="portal-main">
        <header className="portal-topbar">
          <button
            aria-label="Open owner navigation"
            className="portal-menu-toggle"
            type="button"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={20} />
          </button>
          <span>Owner Portal</span>
          <Link className="portal-view-site" to="/">View website</Link>
        </header>

        <main className="portal-content">
          {location.pathname === '/owner' && <OwnerDashboard />}
          {location.pathname === '/owner/rooms' && <Rooms />}
          {location.pathname === '/owner/tenants' && <Tenants />}
        </main>
      </div>
    </div>
  )
}

function OwnerDashboard() {
  const stats = [
    { label: 'Total Rooms', value: '15', sub: '2 Available', icon: DoorOpen },
    { label: 'Active Tenants', value: '12', sub: '95% Occupancy', icon: Users },
    { label: 'Pending Payments', value: '3', sub: '₱13,500 Total', icon: CreditCard },
    { label: 'Maintenance', value: '1', sub: 'Urgent', icon: Wrench },
  ]

  return (
    <div className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Owner overview</span>
          <h1>Dashboard Overview</h1>
          <p>Monitor rooms, tenants, and collections across your property.</p>
        </div>
        <Link className="portal-primary-button" to="/owner/rooms">
          <DoorOpen size={16} /> Manage rooms
        </Link>
      </div>

      <section className="portal-stat-grid portal-stat-grid-4">
        {stats.map(({ label, value, sub, icon: Icon }) => (
          <article className="portal-stat-card" key={label}>
            <span className="portal-stat-label">{label}</span>
            <span className="portal-stat-icon"><Icon size={19} /></span>
            <strong>{value}</strong>
            <small>{sub}</small>
          </article>
        ))}
      </section>

      <section aria-labelledby="owner-recent-payments" className="portal-panel">
        <div className="portal-panel-heading">
          <div>
            <h2 id="owner-recent-payments">Recent Payments</h2>
            <p>Latest rent collection activity.</p>
          </div>
        </div>
        <div className="portal-table-wrap">
          <table className="portal-table">
            <thead>
              <tr><th>Tenant</th><th>Amount</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Maria Santos</strong></td>
                <td>₱4,500</td>
                <td>
                  <span className="portal-status portal-status-paid">
                    <CheckCircle2 size={14} /> Paid
                  </span>
                </td>
              </tr>
              <tr>
                <td><strong>Juan Dela Cruz</strong></td>
                <td>₱4,500</td>
                <td>
                  <span className="portal-status portal-status-overdue">
                    <AlertCircle size={14} /> Overdue
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}