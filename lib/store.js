export const DEMO_MECHANICS = [
  { id:'m1', name:'Ahmad - Pomen KL', phone:'+60120000001', area:'KL / Cheras / Ampang', status:'online', lat:3.1390, lng:101.6869, rating:4.9, bank_name:'Maybank', bank_acc:'1122334455' },
  { id:'m2', name:'Faiz - Pomen Shah Alam', phone:'+60120000002', area:'Shah Alam / Klang / Subang Jaya', status:'standby', lat:3.0738, lng:101.5183, rating:4.8, bank_name:'CIMB', bank_acc:'2233445566' },
  { id:'m3', name:'Syafiq - Pomen Kajang', phone:'+60120000003', area:'Kajang / Puchong / Seri Kembangan', status:'offline', lat:2.9927, lng:101.7887, rating:4.7, bank_name:'RHB', bank_acc:'3344556677' },
];
export function getJobs(){ try{ return JSON.parse(localStorage.getItem('pdr_jobs')||'[]') }catch{ return [] } }
export function saveJob(j){ const all=getJobs(); all.unshift(j); localStorage.setItem('pdr_jobs', JSON.stringify(all)); return j; }
export function updateJob(id, patch){ const all=getJobs().map(x=> x.id===id? {...x,...patch}:x); localStorage.setItem('pdr_jobs', JSON.stringify(all)); return all.find(x=>x.id===id); }
export function getMechanics(){ try{ const m=JSON.parse(localStorage.getItem('pdr_mechanics')||'null'); if(m) return m; localStorage.setItem('pdr_mechanics', JSON.stringify(DEMO_MECHANICS)); return DEMO_MECHANICS }catch{ return DEMO_MECHANICS } }
export function saveMechanics(m){ localStorage.setItem('pdr_mechanics', JSON.stringify(m)); }
