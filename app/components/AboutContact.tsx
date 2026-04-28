'use client';

import { useState } from 'react';

export default function AboutContact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (form.name && form.email && form.message) {
      setSent(true);
      setTimeout(() => setSent(false), 3000);
      setForm({ name: '', email: '', message: '' });
    }
  };

  return (
    <section id="contact" style={{ background: '#fff', padding: '100px 24px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
        {/* Left: About */}
        <div>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 'clamp(28px, 3vw, 40px)',
            fontWeight: 800,
            color: '#1C1C1C',
            letterSpacing: '-0.5px',
            marginBottom: '20px',
          }}>Tentang Ayocuci</h2>
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '15px',
            color: '#666',
            lineHeight: 1.8,
            marginBottom: '36px',
          }}>
            Ayocuci lahir dari semangat untuk mentransformasi bisnis laundry konvensional di Indonesia menjadi lebih modern melalui teknologi. Kami percaya bahwa dengan sistem yang tepat, setiap pemilik laundry bisa lebih fokus pada pengembangan bisnis.
          </p>

          {/* Contact Info */}
          <div style={{
            background: '#FFF8F6',
            borderRadius: '20px',
            padding: '28px',
            border: '1.5px solid #F3E8E4',
          }}>
            <h3 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: '17px',
              color: '#1C1C1C',
              marginBottom: '20px',
            }}>Hubungi Kami</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <a href="mailto:ayocuci@gmail.com" style={{
                display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none',
              }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '12px',
                  background: '#FFF0EC',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '18px',
                  flexShrink: 0,
                }}>📧</div>
                <span style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '14px',
                  color: '#444',
                  fontWeight: 500,
                }}>ayocuci@gmail.com</span>
              </a>

              <a href="https://wa.me/6289587387236" style={{
                display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none',
              }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '12px',
                  background: '#F0FDF4',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '18px',
                  flexShrink: 0,
                }}>💬</div>
                <span style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '14px',
                  color: '#444',
                  fontWeight: 500,
                }}>+62 895 873 872 36</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div style={{
          background: '#FFFFFF',
          borderRadius: '24px',
          padding: '36px',
          boxShadow: '0 8px 48px rgba(0,0,0,0.08)',
          border: '1.5px solid #F3E8E4',
        }}>
          <h3 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: '22px',
            color: '#1C1C1C',
            marginBottom: '28px',
          }}>Kirim Pesan</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Name */}
            <div>
              <label style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '13px',
                fontWeight: 600,
                color: '#555',
                display: 'block',
                marginBottom: '8px',
              }}>Nama Lengkap</label>
              <input
                type="text"
                placeholder="Masukkan nama Anda"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '12px',
                  border: '1.5px solid #E5E7EB',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '14px',
                  color: '#1C1C1C',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                  background: '#FAFAFA',
                }}
                onFocus={e => (e.target.style.borderColor = '#E8522A')}
                onBlur={e => (e.target.style.borderColor = '#E5E7EB')}
              />
            </div>

            {/* Email */}
            <div>
              <label style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '13px',
                fontWeight: 600,
                color: '#555',
                display: 'block',
                marginBottom: '8px',
              }}>Email Bisnis</label>
              <input
                type="email"
                placeholder="nama@laundry.id"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '12px',
                  border: '1.5px solid #E5E7EB',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '14px',
                  color: '#1C1C1C',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                  background: '#FAFAFA',
                }}
                onFocus={e => (e.target.style.borderColor = '#E8522A')}
                onBlur={e => (e.target.style.borderColor = '#E5E7EB')}
              />
            </div>

            {/* Message */}
            <div>
              <label style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '13px',
                fontWeight: 600,
                color: '#555',
                display: 'block',
                marginBottom: '8px',
              }}>Pesan</label>
              <textarea
                placeholder="Apa yang bisa kami bantu?"
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                rows={4}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '12px',
                  border: '1.5px solid #E5E7EB',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '14px',
                  color: '#1C1C1C',
                  outline: 'none',
                  transition: 'border-color 0.2s',
                  background: '#FAFAFA',
                  resize: 'vertical',
                }}
                onFocus={e => (e.target.style.borderColor = '#E8522A')}
                onBlur={e => (e.target.style.borderColor = '#E5E7EB')}
              />
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              style={{
                width: '100%',
                padding: '14px',
                background: sent ? '#22C55E' : 'linear-gradient(135deg, #E8522A, #F47A52)',
                color: '#fff',
                borderRadius: '12px',
                border: 'none',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '15px',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: sent ? '0 4px 16px rgba(34,197,94,0.3)' : '0 4px 16px rgba(232,82,42,0.35)',
              }}
              onMouseEnter={e => {
                if (!sent) {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 28px rgba(232,82,42,0.45)';
                }
              }}
              onMouseLeave={e => {
                if (!sent) {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(232,82,42,0.35)';
                }
              }}
            >
              {sent ? '✓ Pesan Terkirim!' : 'Kirim Sekarang'}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
