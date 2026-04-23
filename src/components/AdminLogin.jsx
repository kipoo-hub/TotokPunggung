import { useState } from 'react';

// ─── Kredensial Admin (ubah sesuai kebutuhan) ─────────────────────────────
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'totok2025';
// ──────────────────────────────────────────────────────────────────────────

export default function AdminLogin({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const [shake, setShake]       = useState(false);

  const [uFocus, setUFocus] = useState(false);
  const [pFocus, setPFocus] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulasi delay sedikit biar terasa "proses"
    setTimeout(() => {
      if (username.trim() === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        sessionStorage.setItem('admin_auth', 'true');
        onLoginSuccess();
      } else {
        setLoading(false);
        setError('Username atau password salah. Coba lagi.');
        setShake(true);
        setTimeout(() => setShake(false), 500);
      }
    }, 700);
  };

  /* ── Styles ── */
  const inputStyle = (focused) => ({
    width: '100%',
    padding: '13px 18px',
    borderRadius: '14px',
    border: `1.5px solid ${focused ? '#22c55e' : '#d1fae5'}`,
    background: focused ? '#ffffff' : '#f9fafb',
    fontSize: '14px',
    color: '#111827',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxShadow: focused ? '0 0 0 3px rgba(34,197,94,0.18)' : 'none',
  });

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      background: 'var(--bg-body)',
    }}>
      {/* Background decoration */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,197,94,0.1) 0%, transparent 70%)' }} />
        <div style={{ position: 'absolute', bottom: '-80px', left: '-80px', width: '350px', height: '350px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)' }} />
      </div>

      <div
        className="animate-fade"
        style={{
          position: 'relative', zIndex: 1,
          width: '100%', maxWidth: '420px',
        }}
      >
        {/* Card */}
        <div style={{
          background: '#ffffff',
          borderRadius: '32px',
          border: '1.5px solid #d1fae5',
          boxShadow: '0 20px 60px rgba(21,128,61,0.12)',
          overflow: 'hidden',
          animation: shake ? 'shake 0.4s ease' : 'none',
        }}>
          {/* Top accent strip */}
          <div style={{ height: '5px', background: 'linear-gradient(90deg,#15803d,#22c55e,#4ade80,#22c55e,#15803d)' }} />

          <div style={{ padding: '40px 36px 44px' }}>

            {/* Logo + Title */}
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{
                width: '64px', height: '64px', margin: '0 auto 16px',
                borderRadius: '20px',
                background: 'linear-gradient(135deg,#15803d,#22c55e)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '26px', fontWeight: 900, color: '#fff',
                boxShadow: '0 8px 24px rgba(22,163,74,0.35)',
              }}>
                🛡️
              </div>
              <h1 style={{ margin: '0 0 6px', fontSize: '22px', fontWeight: 900, color: '#111827', letterSpacing: '-0.5px' }}>
                Admin Login
              </h1>
              <p style={{ margin: 0, color: '#9ca3af', fontSize: '13px' }}>
                Masuk untuk mengakses dashboard admin
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

              {/* Username */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '11px', fontWeight: 700, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Username
                </label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', pointerEvents: 'none' }}>👤</span>
                  <input
                    type="text"
                    value={username}
                    onChange={e => { setUsername(e.target.value); setError(''); }}
                    placeholder="Masukkan username"
                    autoComplete="username"
                    required
                    style={{ ...inputStyle(uFocus), paddingLeft: '44px' }}
                    onFocus={() => setUFocus(true)}
                    onBlur={() => setUFocus(false)}
                  />
                </div>
              </div>

              {/* Password */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '11px', fontWeight: 700, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Password
                </label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '16px', pointerEvents: 'none' }}>🔒</span>
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={e => { setPassword(e.target.value); setError(''); }}
                    placeholder="Masukkan password"
                    autoComplete="current-password"
                    required
                    style={{ ...inputStyle(pFocus), paddingLeft: '44px', paddingRight: '44px' }}
                    onFocus={() => setPFocus(true)}
                    onBlur={() => setPFocus(false)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(v => !v)}
                    style={{
                      position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
                      background: 'none', border: 'none', cursor: 'pointer',
                      fontSize: '16px', color: '#9ca3af', padding: '4px',
                    }}
                  >
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              {/* Error message */}
              {error && (
                <div className="animate-fade" style={{
                  background: '#fef2f2', border: '1.5px solid #fecaca',
                  borderRadius: '12px', padding: '10px 14px',
                  display: 'flex', alignItems: 'center', gap: '8px',
                }}>
                  <span style={{ fontSize: '14px' }}>❌</span>
                  <p style={{ margin: 0, color: '#dc2626', fontSize: '13px', fontWeight: 600 }}>{error}</p>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%', padding: '14px', marginTop: '4px',
                  borderRadius: '14px', border: 'none',
                  background: loading
                    ? '#86efac'
                    : 'linear-gradient(135deg,#15803d 0%,#22c55e 100%)',
                  color: '#ffffff', fontWeight: 900, fontSize: '14px',
                  letterSpacing: '0.05em', cursor: loading ? 'not-allowed' : 'pointer',
                  boxShadow: loading ? 'none' : '0 6px 20px rgba(22,163,74,0.4)',
                  transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                }}
                onMouseOver={e => { if (!loading) e.currentTarget.style.transform = 'scale(1.01)'; }}
                onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)'; }}
              >
                {loading ? (
                  <>
                    <span style={{ display: 'inline-block', width: '16px', height: '16px', border: '2.5px solid rgba(255,255,255,0.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
                    Memverifikasi...
                  </>
                ) : (
                  '🔑 Masuk ke Dashboard'
                )}
              </button>

            </form>

            {/* Footer note */}
            <p style={{ textAlign: 'center', marginTop: '24px', color: '#d1d5db', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              🔐 Akses terbatas · Hanya untuk administrator
            </p>
          </div>
        </div>

        {/* Brand below card */}
        <p style={{ textAlign: 'center', marginTop: '20px', color: '#9ca3af', fontSize: '12px' }}>
          Totok Punggung &mdash; Terapi Profesional
        </p>
      </div>

      {/* Keyframes injected inline */}
      <style>{`
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          20%      { transform: translateX(-8px); }
          40%      { transform: translateX(8px); }
          60%      { transform: translateX(-6px); }
          80%      { transform: translateX(6px); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
