import { useState } from 'react'
import {
  BrowserRouter,
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'
import { ArrowRight, Home, Menu, X } from 'lucide-react'
import { useAuth } from './context/auth-context'
import { LandingPage } from './pages/LandingPage'
import { RegisterPage } from './pages/RegisterPage'
import { RoomsPage } from './pages/RoomsPage'
import { OwnerDashboard } from './pages/owner/Dashboard'
import { OwnerLayout } from './pages/owner/OwnerLayout'
import { OwnerRooms } from './pages/owner/Rooms'
import { OwnerTenants } from './pages/owner/Tenants'
import { TenantDashboard } from './pages/tenant/Dashboard'
import { TenantLayout } from './pages/tenant/TenantLayout'
import { TenantPayments } from './pages/tenant/Payments'
import './App.css'

function SiteHeader() {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <Home size={19} strokeWidth={2.2} />
          </span>
          <span>habi<span className="brand-light">homes</span></span>
        </Link>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <div className={`nav-content${menuOpen ? ' nav-content-open' : ''}`}>
          <div className="nav-links">
            <NavLink
              to="/rooms"
              className={({ isActive }) =>
                `nav-link${isActive ? ' nav-link-active' : ''}`
              }
              onClick={closeMenu}
            >
              Find a room
            </NavLink>
            <Link className="nav-link" to="/#how-it-works" onClick={closeMenu}>
              How it works
            </Link>
          </div>

          <div className="nav-actions">
            {user ? (
              <>
                <span className="nav-user">
                  Hi, {user.name}
                  <span className="role-pill">{user.role}</span>
                </span>
                <button
                  className="button button-outline button-small"
                  type="button"
                  onClick={() => {
                    logout()
                    closeMenu()
                  }}
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                className="button button-primary button-small"
                to="/register"
                onClick={closeMenu}
              >
                Get started <ArrowRight size={15} />
              </Link>
            )}
          </div>
        </div>
      </nav>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <Link className="brand footer-brand" to="/">
          <span className="brand-mark" aria-hidden="true">
            <Home size={18} strokeWidth={2.2} />
          </span>
          <span>habi<span className="brand-light">homes</span></span>
        </Link>
        <p>Room to settle in. Space to move forward.</p>
        <span className="footer-note">© 2026 Habi Homes</span>
      </div>
    </footer>
  )
}

function App() {
  return (
    <BrowserRouter basename="/project-2">
      <Routes>
        <Route path="/owner" element={<OwnerLayout />}>
          <Route index element={<OwnerDashboard />} />
          <Route path="rooms" element={<OwnerRooms />} />
          <Route path="tenants" element={<OwnerTenants />} />
        </Route>
        <Route path="/tenant" element={<TenantLayout />}>
          <Route index element={<TenantDashboard />} />
          <Route path="payments" element={<TenantPayments />} />
        </Route>
        <Route
          path="*"
          element={
            <div className="app-shell">
              <SiteHeader />
              <main>
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/rooms" element={<RoomsPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
              <SiteFooter />
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
