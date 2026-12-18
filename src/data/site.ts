import { BRAND_ASSETS, CATALOG_DOWNLOAD, getAsset } from './assets';
import type { GeoContent, FooterColumn, NavLinkItem, SeoMeta } from './types';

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
    'TIMBERVIK | Industrial Wood Chippers, Crushers & Mills',
  description:
    'Direct factory for TV-PS/SR crushers, TV-DC/PC chippers, TV-WC/WS mills, and TV-BC/PTO/MC units (0.2-80 t/h, 380V/480V). Request a factory quote.',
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

export const HOME_GEO: GeoContent = {
  "geoSummary": "TIMBERVIK manufactures industrial, commercial, and compact wood processing machinery across two 100,000 m² campuses in Zhengzhou, China (facility founded in 1973, ISO 9001/14001/45001). Nine dedicated series span 0.2-80 t/h, pairing 380V/480V electric drives and emission-free TV-PTO chippers for Tier 1 markets with heavy diesel fleets for Tier 2/3 operations.",
  "faqs": [
    {
      "question": "How should buyers in Europe, North America, and Australia navigate EU Stage V and US EPA Tier 4 diesel emission rules?",
      "answer": "Standard export diesel engines built for Tier 2/3 regions do not carry EU Stage V or US EPA Tier 4 Final certification and cannot clear customs in regulated markets. Buyers in the EU, UK, US, Canada, and Australia either deploy engine-free 540 RPM TV-PTO tractor chippers (18–110 HP, zero non-road engine filings), select stationary 3-phase electric builds (380V/50Hz or 480V/60Hz), stock EPA/Euro V compliant TV-MC compact shredders, or explicitly specify certified EPA Tier 4 / EU Stage V engine options on TV-BC mobile models during quotation."
    },
    {
      "question": "Can TIMBERVIK customize electrical motors and control cabinets for local industrial power grids?",
      "answer": "Yes. All stationary electric TIMBERVIK machines and turnkey auxiliary lines—covering TV-PS, TV-DC, TV-PC, TV-DS, TV-WC, and TV-WS—are built to order with 380V/50Hz, 480V/60Hz (North America), or 220V/60Hz 3-phase motors and VFD/PLC control cabinets. Compact TV-MCE garden shredders also support 220V single-phase or 380V 3-phase power."
    },
    {
      "question": "What warranty and complimentary spare parts are included with every TIMBERVIK machine?",
      "answer": "Every machine carries a 12-month warranty from delivery on non-wear core structural components—including the main frame, rotor housing, main shaft, and gearbox—against manufacturing or material defects, with free replacement parts shipped. In addition, every unit ships with a complimentary first wear-parts starter kit matched to its tier (extra alloy blades or hammers, counter-knife or spare screen, drive belts, bolts, and basic tools on compact/farm units), backed by 24–48h remote video diagnostics and lifetime factory-cost stocked spares via DHL/FedEx."
    },
    {
      "question": "How does TIMBERVIK verify machine quality and optimize 20GP/40HQ ocean shipping before dispatch?",
      "answer": "Every unit passes our 4-stage QC protocol across two 100,000 m² ISO 9001/14001/45001 campuses: plate and weld sign-off (QC-01), CNC bearing-seat machining and individual dynamic rotor balancing (QC-02), RAL 2004/2009 matte powder coating (QC-03), and archived 100% live-load timber test video (QC-04, with SGS/BV third-party audit available). Bolted flanged discharge chutes, foldable PTO hoppers, modular conveyors, and stackable KD steel crates allow both heavy lines and mixed-SKU dealer orders to maximize 20GP and 40HQ container utilization."
    }
  ]
};
export const PRODUCTS_GEO: GeoContent = {
  "faqs": [
    {
      "question": "How are TIMBERVIK's 9 machinery series partitioned across Heavy Industrial, Commercial & Municipal, and Compact Wholesale tiers?",
      "answer": "Heavy Industrial (TV-PS pallet/formwork crushers, TV-DC drum chippers, TV-PC disc chippers, TV-SR/DS dual-shaft and stump crushers) covers 3–80 t/h industrial plants and recycling yards. Commercial & Municipal (TV-BC mobile diesel/tracked brush chippers, TV-WC sawdust hammer mills, TV-WS bedding shavers, TV-PTO 540 RPM tractor chippers) serves tree-care fleets, sawmills, pellet workshops, and bedding producers. Compact Wholesale (TV-MC50–130, MC100T, MCE) delivers 50–130 mm stackable-crate garden shredders for orchards and 20GP/40HQ distributors."
    },
    {
      "question": "How do I choose between a knife wood chipper (TV-DC / TV-PC / TV-BC) and an impact crusher or dual-shaft shredder (TV-PS / TV-SR)?",
      "answer": "Use a knife chipper only on clean, metal-free logs, sawmill slabs, bamboo, or branches where uniform 15–50 mm wood chips are required (TV-DC for mixed slabs/branches, TV-PC for low-fines straight logs, TV-BC/TV-PTO for mobile brush). Whenever raw timber contains pallet nails, screws, formwork ties, soil-laden root balls, or bulky demolition waste, specify a TV-PS chain-apron impact crusher with overband magnet or a TV-DS/TV-SR3000 low-RPM shredder/stump crusher so tramp steel does not shatter high-speed knives."
    },
    {
      "question": "What is the difference between TV-WC sawdust hammer mills and TV-WS wood shaving machines?",
      "answer": "TV-WC mills use hammer rotors and 1–12 mm perforated screens to grind chips or branches into granular fibrous sawdust (such as <= 5–6 mm wood fiber for high-friction wood pellet ring dies or 2–4 mm dust for charcoal briquettes). TV-WS machines use staggered helical planer knives to slice debarked softwood logs or cants into soft, absorbent, low-dust 0.2–1.5 mm curled wood shavings engineered specifically for equine stables, poultry houses, and dairy cattle barns."
    },
    {
      "question": "Can overseas buyers combine different TIMBERVIK series and auxiliary modules in a single 20GP or 40HQ container order?",
      "answer": "Yes. Industrial buyers routinely ship primary chippers or crushers together with bolted chain feeders, overband magnetic separators, cyclones, knife grinders, and 1–2 year wear-parts packs inside shared 40HQ containers. Machinery dealers can mix TV-MC compact shredders, TV-PTO tractor chippers, compact TV-WC/WS units, and palletized spare blades inside one 20GP or 40HQ trial container, with exact packing geometry confirmed on a factory container loading drawing prior to production."
    }
  ]
};
