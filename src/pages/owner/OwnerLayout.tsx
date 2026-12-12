import { DoorOpen, Home, Inbox, LayoutDashboard, LogOut, Menu, Users, Wrench, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/auth-context'
import { useStore } from '../../data/store'
import OwnerDashboard from './Dashboard'
import Applications from './Applications'
import Rooms from './Rooms'
import Tenants from './Tenants'
import OwnerMaintenance from './Maintenance'
import '../Portal.css'

const ownerLinks = [
  { to: '/owner', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/owner/applications', label: 'Applications', icon: Inbox },
  { to: '/owner/rooms', label: 'Rooms Management', icon: DoorOpen },
  { to: '/owner/tenants', label: 'Tenants', icon: Users },
  { to: '/owner/maintenance', label: 'Maintenance', icon: Wrench },
]

export function OwnerLayout() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const { applications, maintenance } = useStore()
  const badges: Record<string, number> = {
    '/owner/applications': applications.filter((application) => application.status === 'Pending').length,
    '/owner/maintenance': maintenance.filter((request) => request.status !== 'Resolved').length,
  }

  return (
    <div className="portal-shell">
      <aside className={`portal-sidebar${menuOpen ? ' portal-sidebar-open' : ''}`}>
        <div className="portal-brand-row">
          <Link className="portal-brand" to="/" onClick={() => setMenuOpen(false)}>
            <span className="portal-brand-mark"><Home size={20} /></span>
            <span>habi<span>homes</span></span>
          </Link>
          <button aria-label="Close owner navigation" className="portal-menu-close" type="button" onClick={() => setMenuOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="portal-role-label">Owner portal</div>
        <nav aria-label="Owner navigation" className="portal-nav">
          {ownerLinks.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              end={end}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => `portal-nav-link${isActive ? ' portal-nav-link-active' : ''}`}
            >
              <Icon size={18} />
              {label}
              {badges[to] > 0 && <span className="portal-nav-badge">{badges[to]}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="portal-sidebar-footer">
          <div className="portal-user">
            <span className="portal-avatar">{user?.name.charAt(0).toUpperCase() ?? 'O'}</span>
            <span><strong>{user?.name ?? 'Owner'}</strong><small>Owner account</small></span>
          </div>
          <button className="portal-logout" type="button" onClick={logout}><LogOut size={17} /> Sign out</button>
        </div>
      </aside>

      {menuOpen && <button aria-label="Close owner navigation" className="portal-overlay" type="button" onClick={() => setMenuOpen(false)} />}

      <div className="portal-main">
        <header className="portal-topbar">
          <button aria-label="Open owner navigation" className="portal-menu-toggle" type="button" onClick={() => setMenuOpen(true)}>
            <Menu size={20} />
          </button>
          <span>Owner Portal</span>
          <Link className="portal-view-site" to="/">View website</Link>
        </header>

        <main className="portal-content">
          {location.pathname === '/owner' && <OwnerDashboard />}
          {location.pathname === '/owner/applications' && <Applications />}
          {location.pathname === '/owner/rooms' && <Rooms />}
          {location.pathname === '/owner/tenants' && <Tenants />}
          {location.pathname === '/owner/maintenance' && <OwnerMaintenance />}
        </main>
      </div>
    </div>
  )
}
