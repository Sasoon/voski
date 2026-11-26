// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://voskimusicstudio.com.au',
  trailingSlash: 'ignore',

  // Astro 7 defaults to 'jsx', which drops line breaks between text and tags
  // ("follow us on<a>"). `true` minifies but keeps HTML whitespace rules.
  compressHTML: true,

  // Fetch the next page before the visitor clicks, so client-side navigation feels instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },

  // Self-hosted, subset web fonts with size-matched fallbacks (no layout shift on load).
  fonts: [
    {
      name: 'Jost',
      cssVariable: '--font-jost',
      provider: fontProviders.fontsource(),
      weights: ['300 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Avenir Next', 'system-ui', 'sans-serif'],
    },
    {
      name: 'Newsreader',
      cssVariable: '--font-newsreader',
      provider: fontProviders.fontsource(),
      weights: ['300 700'],
      styles: ['normal', 'italic'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
  ],

  integrations: [sitemap({ filter: (page) => !/\/(thanks|404)\/?$/.test(page) })],

  vite: {
    plugins: [tailwindcss()],
  },
});
