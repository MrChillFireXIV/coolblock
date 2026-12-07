<script>
  import PlaceItem from './PlaceItem.svelte';
  import Icon from './Icon.svelte';
  import { app, t, L, fmtH, hour } from '../lib/state.svelte.js';
  import { isOpen, dist } from '../lib/data.js';
  const types = ['cool', 'water', 'shade'];
  let expanded = $state({ cool: false, water: false, shade: false });
  const lists = $derived(Object.fromEntries(types.map(ty => {
    const all = app.places.filter(p => p.type === ty);
    const shown = all.filter(p => !app.openOnly || isOpen(p, hour())).sort((a, b) => dist(app.you, a) - dist(app.you, b));
    return [ty, { all, shown, open: all.filter(p => isOpen(p, hour())).length }];
  })));
</script>

{#if app.openOnly}
  <p class="filter-note" role="status">{L().filterOn(fmtH(hour()))} <button class="linkbtn" onclick={() => (app.openOnly = false)}>{t('showAllPlaces')}</button></p>
{/if}

<!-- Progressive disclosure: nearest 3 per type, the rest on request -->
{#each types as ty}
  {@const g = lists[ty]}
  <section class="group">
    <h2 class="group-h"><span class="ic ic-{ty}"><Icon name={ty} size={16} /></span>{t(ty)}<span class="muted small">{ty === 'water' ? L().workingCount(g.open, g.all.length) : L().openCount(g.open, g.all.length, fmtH(hour()))}</span></h2>
    {#if g.shown.length}
      <ul class="plist">{#each (expanded[ty] ? g.shown : g.shown.slice(0, 3)) as p (p.id)}<PlaceItem {p} />{/each}</ul>
      {#if g.shown.length > 3}
        <button class="linkbtn" aria-expanded={expanded[ty]} onclick={() => (expanded[ty] = !expanded[ty])}>
          {expanded[ty] ? t('showFewer') : L().showAll(g.shown.length)}
        </button>
      {/if}
    {:else}<p class="muted small">{t('noneOpen')}</p>{/if}
  </section>
{/each}
