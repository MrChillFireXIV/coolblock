<script>
  import Icon from './Icon.svelte';
  import { app, t, setLang, setBig } from '../lib/state.svelte.js';
</script>

<header class="topbar">
  <div class="brand">
    <span class="logo"><Icon name="sun" size={20} /></span>
    <span>CoolBlock<small>{t('tagline')}</small></span>
  </div>
  <!-- Every header control has a visible text label: icons alone are guessed right far less often -->
  <nav class="hdr-actions">
    <button class="hbtn" onclick={() => (app.help = true)} aria-haspopup="dialog">
      <Icon name="help" size={16} /><span>{t('help')}</span>
    </button>
    <button class="hbtn" onclick={() => setLang(app.lang === 'en' ? 'es' : 'en')} aria-label={t('otherLangLabel')} lang={app.lang === 'en' ? 'es' : 'en'}>
      <Icon name="globe" size={16} /><span class="lbl-long">{t('otherLang')}</span><span class="lbl-short">{app.lang === 'en' ? 'ES' : 'EN'}</span>
    </button>
    <button class="hbtn" aria-pressed={app.big} onclick={() => setBig(!app.big)}>
      <Icon name="text" size={16} /><span class="lbl-long">{app.big ? t('textNormal') : t('textBig')}</span><span class="lbl-short">{app.big ? 'A−' : 'A+'}</span>
    </button>
  </nav>
</header>
