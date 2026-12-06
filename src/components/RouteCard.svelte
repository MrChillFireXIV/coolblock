<script>
  import Icon from './Icon.svelte';
  import { app, t, L, fmtH, hour, clearRoute, chooseTarget, focusPlace, rate } from '../lib/state.svelte.js';
  import { is24, mins, mapsUrl } from '../lib/data.js';
  let { route } = $props();
  const r = $derived(route);
</script>

<div class="card result" aria-live="polite">
  <div class="result-head">
    <p class="eyebrow cool-t">{t('goHere')}</p>
    <!-- Clearly marked exit -->
    <button class="linkbtn" onclick={clearRoute}>{t('clearRoute')}</button>
  </div>
  {#if r.fellBack}<p class="notice-inline">{t('fellBack')}</p>{/if}
  <h3><button class="titlelink" onclick={() => focusPlace(r.dest.id)}>{r.dest.name}</button></h3>
  <p class="muted small">{is24(r.dest) ? t('h24') : L().openUntil(fmtH(r.dest.c))}</p>

  <div class="stats">
    <div><b>{r.total} min</b><span>{t('walk')}</span></div>
    <div><b>{r.routeFeel}°F</b><span>{t('routeHeat')}</span></div>
    <div><b>{L().km(r.d)}</b><span>{t('distance')}</span></div>
  </div>
  <p class="exposure exposure-{r.exposure}">{L().exposure[r.exposure]}</p>

  <!-- Steps are written out so nobody has to hold them in working memory (stressful situation) -->
  <ol class="steps">
    {#if r.water}
      <li><span class="n n-water">1</span><span>{@html L().stepWater(r.water.w.name, mins(r.water.dw))}</span></li>
    {/if}
    <li><span class="n n-cool">{r.water ? 2 : 1}</span><span>{@html L().stepGo(r.dest.name, r.total)}</span></li>
    <li><span class="n n-ink">{r.water ? 3 : 2}</span><span>{t('stepIn')}</span></li>
  </ol>

  <a class="btn-secondary" href={mapsUrl(app.you, r.dest, r.water?.w)} target="_blank" rel="noopener">
    {t('directions')} <Icon name="arrow" size={16} />
  </a>

  {#if r.alts.length}
    <!-- A default, but the choice stays with the user -->
    <p class="eyebrow" style="margin-top:14px">{t('otherOptions')}</p>
    <ul class="alts">
      {#each r.alts as a (a.p.id)}
        <li>
          <span class="alt-name">{a.p.name}<span class="muted small">{L().minWalk(mins(a.d))} · {is24(a.p) ? t('h24') : L().openUntil(fmtH(a.p.c))}</span></span>
          <button class="ghost small" onclick={() => chooseTarget(a.p.id)}>{t('goInstead')}</button>
        </li>
      {/each}
    </ul>
  {/if}

  <!-- Self-reported ease rating (Likert 1–5) collected for user testing -->
  <div class="rating">
    {#if app.rated}
      <p class="small ok-t">{t('thanks')}</p>
    {:else}
      <p class="small" id="easeQ">{t('ease')}</p>
      <div class="likert" role="group" aria-labelledby="easeQ">
        {#each L().easeL as lbl, i}<button onclick={() => rate(i + 1)}><b>{i + 1}</b><span>{lbl}</span></button>{/each}
      </div>
    {/if}
  </div>
</div>
