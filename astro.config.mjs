import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const rawBase = process.env.ASTRO_BASE || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export default defineConfig({
  site: 'https://tomermayost.github.io',
  base,
  output: 'static',
  // The site used to have separate freelance/employers pages; keep old links working.
  // Astro does not prefix redirect targets with `base`, so do it here.
  redirects: {
    '/he/freelance': `${base}he/`,
    '/he/employers': `${base}he/`,
    '/en/freelance': `${base}en/`,
    '/en/employers': `${base}en/`,
  },
  vite: {
    plugins: [tailwindcss()],
    // Ship page scripts as cached files instead of inlining them: it keeps the landing HTML
    // inside the first TCP round trip (about 14KB compressed), which matters on slow mobile networks.
    build: { assetsInlineLimit: 0 },
  },
});
