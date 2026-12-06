<script>
  import Icon from './Icon.svelte';
  import { app, t, L, clearRatings } from '../lib/state.svelte.js';
  import { ABOUT } from '../lib/i18n.js';
  let dlg;
  $effect(() => { if (!dlg) return; if (app.help && !dlg.open) dlg.showModal(); if (!app.help && dlg.open) dlg.close(); });
  const stats = $derived.by(() => {
    const r = app.ratings; if (!r.length) return null;
    const avg = (r.reduce((s, x) => s + x.v, 0) / r.length).toFixed(1);
    const top = Math.round(r.filter(x => x.v >= 4).length / r.length * 100);
    return { n: r.length, avg, top };
  });
  const icons = ['heat', 'cool', 'phone'];
</script>

<dialog bind:this={dlg} aria-labelledby="helpTitle" onclose={() => (app.help = false)}
        onclick={(e) => { if (e.target === dlg) app.help = false; }}>
  <div class="dlg">
    <div class="dlg-head">
      <h2 id="helpTitle">{t('helpT')}</h2>
      <button class="iconbtn" aria-label={t('close')} onclick={() => (app.help = false)}><Icon name="x" /></button>
    </div>
    <p class="muted">{t('helpLead')}</p>
    <ol class="help-steps">
      {#each L().helpSteps as [title, body], i}
        <li><span class="help-ic"><Icon name={icons[i]} size={20} /></span><div><b>{title}</b><p>{body}</p></div></li>
      {/each}
    </ol>

    <h3>{t('shortcutsT')}</h3>
    <dl class="keys">
      {#each L().shortcuts as [k, d]}<div><dt><kbd>{k}</kbd></dt><dd>{d}</dd></div>{/each}
    </dl>

    <h3>{t('whyT')}</h3>
    {@html ABOUT[app.lang]}

    <h3>{t('testT')}</h3>
    {#if stats}
      <p>{t('testSum')(stats.n, stats.avg, stats.top)}</p>
      <button class="ghost small" onclick={clearRatings}>{t('clearRatings')}</button>
    {:else}
      <p class="muted small">{t('testNone')}</p>
    {/if}

    <div class="dlg-foot"><a class="linkbtn" href="./documentation/" style="margin-right:auto;align-self:center">{t('docsLink')}</a><button class="btn-primary slim" onclick={() => (app.help = false)}>{t('close')}</button></div>
  </div>
</dialog>
