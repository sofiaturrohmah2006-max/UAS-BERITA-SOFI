import React, { useState } from "react";



const BERITA_LIST = [
 {
  id: 1,
  kategori: "Entertaiment",
  judul: "Kedatangan valen di pamekasan yang luar biasa",
  deskripsi: "Pada 1 januari 2026, valen pulang ke kampung halamannya di pamekasan, madura...",
  isiLengkap: "Stadion penuh sesak, Ribuan warga memadati Stadion Gelora Madura Ratu Pamellingan (SGMRP). Saking padat dan panasnya cuaca, dilaporkan ratusan penonton pingsan saat mengantre dan menonton konser sambutan Valen.",
  gambar: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800"
  
},
{
  id: 2,
  kategori: "Lingkungan & Energi",
  judul: "Mobil listrik murah mulai dominasi jalanan jakarta",
  deskripsi: "Langkah nyata indonesia dalam mencapai target Net Zero Emision yang mulai terasa dampaknya di kota-kota besar...",
  isiLengkap: "Berkat subsidi besar-besaran dan pembangunan pabrik baterai lokal yang beroperasi penuh di 2026, populasi kendaraan listrik di indonesia meningkat tajam, menciptakan kualitas udara yang lebih bersih.",
  gambar: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800"
},
{
  id: 3,
  kategori: "Wisata & Lifestyle.",
  judul: "Tren Wisata & Quiet Travel Meledak di 2026.",
  deskripsi: "Perubahan perilaku turis yang lebih mengutamakan kesehatan mental dan ketenangan dibandingkan eksistensi di dunia maya...",
  isiLengkap: "Setelah kejenuhan media sosial, wisata kini lebih memilih destinasi yang menawarkan ketenangan total tanpa koneksi internet. Desa-desa wisata di indonesia Timur mengalami kenaikan kunjungan hingga 200%.",
  gambar: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800"
 }
];

function App() {
  const [beritaAktif, setBeritaAktif] = useState(null);

  if (beritaAktif) {
    return (
      <div style={{ padding: '20px', fontFamily: 'Arial',backgroundColor: '#f0f2f5',minHeight: '100vh' }}>
        <button
         onClick={() => setBeritaAktif(null)} 
         style={{ marginBottom: '20px', padding: '10px 20px', cursor: 'pointer', borderRadius: '8px', border: '1px solid #ccc' }}
        >
         ← kembali ke Daftar Berita
        </button>
        <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '15px', maxWidth: '1000px', margin: '0 auto', boxShadow: '0 4px 15px rgba(0,0,0,0.1)'}}>
        <img src={beritaAktif.gambar} alt=""style={{width: '100%', borderRadius: '10px' }} />
        <h1 style={{ marginTop: '20px' }}>{beritaAktif.judul}</h1>
        <p style={{ lineHeight: '1.6', fontSize: '18px', color: '#444'}}>{beritaAktif.isiLengkap}</p>
        </div>
      </div>
    );
  }
  return (
    <div style={{ backgroundColor: '#07aaf5ff', minHeight: '100vh', fontFamily: 'Arial, sans-serif', paddingBottom: '100px' }}>
      <header style={{ padding: '30px 0', textAlign: 'center'}}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1a1a1b' }}>Berita Terbaru</h1>
      </header>

      <main style={{
        padding: '0 40px',
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: '20px',
        justifyContent: 'center',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        {BERITA_LIST.map((berita)=> (
          <div key={berita.id} style={{
            backgroundColor: 'white',
            borderRadius: '15px',
            flex: '1 1 300px',
            maxWidth: '400px',
            overflow: 'hidden',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <img src={berita.gambar} alt=""style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
            
            <div style={{padding: '20px', display: 'flex', flexDirection:'column', flexGrow: 1 }}>
              <span style={{
                backgroundColor: '#07aaf5ff', 
                color: 'white',
                padding: '4px 12px',
                borderRadius: '12px',
                alignSelf: 'flex-start',
                marginBottom: '10px',
              }}>{berita.kategori}</span>

              <h3 style={{ fontSize: '20px', marginBottom: '15px', color: '#333',minHeight: '50px' }}>{berita.judul}</h3>
              <p style={{ fontSize: '14px', color: '#0d0d0eff', marginBottom: '20px', flexGrow: 1 }}>{berita.deskripsi}</p>
              
              <button
               onClick={() => setBeritaAktif(berita)}
               style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#07aaf5ff',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 'bold'
               }}
              >
                Baca Selengkapnya
              </button>
            </div>
         </div>
        ))}
      </main>


      <nav style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '70px',
        backgroundColor: 'white',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        borderTop: '#07aaf5ff',
        boxShadow: '0 -3px 10px rgba(245, 241, 241, 0.97)',
        zIndex: 1000
      }}>
        <button style={navButtonStyle}>🏠</button>
        <button style={navButtonStyle}>🔍</button>
        <button style={{ ...navButtonStyle, border: '1.5px solid #550808fd',borderRadius: '8px', padding: '0 10px', height: '35px' }}>＋</button>
        <button style={navButtonStyle}>♡</button>
        <button style={navButtonStyle}>👤</button>
      </nav>
    </div>

  );
}

const navButtonStyle = { background: 'none', border: 'none', fontSize: '24px', color: '#555', cursor: 'pointer', padding: '10px' };

export default App;