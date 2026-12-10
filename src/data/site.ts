import { BRAND_ASSETS, CATALOG_DOWNLOAD, getAsset } from './assets';
import type { FooterColumn, NavLinkItem, SeoMeta } from './types';

export const SITE_CONFIG = {
  siteUrl: 'https://www.timbervik.com',
  brandName: 'TIMBERVIK',
  brandFullName: 'TIMBERVIK Wood Processing Machinery',
  email: 'sales@timbervik.com',
  whatsappDisplay: '+86 175 0399 6333',
  whatsappUrl: 'https://wa.me/8617503996333',
  location: 'Xingyang, Zhengzhou, Henan, China',
  hours: 'Mon–Sat 8:00–18:00 (GMT+8)',
  catalogUrl: CATALOG_DOWNLOAD.href,
  catalogSize: CATALOG_DOWNLOAD.sizeLabel,
  inquiryAction: '/api/inquiry',
  foundedYear: 1973,
  utilityBannerText:
    'TIMBERVIK WOOD PROCESSING MACHINERY · ISO 9001 / 14001 / 45001 · 380V/50Hz & 480V/60Hz',
  copyrightText: '© 2026 TIMBERVIK Wood Processing Machinery. All rights reserved.',
  legalDisclaimer:
    'Reference specifications subject to feedstock & moisture',
  logos: BRAND_ASSETS,
} as const;

export const MAIN_NAV_LINKS: NavLinkItem[] = [
  { label: 'Products', href: '/products/', key: 'products' },
  { label: 'Solutions', href: '/solutions/', key: 'solutions' },
  { label: 'Field Cases', href: '/cases/', key: 'cases' },
  { label: 'Manufacturing', href: '/about/', key: 'about' },
  { label: 'Service', href: '/service/', key: 'service' },
  { label: 'Dealers', href: '/dealers/', key: 'dealers' },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Machinery Series',
    links: [
      { label: 'TV-PS Pallet & Formwork Crushers', href: '/products/tv-ps/' },
      { label: 'TV-DC Industrial Drum Chippers', href: '/products/tv-dc/' },
      { label: 'TV-PC Industrial Disc Chippers', href: '/products/tv-pc/' },
      { label: 'TV-SR Dual-Shaft & Stump Crushers', href: '/products/tv-sr/' },
      {
        label: 'TV-BC / TV-WC / TV-WS / TV-PTO / TV-MC',
        href: '/products/',
      },
      { label: 'Turnkey Line Auxiliaries', href: '/products/auxiliaries/' },
    ],
  },
  {
    heading: 'Applications & Support',
    links: [
      { label: '4 Industry Solutions', href: '/solutions/' },
      { label: '27 Verified Field Cases', href: '/cases/' },
      { label: 'Two Campuses & 4-Stage QC', href: '/about/' },
      { label: '12-Month Warranty & Wear Parts', href: '/service/' },
      { label: '20GP / 40HQ Dealer Wholesale', href: '/dealers/' },
    ],
  },
  {
    heading: 'Direct Export Contact',
    links: [
      { label: 'www.timbervik.com', href: '/' },
      { label: 'sales@timbervik.com', href: 'mailto:sales@timbervik.com' },
      {
        label: 'WhatsApp: +86 175 0399 6333',
        href: 'https://wa.me/8617503996333',
        external: true,
      },
      { label: 'Xingyang, Zhengzhou, Henan, China', href: '/contact/' },
      { label: 'Mon–Sat 8:00–18:00 (GMT+8)', href: '/contact/' },
    ],
  },
];

export const FOOTER_SUMMARY =
  'TIMBERVIK Wood Processing Machinery manufactures full-range wood chippers, pallet crushers, dual-shaft shredders, sawdust mills, and bedding shavers. Facility founded in 1973 in Zhengzhou, Henan, China.';

export const HERO_DATA = {
  eyebrow: 'WOOD PROCESSING & BIOMASS MACHINERY · DIRECT FACTORY',
  title: 'Heavy-Duty Wood Chippers, Shredders & Sawdust Mills.',
  lead: 'Pallet & formwork crushers, drum & disc chippers, mobile brush, sawdust & bedding mills, plus PTO/compact container wholesale—manufactured across two 100,000 m² modern campuses.',
  primaryCta: { label: 'Request Engineering Quote', href: '#rfq' },
  secondaryCta: {
    label: 'Download 2026 Catalog (13.7 MB)',
    href: '/downloads/timbervik-catalog-2026-en.pdf',
  },
  metrics: [
    { value: '9 Series / 42 Models', label: 'Full Timber Line' },
    { value: '0.2–80 t/h', label: 'Rated Throughput' },
    { value: '100,000 m²', label: 'Founded 1973' },
  ],
  image: getAsset(
    'cases/tv-bc/tv-bc-case-01-2k',
    'TIMBERVIK Signal Orange mobile diesel wood chipper discharging wood chips while operator feeds branches'
  ),
  caption:
    'TIMBERVIK FIELD PERFORMANCE · HEAVY CHIPPERS, SHREDDERS & BIOMASS LINES · 380V / 480V / DIESEL / PTO',
} as const;

export const TIER_JUMP_CAPSULES = [
  {
    index: '01',
    id: 'tier-heavy',
    tier: 'heavy-industrial' as const,
    label: 'Heavy Industrial',
    href: '#tier-heavy',
  },
  {
    index: '02',
    id: 'tier-commercial',
    tier: 'commercial-municipal' as const,
    label: 'Commercial & Municipal',
    href: '#tier-commercial',
  },
  {
    index: '03',
    id: 'tier-compact',
    tier: 'compact-farm' as const,
    label: 'Compact Wholesale',
    href: '#tier-compact',
  },
] as const;

export const HOME_SECTIONS = {
  catalog: {
    num: '01 · Partitioned 9-Series Technical Catalog',
    title: 'Heavy Industrial Primary Grid. Commercial & Wholesale Separated.',
    sub: 'Three dedicated equipment tiers separate heavy biomass plant machinery from commercial fleets and dealer container programs. All specifications are configurable for local voltage, moisture, and emission standards.',
    tiers: {
      heavy: {
        title: 'Tier 01 · Heavy Industrial & Biomass Processing (4 Flagship Series)',
        meta: 'TV-PS · TV-DC · TV-PC · TV-SR · Up to 80 t/h · Turnkey Plant Ready',
      },
      commercial: {
        title: 'Tier 02 · Commercial & Municipal Equipment (4 Series)',
        meta: 'TV-BC · TV-WC · TV-WS · TV-PTO · Fleets, Sawmills, Pellets & Bedding',
      },
      compact: {
        title: 'Tier 03 · Compact & Farm Dealer Container Wholesale (20GP / 40HQ)',
        meta: 'TV-MC50 / MC100 / MC100T / MC130 / MCE · Mixed-Container Distributor Program',
      },
    },
  },
  inspection: {
    num: '02 · Mechanical Architecture Inspection',
    title: 'Sub-Assembly Close-Ups Across Core Series',
    sub: 'Inspect real cutting rotors, hydraulic rollers, overband magnets, and quick-swap screen assemblies prior to factory video audit.',
    tabSeriesCodes: ['TV-PS', 'TV-DC', 'TV-BC', 'TV-WC'] as const,
  },
  cases: {
    num: '03 · 27 Verified Field Deployments',
    title: 'Real Material Trials & Operating Sites',
    sub: 'Every unit ships with archived live-material test video; sample-material trials and live WhatsApp/Zoom workshop audits available before order confirmation.',
  },
  manufacturing: {
    num: '04 · Manufacturing Scale & Quality Protocol',
    title: 'Two Modern Campuses. 4-Stage Verifiable Production.',
    sub: 'Direct factory transparency from CNC plate blanking through live timber testing and SGS/BV third-party inspection readiness.',
  },
  warranty: {
    num: '05 · Warranty & Complimentary Spare Parts Policy',
    title: '12-Month Core Warranty + Free First Wear-Parts Kit',
    sub: '24–48h remote video diagnostics, lifetime factory-cost genuine consumables via DHL/FedEx air dispatch, and English manuals + blade-change video guides.',
  },
  rfq: {
    num: '06 · Direct Engineering Quotation',
    title: 'Submit Specification Sheet',
    sub: 'Select any machine series above to pre-fill the specification sheet, or enter your raw material, max diameter, and hourly throughput below for a direct factory quotation and container packing plan.',
  },
} as const;

export const HOME_SEO: SeoMeta = {
  title:
    'TIMBERVIK — Heavy-Duty Wood Chippers, Shredders & Sawdust Mills | Direct Factory',
  description:
    'Direct manufacturer of heavy-duty pallet crushers, industrial drum and disc wood chippers, dual-shaft shredders, mobile brush chippers, sawdust hammer mills, bedding shavers, and PTO/compact wholesale fleets.',
};

export const RFQ_POWER_OPTIONS = [
  'Electric 380V / 50Hz (3-Phase)',
  'Electric 480V / 60Hz (North America)',
  'Electric 220V / 60Hz',
  'Diesel Mobile / Skid (Standard)',
  'Diesel EPA Tier 4 / EU Stage V',
  'Tractor 540 RPM PTO (No Onboard Engine)',
] as const;

export const RFQ_ROLE_OPTIONS = [
  {
    value: 'Industrial Plant / Mill',
    label: 'Biomass Plant / Sawmill / Recycler',
  },
  {
    value: 'Municipal / Forestry Contractor',
    label: 'Municipal / Arborist Contractor',
  },
  {
    value: 'Machinery Dealer / Wholesaler',
    label: 'Machinery Dealer / 20GP-40HQ Wholesaler',
  },
  {
    value: 'Bedding Producer / Farm',
    label: 'Equine / Poultry / Cattle Bedding Producer',
  },
] as const;
