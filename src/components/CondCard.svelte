<script>
  import { app, t, L, fmtH, hour, isNow } from '../lib/state.svelte.js';
  import { FEELS, TEMP, feelsAt, areaAverage, level, LVLCOL, heatColor } from '../lib/data.js';
  const v = $derived(FEELS[app.hi]);
  const lv = $derived(level(v));
  const here = $derived(feelsAt(app.hi, app.you.lat, app.you.lng, app.area));
  const lh = $derived(level(here));
  const avg = $derived(areaAverage(app.hi, app.area));
  const la = $derived(level(avg));
  const diff = $derived(here - avg);
  let showWhy = $state(false);
</script>

<div class="card cond-card">
  <div class="cond-top">
    <!-- Mode is always named: "Now" vs "Forecast · 6 PM" -->
    <span class="mode-pill" class:future={!isNow()}>{isNow() ? t('now') : t('forecast')} · {fmtH(hour())}</span>
  </div>
  <div class="cond">
    <div class="big">{v}<sup>°F</sup></div>
    <div>
      <span class="badge" style="background:{LVLCOL[lv][0]};color:{LVLCOL[lv][1]}">{L().lvl[lv]}</span>
      <div class="muted small" style="margin-top:4px">
        {t('feelsLike')} · {t('officialForecast')}
        <button class="info" aria-expanded={showWhy} onclick={() => (showWhy = !showWhy)} aria-label={t('feelsExplain')}>?</button>
      </div>
    </div>
  </div>
  {#if showWhy}<p class="explain">{t('feelsExplain')} {t('airTemp')}: {TEMP[app.hi]}°F.</p>{/if}
  <p class="advice">{L().adv[lv]}</p>
  <div class="here">
    <span>{t('cityAvg')}</span>
    <b style="color:{la === 'xdanger' ? '#7a1e1e' : LVLCOL[la][1]}">
      <span class="swatch" style="background:{heatColor(avg)}"></span>{avg}°F · {L().lvl[la]}
    </b>
  </div>
  <div class="here here-you">
    <span>{t('atYou')}</span>
    <b style="color:{lh === 'xdanger' ? '#7a1e1e' : LVLCOL[lh][1]}">
      <span class="swatch" style="background:{heatColor(here)}"></span>{here}°F · {L().lvl[lh]}{#if diff}&nbsp;({diff > 0 ? '+' : ''}{diff}°){/if}
    </b>
  </div>
</div>
