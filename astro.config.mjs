import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://finmayor.cl',
  output: 'static',
  prefetch: true,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: ['dccf-2800-300-91b1-7530-fe2a-1e68-981e-3ecc.ngrok-free.app'],
    },
  },
});