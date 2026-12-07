<script>
  import L from 'leaflet';
  import { onMount, untrack } from 'svelte';
  import Icon from './Icon.svelte';
  import { ICON } from '../lib/icons.js';
  import { app, t, L as Lang, fmtH, hour, getRoute, moveYou, toggleReport } from '../lib/state.svelte.js';
  import { ROWS, COLS, feelsAt, heatColor, isOpen, is24, dist, mins, inBBox, mapsUrl } from '../lib/data.js';

  let el;
  let ready = $state(false);
  let map, heatLayer, groups, youMarker, routeLayer, cells = [], markers = {};
  const route = $derived(getRoute());
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function pinIcon(p, h, bestId) {
    const off = !isOpen(p, h);
    const size = p.type === 'water' ? 26 : 34;
    return L.divIcon({
      className: '',
      html: `<div class="pin pin-${p.type}${off ? ' off' : ''}${bestId === p.id ? ' best' : ''}">${ICON[p.type]}${off ? '<span class="pin-x" aria-hidden="true">×</span>' : ''}</div>`,
      iconSize: [size, size], iconAnchor: p.type === 'cool' ? [17, 34] : [size / 2, size / 2], popupAnchor: [0, p.type === 'cool' ? -30 : -14]
    });
  }

  function popupHTML(p) {
    const h = hour(), l = Lang(), d = dist(app.you, p);
    let status;
    if (p.type === 'water') {
      const who = p.mine ? t('justNow') : l.repAgo(p.rep, p.by);
      status = `<span class="status status-${p.ok ? 'ok' : 'bad'}"><span class="dot"></span>${p.ok ? t('working') : t('broken')}</span> <span class="muted">· ${who}</span>`;
    } else {
      const open = isOpen(p, h);
      const hrs = is24(p) ? t('h24') : l.hoursRange(fmtH(p.o), fmtH(p.c));
      status = `<span class="status status-${open ? 'ok' : 'bad'}"><span class="dot"></span>${open ? l.openUntil(fmtH(p.c)) : l.closedAt(fmtH(h))}</span><div class="muted">${hrs}</div>`;
    }
    const amen = p.amen ? `<div class="amen">${p.amen.map(a => `<span>${l.amen[a]}</span>`).join('')}</div>` : '';
    // Report is styled as a quiet text link, apart from the main "Directions" button (prevents description slips)
    const rep = p.type === 'water' ? `<button class="linkbtn pop-report" data-report="${p.id}">${p.ok ? t('report') : t('reportFixed')}</button>` : '';
    return `<div class="pop"><h4>${esc(p.name)}</h4><div>${status}</div><div class="muted">${l.minWalk(mins(d))} · ${l.km(d)}</div>${amen}
      <a class="btn-secondary pop-go" href="${mapsUrl(app.you, p)}" target="_blank" rel="noopener">${t('directions')} ↗</a>${rep}</div>`;
  }

  // Heat grid + place markers for the current 5 × 5 mile area
  function build() {
    const B = untrack(() => app.area.bbox), places = untrack(() => app.places);
    heatLayer.clearLayers(); cells = [];
    for (const g of Object.values(groups)) g.clearLayers();
    markers = {};
    const renderer = L.canvas({ padding: .5 });
    const dLat = (B.n - B.s) / ROWS, dLng = (B.e - B.w) / COLS;
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const s = B.s + r * dLat, w = B.w + c * dLng;
      const rect = L.rectangle([[s, w], [s + dLat, w + dLng]], { renderer, stroke: false, fillOpacity: .42, interactive: false });
      rect._c = { lat: s + dLat / 2, lng: w + dLng / 2 }; cells.push(rect); heatLayer.addLayer(rect);
    }
    for (const p of places) {
      const m = L.marker([p.lat, p.lng], { icon: pinIcon(p, untrack(hour), null), title: p.name, keyboard: true, riseOnHover: true });
      m.bindPopup(() => popupHTML(app.places.find(x => x.id === p.id)), { maxWidth: 280 });
      markers[p.id] = m; groups[p.type].addLayer(m);
    }
  }

  onMount(() => {
    map = L.map(el, { zoomControl: false, preferCanvas: true, minZoom: 12, maxZoom: 18, zoomSnap: .5 });
    if (window.innerWidth <= 860) map.setView([app.you.lat, app.you.lng], 14.5);   // phones: start close to "you"
    else { const b = app.area.bbox; map.fitBounds([[b.s, b.w], [b.n, b.e]], { paddingBottomRight: [0, 140] }); }
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors', maxZoom: 19
    }).addTo(map);

    heatLayer = L.layerGroup().addTo(map);
    groups = { cool: L.layerGroup().addTo(map), water: L.layerGroup().addTo(map), shade: L.layerGroup().addTo(map) };
    build();
    map.on('popupopen', e => {
      const b = e.popup.getElement().querySelector('[data-report]');
      if (b) b.addEventListener('click', () => { toggleReport(b.dataset.report); map.closePopup(); });
    });

    routeLayer = L.layerGroup().addTo(map);
    youMarker = L.marker([app.you.lat, app.you.lng], {
      draggable: true, autoPan: true, zIndexOffset: 1000, keyboard: true, title: 'You',
      icon: L.divIcon({ className: '', html: '<div class="you"></div>', iconSize: [24, 24], iconAnchor: [12, 12] })
    }).addTo(map);
    youMarker.on('dragend', () => moveYou(youMarker.getLatLng()));

    // Keep the zoom/locate stack just above the time bar, whatever its height
    const tb = document.querySelector('.timebar');
    const wrap = document.getElementById('mapwrap');
    const ro = new ResizeObserver(() => { wrap.style.setProperty('--tb-h', tb.offsetHeight + 'px'); map.invalidateSize(); });
    ro.observe(tb); ro.observe(el);
    ready = true;
    return () => { ro.disconnect(); map.remove(); };
  });

  // Recenter: rebuild everything for the new area and fly there
  $effect(() => {
    const tok = app.areaToken; if (!ready || !tok) return;
    untrack(() => {
      map.closePopup(); build();
      const b = app.area.bbox;
      map.flyToBounds([[b.s, b.w], [b.n, b.e]], { paddingBottomRight: [0, document.querySelector('.timebar').offsetHeight + 20], duration: .8 });
    });
  });
  // Heat overlay follows the selected hour (immediate feedback)
  $effect(() => {
    const i = app.hi, area = app.area; void app.areaToken; if (!ready) return;
    for (const r of cells) r.setStyle({ fillColor: heatColor(feelsAt(i, r._c.lat, r._c.lng, area)) });
  });
  // Pins: open/closed at the selected hour, working/broken, highlighted destination
  $effect(() => {
    const h = hour(), best = route?.dest.id ?? null, only = app.openOnly; if (!ready) return;
    for (const p of app.places) {
      void p.ok; void app.areaToken; const m = markers[p.id]; if (!m) continue;
      m.setIcon(pinIcon(p, h, best));
      const show = !only || isOpen(p, h) || p.id === best;
      if (show && !groups[p.type].hasLayer(m)) groups[p.type].addLayer(m);
      if (!show && groups[p.type].hasLayer(m)) groups[p.type].removeLayer(m);
    }
  });
  // Layer visibility
  $effect(() => {
    if (!ready) return;
    for (const k of ['cool', 'water', 'shade']) app.show[k] ? groups[k].addTo(map) : groups[k].remove();
    app.show.heat ? heatLayer.addTo(map) : heatLayer.remove();
  });
  // "You" marker: signifier label until it has been dragged once
  $effect(() => {
    const { lat, lng } = app.you, moved = app.youMoved, label = t('youTag'); if (!ready) return;
    youMarker.setLatLng([lat, lng]);
    youMarker.unbindTooltip();
    youMarker.bindTooltip(label, { direction: 'right', offset: [12, 0], permanent: !moved, className: 'you-tag' });
  });
  // Route line
  $effect(() => {
    const r = route; if (!ready) return;
    routeLayer.clearLayers();
    if (!r) return;
    const ll = r.pts.map(p => [p.lat, p.lng]);
    L.polyline(ll, { color: '#0b3d45', weight: 9, opacity: .18 }).addTo(routeLayer);
    L.polyline(ll, { color: '#0e7490', weight: 4.5, dashArray: '2 9', lineCap: 'round' }).addTo(routeLayer);
  });
  // Fit the route when the user asks for one
  $effect(() => {
    const tok = app.flyToken; if (!ready || !tok) return;
    // untrack: only a new "Find" request should move the map, not later data changes
    const r = untrack(() => getRoute()); if (!r) return;
    const tb = document.querySelector('.timebar');
    map.flyToBounds(L.latLngBounds(r.pts.map(p => [p.lat, p.lng])).pad(.35), { paddingBottomRight: [0, tb.offsetHeight + 20], duration: .8, maxZoom: 16 });
    if (window.innerWidth <= 860) el.scrollIntoView({ behavior: 'smooth' });
  });
  // Open a place from a list
  $effect(() => {
    const f = app.focus; if (!ready || !f) return;
    untrack(() => {
      const p = app.places.find(x => x.id === f.id);
      if (!app.show[p.type]) app.show[p.type] = true;
      map.flyTo([p.lat, p.lng], 16, { duration: .6 });
      setTimeout(() => markers[p.id].openPopup(), 650);
      if (window.innerWidth <= 860) el.scrollIntoView({ behavior: 'smooth' });
    });
  });
  // Re-render an open popup when language or hour changes
  $effect(() => { void app.lang; void app.hi; if (ready) map.closePopup(); });

  function locate() {
    if (!navigator.geolocation) { app.notice = t('locFail'); return; }
    app.locating = true; app.notice = null;
    navigator.geolocation.getCurrentPosition(pos => {
      app.locating = false;
      const ll = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      moveYou(ll, false); map.flyTo([ll.lat, ll.lng], 15);
      if (!inBBox(ll, app.area.bbox)) { app.notice = t('locOut'); app.tab = 'now'; }
    }, () => { app.locating = false; app.notice = t('locFail'); app.tab = 'now'; }, { timeout: 8000 });
  }
</script>

<div bind:this={el} id="map" role="application" aria-label={t('heat')}></div>

<div class="tools">
  <div class="zoom">
    <button onclick={() => map.zoomIn()} aria-label={t('zoomIn')}>+</button>
    <button onclick={() => map.zoomOut()} aria-label={t('zoomOut')}>−</button>
  </div>
  <button class="locate" onclick={locate} disabled={app.locating} aria-busy={app.locating}>
    <Icon name="locate" size={16} /><span class="lbl">{app.locating ? t('locating') : t('useLoc')}</span>
  </button>
</div>
