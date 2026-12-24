'use client';
import { useState, useEffect } from 'react';
import { getMechanics, saveMechanics, getJobs, updateJob } from '../../lib/store';
export default function Mechanic(){
  const [mechs,setMechs]=useState([]); const [me,setMe]=useState(null); const [jobs,setJobs]=useState([]);
  useEffect(()=>{ const m=getMechanics(); setMechs(m); setMe(m[0]); setJobs(getJobs()); },[]);
  const changeStatus=(s)=>{ const updated=mechs.map(x=> x.id===me.id? {...x,status:s}:x); saveMechanics(updated); setMechs(updated); setMe({...me,status:s}); alert('Status ditukar ke '+s.toUpperCase()); };
  const act=(jobId, action)=>{ const patch = action==='accept'? {status:'enroute', accepted_at:new Date().toISOString()} : action==='arrived'? {status:'arrived'} : action==='done'? {status:'verifying', done_at:new Date().toISOString()} : {status:'paid', payout_at:new Date().toISOString()}; updateJob(jobId,patch); setJobs(getJobs()); alert('Job '+jobId+' -> '+patch.status); };
  if(!me) return <p>Loading...</p>;
  const myJobs = jobs.filter(j=> j.mechanic?.id===me.id || j.status==='assigned');
  return (<>
    <div className="card"><h2>🧑‍🔧 App Pomen</h2>
      <label>Pilih Pomen (Demo)</label>
      <select value={me.id} onChange={e=> setMe(mechs.find(x=>x.id===e.target.value))}>{mechs.map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</select>
      <p><b>{me.name}</b> • {me.area} • ⭐ {me.rating}</p>
      <p>Status Sekarang: <span className={`badge ${me.status}`}>{me.status.toUpperCase()}</span></p>
      <div className="grid">
        <button className="btn-green" onClick={()=>changeStatus('online')}>🟢 ONLINE</button>
        <button style={{background:'#eab308'}} onClick={()=>changeStatus('standby')}>🟡 STANDBY</button>
        <button style={{background:'#dc2626',color:'#fff'}} onClick={()=>changeStatus('offline')}>🔴 OFFLINE</button>
      </div>
      <p className="muted">Bank: {me.bank_name} - {me.bank_acc} • Bayaran masuk selepas DONE + 15 min verification</p>
    </div>
    <h3>📋 Job Saya ({myJobs.length})</h3>
    {myJobs.length===0 && <div className="card">Tiada job lagi. Tukar status ke ONLINE untuk terima auto-assign.</div>}
    {myJobs.map(j=> <div key={j.id} className="card">
      <b>{j.id} - {j.problem}</b> <span className="badge online">{j.status}</span>
      <p>{j.customer_name} • {j.customer_phone} • Plate: {j.plate} • {j.area} - {j.address}</p>
      <p>Total: RM{j.total} • Anda dapat: RM{j.callout+j.service} • Admin RM{j.platform} • Bayar: {j.payment_method}</p>
      <p className="muted">⏳ Anda ada 3:00 untuk Accept. Jika tidak respon, sistem hantar ke pomen lain.</p>
      <div className="grid">
        <button className="btn-green" onClick={()=>act(j.id,'accept')}>✅ Accept (3 min)</button>
        <a href={`https://waze.com/ul?q=${encodeURIComponent(j.address+' '+j.area)}`} target="_blank"><button className="btn-outline" style={{width:'100%'}}>🗺️ Waze</button></a>
        <button style={{background:'#0ea5e9',color:'#fff'}} onClick={()=>act(j.id,'arrived')}>📍 Arrived</button>
        <button style={{background:'#111',color:'#fff'}} onClick={()=>act(j.id,'done')}>✔️ Done + Photo Proof</button>
      </div>
    </div>)}
  </>);
}
