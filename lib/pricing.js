export const SERVICE_FEE = 20;
export const PLATFORM_FEE = 3;
export const OUTSIDE_RATE_PER_KM = 3;
export function calcCallout(distanceKm, isOutside) {
  let base = 25;
  if (distanceKm <= 5) base = 25;
  else if (distanceKm <= 10) base = 35;
  else base = 50;
  let extra = 0;
  if (isOutside) extra = Math.ceil(distanceKm) * OUTSIDE_RATE_PER_KM;
  return { base, extra, callout: base + extra };
}
export function calcTotal(distanceKm, isOutside) {
  const c = calcCallout(distanceKm, isOutside);
  const total = c.callout + SERVICE_FEE + PLATFORM_FEE;
  return { ...c, service: SERVICE_FEE, platform: PLATFORM_FEE, total, mechanicGets: c.callout + SERVICE_FEE, adminGets: PLATFORM_FEE };
}
export function distanceKm(lat1, lon1, lat2, lon2) {
  if (!lat1 || !lat2) return 4;
  const R = 6371, dLat = (lat2-lat1)*Math.PI/180, dLon=(lon2-lon1)*Math.PI/180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
  return 2 * R * Math.asin(Math.sqrt(a));
}
export const PROBLEMS = ['Tayar Bocor','Bateri Mati / Tak Boleh Start','Minyak Habis','Rantai Putus / Longgar','Brake Problem','Lain-lain / Check Sahaja'];
export const AREAS = ['Kuala Lumpur','Petaling Jaya','Subang Jaya','Shah Alam','Klang','Puchong','Cheras','Ampang','Kajang','Seri Kembangan','Rawang','Cyberjaya'];
