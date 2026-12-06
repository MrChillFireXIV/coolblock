<script>
  import Icon from './Icon.svelte';
  import { app, t, L, fmtH, hour, focusPlace } from '../lib/state.svelte.js';
  import { dist, mins, isOpen, is24 } from '../lib/data.js';
  let { p } = $props();
  const d = $derived(dist(app.you, p));
  const status = $derived.by(() => {
    const h = hour(), l = L();
    if (p.type === 'water') return p.ok ? ['ok', t('working')] : ['bad', t('broken')];
    if (isOpen(p, h)) return ['ok', is24(p) ? t('h24') : l.openUntil(fmtH(p.c))];
    return h < p.o ? ['warn', l.opensAt(fmtH(p.o))] : ['bad', l.closedAt(fmtH(h))];
  });
</script>

<li>
  <button class="pitem" class:dim={status[0] === 'bad'} onclick={() => focusPlace(p.id)}>
    <span class="ic ic-{p.type}"><Icon name={p.type} size={18} /></span>
    <span class="pmain"><span class="nm">{p.name}</span><span class="meta">{L().minWalk(mins(d))} · {L().km(d)}</span></span>
    <span class="status status-{status[0]}"><span class="dot" aria-hidden="true"></span>{status[1]}</span>
  </button>
</li>
