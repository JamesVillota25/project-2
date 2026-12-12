import { useState } from 'react'
import {
  BrowserRouter,
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation
} from 'react-router-dom'
import { ArrowRight, Home, Menu, X } from 'lucide-react'
import { useAuth } from './context/auth-context'
import { LandingPage } from './pages/LandingPage'
import { RegisterPage } from './pages/RegisterPage'
import { RoomsPage } from './pages/RoomsPage'
import { LoginPage } from './pages/LoginPage'
import { OwnerLayout } from './pages/owner/OwnerLayout'
import { TenantDashboard } from './pages/tenant/Dashboard'
import { TenantLayout } from './pages/tenant/TenantLayout'
import { TenantPayments } from './pages/tenant/Payments'
import type { AuthRole } from './context/auth-context'
import './App.css'

// --- ORIGINAL SITE HEADER (EXACT COPY, HINDI BINAGO) ---
function SiteHeader() {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() { setMenuOpen(false) }

  const portalPath =
    user?.role === 'owner' ? '/owner' :
    user?.role === 'tenant' ? '/tenant' : null

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true"><Home size={19} strokeWidth={2.2} /></span>
          <span>habi<span className="brand-light">homes</span></span>
        </Link>

        <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <div className={`nav-content${menuOpen ? ' nav-content-open' : ''}`}>
          <div className="nav-links">
            <NavLink to="/rooms" className={({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`} onClick={closeMenu}>Find a room</NavLink>
            <Link className="nav-link" to="/#how-it-works" onClick={closeMenu}>How it works</Link>
          </div>
          <div className="nav-actions">
            {user ? (
              <>
                <span className="nav-user">Hi, {user.name} <span className="role-pill">{user.role}</span></span>
                {portalPath && (
                  <Link className="button button-primary button-small" to={portalPath} onClick={closeMenu}>
                    Back to portal <ArrowRight size={15} />
                  </Link>
                )}
                <button className="button button-outline button-small" type="button" onClick={() => { logout(); closeMenu(); }}>Sign out</button>
              </>
            ) : (
              <Link className="button button-primary button-small" to="/register" onClick={closeMenu}>Get started <ArrowRight size={15} /></Link>
            )}
          </div>
        </div>
      </nav>
    </header>
  )
}

// --- ORIGINAL SITE FOOTER (EXACT COPY, HINDI BINAGO) ---
function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <Link className="brand footer-brand" to="/">
          <span className="brand-mark" aria-hidden="true"><Home size={18} strokeWidth={2.2} /></span>
          <span>habi<span className="brand-light">homes</span></span>
        </Link>
        <p>Room to settle in. Space to move forward.</p>
        <span className="footer-note">© 2026 Habi Homes</span>
      </div>
    </footer>
  )
}

function PortalRoute({
  role,
  children,
}: {
  role: Extract<AuthRole, 'owner' | 'tenant'>
  children: React.ReactNode
}) {
  const { user } = useAuth()

  if (user?.role !== role) {
    return <Navigate to={`/login?role=${role}`} replace />
  }

  return children
}

// --- MAIN APP CONTENT (Handles Routing & Layout Switching) ---
function AppContent() {
  const location = useLocation();

  // Check kung nasa Client Portal ba ang user
  const isClientPath = ['/', '/rooms', '/register', '/login'].includes(location.pathname);

  return (
    <div className="app-shell">
      {/* Ilabas lang ang Header/Footer kung nasa Client Portal */}
      {isClientPath && <SiteHeader />}

      <main>
        <Routes>
          {/* --- CLIENT PORTAL ROUTES (UNCHANGED) --- */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* --- OWNER PORTAL (NEW) --- */}
          <Route path="/owner/*" element={
            <PortalRoute role="owner"><OwnerLayout /></PortalRoute>
          } />

          {/* --- TENANT PORTAL --- */}
          <Route
            path="/tenant"
            element={
              <PortalRoute role="tenant">
                <TenantLayout />
              </PortalRoute>
            }
          >
            <Route index element={<TenantDashboard />} />
            <Route path="payments" element={<TenantPayments />} />
            <Route path="lease" element={<TenantPlaceholder title="Lease Agreement" />} />
            <Route path="maintenance" element={<TenantPlaceholder title="Maintenance" />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {isClientPath && <SiteFooter />}
    </div>
  );
}

function TenantPlaceholder({ title }: { title: string }) {
  return (
    <section className="portal-page">
      <div className="portal-page-heading">
        <div>
          <span className="portal-eyebrow">Tenant portal</span>
          <h1>{title}</h1>
          <p>This section will be available soon.</p>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppContent />
    </BrowserRouter>
  );
}