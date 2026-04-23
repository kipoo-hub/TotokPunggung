import { useState, useEffect } from 'react';

// --- Konfigurasi Nomor WhatsApp ---
const TERAPIS_PEREMPUAN_WA = '628127500434';
const TERAPIS_LAKI_WA      = '6281365101312';

// --- Komponen Field Internal ---
function Field({ label, error, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label style={{ fontSize: '11px', fontWeight: 700, color: '#374151', textTransform: 'uppercase', letterSpacing: '0.12em', marginLeft: '2px' }}>
        {label} <span style={{ color: '#16a34a' }}>*</span>
      </label>
      {children}
      {error && (
        <p style={{ fontSize: '11px', color: '#dc2626', fontWeight: 600, marginLeft: '2px' }}>
          ⚠️ {error}
        </p>
      )}
    </div>
  );
}

/* ── Shared input style ── */
const inputStyle = {
  width: '100%',
  background: '#ffffff',
  border: '1.5px solid #d1fae5',
  borderRadius: '14px',
  padding: '12px 18px',
  fontSize: '14px',
  color: '#111827',
  outline: 'none',
  transition: 'border-color 0.25s, box-shadow 0.25s',
  boxSizing: 'border-box',
};

const inputFocus = {
  borderColor: '#22c55e',
  boxShadow: '0 0 0 3px rgba(34,197,94,0.18)',
};

function StyledInput({ style: extraStyle, ...props }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      {...props}
      style={{ ...inputStyle, ...(focused ? inputFocus : {}), ...extraStyle }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

function StyledSelect({ style: extraStyle, children, ...props }) {
  const [focused, setFocused] = useState(false);
  return (
    <select
      {...props}
      style={{ ...inputStyle, appearance: 'none', cursor: 'pointer', ...(focused ? inputFocus : {}), ...extraStyle }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {children}
    </select>
  );
}

export default function BookingForm() {
  const [form, setForm] = useState({ nama: '', noWa: '', jenisKelamin: '', tanggal: '', jam: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [jamOptions, setJamOptions] = useState([]);

  // Logika Jam Otomatis
  useEffect(() => {
    if (form.tanggal) {
      const day = new Date(form.tanggal).getDay();
      const isWeekend = day === 0 || day === 6;
      const start = isWeekend ? 9 : 15;
      const end   = isWeekend ? 21 : 20;
      const opts  = [];
      for (let h = start; h < end; h++) {
        opts.push(`${String(h).padStart(2, '0')}:00`);
        opts.push(`${String(h).padStart(2, '0')}:30`);
      }
      setJamOptions(opts);
      setForm(prev => ({ ...prev, jam: '' }));
    }
  }, [form.tanggal]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.nama)         errs.nama         = 'Nama wajib diisi';
    if (!form.noWa)         errs.noWa         = 'Nomor WA wajib diisi';
    if (!form.jenisKelamin) errs.jenisKelamin  = 'Pilih jenis kelamin';
    if (!form.tanggal)      errs.tanggal       = 'Pilih tanggal';
    if (!form.jam)          errs.jam           = 'Pilih jam';
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    const target = form.jenisKelamin === 'Perempuan' ? TERAPIS_PEREMPUAN_WA : TERAPIS_LAKI_WA;
    const msg = encodeURIComponent(
      `Halo, saya ingin booking Terapi Totok Punggung 🙏\n\n` +
      `*Nama:* ${form.nama}\n` +
      `*No. WA:* ${form.noWa}\n` +
      `*Jenis Kelamin:* ${form.jenisKelamin}\n` +
      `*Jadwal:* ${form.tanggal} jam ${form.jam} WIB`
    );
    window.open(`https://wa.me/${target}?text=${msg}`, '_blank');
    setSubmitted(true);
  };

  // ── Success Screen ────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', background: 'var(--bg-body)' }}>
        <div className="glass animate-fade" style={{ padding: '48px 40px', borderRadius: '32px', textAlign: 'center', maxWidth: '360px', width: '100%', border: '1.5px solid #bbf7d0', boxShadow: '0 20px 60px rgba(21,128,61,0.12)' }}>
          <div style={{ fontSize: '56px', marginBottom: '16px' }}>✅</div>
          <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#111827', marginBottom: '8px' }}>Booking Berhasil!</h2>
          <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '28px', lineHeight: 1.6 }}>
            Pesan Anda sedang diteruskan ke WhatsApp terapis untuk konfirmasi jadwal.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            style={{
              width: '100%', padding: '14px', borderRadius: '14px',
              background: 'linear-gradient(135deg, #16a34a, #22c55e)',
              color: '#ffffff', fontWeight: 800, fontSize: '14px',
              border: 'none', cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(22,163,74,0.35)',
              transition: 'transform 0.15s',
            }}
            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            Kembali
          </button>
        </div>
      </div>
    );
  }

  // ── Main Form ─────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-body)', padding: '48px 16px' }}>
      <div style={{ maxWidth: '1152px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'start' }}>

          {/* ── SISI KIRI (HERO) ── */}
          <div className="animate-slide-left" style={{ paddingTop: '8px' }}>

            {/* Badge */}
            <span style={{
              display: 'inline-block', padding: '6px 14px', borderRadius: '999px',
              background: '#dcfce7', border: '1.5px solid #bbf7d0',
              color: '#15803d', fontSize: '10px', fontWeight: 900,
              textTransform: 'uppercase', letterSpacing: '0.18em', marginBottom: '20px',
            }}>
              Layanan Terapi Profesional
            </span>

            {/* Judul */}
            <h1 style={{ fontSize: 'clamp(40px,7vw,68px)', fontWeight: 900, color: '#111827', lineHeight: 0.95, letterSpacing: '-2px', margin: '0 0 20px' }}>
              Booking<br />
              <span className="shimmer-text" style={{ display: 'inline-block', paddingTop: '6px' }}>Totok Punggung</span>
            </h1>

            <p style={{ color: '#6b7280', fontSize: '16px', lineHeight: 1.7, maxWidth: '400px', margin: '0 0 36px' }}>
              Pulihkan kesehatan Anda dengan terapi totok punggung yang tepat.
              Pesan jadwal Anda sekarang dalam hitungan detik.
            </p>

            {/* Info Cards */}
            <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { i: '⏰', t: 'Senin – Jumat', s: '15:00 – 20:00 WIB' },
                { i: '🌅', t: 'Sabtu – Minggu', s: '09:00 – 21:00 WIB' },
                { i: '💬', t: 'Konfirmasi Instan', s: 'Langsung via WhatsApp' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '16px',
                    padding: '14px 18px', borderRadius: '16px',
                    background: 'rgba(255,255,255,0.85)',
                    border: '1.5px solid #dcfce7',
                    boxShadow: '0 2px 12px rgba(21,128,61,0.07)',
                    cursor: 'default', transition: 'box-shadow 0.2s',
                  }}
                  onMouseOver={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(21,128,61,0.15)'}
                  onMouseOut={e => e.currentTarget.style.boxShadow = '0 2px 12px rgba(21,128,61,0.07)'}
                >
                  <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0 }}>
                    {item.i}
                  </div>
                  <div>
                    <p style={{ margin: 0, color: '#111827', fontSize: '14px', fontWeight: 800 }}>{item.t}</p>
                    <p style={{ margin: 0, color: '#6b7280', fontSize: '12px' }}>{item.s}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── SISI KANAN (FORM CARD) ── */}
          <div className="animate-slide-up">
            <div style={{
              background: '#ffffff',
              borderRadius: '32px',
              border: '1.5px solid #d1fae5',
              boxShadow: '0 8px 40px rgba(21,128,61,0.1)',
              overflow: 'hidden',
            }}>
              {/* Accent strip hijau */}
              <div style={{ height: '5px', background: 'linear-gradient(90deg, #15803d, #22c55e, #4ade80, #22c55e, #15803d)' }} />

              <div style={{ padding: '36px 32px 40px' }}>
                <h2 style={{ margin: '0 0 8px', fontSize: '20px', fontWeight: 800, color: '#111827' }}>
                  Form Booking
                </h2>
                <p style={{ margin: '0 0 28px', fontSize: '13px', color: '#9ca3af' }}>
                  Isi data di bawah untuk memesan sesi terapi Anda
                </p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                  {/* Row 1 */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <Field label="Nama Pelanggan" error={errors.nama}>
                      <StyledInput type="text" name="nama" value={form.nama} onChange={handleChange} placeholder="Nama lengkap Anda" />
                    </Field>
                    <Field label="Nomor WhatsApp" error={errors.noWa}>
                      <StyledInput type="tel" name="noWa" value={form.noWa} onChange={handleChange} placeholder="Contoh: 0812..." />
                    </Field>
                  </div>

                  {/* Row 2 */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <Field label="Jenis Kelamin" error={errors.jenisKelamin}>
                      <div style={{ position: 'relative' }}>
                        <StyledSelect name="jenisKelamin" value={form.jenisKelamin} onChange={handleChange}>
                          <option value="">Pilih...</option>
                          <option value="Laki-laki">Laki-laki</option>
                          <option value="Perempuan">Perempuan</option>
                        </StyledSelect>
                        <div style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9ca3af', fontSize: '12px' }}>▼</div>
                      </div>
                    </Field>
                    <Field label="Tanggal Booking" error={errors.tanggal}>
                      <StyledInput type="date" name="tanggal" value={form.tanggal} onChange={handleChange} style={{ colorScheme: 'light', cursor: 'pointer' }} />
                    </Field>
                  </div>

                  {/* Jam */}
                  <Field label="Pilih Jam Kedatangan" error={errors.jam}>
                    <div style={{ position: 'relative' }}>
                      {!form.tanggal ? (
                        <div style={{ background: '#f9fafb', border: '1.5px solid #e5e7eb', borderRadius: '14px', padding: '12px 18px', color: '#9ca3af', fontSize: '14px' }}>
                          📅 Pilih tanggal terlebih dahulu...
                        </div>
                      ) : (
                        <>
                          <StyledSelect name="jam" value={form.jam} onChange={handleChange}>
                            <option value="">Pilih Jam...</option>
                            {jamOptions.map(o => <option key={o} value={o}>{o} WIB</option>)}
                          </StyledSelect>
                          <div style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9ca3af', fontSize: '12px' }}>▼</div>
                        </>
                      )}
                    </div>
                  </Field>

                  {/* Submit */}
                  <div style={{ paddingTop: '8px' }}>
                    <button
                      type="submit"
                      style={{
                        width: '100%', padding: '16px',
                        borderRadius: '16px', border: 'none',
                        background: 'linear-gradient(135deg, #15803d 0%, #22c55e 100%)',
                        color: '#ffffff', fontWeight: 900, fontSize: '13px',
                        letterSpacing: '0.1em', cursor: 'pointer',
                        boxShadow: '0 6px 20px rgba(22,163,74,0.4)',
                        transition: 'transform 0.15s, box-shadow 0.15s',
                      }}
                      onMouseOver={e => { e.currentTarget.style.transform = 'scale(1.01)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(22,163,74,0.5)'; }}
                      onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(22,163,74,0.4)'; }}
                    >
                      ✅ KONFIRMASI VIA WHATSAPP
                    </button>
                    <p style={{ textAlign: 'center', color: '#9ca3af', fontSize: '10px', marginTop: '12px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                      ⚠️ Pesan akan dikirim langsung ke terapis
                    </p>
                  </div>

                </form>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}