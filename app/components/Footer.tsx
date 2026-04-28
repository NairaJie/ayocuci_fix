export default function Footer() {
  return (
    <footer style={{
      background: '#F6F3F2',
      padding: '48px 24px 32px',
      color: '#fff',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '32px', marginBottom: '40px' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #E8522A, #F47A52)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12H15M9 8H15M9 16H12M5 20H19C20.1 20 21 19.1 21 18V6C21 4.9 20.1 4 19 4H5C3.9 4 3 4.9 3 6V18C3 19.1 3.9 20 5 20Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '18px', color: '#E8522A' }}>ayo cuci</span>
            </div>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#888', maxWidth: '220px', lineHeight: 1.7 }}>
              Solusi kasir laundry modern untuk bisnis Indonesia.
            </p>
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: '60px', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: '#fff', marginBottom: '14px', letterSpacing: '0.5px' }}>PRODUK</div>
              {['Fitur', 'Harga', 'Demo'].map(l => (
                <div key={l} style={{ marginBottom: '10px' }}>
                  <a href="#" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#888', textDecoration: 'none' }}>{l}</a>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '13px', color: '#fff', marginBottom: '14px', letterSpacing: '0.5px' }}>PERUSAHAAN</div>
              {['Tentang', 'Blog', 'Karir'].map(l => (
                <div key={l} style={{ marginBottom: '10px' }}>
                  <a href="#" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#888', textDecoration: 'none' }}>{l}</a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #333', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: '#666' }}>
            © 2025 Ayocuci. All rights reserved.
          </p>
          
        </div>
      </div>
    </footer>
  );
}
