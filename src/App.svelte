<script>
  import Header from './components/Header.svelte';
  import Panel from './components/Panel.svelte';
  import MapView from './components/MapView.svelte';
  import TimeBar from './components/TimeBar.svelte';
  import MapKey from './components/MapKey.svelte';
  import Toast from './components/Toast.svelte';
  import HelpDialog from './components/HelpDialog.svelte';
  import Icon from './components/Icon.svelte';
  import { app, t, fmtH, hour, isNow, setHour, backToNow, findNearest, recenter, resetArea } from './lib/state.svelte.js';
  import { inBBox } from './lib/data.js';
  const outside = $derived(!inBBox(app.you, app.area.bbox));

  $effect(() => { document.documentElement.lang = app.lang; });
  $effect(() => { document.documentElement.classList.toggle('big', app.big); });

  // Keyboard shortcuts: hidden accelerators for frequent actions (flexibility & efficiency).
  // Only active when focus isn't in a control that uses these keys itself.
  function onKey(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = document.activeElement?.tagName;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) || document.activeElement?.closest('.leaflet-container, dialog')) return;
    if (e.key === 'ArrowLeft') { setHour(app.hi - 1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { setHour(app.hi + 1); e.preventDefault(); }
    else if (e.key === 'n' || e.key === 'N') backToNow();
    else if (e.key === 'f' || e.key === 'F') findNearest();
    else if (e.key === '?') app.help = true;
  }
</script>

<svelte:window onkeydown={onKey} />

<Header />

<div class="alert" role="status">
  <span class="alert-ic"><Icon name="warn" /></span>
  <div><strong>{t('alertTitle')}</strong> · {t('alertBody')}</div>
</div>

<main>
  <Panel />
  <section id="mapwrap" aria-label={t('heat')}>
    <MapView />
    <div class="map-chips">
      {#if !isNow()}
        <!-- Mode indicator placed in the locus of attention (top of the map) to prevent mode errors -->
        <div class="mode-banner" role="status">
          <Icon name="clock" size={16} />
          <span>{t('viewingBanner')(fmtH(hour()))}</span>
          <button class="linkbtn" onclick={backToNow}>{t('backNow')}</button>
        </div>
      {/if}
      {#if outside}
        <div class="area-chip warn" role="status">
          <span>{t('outsideArea')}</span>
          <button class="chip-btn" onclick={() => recenter({ ...app.you })}><Icon name="locate" size={14} />{t('centerHere')}</button>
        </div>
      {:else if app.area.custom}
        <div class="area-chip">
          <span>{t('customArea')}</span>
          <button class="linkbtn" onclick={resetArea}>{t('resetArea')}</button>
        </div>
      {/if}
    </div>
    <MapKey />
    <button class="fab-find" onclick={findNearest}><Icon name="cool" size={20} /><span>{t('findBtn')}</span></button>
    <TimeBar />
  </section>
</main>

<Toast />
<HelpDialog />
