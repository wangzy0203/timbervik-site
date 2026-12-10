import manifestData from './asset-manifest.json';
import type { AssetManifestEntry, ImageAsset } from './types';

export type AssetKey = keyof typeof manifestData.assets;

const assetsRecord = manifestData.assets as Record<AssetKey, AssetManifestEntry>;

export const ASSET_MANIFEST = manifestData;

export const ASSET_TOTALS = manifestData.totals;

export const BRAND_ASSETS = {
  logoLight: {
    src: '/images/brand/primary-horizontal-light.svg',
    width: 502,
    height: 160,
    alt: 'TIMBERVIK',
  },
  logoDark: {
    src: '/images/brand/primary-horizontal-dark.svg',
    width: 502,
    height: 160,
    alt: 'TIMBERVIK',
  },
  faviconSvg: {
    src: '/images/brand/icon-app-simplified.svg',
    width: 100,
    height: 100,
    alt: 'TIMBERVIK Icon',
  },
} as const;

export const CATALOG_DOWNLOAD = {
  href: manifestData.catalogPdf.webSrc,
  bytes: manifestData.catalogPdf.bytes,
  sizeLabel: '13.7 MB',
  filename: 'timbervik-catalog-2026-en.pdf',
} as const;

export function getAsset(key: AssetKey, alt: string): ImageAsset {
  const entry = assetsRecord[key];
  if (!entry) {
    throw new Error(`Unknown asset key in asset-manifest.json: ${String(key)}`);
  }
  return {
    src: entry.src,
    width: entry.width,
    height: entry.height,
    bytes: entry.bytes,
    alt,
  };
}

export function getAssetEntry(key: AssetKey): AssetManifestEntry {
  return assetsRecord[key];
}
