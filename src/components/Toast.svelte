<script>
  import { app, t } from '../lib/state.svelte.js';
  // Undo instead of "Are you sure?" dialogs: reversibility beats confirmation
  function undo() { app.toast?.undo?.(); app.toast = null; }
</script>

<div class="toast-region" role="status" aria-live="polite">
  {#if app.toast}
    {#key app.toast.id}
      <div class="toast">
        <span>{app.toast.msg}</span>
        {#if app.toast.undo}<button class="toast-undo" onclick={undo}>{t('undo')}</button>{/if}
        <button class="toast-x" aria-label={t('close')} onclick={() => (app.toast = null)}>×</button>
      </div>
    {/key}
  {/if}
</div>
