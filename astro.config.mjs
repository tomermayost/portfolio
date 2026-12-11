import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const base = process.env.ASTRO_BASE || '/';

export default defineConfig({
  site: 'https://tomermayost.github.io',
  base,
  output: 'static',
  // The site used to have separate freelance/employers pages; keep old links working.
  redirects: {
    '/he/freelance': '/he',
    '/he/employers': '/he',
    '/en/freelance': '/en',
    '/en/employers': '/en',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
