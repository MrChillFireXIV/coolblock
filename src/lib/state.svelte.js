import { NOW_I, HOURS, DEFAULT_YOU, DEFAULT_AREA, BBOX, inBBox, planRoute, makeArea } from './data.js';
import { STR } from './i18n.js';

const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } }
};

export const app = $state({
  lang: store.get('cb-lang', 'en'),
  big: store.get('cb-big', false),
  hi: NOW_I,                       // selected hour index (0 = 6 AM)
  show: { heat: true, cool: true, water: true, shade: true },
  openOnly: false,
  you: { ...DEFAULT_YOU },
  youMoved: store.get('cb-moved', false),
  area: DEFAULT_AREA,
  places: DEFAULT_AREA.places.map(p => ({ ...p })),
  routeOn: false,
  routeTarget: null,             // null = nearest open; or a chosen cooling center id
  flyToken: 0,                   // bump to ask the map to fit the route
  focus: null,                   // {id, n}: ask the map to open a place
  rated: false,
  ratings: store.get('cb-ratings', []),
  buddies: store.get('cb-buddies', [
    { name: 'Ms. Rivera (3rd floor)', done: false },
    { name: 'Mr. Johnson next door', done: true },
    { name: 'Grandma Lupe', done: false }
  ]),
  tab: 'now',
  help: false,
  toast: null,                   // {msg, undo?, id}
  locating: false,
  notice: null                   // plain-language message in the panel
});

/* translation helper: reading app.lang keeps templates reactive */
export const t = k => STR[app.lang][k];
export const L = () => STR[app.lang];

export function fmtH(h) {
  h = ((h % 24) + 24) % 24; const x = h % 12 || 12;
  return app.lang === 'es' ? `${x} ${h < 12 ? 'a. m.' : 'p. m.'}` : `${x} ${h < 12 ? 'AM' : 'PM'}`;
}
export const hour = () => HOURS[app.hi];
export const isNow = () => app.hi === NOW_I;

const route = $derived(app.routeOn ? planRoute(app.places, app.you, app.hi, app.routeTarget, app.area) : null);
export const getRoute = () => route;

/* ---------- actions ---------- */
export function setHour(i) { app.hi = Math.max(0, Math.min(HOURS.length - 1, i)); }
export function backToNow() { app.hi = NOW_I; }
export function findNearest() {
  app.routeOn = true; app.routeTarget = null; app.rated = false; app.notice = null; app.tab = 'now'; app.flyToken++;
}
export function chooseTarget(id) { app.routeTarget = id; app.flyToken++; }
// Rebuild the 5 × 5 mile area around a point (made-up places), or go back to North Philadelphia
export function recenter(center) {
  const a = makeArea(center && inBBox(center, BBOX) ? null : center);
  app.area = a;
  app.places = a.places.map(p => ({ ...p }));
  app.routeOn = false; app.routeTarget = null; app.notice = null; app.areaToken = (app.areaToken || 0) + 1;
}
export function resetArea() { app.you = { ...DEFAULT_YOU }; recenter(null); }
export function clearRoute() { app.routeOn = false; app.routeTarget = null; }
export function focusPlace(id) { app.focus = { id, n: (app.focus?.n || 0) + 1 }; }
export function moveYou(ll, byDrag = true) {
  app.you = { lat: ll.lat, lng: ll.lng };
  if (byDrag && !app.youMoved) { app.youMoved = true; store.set('cb-moved', true); }
}

let toastTimer;
export function toast(msg, undo) {
  clearTimeout(toastTimer);
  app.toast = { msg, undo, id: Date.now() };
  toastTimer = setTimeout(() => (app.toast = null), undo ? 7000 : 4000);
}

export function toggleReport(id) {
  const p = app.places.find(x => x.id === id);
  const prev = { ok: p.ok, rep: p.rep, by: p.by };
  p.ok = !p.ok; p.rep = 0; p.by = 1; p.mine = true;
  const L_ = L();
  toast(p.ok ? L_.toastFixed(p.name) : L_.toastBroken(p.name), () => { Object.assign(p, prev); p.mine = false; });
}

const saveBuddies = () => store.set('cb-buddies', app.buddies);
export function addBuddy(name) { app.buddies.push({ name, done: false }); saveBuddies(); toast(L().toastAdded(name)); }
export function toggleBuddy(i) { app.buddies[i].done = !app.buddies[i].done; saveBuddies(); }
export function removeBuddy(i) {
  const [b] = app.buddies.splice(i, 1); saveBuddies();
  toast(L().toastRemoved(b.name), () => { app.buddies.splice(i, 0, b); saveBuddies(); });
}
export function newDay() {
  const before = app.buddies.map(b => b.done);
  app.buddies.forEach(b => (b.done = false)); saveBuddies();
  toast(L().toastReset, () => { app.buddies.forEach((b, i) => (b.done = before[i])); saveBuddies(); });
}

export function rate(v) { app.ratings.push({ v, at: Date.now() }); store.set('cb-ratings', app.ratings); app.rated = true; }
export function clearRatings() { app.ratings = []; store.set('cb-ratings', []); }

export function setLang(l) { app.lang = l; store.set('cb-lang', l); document.documentElement.lang = l; }
export function setBig(b) { app.big = b; store.set('cb-big', b); }
