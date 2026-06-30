import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cambia questo URL con il dominio reale quando pubblichi il sito.
// Serve per generare la sitemap e i meta tag SEO (canonical, Open Graph).
const SITE_URL = 'https://www.everafter.it';

export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
  image: {
    // sharp è il servizio di default: ottimizza e converte in AVIF/WebP.
    // Limiti generosi per le foto ad alta risoluzione del portfolio.
    service: {
      entrypoint: 'astro/assets/services/sharp',
      config: { limitInputPixels: false },
    },
  },
});
