'use client';

import Image from 'next/image';

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Background Image — no gap, full bleed */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Image
          src="/Background_hero2.png"
          alt="background"
          fill
          style={{
            objectFit: 'cover',
            objectPosition: 'center center',
          }}
          priority
        />
      </div>

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        maxWidth: '900px',
        margin: '0 auto',
        padding: '130px 24px 0',
        textAlign: 'center',
      }}>
        {/* Badge */}
        <div style={{
          display: 'inline-block',
          background: 'rgba(232,82,42,0.1)',
          border: '1px solid rgba(232,82,42,0.25)',
          borderRadius: '50px',
          padding: '6px 18px',
          marginBottom: '16px',
          animation: 'fadeUp 0.5s ease forwards',
          opacity: 0,
        }}>
          <span style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '13px',
            color: '#E8522A',
            fontWeight: 500,
          }}>
            Kelola Bisnis Tanpa Ribet
          </span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 'clamp(36px, 6vw, 80px)',
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: '-1.5px',
          color: '#1C1C1C',
          marginBottom: '8px',
          animation: 'fadeUp 0.6s ease 0.1s forwards',
          opacity: 0,
        }}>
          Aplikasi Kasir Laundry
        </h1>
        <h1 style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 'clamp(36px, 6vw, 80px)',
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: '-1.5px',
          color: '#E8522A',
          marginBottom: '24px',
          animation: 'fadeUp 0.6s ease 0.2s forwards',
          opacity: 0,
        }}>
          Modern &amp; Praktis
        </h1>

        {/* Subtitle */}
        <p style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: '18px',
          color: '#555',
          lineHeight: 1.7,
          maxWidth: '600px',
          margin: '0 auto 36px',
          fontWeight: 400,
          animation: 'fadeUp 0.6s ease 0.3s forwards',
          opacity: 0,
        }}>
          Kelola transaksi, pantau status cucian, dan lihat laporan bisnis laundry kamu dalam satu aplikasi yang mudah digunakan.
        </p>

        {/* CTA Buttons */}
        <div style={{
          display: 'flex',
          gap: '16px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: '56px',
          animation: 'fadeUp 0.6s ease 0.4s forwards',
          opacity: 0,
        }}>
          <a
            href="#contact"
            style={{
              background: 'linear-gradient(135deg, #E8522A, #F47A52)',
              color: '#fff',
              padding: '14px 28px',
              borderRadius: '50px',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 600,
              fontSize: '15px',
              textDecoration: 'none',
              boxShadow: '0 6px 24px rgba(232,82,42,0.4)',
              transition: 'all 0.3s ease',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 12px 32px rgba(232,82,42,0.5)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 24px rgba(232,82,42,0.4)';
            }}
          >
            Coba Gratis Sekarang
          </a>
          <a
            href="#fitur"
            style={{
              background: '#fff',
              color: '#1C1C1C',
              padding: '14px 28px',
              borderRadius: '50px',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 600,
              fontSize: '15px',
              textDecoration: 'none',
              border: '1.5px solid #E5E7EB',
              boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
              transition: 'all 0.3s ease',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)';
            }}
          >
            ▶ Lihat Demo
          </a>
        </div>

        {/* Phone Mockup — no gap, sits on background */}
        <div style={{
          position: 'relative',
          display: 'inline-block',
          lineHeight: 0,
        }}>
          <Image
            src="/mockup phone.png"
            alt="Ayocuci App Mockup"
            width={500}
            height={470}
            style={{
              objectFit: 'contain',
              display: 'block',
              filter: 'drop-shadow(0 24px 48px rgba(232,82,42,0.2))',
            }}
            priority
          />
        </div>
      </div>
    </section>
  );
}
