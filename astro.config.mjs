import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFile, writeFile } from 'node:fs/promises';

const production = 'https://www.timbervik.com';
const site = (process.env.SITE_URL?.trim() || production).replace(/\/+$/, '');
const prefix = (process.env.BASE_PATH || '').trim().replace(/^\/+|\/+$/g, '');
const base = prefix ? '/' + prefix : '';
const pages = JSON.parse(await readFile(new URL('./src/data/pages.json', import.meta.url), 'utf8'));
const dates = new Map();
for (const [route, page] of Object.entries(pages)) {
  if (!page.noindex) {
    dates.set(site + base + route, new Date(page.lastmod).toISOString());
  }
}

export default defineConfig({
  site,
  base: base || '/',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: false,
  integrations: [
    sitemap({
      lastmod: new Date([...dates.values()].sort().at(-1)),
      filter: url => dates.has(url),
      serialize: item => ({ ...item, lastmod: dates.get(item.url) }),
    }),
    {
      name: 'timbervik-crawler-files',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          if (site + base === production) return;
          for (const file of ['robots.txt', 'llms.txt', 'llms-full.txt']) {
            const url = new URL(file, dir);
            const text = await readFile(url, 'utf8');
            await writeFile(url, text.replaceAll(production, site + base));
          }
        },
      },
    },
  ],
});
