<script>
  import { ICON } from '../lib/icons.js';
  let { name, size = 18 } = $props();
</script>
<span class="icon" style="width:{size}px;height:{size}px">{@html ICON[name]}</span>
