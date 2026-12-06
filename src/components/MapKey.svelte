<script>
  import Icon from './Icon.svelte';
  import { app, t } from '../lib/state.svelte.js';
  // One panel does double duty: legend AND layer toggles. Each row shows the same symbol as the pins.
  let open = $state(typeof window !== 'undefined' ? window.innerWidth > 860 : true);
  const rows = ['cool', 'water', 'shade'];
</script>

<div class="mapkey" class:collapsed={!open}>
  <button class="key-toggle" aria-expanded={open} onclick={() => (open = !open)}>
    <Icon name="layers" size={16} /><span>{open ? t('hideKey') : t('mapKey')}</span>
  </button>
  {#if open}
    <div class="key-body">
      <button class="key-row" aria-pressed={app.show.heat} onclick={() => (app.show.heat = !app.show.heat)}>
        <span class="chk" aria-hidden="true">{app.show.heat ? '✓' : ''}</span>
        <span class="key-heat">
          <span class="key-label">{t('heat')} · {t('feelsLike')} °F</span>
          <span class="grad"></span>
          <span class="ticks"><span>80</span><span>90</span><span>100</span><span>110</span><span>120</span></span>
        </span>
      </button>
      {#each rows as k}
        <button class="key-row" aria-pressed={app.show[k]} onclick={() => (app.show[k] = !app.show[k])}>
          <span class="chk" aria-hidden="true">{app.show[k] ? '✓' : ''}</span>
          <span class="mini-pin pin-{k}"><Icon name={k} size={12} /></span>
          <span class="key-label">{t(k)}</span>
        </button>
      {/each}
    </div>
  {/if}
</div>
