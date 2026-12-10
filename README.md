# TIMBERVIK Corporate Website

Official static corporate website for **TIMBERVIK** (`www.timbervik.com`) — industrial wood processing, chipping, shredding, sawdust milling, and biomass preparation machinery.

Built with **Astro 5** (`output: 'static'`, `trailingSlash: 'always'`).

## Local Development

```bash
npm ci
npm run dev
```

Typecheck, build, and preview production output locally:

```bash
npm run check
npm run build
npm run preview
```

## Build Environment Variables

- `SITE_URL`: Canonical site origin (default: `https://www.timbervik.com`).
- `BASE_PATH`: Optional deployment base path (default: `/`). Set to `/timbervik-site` for GitHub Pages subpath hosting.

Examples:

```bash
# Production root-path build
SITE_URL="https://www.timbervik.com" BASE_PATH="/" npm run build

# GitHub Pages subpath build
SITE_URL="https://wangzy0203.github.io" BASE_PATH="/timbervik-site" npm run build
```

## Deployment

### GitHub Pages

Pushing to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

- Without a `CUSTOM_DOMAIN` repository variable, the workflow builds with `BASE_PATH=/timbervik-site` and deploys to GitHub Pages.
- With `CUSTOM_DOMAIN` set (for example `www.timbervik.com`), the workflow builds with `SITE_URL=https://<CUSTOM_DOMAIN>`, `BASE_PATH=/`, writes `dist/CNAME`, and deploys to GitHub Pages.

### Hostinger Static Build (`hostinger-dist`)

Pushing to `main` also triggers [`.github/workflows/hostinger-dist.yml`](.github/workflows/hostinger-dist.yml), which builds the root-path production bundle (`SITE_URL=https://www.timbervik.com`, `BASE_PATH=/`) and publishes `dist/` to the `hostinger-dist` branch.
