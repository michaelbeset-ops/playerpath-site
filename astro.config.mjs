// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// De site draait op zijn eigen domein, dus geen basispad meer.
// Het bestand public/CNAME vertelt GitHub Pages welk domein dat is.
const laatstGewijzigd = '2026-12-22';

export default defineConfig({
  site: 'https://playerpath.nl',

  // De sitemap vertelt Google welke pagina's er zijn. De bedankpagina hoort
  // daar niet in: die is alleen zinvol na het versturen van het formulier.
  integrations: [
    sitemap({
      filter: (pagina) => !pagina.includes('/bedankt') && !pagina.includes('/menu-opties') && !pagina.includes('/voor/'),
      // De datum waarop de inhoud echt voor het laatst veranderde. Een datum
      // die bij elke build verspringt negeert Google; pas deze dus alleen aan
      // als je een pagina inhoudelijk wijzigt.
      serialize: (item) => ({ ...item, lastmod: laatstGewijzigd }),
    }),
  ],

  // CSS in de pagina zelf: één verzoek minder voordat de hero kan tekenen.
  build: { inlineStylesheets: 'always' },

  vite: {
    plugins: [tailwindcss()],
  },
});
