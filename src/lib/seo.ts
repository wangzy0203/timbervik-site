import { PRODUCT_SERIES } from '../data/products';

export const ORGANIZATION_REF = { '@id': 'https://www.timbervik.com/#organization' };

export const SITE_CONTACT = {
  brandName: 'TIMBERVIK',
  legalName: 'TIMBERVIK Wood Processing Machinery',
  siteUrl: 'https://www.timbervik.com',
  domainDisplay: 'www.timbervik.com',
  email: 'sales@timbervik.com',
  whatsappDisplay: '+86 175 0399 6333',
  whatsappDigits: '8617503996333',
  whatsappUrl: 'https://wa.me/8617503996333',
  location: 'Xingyang, Zhengzhou, Henan, China',
  hours: 'Mon–Sat 8:00–18:00 (GMT+8)',
  catalogPath: '/downloads/timbervik-catalog-2026-en.pdf',
  catalogLabel: '2026 Catalog (13.7 MB)',
  catalogSize: '13.7 MB',
  foundingYear: '1973',
  defaultOgImage: '/images/cases/tv-bc/tv-bc-case-01-2k.webp',
} as const;

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface ProductSpecProperty {
  description?: string;
  name: string;
  value: string;
}

export interface ProductJsonLdInput {
  name: string;
  sku: string;
  description: string;
  url: string;
  category?: string;
  flagshipModel?: string;
  variants?: { model: string; properties: ProductSpecProperty[] }[];
  images?: string[];
  additionalProperty?: ProductSpecProperty[];
}

export interface ServiceJsonLdInput {
  name: string;
  description: string;
  serviceType: string;
  url: string;
  areaServed?: string | string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

function getNormalizedBase(): string {
  const raw = (import.meta.env.BASE_URL || '/').trim();
  if (!raw || raw === '/') return '';
  return '/' + raw.replace(/^\/+|\/+$/g, '');
}

/**
 * Safely prefixes root-relative internal paths with BASE_PATH (import.meta.env.BASE_URL).
 * Leaves external URLs, mailto:, tel:, data:, and pure hash anchors unchanged.
 */
export function withBase(path: string): string {
  if (!path) return getNormalizedBase() + '/';
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:') ||
    path.startsWith('data:') ||
    path.startsWith('#')
  ) {
    return path;
  }

  const base = getNormalizedBase();
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (!base) return cleanPath;
  if (cleanPath === base || cleanPath.startsWith(`${base}/`)) {
    return cleanPath;
  }
  return `${base}${cleanPath}`;
}

function resolveSiteOrigin(site?: URL | string): string {
  const raw =
    typeof site === 'string'
      ? site
      : site instanceof URL
        ? site.toString()
        : SITE_CONTACT.siteUrl;
  return raw.replace(/\/+$/, '');
}

/**
 * Builds an absolute canonical URL respecting Astro.site and optional BASE_PATH.
 */
export function buildCanonicalUrl(path: string, site?: URL | string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const origin = resolveSiteOrigin(site);
  const prefixed = withBase(path);
  const [pathname, suffix = ''] = prefixed.split(/(?=[?#])/);
  const isFile = /\.[a-z0-9]{2,6}$/i.test(pathname);
  const normalizedPathname =
    pathname === '/' || isFile || pathname.endsWith('/')
      ? pathname
      : `${pathname}/`;
  return `${origin}${normalizedPathname}${suffix}`;
}

/**
 * Resolves an Open Graph / structured data image path into an absolute URL.
 */
export function buildOgImageUrl(imagePath?: string, site?: URL | string): string {
  const target = imagePath || SITE_CONTACT.defaultOgImage;
  if (target.startsWith('http://') || target.startsWith('https://')) {
    return target;
  }
  return `${resolveSiteOrigin(site)}${withBase(target)}`;
}

export function buildOrganizationJsonLd(site?: URL | string): Record<string, unknown> {
  const origin = resolveSiteOrigin(site);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONTACT.legalName,
    ...ORGANIZATION_REF,
    knowsAbout: PRODUCT_SERIES.map(({ name }) => name),
    areaServed: 'Worldwide',
    alternateName: SITE_CONTACT.brandName,
    url: buildCanonicalUrl('/', origin),
    logo: buildOgImageUrl('/images/brand/primary-horizontal-light.svg', origin),
    foundingDate: SITE_CONTACT.foundingYear,
    description:
      'Direct manufacturer of heavy industrial wood chippers, pallet and formwork crushers, dual-shaft shredders, sawdust hammer mills, wood shaving machines, and tractor PTO chippers across two 100,000 m2 campuses.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Xingyang Industrial Zone',
      addressLocality: 'Zhengzhou',
      addressRegion: 'Henan',
      addressCountry: 'CN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: SITE_CONTACT.email,
      telephone: '+86-175-0399-6333',
      availableLanguage: ['English'],
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: BreadcrumbItem[],
  site?: URL | string
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      ...(item.href ? { item: buildCanonicalUrl(item.href, site) } : {}),
    })),
  };
}

export function buildProductJsonLd(
  product: ProductJsonLdInput,
  site?: URL | string
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.sku,
    description: product.description,
    url: buildCanonicalUrl(product.url, site),
    category: product.category || 'Wood Processing Machinery',
    brand: {
      '@type': 'Brand',
      name: SITE_CONTACT.brandName,
    },
    manufacturer: ORGANIZATION_REF,
    mpn: product.flagshipModel,
    model: product.flagshipModel,
    hasVariant: product.variants?.map(({ model, properties }) => ({
      '@type': 'Product',
      name: model,
      sku: model,
      model,
      manufacturer: ORGANIZATION_REF,
      additionalProperty: properties.map(prop => ({ '@type': 'PropertyValue', ...prop })),
    })),
    ...(product.images && product.images.length > 0
      ? { image: product.images.map((img) => buildOgImageUrl(img, site)) }
      : {}),
    ...(product.additionalProperty && product.additionalProperty.length > 0
      ? {
          additionalProperty: product.additionalProperty.map((prop) => ({
            '@type': 'PropertyValue',
            name: prop.name,
            value: prop.value,
          })),
        }
      : {}),
  };
}

export function buildServiceJsonLd(
  service: ServiceJsonLdInput,
  site?: URL | string
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    serviceType: service.serviceType,
    url: buildCanonicalUrl(service.url, site),
    areaServed: service.areaServed || 'Worldwide',
    provider: {
      '@type': 'Organization',
      name: SITE_CONTACT.legalName,
      url: buildCanonicalUrl('/', site),
    },
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export interface ArticleJsonLdInput {
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  keywords: string[];
  articleSection: string;
}

export function buildArticleJsonLd(
  article: ArticleJsonLdInput,
  site?: URL | string
): Record<string, unknown> {
  const canonical = buildCanonicalUrl(article.url, site);
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: article.title,
    description: article.description,
    url: canonical,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    image: [buildOgImageUrl(article.image, site)],
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    articleSection: article.articleSection,
    keywords: article.keywords.join(', '),
    inLanguage: 'en',
    author: { ...ORGANIZATION_REF, name: article.authorName },
    publisher: ORGANIZATION_REF,
  };
}
