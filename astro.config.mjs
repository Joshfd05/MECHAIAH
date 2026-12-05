import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Public origin for canonical URLs, Open Graph, JSON-LD, the sitemap,
// and the contact form redirect. Change this when the studio moves to a custom domain.
const site = 'https://mechaiah.netlify.app';

export default defineConfig({
  site,
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      // 404 and 500 are already omitted by the integration. This also drops
      // any future draft or unpublished route. Project pages with
      // `published: false` are not built, so they never enter the sitemap.
      filter: (page) => {
        const { pathname } = new URL(page);
        return !/\/(404|500|draft|unpublished)\/?$/.test(pathname);
      },
    }),
  ],
});
