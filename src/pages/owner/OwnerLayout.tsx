import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/auth-context';

export function OwnerLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();

  // Simple check kung active ang link
  const isActive = (path: string) => location.pathname === path;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f3f4f6', fontFamily: 'system-ui, sans-serif' }}>

      {/* SIDEBAR (Clean, Flat Design - No Shadows/Gradients) */}
      <aside style={{ width: '250px', backgroundColor: '#ffffff', borderRight: '1px solid #e5e7eb', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid #e5e7eb' }}>
          <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 'bold', color: '#111827' }}>ABHMS Owner</h2>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.875rem', color: '#6b7280' }}>{user?.email}</p>
        </div>

        <nav style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <Link
            to="/owner"
            style={{
              padding: '0.75rem 1rem',
              textDecoration: 'none',
              borderRadius: '6px',
              backgroundColor: isActive('/owner') ? '#f3f4f6' : 'transparent',
              color: isActive('/owner') ? '#111827' : '#4b5563',
              fontWeight: isActive('/owner') ? '600' : '400'
            }}
          >
            Dashboard
          </Link>
          <Link
            to="/owner/rooms"
            style={{
              padding: '0.75rem 1rem',
              textDecoration: 'none',
              borderRadius: '6px',
              backgroundColor: isActive('/owner/rooms') ? '#f3f4f6' : 'transparent',
              color: isActive('/owner/rooms') ? '#111827' : '#4b5563',
              fontWeight: isActive('/owner/rooms') ? '600' : '400'
            }}
          >
            Rooms Management
          </Link>
          <Link
            to="/owner/tenants"
            style={{
              padding: '0.75rem 1rem',
              textDecoration: 'none',
              borderRadius: '6px',
              backgroundColor: isActive('/owner/tenants') ? '#f3f4f6' : 'transparent',
              color: isActive('/owner/tenants') ? '#111827' : '#4b5563',
              fontWeight: isActive('/owner/tenants') ? '600' : '400'
            }}
          >
            Tenants
          </Link>
        </nav>

        <div style={{ marginTop: 'auto', padding: '1rem', borderTop: '1px solid #e5e7eb' }}>
          <button
            onClick={logout}
            style={{
              width: '100%',
              padding: '0.5rem',
              backgroundColor: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
        {/* Dito ilalagay ang Dashboard, Rooms, etc. */}
        {location.pathname === '/owner' && <OwnerDashboard />}
        {location.pathname === '/owner/rooms' && <div style={{color: '#6b7280'}}>Rooms Management Page (Coming Next)</div>}
        {location.pathname === '/owner/tenants' && <div style={{color: '#6b7280'}}>Tenants Page (Coming Next)</div>}
      </main>
    </div>
  );
}

// --- DASHBOARD COMPONENT (Inline for now) ---
function OwnerDashboard() {
  return (
    <div>
      <h1 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#111827', marginBottom: '1.5rem' }}>Dashboard Overview</h1>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {[
          { label: 'Total Rooms', value: '15', sub: '2 Available', color: '#111827' },
          { label: 'Active Tenants', value: '12', sub: '95% Occupancy', color: '#111827' },
          { label: 'Pending Payments', value: '3', sub: '₱13,500 Total', color: '#d97706' },
          { label: 'Maintenance', value: '1', sub: 'Urgent', color: '#dc2626' },
        ].map((stat, idx) => (
          <div key={idx} style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
            <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>{stat.label}</div>
            <div style={{ fontSize: '1.875rem', fontWeight: '700', color: stat.color }}>{stat.value}</div>
            <div style={{ fontSize: '0.75rem', color: '#059669', marginTop: '0.25rem' }}>{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* Recent Activity Table */}
      <div style={{ background: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
        <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #e5e7eb', fontWeight: '600', color: '#111827' }}>Recent Payments</div>
        <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f9fafb', borderBottom: '1px solid #e5e7eb' }}>
              <th style={{ padding: '0.75rem 1.5rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: '600', textTransform: 'uppercase' }}>Tenant</th>
              <th style={{ padding: '0.75rem 1.5rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: '600', textTransform: 'uppercase' }}>Amount</th>
              <th style={{ padding: '0.75rem 1.5rem', fontSize: '0.75rem', color: '#6b7280', fontWeight: '600', textTransform: 'uppercase' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
              <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: '#111827' }}>Maria Santos</td>
              <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: '#111827' }}>₱4,500</td>
              <td style={{ padding: '1rem 1.5rem' }}>
                <span style={{ background: '#d1fae5', color: '#065f46', padding: '0.25rem 0.5rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: '600' }}>Paid</span>
              </td>
            </tr>
            <tr>
              <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: '#111827' }}>Juan Dela Cruz</td>
              <td style={{ padding: '1rem 1.5rem', fontSize: '0.875rem', color: '#111827' }}>₱4,500</td>
              <td style={{ padding: '1rem 1.5rem' }}>
                <span style={{ background: '#fee2e2', color: '#991b1b', padding: '0.25rem 0.5rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: '600' }}>Overdue</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}