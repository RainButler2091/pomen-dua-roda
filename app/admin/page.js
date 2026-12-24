'use client';
import { useState, useEffect } from 'react';
import { getJobs, updateJob, getMechanics, saveMechanics } from '../../lib/store';
export default function Admin(){
  const [jobs,setJobs]=useState([]); const [mechs,setMechs]=useState([]); const [pin,setPin]=useState(''); const [unlocked,setUnlocked]=useState(false);
  useEffect(()=>{ setJobs(getJobs()); setMechs(getMechanics()); },[]);
  if(!unlocked) return (<div className="card"><h2>🛡️ Admin Login (Demo)</h2><p>Email: admin.pomenduaroda@gmail.com</p><p>Demo PIN: <b>123456</b></p><input value={pin} onChange={e=>setPin(e.target.value)} placeholder="Masukkan PIN"/><button className="btn-primary" onClick={()=> pin==='123456'? setUnlocked(true): alert('PIN salah')}>Login Admin</button></div>);
  const totalPlatform = jobs.filter(j=>['done','verifying','paid'].includes(j.status)).length * 3;
  const pendingPayout = jobs.filter(j=>j.status==='verifying').reduce((s,j)=> s + (j.callout||0)+(j.service||20),0);
  const setStatus=(id,s)=>{ updateJob(id,{status:s, ...(s==='paid'?{payout_at:new Date().toISOString()}:{} )}); setJobs(getJobs()); };
  const setMech=(id,status)=>{ const u=mechs.map(m=> m.id===id? {...m,status}:m); saveMechanics(u); setMechs(u); };
  return (<>
    <div className="grid">
      <div className="card"><h3>💰 Your RM3 Collected</h3><p className="price">RM{totalPlatform}</p></div>
      <div className="card"><h3>⏳ Payout Pending</h3><p className="price">RM{pendingPayout}</p><p className="muted">Disburse selepas sahkan kerja siap</p></div>
      <div className="card"><h3>📋 Total Jobs</h3><p className="price">{jobs.length}</p></div>
      <div className="card"><h3>🧑‍🔧 Mechanics Online</h3><p className="price">{mechs.filter(m=>m.status==='online').length} / {mechs.length}</p></div>
    </div>
    <h3>🧑‍🔧 Mechanics</h3>
    {mechs.map(m=> <div key={m.id} className="card"><b>{m.name}</b> - {m.area} - <span className={`badge ${m.status}`}>{m.status}</span><p>Phone: {m.phone} • Bank: {m.bank_name} {m.bank_acc} • ⭐ {m.rating}</p><div className="grid"><button className="btn-green" onClick={()=>setMech(m.id,'online')}>ONLINE</button><button style={{background:'#eab308'}} onClick={()=>setMech(m.id,'standby')}>STANDBY</button><button style={{background:'#dc2626',color:'#fff'}} onClick={()=>setMech(m.id,'offline')}>OFFLINE</button></div></div>)}
    <h3>📋 Live Jobs Board</h3>
    {jobs.length===0 && <div className="card">Tiada job lagi. Buat test di /request</div>}
    {jobs.map(j=> <div key={j.id} className="card"><b>{j.id}</b> - {j.problem} - <span className="badge online">{j.status}</span><p>{j.customer_name} • {j.customer_phone} • {j.plate} • {j.area} - {j.address}</p><p>Pomen: {j.mechanic?.name || 'Belum assign'} • Total RM{j.total} (Call-Out RM{j.callout} + Service RM{j.service} FLAT + Platform RM{j.platform}) • Bayar: {j.payment_method}</p><div className="grid"><button className="btn-green" onClick={()=>setStatus(j.id,'verifying')}>Sahkan DONE → Verifying 15 min</button><button style={{background:'#111',color:'#fff'}} onClick={()=>setStatus(j.id,'paid')}>💸 Disburse / Mark PAID</button><button className="btn-outline" onClick={()=>setStatus(j.id,'cancelled')}>Cancel</button><a href={`https://wa.me/${j.customer_phone.replace(/[^0-9]/g,'')}`} target="_blank"><button className="btn-outline" style={{width:'100%'}}>WhatsApp Customer</button></a></div></div>)}
  </>);
}
