<script>
  import Icon from './Icon.svelte';
  import { app, t, L, fmtH, isNow, setHour, backToNow } from '../lib/state.svelte.js';
  import { HOURS, FEELS, NOW_I, level, heatColor } from '../lib/data.js';
  let playing = $state(null);
  let strip;
  const v = $derived(FEELS[app.hi]);

  function play() {
    if (playing) { clearInterval(playing); playing = null; return; }
    if (app.hi >= HOURS.length - 1) setHour(0);
    playing = setInterval(() => {
      setHour(app.hi + 1);
      if (app.hi >= HOURS.length - 1) { clearInterval(playing); playing = null; }
    }, 650);
  }
  // Direct manipulation: scrub across the hourly bars with continuous feedback
  let dragging = false;
  function pick(e) {
    const r = strip.getBoundingClientRect();
    setHour(Math.floor(((e.clientX - r.left) / r.width) * HOURS.length));
  }
  function down(e) { dragging = true; strip.setPointerCapture(e.pointerId); pick(e); }
  function move(e) { if (dragging) pick(e); }
  function up() { dragging = false; }
</script>

<div class="timebar">
  <div class="tb-top">
    <button class="play" onclick={play} aria-label={playing ? t('pause') : t('play')}>
      <Icon name={playing ? 'pause' : 'play'} size={18} />
    </button>
    <div class="tb-mid">
      <div class="tb-label">
        <span class="mode-pill" class:future={!isNow()}>{isNow() ? t('now') : t('forecast')}</span>
        {fmtH(HOURS[app.hi])}
      </div>
      <div class="tb-sub">{t('tbHint')}</div>
    </div>
    {#if !isNow()}<button class="ghost small now-btn" onclick={backToNow}>{t('backNow')}</button>{/if}
    <div class="tb-now"><div class="tb-label">{v}°F</div><div class="tb-sub">{t('feelsLike')} · {L().lvl[level(v)]}</div></div>
  </div>

  <div class="strip" bind:this={strip} onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={up} aria-hidden="true">
    {#each FEELS as f, j}
      <span class="bar" class:sel={j === app.hi} class:nowbar={j === NOW_I}
            style="height:{Math.round((f - 75) / (112 - 75) * 100)}%;background:{heatColor(f)}"
            title="{fmtH(HOURS[j])}: {f}°F"></span>
    {/each}
  </div>
  <label for="hour" class="sr-only">{t('hourLbl')}</label>
  <input type="range" id="hour" min="0" max={HOURS.length - 1} step="1" value={app.hi}
         oninput={(e) => setHour(+e.currentTarget.value)}
         aria-valuetext="{fmtH(HOURS[app.hi])}, {t('feelsLike')} {v}°F, {L().lvl[level(v)]}">
  <div class="hours" aria-hidden="true">{#each [6, 9, 12, 15, 18, 21, 23] as h}<span>{fmtH(h)}</span>{/each}</div>
</div>
