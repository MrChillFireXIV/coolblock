<script>
  import CondCard from './CondCard.svelte';
  import RouteCard from './RouteCard.svelte';
  import PlaceItem from './PlaceItem.svelte';
  import Icon from './Icon.svelte';
  import { app, t, L, fmtH, hour, findNearest, getRoute } from '../lib/state.svelte.js';
  import { isOpen, dist } from '../lib/data.js';
  const route = $derived(getRoute());
  const cools = $derived(app.places.filter(p => p.type === 'cool'));
  const open = $derived(cools.filter(p => isOpen(p, hour())).sort((a, b) => dist(app.you, a) - dist(app.you, b)));
</script>

<CondCard />

<!-- One primary action, high contrast, full width: the user's main goal -->
<button class="btn-primary" onclick={findNearest}>
  <Icon name="cool" size={22} /><span>{t('findBtn')}</span>
</button>
<p class="hint">{t('findHint')}</p>

{#if app.notice}<div class="card notice" role="status">{app.notice}</div>{/if}

{#if route}
  <RouteCard {route} />
{:else}
  <!-- Shown only until a route exists (reduction: avoid two competing lists) -->
  <div class="card">
    <p class="eyebrow">{t('openNearYou')}</p>
    <p class="count">{L().openCount(open.length, cools.length, fmtH(hour()))}</p>
    <ul class="plist">{#each open.slice(0, 3) as p (p.id)}<PlaceItem {p} />{/each}</ul>
  </div>
{/if}
