'use client';
import { useState, useEffect } from 'react';
import { PROBLEMS, AREAS, calcTotal, distanceKm } from '../../lib/pricing';
import { getMechanics, saveJob } from '../../lib/store';
export default function Request(){
  const [form,setForm]=useState({name:'',phone:'',plate:'',problem:'Tayar Bocor',description:'',area:'Kuala Lumpur',address:'',payment_method:'QR',outside:false,dist:4,lat:'',lng:''});
  const [job,setJob]=useState(null); const [countdown,setCountdown]=useState(180);
  const price = calcTotal(Number(form.dist||4), form.outside);
  useEffect(()=>{ if(!job) return; const t=setInterval(()=> setCountdown(c=>{ if(c<=1){ clearInterval(t); return 0 } return c-1 }),1000); return ()=>clearInterval(t); },[job]);
  const getLocation=()=>{ if(!navigator.geolocation){ alert('GPS tidak disokong'); return } navigator.geolocation.getCurrentPosition(p=>{ setForm(f=>({...f,lat:p.coords.latitude,lng:p.coords.longitude})); alert('Lokasi GPS diambil!') }) };
  const submit=(e)=>{ e.preventDefault(); if(!form.name || !form.phone){ alert('Isi nama & phone'); return }
    const mechs = getMechanics();
    const sorted = mechs.filter(m=>m.status!=='offline').sort((a,b)=> distanceKm(form.lat,form.lng,a.lat,a.lng)-distanceKm(form.lat,form.lng,b.lat,b.lng));
    const assigned = sorted[0] || null;
    const newJob={ id:'PDR-'+Date.now().toString().slice(-6), ...form, ...price, mechanic: assigned, status: assigned?'assigned':'waiting_admin', assigned_at:new Date().toISOString(), created_at:new Date().toISOString() };
    saveJob(newJob); setJob(newJob); setCountdown(180); };
  if(job) return (<div className="card">
    <h2>✅ Request Dihantar! ID: {job.id}</h2>
    <p><b>Status:</b> {job.status==='assigned'?'Pomen Dicari / Menunggu Terima (3 min)':'Menunggu Dispatcher - Admin akan hubungi anda'}</p>
    {job.mechanic && <div className="card"><h3>🧑‍🔧 {job.mechanic.name}</h3><p>Area: {job.mechanic.area} • Rating: ⭐ {job.mechanic.rating}</p><p>Status Pomen: <span className={`badge ${job.mechanic.status}`}>{job.mechanic.status.toUpperCase()}</span></p></div>}
    <p>⏳ Masa pomen untuk respon: <b>{Math.floor(countdown/60)}:{String(countdown%60).padStart(2,'0')}</b> / 3:00</p>
    <p>Masalah: {job.problem} • Kawasan: {job.area}</p><p className="price">Total: RM{job.total}</p>
    <p className="muted">Call-Out RM{job.callout} + Service RM{job.service} (FLAT) + Platform RM{job.platform} • Parts/Fuel Excluded • Bayar: {job.payment_method} kepada Pomen Dua Roda</p>
    <a href={`https://wa.me/60126731003?text=${encodeURIComponent('Hi Pomen Dua Roda, Job '+job.id+' - '+job.problem+' di '+job.area+'. Phone: '+job.phone)}`} target="_blank"><button className="btn-green" style={{width:'100%'}}>💬 WhatsApp Admin +60126731003</button></a>
    <br/><br/><a href="/request"><button className="btn-outline" style={{width:'100%'}}>Buat Request Baru</button></a>
  </div>);
  return (<form onSubmit={submit} className="card">
    <h2>🚨 Request Pomen - Kurang 1 Minit</h2>
    <label>Nama Anda</label><input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="cth: Ahmad" required/>
    <label>No Phone (WhatsApp)</label><input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="01X-XXXXXXX" required/>
    <label>No Plate Motor</label><input value={form.plate} onChange={e=>setForm({...form,plate:e.target.value})} placeholder="ABC1234"/>
    <label>Masalah Motor</label><select value={form.problem} onChange={e=>setForm({...form,problem:e.target.value})}>{PROBLEMS.map(p=><option key={p}>{p}</option>)}</select>
    <label>Terangkan Sedikit</label><textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="cth: tayar belakang bocor, dekat Petronas..."/>
    <label>Kawasan</label><select value={form.area} onChange={e=>setForm({...form,area:e.target.value})}>{AREAS.map(a=><option key={a}>{a}</option>)}</select>
    <label>Alamat / Landmark</label><input value={form.address} onChange={e=>setForm({...form,address:e.target.value})} placeholder="Tanda pada peta / landmark"/>
    <button type="button" className="btn-outline" onClick={getLocation} style={{width:'100%'}}>📍 Pin Lokasi Saya (GPS)</button>
    <div className="grid"><div><label>Anggaran Jarak (km)</label><input type="number" value={form.dist} onChange={e=>setForm({...form,dist:e.target.value})}/></div>
    <div><label>Luar Kawasan?</label><select value={form.outside?'yes':'no'} onChange={e=>setForm({...form,outside:e.target.value==='yes'})}><option value="no">Tidak - Dalam Coverage</option><option value="yes">Ya - Luar Coverage (+RM3/km)</option></select></div></div>
    <label>Bayaran Kepada Pomen Dua Roda</label><select value={form.payment_method} onChange={e=>setForm({...form,payment_method:e.target.value})}><option>QR</option><option>Cash</option><option>Transfer</option><option>FPX</option></select>
    <div className="card" style={{background:'#f0fdf4'}}>
      <p>Call-Out: RM{price.callout} {price.extra?`(termasuk luar kawasan RM${price.extra})`:''}</p>
      <p>Service: <b>RM{price.service} FLAT</b> • Platform: RM{price.platform}</p>
      <p className="price">Total Anggaran: RM{price.total}</p>
      <p className="muted">Pomen dapat RM{price.mechanicGets} • Anda (Admin) dapat RM{price.adminGets} • Parts/Fuel tidak termasuk</p>
    </div>
    <button className="btn-primary">HANTAR REQUEST → Auto-Cari Pomen (3 Minit)</button>
  </form>);
}
