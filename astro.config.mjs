import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

// Publicado en Railway (tools/deploy.sh). Si algún día hay dominio propio, cámbialo aquí y en public/robots.txt.
export default defineConfig({
  site: 'https://johanhdez.up.railway.app',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [react(), sitemap({ i18n: { defaultLocale: 'es', locales: { es: 'es-CO', en: 'en-US' } } })],
  // Three.js (avatar del hero) pesa ~600 kB sin comprimir, pero va en su propio archivo y se carga después.
  vite: { build: { chunkSizeWarningLimit: 700 } },
});
