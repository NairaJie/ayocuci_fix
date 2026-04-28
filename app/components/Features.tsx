'use client';

import Image from 'next/image';

export default function Features() {
  return (
    <section id="fitur" style={{ background: '#F0ECEB', padding: '100px 24px' }}>
      <div style={{ maxWidth: '1140px', margin: '0 auto' }}>

        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '13px',
            fontWeight: 700,
            letterSpacing: '2px',
            color: '#E8522A',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '12px',
          }}>
            FITUR
          </span>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 'clamp(26px, 4vw, 42px)',
            fontWeight: 800,
            color: '#1C1C1C',
            lineHeight: 1.2,
            letterSpacing: '-0.5px',
            marginBottom: '16px',
          }}>
            Semua yang Kamu Butuhkan<br />untuk Mengelola Laundry
          </h2>
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '15px',
            color: '#888',
            maxWidth: '460px',
            margin: '0 auto',
            lineHeight: 1.7,
          }}>
            Ayocuci dirancang khusus untuk membantu operasional laundry jadi lebih cepat, rapi, dan mudah digunakan.
          </p>
        </div>

        <div className="feature-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gridTemplateRows: 'auto auto auto',
          gridTemplateAreas: `
            "left topCenter topRight"
            "left report rightTall"
            "notif print rightTall"
          `,
          gap: '14px',
          marginBottom: '14px',
        }}>

          {/* Card 1 — Manajemen Transaksi */}
          <div style={{
            gridArea: 'left',
            background: '#F5CFBA',
            borderRadius: '24px',
            padding: '28px 28px 0 28px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <h3 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: '20px',
              color: '#1C1C1C',
              marginBottom: '10px',
            }}>Manajemen Transaksi</h3>
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '14px',
              color: '#666',
              lineHeight: 1.6,
              marginBottom: '20px',
            }}>Catat pesanan dengan cepat, hitung harga otomatis, dan kelola berbagai jenis layanan laundry.</p>
            <div style={{ flex: 1, position: 'relative', minHeight: '280px' }}>
              <Image
                src="/manajemen_transaksi.png"
                alt="Manajemen Transaksi"
                fill
                style={{ objectFit: 'contain', objectPosition: 'bottom center' }}
              />
            </div>
          </div>

          {/* Card 2 — Tracking Status Cucian */}
          <div style={{
            gridArea: 'topCenter',
            background: '#EDE0DC',
            borderRadius: '24px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}>
            <h3 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: '20px',
              color: '#1C1C1C',
            }}>Tracking Status Cucian</h3>
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '14px',
              color: '#666',
              lineHeight: 1.6,
            }}>
              Pantau proses mulai dari cuci, kering, setrika, hingga siap diambil pelanggan secara real-time.
            </p>
            {/* Progress bar */}
            <div style={{ background: '#F3E8E4', borderRadius: '8px', height: '8px', overflow: 'hidden' }}>
              <div style={{ width: '65%', height: '100%', background: 'linear-gradient(90deg, #E8522A, #F47A52)', borderRadius: '8px' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              {['Cuci', 'Kering', 'Setrika', 'Selesai'].map((s, i) => (
                <div key={s} style={{ textAlign: 'center' }}>
                  <div style={{
                    width: '28px', height: '28px', borderRadius: '50%',
                    background: i < 2 ? '#E8522A' : '#F3E8E4',
                    margin: '0 auto 4px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '10px',
                  }}>
                    {i < 2 ? '✓' : ''}
                  </div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '10px', color: i < 2 ? '#E8522A' : '#aaa', fontWeight: 500 }}>{s}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3 — Multi Outlet */}
          <div style={{
            gridArea: 'topRight',
            background: '#FFFFFF',
            borderRadius: '24px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}>
            <h3 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: '20px',
              color: '#1C1C1C',
            }}>Multi Outlet</h3>
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '14px',
              color: '#666',
              lineHeight: 1.6,
            }}>
              Kelola banyak cabang laundry hanya dalam satu akun dashboard pusat.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', marginTop: 'auto' }}>
              {[
                { bg: '#C9C9D0', size: 38 },
                { bg: '#ADADB8', size: 38 },
                { bg: '#8E8E9A', size: 38 },
              ].map((item, i) => (
                <div key={i} style={{
                  width: `${item.size}px`,
                  height: `${item.size}px`,
                  borderRadius: '50%',
                  background: item.bg,
                  border: '2.5px solid #fff',
                  marginLeft: i > 0 ? '-10px' : '0',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
                }} />
              ))}
            </div>
          </div>

          {/* Card 4 — Laporan Otomatis */}
          <div style={{
            gridArea: 'report',
            background: '#F5B8BB',
            borderRadius: '24px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            gap: '12px',
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="12" width="4" height="9" rx="1" fill="#4A90D9" />
                <rect x="10" y="7" width="4" height="14" rx="1" fill="#4A90D9" />
                <rect x="17" y="3" width="4" height="18" rx="1" fill="#4A90D9" />
              </svg>
            </div>
            <h3 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: '18px',
              color: '#1C1C1C',
            }}>Laporan Otomatis</h3>
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '13px',
              color: '#666',
              lineHeight: 1.6,
            }}>
              Dapatkan laporan harian, mingguan, hingga bulanan secara instan.
            </p>
          </div>

          {/* Card 5 — Memantau Status Pesanan */}
          <div style={{
            gridArea: 'rightTall',
            background: '#F5CFBA',
            borderRadius: '24px',
            padding: '28px 28px 0 28px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <h3 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: '20px',
              color: '#1C1C1C',
              marginBottom: '10px',
            }}>Memantau Status Pesanan</h3>
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '14px',
              color: '#666',
              lineHeight: 1.6,
              marginBottom: '20px',
            }}>Pantau status pesanan laundry secara real-time, mulai dari pesanan terlambat, proses pencucian, siap diambil, hingga selesai.</p>
            <div style={{ flex: 1, position: 'relative', minHeight: '280px' }}>
              <Image
                src="/status_pesanan.png"
                alt="Status Pesanan"
                fill
                style={{ objectFit: 'contain', objectPosition: 'bottom center' }}
              />
            </div>
          </div>

          {/* Card 6 — Notifikasi Pelanggan */}
          <div style={{
            gridArea: 'notif',
            background: '#F0E6E6',
            borderRadius: '24px',
            padding: '28px',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '12px',
          }}>
            <div>
              <h3 style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: '18px',
                color: '#1C1C1C',
                marginBottom: '8px',
              }}>Notifikasi Pelanggan</h3>
              <p style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '13px',
                color: '#666',
                lineHeight: 1.6,
              }}>
                Kirim notifikasi otomatis via WhatsApp saat cucian selesai diproses.
              </p>
            </div>
            <div style={{
              flexShrink: 0,
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: '#FFF0EC',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
            }}>🔔</div>
          </div>

          {/* Card 7 — Cetak Struk */}
          <div style={{
            gridArea: 'print',
            background: '#F5DECE',
            borderRadius: '24px',
            padding: '28px',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '12px',
          }}>
            <div>
              <h3 style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: '18px',
                color: '#1C1C1C',
                marginBottom: '8px',
              }}>Cetak Struk</h3>
              <p style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '13px',
                color: '#666',
                lineHeight: 1.6,
              }}>
                Support berbagai jenis printer bluetooth thermal untuk cetak struk pembayaran.
              </p>
            </div>
            <div style={{
              flexShrink: 0,
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: '#FFF0EC',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
            }}>🖨️</div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .feature-grid {
            grid-template-columns: 1fr !important;
            grid-template-areas:
              "left"
              "topCenter"
              "topRight"
              "report"
              "notif"
              "print" !important;
          }
        }
      `}</style>

    </section>
  );
}
