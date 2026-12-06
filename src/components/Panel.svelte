<script>
  import CoolDownTab from './CoolDownTab.svelte';
  import PlacesTab from './PlacesTab.svelte';
  import SafeTab from './SafeTab.svelte';
  import { app, t } from '../lib/state.svelte.js';
  const tabs = ['now', 'places', 'safe'];
  const label = { now: 'tabNow', places: 'tabPlaces', safe: 'tabSafe' };
  let btns = {};
  function key(e, i) {
    let j = null;
    if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
    if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
    if (j !== null) { app.tab = tabs[j]; btns[tabs[j]].focus(); e.preventDefault(); e.stopPropagation(); }
  }
</script>

<section id="panel" aria-label="CoolBlock">
  <div class="tabs" role="tablist">
    {#each tabs as id, i}
      <button bind:this={btns[id]} class="tab" role="tab" id="t-{id}" aria-controls="p-{id}"
              aria-selected={app.tab === id} tabindex={app.tab === id ? 0 : -1}
              onclick={() => (app.tab = id)} onkeydown={(e) => key(e, i)}>{t(label[id])}</button>
    {/each}
  </div>
  <div class="tabpanel" id="p-{app.tab}" role="tabpanel" aria-labelledby="t-{app.tab}">
    {#if app.tab === 'now'}<CoolDownTab />{:else if app.tab === 'places'}<PlacesTab />{:else}<SafeTab />{/if}
  </div>
</section>
