'use client';

import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        top: '20px',
        left: 0,
        right: 0,
        zIndex: 100,
        display: 'flex',
        justifyContent: 'center',
        padding: '0 16px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '950px',
          background: scrolled
            ? 'rgba(255,255,255,0.95)'
            : 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderRadius: '999px',
          padding: '12px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
          border: '1px solid rgba(255,255,255,0.6)',
          transition: 'all 0.3s ease',
        }}
      >
        {/* Logo (IMAGE) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img
            src="/logo.png" // 👉 GANTI dengan path asset kamu
            alt="logo"
            style={{
              width: '120px',
              height: '36px',
              objectFit: 'contain',
            }}
          />
        </div>

        {/* Desktop Menu */}
        <div className="desktop-nav">
          {['Fitur', 'Harga', 'Artikel', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 500,
                fontSize: '16px',
                color: '#777',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#E8522A';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#777';
              }}
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          style={{
            background: 'linear-gradient(135deg, #E8522A, #F47A52)',
            color: '#fff',
            padding: '10px 22px',
            borderRadius: '999px',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 600,
            fontSize: '14px',
            textDecoration: 'none',
            boxShadow: '0 6px 18px rgba(232,82,42,0.35)',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.transform = 'translateY(-2px)';
            el.style.boxShadow = '0 10px 24px rgba(232,82,42,0.45)';
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.transform = 'translateY(0)';
            el.style.boxShadow = '0 6px 18px rgba(232,82,42,0.35)';
          }}
        >
          Coba Gratis
        </a>
      </div>

      {/* Styles */}
      <style jsx>{`
        .desktop-nav {
          display: flex;
          gap: 28px;
          align-items: center;
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
}