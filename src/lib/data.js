// Sample scenario: one heat-wave day in North Philadelphia.
// All places, hours and heat values are illustrative (prototype data).

export const HOURS = Array.from({ length: 18 }, (_, i) => i + 6); // 6 AM .. 11 PM
export const TEMP  = [79,80,82,85,88,91,93,95,97,98,98,97,95,92,89,87,85,84];
export const FEELS = [82,84,87,91,96,101,104,107,110,111,111,109,105,100,95,92,89,87];
// A circle 5 miles across (2.5-mile radius). Default area is centered on North Philadelphia.
export const RADIUS = 4023;   // meters (2.5 miles)
export const DEFAULT_CENTER = { lat: 39.9915, lng: -75.155 };
const HALF = { lat: 0.0362, lng: 0.0472 };
export const bboxFor = c => ({ s: c.lat - HALF.lat, n: c.lat + HALF.lat, w: c.lng - HALF.lng, e: c.lng + HALF.lng });
export const BBOX = bboxFor(DEFAULT_CENTER);
export const ROWS = 32, COLS = 32;   // ≈ 250 m cells
export const DEFAULT_YOU = { lat: 39.9990, lng: -75.1405 };

// "Now" for the demo = the real clock hour if it falls in the forecast window, else 2 PM.
const h = new Date().getHours();
export const NOW_I = h >= 6 && h <= 23 ? h - 6 : 8;

// Urban heat island hot spots (little tree cover, lots of pavement) and cool spots (parks)
const HOT  = [{lat:39.999,lng:-75.133,r:.011,a:6.5},{lat:39.986,lng:-75.149,r:.009,a:4.5},
              {lat:40.009,lng:-75.124,r:.009,a:5.5},{lat:39.974,lng:-75.165,r:.008,a:3.5},
              {lat:40.004,lng:-75.160,r:.007,a:3},{lat:39.961,lng:-75.158,r:.009,a:4},
              {lat:40.024,lng:-75.145,r:.010,a:4.5},{lat:39.985,lng:-75.111,r:.009,a:5}];
const COOL = [{lat:39.993,lng:-75.191,r:.012,a:-7},{lat:40.0115,lng:-75.1445,r:.005,a:-4.5},
              {lat:39.9825,lng:-75.1365,r:.0032,a:-3.5},{lat:39.9885,lng:-75.153,r:.003,a:-3},
              {lat:39.979,lng:-75.181,r:.006,a:-3.5},{lat:40.006,lng:-75.196,r:.012,a:-5.5},
              {lat:39.962,lng:-75.122,r:.005,a:-4},{lat:39.974,lng:-75.111,r:.005,a:-4}];

export const PLACES = [
  // Cooling centers: o/c = opening and closing hour (24 h clock)
  {id:'c1',type:'cool',name:'Lehigh Ave Library',lat:39.9915,lng:-75.1430,o:10,c:18,amen:['ac','seat','rest','water','wc']},
  {id:'c2',type:'cool',name:'Fairhill Senior Center',lat:39.9975,lng:-75.1358,o:8,c:20,amen:['ac','seat','meal','wc','sen']},
  {id:'c3',type:'cool',name:'Hunting Park Rec Center',lat:40.0102,lng:-75.1472,o:11,c:21,amen:['ac','spray','rest','pets']},
  {id:'c4',type:'cool',name:'Norris Square Community Hub',lat:39.9834,lng:-75.1338,o:9,c:19,amen:['ac','seat','water','wc']},
  {id:'c5',type:'cool',name:'Germantown Ave Library',lat:39.9873,lng:-75.1512,o:12,c:20,amen:['ac','seat','rest','wc']},
  {id:'c6',type:'cool',name:'Cecil B. Moore Cooling Station',lat:39.9795,lng:-75.1585,o:10,c:22,amen:['ac','seat','water','rest']},
  {id:'c7',type:'cool',name:'Strawberry Mansion Rec',lat:39.9932,lng:-75.1792,o:11,c:19,amen:['ac','spray','rest','pets']},
  {id:'c8',type:'cool',name:'Kensington Overnight Respite Center',lat:39.9962,lng:-75.1238,o:0,c:24,amen:['ac','seat','meal','rest','wc','pets']},
  {id:'c9',type:'cool',name:'Spring Garden Library',lat:39.9625,lng:-75.1650,o:10,c:19,amen:['ac','seat','rest','wc']},
  {id:'c10',type:'cool',name:'Logan Senior Center',lat:40.0205,lng:-75.1470,o:8,c:20,amen:['ac','seat','meal','wc','sen']},
  {id:'c11',type:'cool',name:'Port Richmond Rec Center',lat:39.9840,lng:-75.1120,o:11,c:21,amen:['ac','spray','rest','pets']},
  {id:'c12',type:'cool',name:'East Falls Community Center',lat:40.0095,lng:-75.1850,o:10,c:20,amen:['ac','seat','water','wc']},
  // Water: ok = working, rep = minutes since last neighbor report, by = number of neighbors confirming
  {id:'w1',type:'water',name:'Fountain · 5th & Somerset',lat:39.9952,lng:-75.1395,ok:true,rep:20,by:3},
  {id:'w2',type:'water',name:'Fountain · Norris Square',lat:39.9822,lng:-75.1372,ok:true,rep:45,by:2},
  {id:'w3',type:'water',name:'Bottle filler · Temple Station',lat:39.9810,lng:-75.1500,ok:true,rep:10,by:5},
  {id:'w4',type:'water',name:'Fountain · Hunting Park',lat:40.0122,lng:-75.1430,ok:false,rep:60,by:2},
  {id:'w5',type:'water',name:'Fountain · Allegheny & Kensington',lat:40.0012,lng:-75.1280,ok:true,rep:90,by:1},
  {id:'w6',type:'water',name:'Bottle filler · Broad & Lehigh',lat:39.9940,lng:-75.1555,ok:true,rep:35,by:4},
  {id:'w7',type:'water',name:'Fountain · Fotteral Square',lat:39.9897,lng:-75.1470,ok:true,rep:120,by:1},
  {id:'w8',type:'water',name:'Fountain · 33rd & Diamond',lat:39.9875,lng:-75.1840,ok:true,rep:15,by:2},
  {id:'w9',type:'water',name:'Fountain · Front & Cumberland',lat:39.9878,lng:-75.1300,ok:false,rep:25,by:3},
  {id:'w10',type:'water',name:'Bottle filler · 22nd & Lehigh',lat:39.9963,lng:-75.1675,ok:true,rep:50,by:2},
  {id:'w11',type:'water',name:'Fountain · Kensington & Cambria',lat:40.0060,lng:-75.1190,ok:true,rep:30,by:2},
  {id:'w12',type:'water',name:'Fountain · 8th & Venango',lat:40.0078,lng:-75.1390,ok:true,rep:70,by:1},
  {id:'w13',type:'water',name:'Fountain · Penn Treaty Park',lat:39.9665,lng:-75.1285,ok:true,rep:40,by:2},
  {id:'w14',type:'water',name:'Bottle filler · Broad & Olney',lat:40.0210,lng:-75.1455,ok:true,rep:25,by:3},
  {id:'w15',type:'water',name:'Fountain · 19th & Fairmount',lat:39.9670,lng:-75.1700,ok:false,rep:80,by:1},
  {id:'w16',type:'water',name:'Fountain · Aramingo & Lehigh',lat:39.9800,lng:-75.1150,ok:true,rep:55,by:2},
  // Shade & spray grounds
  {id:'s1',type:'shade',name:'East Fairmount Park',lat:39.9935,lng:-75.1885,amen:['trees','bench'],o:6,c:22},
  {id:'s2',type:'shade',name:'Norris Square Park',lat:39.9826,lng:-75.1360,amen:['trees','bench','spray'],o:7,c:21},
  {id:'s3',type:'shade',name:'Hunting Park',lat:40.0118,lng:-75.1448,amen:['trees','bench'],o:6,c:22},
  {id:'s4',type:'shade',name:'Fotteral Square',lat:39.9888,lng:-75.1527,amen:['trees','bench'],o:6,c:22},
  {id:'s5',type:'shade',name:'Waterloo Playground spray ground',lat:39.9900,lng:-75.1360,amen:['spray','bench'],o:11,c:19},
  {id:'s6',type:'shade',name:'Dendy Rec spray ground',lat:39.9785,lng:-75.1640,amen:['spray','trees'],o:11,c:19},
  {id:'s7',type:'shade',name:'Penn Treaty Park',lat:39.9660,lng:-75.1298,amen:['trees','bench'],o:6,c:22},
  {id:'s8',type:'shade',name:'Fisher Park',lat:40.0175,lng:-75.1330,amen:['trees','bench'],o:6,c:22},
  {id:'s9',type:'shade',name:'Laurel Hill woods',lat:40.0040,lng:-75.1880,amen:['trees'],o:6,c:21},
];

/* ---------- Areas ---------- */
export const DEFAULT_AREA = { center: DEFAULT_CENTER, bbox: BBOX, hot: HOT, cool: COOL, places: PLACES, custom: false };
export const inArea = (p, area = DEFAULT_AREA) => dist(p, area.center) <= RADIUS;
// Share of a circle (radius R) overlapped by another circle whose center is d meters away
function overlapShare(d) {
  const R = RADIUS; if (d >= 2 * R) return 0;
  return (2 * R * R * Math.acos(d / (2 * R)) - (d / 2) * Math.sqrt(4 * R * R - d * d)) / (Math.PI * R * R);
}

// Seeded random numbers, so the same spot always gets the same made-up area
function rng(seed) {
  return () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const TREES = ['Maple','Oak','Cedar','Willow','Linden','Birch','Chestnut','Elm','Hawthorn','Juniper','Magnolia','Poplar',
               'Sycamore','Walnut','Aspen','Hickory','Laurel','Alder','Cypress','Holly','Rowan','Sumac','Larch','Ivy'];
const ROADS = ['St', 'Ave', 'Rd', 'Ln'];
const NUMS = ['2nd','3rd','4th','5th','6th','7th','8th','9th','10th','11th','12th','14th','16th','18th'];
const COOL_KINDS = ['Library','Senior Center','Rec Center','Community Center','Cooling Station','Neighborhood Hub'];
const COOL_AMEN = [['ac','seat','rest','wc'],['ac','seat','meal','wc','sen'],['ac','spray','rest','pets'],['ac','seat','water','wc'],['ac','seat','water','rest']];
const HOURS_T = [[10,18],[8,20],[11,21],[9,19],[12,20],[10,22],[11,19]];

// Builds a made-up 5 × 5 mile area (heat spots + places with fake names) around any point
export function makeArea(center) {
  if (!center) return DEFAULT_AREA;
  const r = rng(Math.round(center.lat * 1e4) * 31 + Math.round(center.lng * 1e4));
  const bbox = bboxFor(center);
  const pick = a => a[Math.floor(r() * a.length)];
  const used = new Set();
  const uname = f => { let n, k = 0; do { n = f(); k++; } while (used.has(n) && k < 30); used.add(n); return n; };
  // Random point inside the circle (uniform), kept a little away from the edge
  const raw = (m = .94) => {
    const a = r() * 2 * Math.PI, k = Math.sqrt(r()) * m;
    return { lat: center.lat + Math.sin(a) * k * HALF.lat, lng: center.lng + Math.cos(a) * k * HALF.lng };
  };
  // Never invent places inside the original North Philadelphia circle: the real sample places are used there
  const pt = (m) => { for (let k = 0; k < 60; k++) { const q = raw(m); if (!inArea(q)) return q; } return null; };
  // Fewer invented places when part of the new circle overlaps the original one
  const share = 1 - overlapShare(dist(center, DEFAULT_CENTER));
  const count = n => Math.round(n * share);

  const places = [];
  for (let i = 0; i < count(12); i++) {
    const at = pt(); if (!at) break;
    const [o, c] = i === 0 ? [0, 24] : pick(HOURS_T);
    const name = uname(() => i === 0 ? `${pick(TREES)} ${pick(ROADS)} Overnight Respite Center`
      : r() < .5 ? `${pick(TREES)} ${pick(ROADS)} ${pick(COOL_KINDS)}` : `${pick(TREES)}view ${pick(COOL_KINDS)}`);
    places.push({ id: 'gc' + i, type: 'cool', name, ...at, o, c, amen: pick(COOL_AMEN) });
  }
  for (let i = 0; i < count(16); i++) {
    const at = pt(); if (!at) break;
    const name = uname(() => `${r() < .7 ? 'Fountain' : 'Bottle filler'} · ${pick(TREES)} & ${pick(NUMS)}`);
    places.push({ id: 'gw' + i, type: 'water', name, ...at, ok: r() > .18, rep: 5 + Math.floor(r() * 115), by: 1 + Math.floor(r() * 4) });
  }
  const shade = [];
  for (let i = 0; i < count(9); i++) {
    const at = pt(); if (!at) break;
    const spray = r() < .3;
    const name = uname(() => spray ? `${pick(TREES)} Playground spray ground` : `${pick(TREES)} ${pick(['Park','Square','Commons','Grove'])}`);
    const p = { id: 'gs' + i, type: 'shade', name, ...at, o: spray ? 11 : 6, c: spray ? 19 : 22, amen: spray ? ['spray','bench'] : ['trees','bench'] };
    places.push(p); shade.push(p);
  }
  // Hot spots: pavement-heavy areas. Cool spots: random green areas + every park.
  const spots = (n, f) => Array.from({ length: count(n) }, () => pt(1)).filter(Boolean).map(f);
  const hot = [...HOT, ...spots(6, q => ({ ...q, r: .007 + r() * .006, a: 3 + r() * 3.5 }))];
  const cool = [...COOL, ...spots(4, q => ({ ...q, r: .005 + r() * .008, a: -(3 + r() * 4) })),
                ...shade.map(p => ({ lat: p.lat, lng: p.lng, r: .0035, a: -3 }))];
  // Keep the original places that fall inside the new area
  const kept = PLACES.filter(p => dist(p, center) <= RADIUS);
  return { center: { ...center }, bbox, hot, cool, places: [...kept, ...places], custom: true };
}

/* ---------- Heat model ---------- */
export function adjAt(lat, lng, area = DEFAULT_AREA) {
  let v = 0;
  for (const s of area.hot.concat(area.cool)) {
    const d2 = (lat - s.lat) ** 2 + ((lng - s.lng) * .77) ** 2;
    v += s.a * Math.exp(-d2 / (s.r * s.r));
  }
  return v + Math.sin(lat * 5200) * Math.cos(lng * 4100) * 1.1;
}
export function feelsAt(i, lat, lng, area = DEFAULT_AREA) {
  const a = adjAt(lat, lng, area);
  const night = HOURS[i] >= 19 || HOURS[i] <= 8; // heat islands stay hot after dark
  return Math.round(FEELS[i] + (a > 0 && night ? a * 1.3 : a));
}
// National Weather Service heat-index bands
export const level = v => v >= 125 ? 'xdanger' : v >= 103 ? 'danger' : v >= 90 ? 'xcaution' : v >= 80 ? 'caution' : 'low';
export const LVLCOL = { low:['#e8f5ee','#1d6b40'], caution:['#fdf6d8','#7a5a00'], xcaution:['#fde9d6','#8f3a0c'], danger:['#fbe1df','#8f1d1d'], xdanger:['#3d1010','#ffffff'] };

// Sequential warm scale (no pure red; luminance drops steadily so it still reads for color-blind users)
const STOPS = [[80,[254,243,199]],[90,[250,206,90]],[100,[245,142,62]],[110,[222,72,60]],[120,[122,30,30]]];
export function heatColor(v) {
  if (v <= STOPS[0][0]) return `rgb(${STOPS[0][1]})`;
  for (let i = 1; i < STOPS.length; i++) {
    if (v <= STOPS[i][0]) {
      const [a, ca] = STOPS[i - 1], [b, cb] = STOPS[i], t = (v - a) / (b - a);
      return `rgb(${ca.map((c, j) => Math.round(c + (cb[j] - c) * t)).join(',')})`;
    }
  }
  return `rgb(${STOPS[STOPS.length - 1][1]})`;
}

// Average "feels like" across every block inside the area's circle
export function areaAverage(i, area = DEFAULT_AREA, n = 24) {
  const B = area.bbox; let sum = 0, k = 0;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const p = { lat: B.s + (r + .5) * (B.n - B.s) / n, lng: B.w + (c + .5) * (B.e - B.w) / n };
    if (dist(p, area.center) > RADIUS) continue;
    sum += feelsAt(i, p.lat, p.lng, area); k++;
  }
  return Math.round(sum / k);
}

/* ---------- Geometry & hours ---------- */
export function dist(a, b) {
  const R = 6371000, rad = x => x * Math.PI / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
const WALK = 70;                                            // m/min: a slower pace for extreme heat
export const mins = d => Math.max(1, Math.round(d * 1.25 / WALK)); // 1.25 = street-grid detour factor
export const is24 = p => p.o === 0 && p.c === 24;
export function isOpen(p, hour) {
  if (p.type === 'water') return p.ok;
  return hour >= p.o && hour < p.c;
}
export const inBBox = ({ lat, lng }, b = BBOX) => lat >= b.s && lat <= b.n && lng >= b.w && lng <= b.e;

/* ---------- Route recommendation ---------- */
export function planRoute(places, you, hi, targetId, area = DEFAULT_AREA) {
  const hour = HOURS[hi];
  const open = places.filter(p => p.type === 'cool' && isOpen(p, hour))
    .map(p => ({ p, d: dist(you, p) })).sort((a, b) => a.d - b.d);
  if (!open.length) return null;
  let pick = targetId ? open.find(x => x.p.id === targetId) : null;
  const fellBack = !!targetId && !pick;
  if (!pick) pick = open[0];
  const { p: dest, d } = pick;
  // A working water stop that adds little detour
  const water = places.filter(p => p.type === 'water' && p.ok)
    .map(w => ({ w, detour: dist(you, w) + dist(w, dest) - d, dw: dist(you, w) }))
    .filter(x => x.detour < 250 && x.dw < d).sort((a, b) => a.detour - b.detour)[0] || null;
  const pts = [you, ...(water ? [water.w] : []), dest];
  let sum = 0, n = 0;
  for (let k = 0; k < pts.length - 1; k++) for (let t = 0; t <= 1.0001; t += .1) {
    sum += adjAt(pts[k].lat + (pts[k + 1].lat - pts[k].lat) * t, pts[k].lng + (pts[k + 1].lng - pts[k].lng) * t, area); n++;
  }
  const ra = sum / n;
  return {
    dest, d, water, pts, fellBack,
    total: mins(water ? water.dw + dist(water.w, dest) : d),
    routeFeel: Math.round(FEELS[hi] + ra),
    exposure: ra > 2.5 ? 'hot' : ra > 0 ? 'mid' : 'cool',
    alts: open.filter(x => x.p.id !== dest.id).slice(0, 2)
  };
}

export const mapsUrl = (from, to, via) =>
  `https://www.google.com/maps/dir/?api=1&origin=${from.lat},${from.lng}&destination=${to.lat},${to.lng}${via ? `&waypoints=${via.lat},${via.lng}` : ''}&travelmode=walking`;
