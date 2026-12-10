import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rawBase = (process.env.BASE_PATH || '').trim();
const normalizedBase =
  !rawBase || rawBase === '/'
    ? undefined
    : '/' + rawBase.replace(/^\/+|\/+$/g, '');

const siteUrl = (process.env.SITE_URL || 'https://www.timbervik.com')
  .trim()
  .replace(/\/+$/, '');

const KNOWN_PREFIXES =
  'images|downloads|products|solutions|cases|about|service|dealers|contact|privacy|terms|thank-you|api|sitemap-index\\.xml';

async function walkFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walkFiles(full)));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

function rewriteSubpath(content, ext, base) {
  const escBase = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let out = content;

  if (ext === '.html') {
    out = out.replace(
      /(\bhref=)(["'])\/((?:#[^"']*)?)\2/g,
      (_, attr, q, hash) => `${attr}${q}${base}/${hash}${q}`
    );

    const attrRe = new RegExp(
      `(\\b(?:href|src|action|poster|data-[a-z0-9-]+)=)(["'])\\/(?!${escBase.slice(1)}(?:\\/|["']))((?:${KNOWN_PREFIXES})(?:[\\/#?][^"']*)?)\\2`,
      'gi'
    );
    out = out.replace(attrRe, (_, attr, q, rest) => `${attr}${q}${base}/${rest}${q}`);
  }

  if (ext === '.html' || ext === '.css') {
    const cssUrlRe = new RegExp(
      `(url\\(\\s*)(["']?)\\/(?!${escBase.slice(1)}\\/)((?:images)\\/[^)"'\\s]+)(\\2\\s*\\))`,
      'gi'
    );
    out = out.replace(cssUrlRe, (_, pre, q, rest, suf) => `${pre}${q}${base}/${rest}${suf}`);
  }

  if (ext === '.html' || ext === '.js') {
    const jsStrRe = new RegExp(
      `(["'\`])\\/(?!${escBase.slice(1)}(?:\\/|["'\`]))((?:${KNOWN_PREFIXES})(?:[\\/#?]|(?=["'\`])))`,
      'g'
    );
    out = out.replace(jsStrRe, (_, q, rest) => `${q}${base}/${rest}`);
  }

  return out;
}

function subpathBaseIntegration(base) {
  return {
    name: 'timbervik-subpath-base',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (!base || base === '/') return;
        const distDir = fileURLToPath(dir);
        const files = await walkFiles(distDir);
        for (const file of files) {
          const ext = path.extname(file).toLowerCase();
          if (ext !== '.html' && ext !== '.css' && ext !== '.js') continue;
          const orig = await fs.readFile(file, 'utf8');
          const next = rewriteSubpath(orig, ext, base);
          if (next !== orig) {
            await fs.writeFile(file, next, 'utf8');
          }
        }
      },
    },
  };
}

export default defineConfig({
  site: siteUrl,
  ...(normalizedBase ? { base: normalizedBase } : {}),
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/thank-you') && !page.includes('/404'),
    }),
    ...(normalizedBase ? [subpathBaseIntegration(normalizedBase)] : []),
  ],
  build: {
    assets: '_assets',
  },
});
