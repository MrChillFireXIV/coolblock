<script>
  import Icon from './Icon.svelte';
  import { app, t, L, addBuddy, toggleBuddy, removeBuddy, newDay } from '../lib/state.svelte.js';
  import { LISTS } from '../lib/i18n.js';
  let name = $state('');
  const left = $derived(app.buddies.filter(b => !b.done).length);
  const pct = $derived(app.buddies.length ? (app.buddies.length - left) / app.buddies.length * 100 : 0);
  function submit(e) { e.preventDefault(); const v = name.trim(); if (!v) return; addBuddy(v); name = ''; }
</script>

<div class="card sym sym-red">
  <p class="eyebrow red-t">{t('emergency')}</p>
  <h2>{t('strokeT')}</h2>
  <ul>{#each LISTS[app.lang].stroke as s}<li>{s}</li>{/each}</ul>
  <a class="call" href="tel:911"><Icon name="phone" size={18} /> {t('call911')}</a>
  <p class="muted small" style="margin-top:8px">{t('strokeDo')}</p>
</div>

<div class="card sym sym-amber">
  <p class="eyebrow amber-t">{t('actNow')}</p>
  <h2>{t('exhT')}</h2>
  <ul>{#each LISTS[app.lang].exh as s}<li>{s}</li>{/each}</ul>
  <p class="small">{@html t('exhDo')}</p>
</div>

<div class="card">
  <p class="eyebrow">{t('buddyEy')}</p>
  <h2>{t('buddyT')}</h2>
  <p class="muted small">{t('buddyP')}</p>
  <!-- Emphasize what's left to do (distance to goal motivates) -->
  <p class="left-to-check" class:done={!left}>{L().leftToCheck(left)}</p>
  <div class="progress" aria-hidden="true"><span style="width:{pct}%"></span></div>
  {#if app.buddies.length}
    <ul class="buddies">
      {#each app.buddies as b, i (b)}
        <li class="buddy">
          <label><input type="checkbox" checked={b.done} onchange={() => toggleBuddy(i)}> <span class:checked={b.done}>{b.name}</span></label>
          <!-- Removal is undoable (toast) and the target is separated from the checkbox to avoid slips -->
          <button class="iconbtn remove" aria-label={L().removeName(b.name)} onclick={() => removeBuddy(i)}><Icon name="x" size={16} /></button>
        </li>
      {/each}
    </ul>
  {:else}<p class="muted">{t('noBuddies')}</p>{/if}
  <form class="addrow" onsubmit={submit}>
    <label for="bname" class="sr-only">{t('addName')}</label>
    <input id="bname" bind:value={name} autocomplete="off" placeholder={t('addPh')}>
    <!-- Constraint: can't add an empty name, so no error message is ever needed -->
    <button class="ghost" type="submit" disabled={!name.trim()}>{t('add')}</button>
  </form>
  <button class="linkbtn" style="margin-top:10px" onclick={newDay}>{t('newDay')}</button>
</div>

<div class="card">
  <p class="eyebrow">{t('tipsEy')}</p>
  <ul class="tips">{#each LISTS[app.lang].tips as s}<li>{s}</li>{/each}</ul>
</div>
