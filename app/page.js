import Link from 'next/link';
export default function Home(){
  return (<>
    <div className="card" style={{background:'#111',color:'#fff'}}>
      <h1 style={{fontSize:32,margin:'0 0 8px'}}>Motor rosak tepi jalan?</h1>
      <p>Jangan panik. Hantar lokasi anda sekarang. Pomen bergerak akan datang bantu.</p>
      <p>✅ Kurang 1 minit • ❌ Tiada bayaran dulu • 🕐 7am - 12am</p>
      <Link href="/request"><button className="btn-green" style={{width:'100%',fontSize:18,padding:16}}>🚨 REQUEST POMEN SEKARANG</button></Link>
    </div>
    <div className="grid">
      <div className="card"><h3>💰 Harga Telus - Flat Rate</h3><p><b>Service: RM20 FLAT</b> untuk semua masalah</p><p>Call-Out: RM25 (0-5km) / RM35 (5-10km) / RM50 (10-20km)</p><p>Luar kawasan: +RM3 / km</p><p>Platform Fee: <b>RM3</b></p><p className="muted">Parts / Alat ganti / Minyak TIDAK termasuk.</p></div>
      <div className="card"><h3>📍 Kawasan Liputan</h3><p>Kuala Lumpur • Petaling Jaya • Subang Jaya • Shah Alam • Klang • Puchong • Cheras • Ampang • Kajang • Seri Kembangan • Rawang • Cyberjaya</p><p className="muted">Luar kawasan masih boleh request - caj RM3/km tambahan.</p></div>
    </div>
    <div className="card"><h3>3 Langkah Mudah</h3><p><b>1.</b> Terangkan masalah + Pin lokasi</p><p><b>2.</b> Sistem auto-cari pomen terdekat - pomen ada 3 minit untuk terima</p><p><b>3.</b> Pomen datang, siap kerja, bayar Cash / QR / Transfer / FPX kepada Pomen Dua Roda</p></div>
    <div className="card"><h3>🧑‍🔧 Untuk Pomen - Join Kami</h3><p>Status: ONLINE / STANDBY / OFFLINE. Anda kawal bila nak kerja.</p><p>Bayaran: Selepas job DONE + 15 min verification, kami disburse kepada akaun anda.</p><Link href="/mechanic"><button className="btn-outline" style={{width:'100%'}}>Buka App Pomen →</button></Link></div>
  </>);
}
