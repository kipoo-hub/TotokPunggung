import { useState, useEffect } from 'react';

function formatDateID(dateStr) {
  if (!dateStr) return '-';
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('id-ID', {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
  });
}

function SortIcon({ active, dir }) {
  if (!active) return <span style={{ marginLeft: '4px', color: '#9ca3af' }}>↕</span>;
  return <span style={{ marginLeft: '4px', color: '#16a34a' }}>{dir === 'asc' ? '↑' : '↓'}</span>;
}

export default function AdminPage() {
  const [bookings, setBookings]       = useState([]);
  const [search, setSearch]           = useState('');
  const [filterGender, setFilterGender] = useState('');
  const [sortField, setSortField]     = useState('createdAt');
  const [sortDir, setSortDir]         = useState('desc');
  const [deleteId, setDeleteId]       = useState(null);

  useEffect(() => {
    setBookings(JSON.parse(localStorage.getItem('bookings') || '[]'));
  }, []);

  function handleDelete(id) {
    const updated = bookings.filter(b => b.id !== id);
    setBookings(updated);
    localStorage.setItem('bookings', JSON.stringify(updated));
    setDeleteId(null);
  }

  function handleClearAll() {
    setBookings([]);
    localStorage.removeItem('bookings');
  }

  function toggleSort(field) {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  }

  const filtered = bookings
    .filter(b => {
      const q = search.toLowerCase();
      return (b.nama?.toLowerCase().includes(q) || b.noWa?.includes(q)) &&
        (filterGender === '' || b.jenisKelamin === filterGender);
    })
    .sort((a, b) => {
      let va = sortField === 'tanggal' || sortField === 'createdAt'
        ? new Date(a[sortField]) : a[sortField] ?? '';
      let vb = sortField === 'tanggal' || sortField === 'createdAt'
        ? new Date(b[sortField]) : b[sortField] ?? '';
      return va < vb ? (sortDir === 'asc' ? -1 : 1) : va > vb ? (sortDir === 'asc' ? 1 : -1) : 0;
    });

  const totalLaki      = bookings.filter(b => b.jenisKelamin === 'Laki-laki').length;
  const totalPerempuan = bookings.filter(b => b.jenisKelamin === 'Perempuan').length;

  // shared th style
  const thStyle = {
    padding: '12px 16px',
    textAlign: 'left',
    fontSize: '11px',
    fontWeight: 700,
    color: '#6b7280',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    userSelect: 'none',
  };

  return (
    <div style={{ padding: '40px 16px 60px', background: 'var(--bg-body)', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1152px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>

        {/* ── Header ── */}
        <div className="animate-fade" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: '#dcfce7', border: '1.5px solid #bbf7d0',
              borderRadius: '999px', padding: '6px 14px',
              color: '#15803d', fontSize: '11px', fontWeight: 700,
              textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '12px',
            }}>
              <span style={{ width: '8px', height: '8px', background: '#22c55e', borderRadius: '50%', animation: 'pulse 2s infinite' }} />
              Dashboard Admin
            </span>
          <h1 style={{ margin: '0 0 6px', fontSize: 'clamp(26px,4vw,36px)', fontWeight: 900, color: '#111827', letterSpacing: '-1px' }}>
            Kelola <span style={{ background: 'linear-gradient(135deg,#16a34a,#22c55e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Booking</span>
          </h1>
          <p style={{ margin: 0, color: '#9ca3af', fontSize: '14px' }}>
            Data tersimpan secara lokal di browser &nbsp;·&nbsp; Total{' '}
            <span style={{ color: '#111827', fontWeight: 700 }}>{bookings.length}</span> booking
          </p>
          </div>
          {/* Info admin login */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            background: '#f0fdf4', border: '1.5px solid #bbf7d0',
            borderRadius: '14px', padding: '10px 16px',
            flexShrink: 0,
          }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg,#15803d,#22c55e)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '14px', fontWeight: 800, flexShrink: 0 }}>
              A
            </div>
            <div style={{ lineHeight: 1.3 }}>
              <p style={{ margin: 0, fontSize: '12px', fontWeight: 700, color: '#15803d' }}>admin</p>
              <p style={{ margin: 0, fontSize: '10px', color: '#9ca3af' }}>Sesi aktif</p>
            </div>
          </div>
        </div>

        {/* ── Stats Cards ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px' }}>
          {[
            { icon: '📋', label: 'Total Booking',  value: bookings.length,  bg: '#f0fdf4', border: '#bbf7d0', iconBg: 'linear-gradient(135deg,#16a34a,#22c55e)', color: '#15803d' },
            { icon: '👨', label: 'Laki-laki',      value: totalLaki,         bg: '#eff6ff', border: '#bfdbfe', iconBg: 'linear-gradient(135deg,#2563eb,#60a5fa)', color: '#1d4ed8' },
            { icon: '👩', label: 'Perempuan',       value: totalPerempuan,    bg: '#fdf2f8', border: '#f9a8d4', iconBg: 'linear-gradient(135deg,#db2777,#f472b6)', color: '#be185d' },
          ].map(s => (
            <div key={s.label} style={{
              background: s.bg, border: `1.5px solid ${s.border}`,
              borderRadius: '20px', padding: '20px',
              display: 'flex', alignItems: 'center', gap: '16px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
            }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: s.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
                {s.icon}
              </div>
              <div>
                <p style={{ margin: 0, color: '#6b7280', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>{s.label}</p>
                <p style={{ margin: 0, color: s.color, fontSize: '28px', fontWeight: 900, lineHeight: 1 }}>{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Table Card ── */}
        <div style={{ background: '#ffffff', borderRadius: '24px', border: '1.5px solid #d1fae5', boxShadow: '0 8px 40px rgba(21,128,61,0.08)', overflow: 'hidden' }}>

          {/* Accent strip */}
          <div style={{ height: '4px', background: 'linear-gradient(90deg,#15803d,#22c55e,#4ade80,#22c55e,#15803d)' }} />

          {/* Toolbar */}
          <div style={{ padding: '16px 24px', borderBottom: '1px solid #f0fdf4', display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>

              {/* Search */}
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', fontSize: '14px' }}>🔍</span>
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Cari nama / no. WA..."
                  style={{
                    background: '#f9fafb', border: '1.5px solid #e5e7eb',
                    borderRadius: '12px', paddingLeft: '36px', paddingRight: '16px',
                    paddingTop: '10px', paddingBottom: '10px',
                    color: '#111827', fontSize: '14px', outline: 'none',
                    width: '210px', transition: 'border-color 0.2s',
                  }}
                  onFocus={e => e.target.style.borderColor = '#22c55e'}
                  onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                />
              </div>

              {/* Filter gender */}
              <select
                value={filterGender}
                onChange={e => setFilterGender(e.target.value)}
                style={{
                  background: '#f9fafb', border: '1.5px solid #e5e7eb',
                  borderRadius: '12px', padding: '10px 16px',
                  color: '#111827', fontSize: '14px', outline: 'none', cursor: 'pointer',
                }}
              >
                <option value="">Semua Gender</option>
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>

            {/* Clear all */}
            {bookings.length > 0 && (
              <button
                onClick={handleClearAll}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '10px 16px', borderRadius: '12px',
                  background: '#fef2f2', border: '1.5px solid #fecaca',
                  color: '#dc2626', fontSize: '13px', fontWeight: 600,
                  cursor: 'pointer', transition: 'background 0.2s',
                }}
                onMouseOver={e => e.currentTarget.style.background = '#fee2e2'}
                onMouseOut={e => e.currentTarget.style.background = '#fef2f2'}
              >
                <span>🗑</span> Hapus Semua
              </button>
            )}
          </div>

          {/* Table */}
          <div style={{ overflowX: 'auto' }}>
            {filtered.length === 0 ? (
              <div style={{ padding: '80px 24px', textAlign: 'center' }}>
                <div className="float-anim" style={{ fontSize: '52px', marginBottom: '16px' }}>📭</div>
                <p style={{ margin: '0 0 6px', color: '#111827', fontWeight: 700, fontSize: '18px' }}>
                  {bookings.length === 0 ? 'Belum ada booking' : 'Tidak ditemukan'}
                </p>
                <p style={{ margin: 0, color: '#9ca3af', fontSize: '14px' }}>
                  {bookings.length === 0
                    ? 'Data akan muncul setelah pelanggan mengisi formulir.'
                    : 'Coba ubah kata kunci atau filter gender.'}
                </p>
              </div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #f0fdf4' }}>
                    <th style={{ ...thStyle, width: '40px' }}>#</th>
                    {[
                      { key: 'nama',         label: 'Nama' },
                      { key: 'noWa',         label: 'No. WhatsApp' },
                      { key: 'jenisKelamin', label: 'Kelamin' },
                      { key: 'tanggal',      label: 'Tanggal' },
                      { key: 'jam',          label: 'Jam' },
                    ].map(col => (
                      <th
                        key={col.key}
                        onClick={() => toggleSort(col.key)}
                        style={{ ...thStyle, cursor: 'pointer' }}
                        onMouseOver={e => e.currentTarget.style.color = '#111827'}
                        onMouseOut={e => e.currentTarget.style.color = '#6b7280'}
                      >
                        {col.label}
                        <SortIcon active={sortField === col.key} dir={sortDir} />
                      </th>
                    ))}
                    <th style={{ ...thStyle, textAlign: 'right' }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((b, idx) => (
                    <tr
                      key={b.id}
                      className="table-row-hover"
                      style={{ borderBottom: '1px solid #f9fafb', transition: 'background 0.15s' }}
                      onMouseOver={e => e.currentTarget.style.background = '#f0fdf4'}
                      onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <td style={{ padding: '14px 16px', color: '#9ca3af', fontSize: '12px', fontFamily: 'monospace' }}>{idx + 1}</td>

                      {/* Nama */}
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{
                            width: '32px', height: '32px', borderRadius: '50%',
                            background: 'linear-gradient(135deg,#16a34a,#22c55e)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#ffffff', fontSize: '12px', fontWeight: 800, flexShrink: 0,
                          }}>
                            {b.nama?.charAt(0).toUpperCase()}
                          </div>
                          <span style={{ color: '#111827', fontSize: '14px', fontWeight: 600 }}>{b.nama}</span>
                        </div>
                      </td>

                      {/* No WA */}
                      <td style={{ padding: '14px 16px' }}>
                        <a
                          href={`https://wa.me/62${b.noWa?.replace(/^0/, '')}`}
                          target="_blank" rel="noreferrer"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#16a34a', fontSize: '14px', fontFamily: 'monospace', textDecoration: 'none', fontWeight: 600 }}
                        >
                          <svg style={{ width: '12px', height: '12px', flexShrink: 0 }} fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                          </svg>
                          {b.noWa}
                        </a>
                      </td>

                      {/* Kelamin */}
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{
                          display: 'inline-flex', alignItems: 'center', gap: '6px',
                          padding: '4px 10px', borderRadius: '999px', fontSize: '12px', fontWeight: 700,
                          ...(b.jenisKelamin === 'Perempuan'
                            ? { background: '#fdf2f8', color: '#be185d', border: '1.5px solid #f9a8d4' }
                            : { background: '#eff6ff', color: '#1d4ed8', border: '1.5px solid #bfdbfe' }),
                        }}>
                          {b.jenisKelamin === 'Perempuan' ? '👩' : '👨'} {b.jenisKelamin}
                        </span>
                      </td>

                      {/* Tanggal */}
                      <td style={{ padding: '14px 16px', color: '#374151', fontSize: '14px', whiteSpace: 'nowrap' }}>
                        {formatDateID(b.tanggal)}
                      </td>

                      {/* Jam */}
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ background: '#f0fdf4', border: '1.5px solid #bbf7d0', color: '#15803d', padding: '4px 10px', borderRadius: '999px', fontSize: '12px', fontWeight: 700, fontFamily: 'monospace' }}>
                          {b.jam} WIB
                        </span>
                      </td>

                      {/* Aksi */}
                      <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                        <button
                          onClick={() => setDeleteId(b.id)}
                          style={{
                            padding: '6px 12px', borderRadius: '8px',
                            background: '#fef2f2', border: '1.5px solid #fecaca',
                            color: '#dc2626', fontSize: '12px', fontWeight: 600,
                            cursor: 'pointer', transition: 'background 0.15s',
                            opacity: 0,
                          }}
                          onMouseOver={e => { e.currentTarget.style.opacity = 1; e.currentTarget.style.background = '#fee2e2'; }}
                          onMouseOut={e => { e.currentTarget.parentElement.parentElement.style.background === 'rgb(240, 253, 244)' ? e.currentTarget.style.opacity = 1 : e.currentTarget.style.opacity = 0; e.currentTarget.style.background = '#fef2f2'; }}
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Footer */}
          {filtered.length > 0 && (
            <div style={{ padding: '12px 24px', borderTop: '1px solid #f0fdf4', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ margin: 0, color: '#9ca3af', fontSize: '12px' }}>
                {filtered.length} dari {bookings.length} data ditampilkan
              </p>
              <p style={{ margin: 0, color: '#d1d5db', fontSize: '12px' }} className="hidden sm:block">
                Klik header untuk sort · Hover baris untuk aksi hapus
              </p>
            </div>
          )}
        </div>

      </div>

      {/* ── Confirm Delete Modal ── */}
      {deleteId && (
        <div className="animate-fade" style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(6px)', padding: '16px' }}>
          <div style={{ background: '#ffffff', borderRadius: '28px', padding: '40px 32px', maxWidth: '340px', width: '100%', textAlign: 'center', boxShadow: '0 20px 60px rgba(220,38,38,0.15)', border: '1.5px solid #fecaca' }}>
            <div style={{ width: '60px', height: '60px', margin: '0 auto 16px', borderRadius: '18px', background: '#fef2f2', border: '1.5px solid #fecaca', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px' }}>🗑</div>
            <h3 style={{ margin: '0 0 8px', color: '#111827', fontSize: '18px', fontWeight: 800 }}>Hapus Booking?</h3>
            <p style={{ margin: '0 0 28px', color: '#6b7280', fontSize: '14px', lineHeight: 1.6 }}>
              Tindakan ini tidak dapat dibatalkan dan data akan dihapus permanen.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => setDeleteId(null)}
                style={{ flex: 1, padding: '12px', borderRadius: '12px', background: '#f9fafb', border: '1.5px solid #e5e7eb', color: '#374151', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}
              >
                Batal
              </button>
              <button
                onClick={() => handleDelete(deleteId)}
                style={{ flex: 1, padding: '12px', borderRadius: '12px', background: '#dc2626', border: 'none', color: '#ffffff', fontSize: '14px', fontWeight: 800, cursor: 'pointer' }}
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
