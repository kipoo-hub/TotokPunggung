import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink, useLocation, Navigate } from 'react-router-dom';
import BookingForm  from './components/BookingForm';
import AdminPage    from './components/AdminPage';
import AdminLogin   from './components/AdminLogin';

// ── Scroll ke atas setiap kali route berubah ─────────────────────────────────
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

// ── Protected Route — hanya boleh masuk jika sudah login ─────────────────────
function ProtectedRoute({ children }) {
  const isAuth = sessionStorage.getItem('admin_auth') === 'true';
  return isAuth ? children : <Navigate to="/admin/login" replace />;
}

// ── Admin Login Route — redirect ke /admin jika sudah login ──────────────────
function LoginRoute() {
  const [auth, setAuth] = useState(sessionStorage.getItem('admin_auth') === 'true');

  if (auth) return <Navigate to="/admin" replace />;

  return (
    <AdminLogin
      onLoginSuccess={() => {
        sessionStorage.setItem('admin_auth', 'true');
        setAuth(true);
      }}
    />
  );
}

function Navbar() {
  const isAdminAuth = sessionStorage.getItem('admin_auth') === 'true';

  function handleLogout() {
    sessionStorage.removeItem('admin_auth');
    // Paksa reload agar state navbar ter-reset
    window.location.href = '/admin/login';
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: 'linear-gradient(135deg, #15803d 0%, #16a34a 50%, #22c55e 100%)',
        boxShadow: '0 2px 20px rgba(21,128,61,0.3)',
      }}
    >
      {/* Subtle top accent strip */}
      <div style={{ height: '3px', background: 'linear-gradient(90deg,#4ade80,#86efac,#4ade80)', opacity: 0.8 }} />

      <div style={{ maxWidth: '1152px', margin: '0 auto', padding: '0 20px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '40px', height: '40px', borderRadius: '12px',
              background: 'rgba(255,255,255,0.2)',
              border: '1.5px solid rgba(255,255,255,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 900, color: '#ffffff', fontSize: '13px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              backdropFilter: 'blur(8px)',
            }}
          >
            TP
          </div>
          <div style={{ lineHeight: 1.2 }}>
            <p style={{ margin: 0, color: '#ffffff', fontWeight: 800, fontSize: '15px', letterSpacing: '-0.3px' }}>
              Totok Punggung
            </p>
            <p style={{ margin: 0, color: 'rgba(255,255,255,0.7)', fontSize: '11px', fontWeight: 500 }}>
              Terapi Profesional
            </p>
          </div>
        </div>

        {/* Right side: Nav + Logout */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Nav Pills */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(0,0,0,0.15)', borderRadius: '16px', padding: '4px' }}>
            <NavLink
              to="/"
              end
              style={({ isActive }) => ({
                padding: '8px 18px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 700,
                textDecoration: 'none',
                transition: 'all 0.2s',
                letterSpacing: '0.02em',
                ...(isActive
                  ? { background: '#ffffff', color: '#15803d', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }
                  : { background: 'transparent', color: 'rgba(255,255,255,0.85)' }),
              })}
            >
              📋 Booking
            </NavLink>
            <NavLink
              to="/admin"
              end
              style={({ isActive }) => ({
                padding: '8px 18px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 700,
                textDecoration: 'none',
                transition: 'all 0.2s',
                letterSpacing: '0.02em',
                ...(isActive
                  ? { background: '#ffffff', color: '#15803d', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }
                  : { background: 'transparent', color: 'rgba(255,255,255,0.85)' }),
              })}
            >
              🛡️ Admin
            </NavLink>
          </nav>

          {/* Logout button — hanya tampil jika sudah login sebagai admin */}
          {isAdminAuth && (
            <button
              onClick={handleLogout}
              title="Keluar dari dashboard admin"
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '8px 14px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.15)',
                border: '1.5px solid rgba(255,255,255,0.3)',
                color: '#ffffff', fontSize: '12px', fontWeight: 700,
                cursor: 'pointer', transition: 'background 0.2s',
              }}
              onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
              onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
            >
              🚪 Logout
            </button>
          )}
        </div>

      </div>
    </header>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div style={{ minHeight: '100vh' }}>
        <Navbar />
        {/* pt = 67px navbar (64 + 3 accent strip) */}
        <main style={{ paddingTop: '67px' }}>
          <Routes>
            <Route path="/"            element={<BookingForm />} />
            <Route path="/admin/login" element={<LoginRoute />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminPage />
                </ProtectedRoute>
              }
            />
            {/* Fallback redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
