import {
  CreditCard,
  FileText,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  Wrench,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/auth-context'
import { clearTenantLink, linkTenant, resolveTenant, useStore } from '../../data/store'
import '../Portal.css'

const tenantLinks = [
  { to: '/tenant', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/tenant/payments', label: 'Payments', icon: CreditCard },
  { to: '/tenant/lease', label: 'Lease Agreement', icon: FileText },
  { to: '/tenant/maintenance', label: 'Maintenance', icon: Wrench },
]

export function TenantLayout() {
  const { user, logout } = useAuth()
  const { tenants } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const tenant = resolveTenant(user, tenants)
  const displayName = tenant?.name ?? user?.name ?? 'Tenant'

  useEffect(() => {
    if (tenant) linkTenant(tenant.id)
  }, [tenant?.id])

  function signOut() {
    clearTenantLink()
    logout()
  }

  return (
    <div className="portal-shell">
      <aside className={`portal-sidebar${menuOpen ? ' portal-sidebar-open' : ''}`}>
        <div className="portal-brand-row">
          <Link className="portal-brand" to="/" onClick={() => setMenuOpen(false)}>
            <span className="portal-brand-mark"><Home size={20} /></span>
            <span>habi<span>homes</span></span>
          </Link>
          <button
            aria-label="Close tenant navigation"
            className="portal-menu-close"
            type="button"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="portal-role-label">Tenant portal</div>
        <nav aria-label="Tenant navigation" className="portal-nav">
          {tenantLinks.map(({ to, label, icon: Icon, end }) => (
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
            <span className="portal-avatar">{displayName.charAt(0).toUpperCase()}</span>
            <span>
              <strong>{displayName}</strong>
              <small>Tenant account</small>
            </span>
          </div>
          <button className="portal-logout" type="button" onClick={signOut}>
            <LogOut size={17} /> Sign out
          </button>
        </div>
      </aside>

      {menuOpen && (
        <button
          aria-label="Close tenant navigation"
          className="portal-overlay"
          type="button"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <div className="portal-main">
        <header className="portal-topbar">
          <button
            aria-label="Open tenant navigation"
            className="portal-menu-toggle"
            type="button"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={20} />
          </button>
          <span>Tenant Portal</span>
          <Link className="portal-view-site" to="/">View website</Link>
        </header>
        <main className="portal-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
