import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// Built into /docs so GitHub Pages can serve it straight from the main branch.
export default defineConfig({
  plugins: [svelte()],
  base: './',
  build: { outDir: 'docs', emptyOutDir: true }
});
