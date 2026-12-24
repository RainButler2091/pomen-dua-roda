import './globals.css';
export const metadata = { title: 'Pomen Dua Roda | Bantuan Motor Rosak', description: 'Pomen bergerak Klang Valley 7am-12am' };
export default function RootLayout({ children }) {
  return (<html lang="ms"><body><div className="container">
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
      <h2 style={{margin:0}}>🏍️ Pomen <span style={{color:'#dc2626'}}>Dua Roda</span></h2>
      <span className="badge online">7AM - 12AM • Klang Valley</span>
    </div>
    <div className="nav">
      <a href="/">🏠 Home</a><a href="/request">🚨 Request Pomen</a>
      <a href="/mechanic">🧑‍🔧 Mechanic</a><a href="/admin">🛡️ Admin</a>
      <a href="https://wa.me/60126731003" target="_blank">💬 WhatsApp Admin</a>
    </div>
    {children}
    <p className="muted" style={{textAlign:'center',marginTop:24}}>Pomen Dua Roda • Admin: admin.pomenduaroda@gmail.com • WhatsApp: +60126731003 • Platform Fee RM3 / job • Service Flat RM20 • Parts / Fuel Excluded</p>
  </div></body></html>);
}
