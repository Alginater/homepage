// @ts-check
import { rename, rmdir } from 'node:fs/promises';
import { defineConfig } from 'astro/config';

/**
 * Astro が /404.html として出力するのはルートの 404 だけで、en/404.astro は en/404/index.html になる。
 * Cloudflare の "404-page" は最も近い階層の 404.html を返すため、en/404.html へ移動する。
 * @type {import('astro').AstroIntegration}
 */
const localized404 = {
  name: 'localized-404',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      await rename(new URL('en/404/index.html', dir), new URL('en/404.html', dir));
      await rmdir(new URL('en/404/', dir));
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://www.alginator.workers.dev',
  integrations: [localized404],
  i18n: {
    defaultLocale: 'ja',
    locales: ['ja', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
