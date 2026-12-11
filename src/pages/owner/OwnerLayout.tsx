import {
  Building2,
  LayoutDashboard,
  LogOut,
  Menu,
  Users,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/auth-context'
import '../Portal.css'

const ownerLinks = [
  { to: '/owner', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/owner/rooms', label: 'Rooms', icon: Building2 },
  { to: '/owner/tenants', label: 'Tenants', icon: Users },
]

export function OwnerLayout() {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="portal-shell">
      <aside className={`portal-sidebar${menuOpen ? ' portal-sidebar-open' : ''}`}>
        <div className="portal-brand-row">
          <Link className="portal-brand" to="/" onClick={() => setMenuOpen(false)}>
            <span className="portal-brand-mark"><Building2 size={20} /></span>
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
              <strong>{user?.name ?? 'Property Owner'}</strong>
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
          <Outlet />
        </main>
      </div>
    </div>
  )
}
