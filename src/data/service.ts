import { getAsset } from './assets';
import type {
  FaqItem,
  SeoMeta,
  StockedWearPart,
  SupportSlaItem,
  WearPartTier,
} from './types';

export const WARRANTY_POLICY = {
  eyebrow: 'AFTER-SALES · 12-MONTH CORE WARRANTY & FREE WEAR PARTS',
  title: '12-Month Core Warranty + Free First Wear-Parts Kit',
  durationLabel: '12 MONTHS',
  durationSubtitle: 'CORE NON-WEAR WARRANTY',
  summary:
    'All non-wear core mechanical components—including main frame, rotor housing, main shaft, and gearbox—carry a 12-month warranty from delivery against manufacturing or material defects (free replacement parts shipped). Normal wear consumables (knives, counter-knives, hammers, screens, V-belts) are excluded from defect warranty.',
  partsRequestHref: '/contact/?type=parts',
} as const;

export const WEAR_PARTS_TIERS: WearPartTier[] = [
  {
    tierCode: 'TIER 01 · HEAVY',
    tierName: 'Heavy Industrial',
    coveredSeries: 'TV-PS · TV-SR / TV-DS · Complete Industrial Lines',
    freeKitSummary:
      'Commissioning wear-parts starter kit included free with every unit. Optional 1–2 year bundled cutter, hammer, screen & bearing packs at container-load pricing.',
    warrantyAndSupport:
      '12-month warranty on non-wear structural parts (frame, housing, main shaft, gearbox); optional on-site commissioning engineer.',
  },
  {
    tierCode: 'TIER 02 · COMMERCIAL',
    tierName: 'Commercial & Municipal',
    coveredSeries: 'TV-BC · TV-DC · TV-PC · TV-WC1000–1200 · TV-WS1000',
    freeKitSummary:
      '1 extra set of genuine alloy blades or hammers and counter-knife (or 1 spare screen) + 1 spare drive belt & hydraulic seal set shipped free.',
    warrantyAndSupport:
      '12-month core structural warranty + 24–48h remote video support + lifetime factory-cost stocked wear parts via air express.',
  },
  {
    tierCode: 'TIER 03 · COMPACT',
    tierName: 'Compact & Farm',
    coveredSeries: 'TV-MC · TV-PTO · TV-WC420–800 · TV-WS420–800',
    freeKitSummary:
      '1 extra set of genuine blades/hammers with high-tensile bolts + 1 spare set of drive belts + basic maintenance tool kit free with every machine.',
    warrantyAndSupport:
      '12-month core warranty + 20GP / 40HQ dealer spare-part bundle pricing + full English operation & blade-change guides.',
  },
];

export const SUPPORT_SLAS: SupportSlaItem[] = [
  {
    highlight: '24–48H',
    title: 'Remote Video Support',
    description:
      'WhatsApp/Zoom live diagnostics + English operation manuals & blade-change maintenance video guides.',
  },
  {
    highlight: 'LIFETIME',
    title: 'Factory-Cost Spares',
    description:
      'Stocked knives, counter-knives, hammers, screens, belts & bearings supplied at factory cost for the life of the machine.',
  },
  {
    highlight: 'EXPRESS',
    title: 'DHL / FedEx & On-Site',
    description:
      'Urgent wear consumables dispatched via DHL/FedEx air express; optional on-site commissioning engineers for industrial lines.',
  },
];

export const STOCKED_WEAR_PARTS: StockedWearPart[] = [
  {
    index: '01',
    name: 'Alloy Knives',
    materialOrSpec: 'Heat-treated tool-steel flying & helical planer knives',
    dispatchMethod: 'DHL / FedEx Air Express or Container Co-Load',
  },
  {
    index: '02',
    name: 'Counter-Knives',
    materialOrSpec: '4-edge reversible hardened bed anvils & bolts',
    dispatchMethod: 'DHL / FedEx Air Express or Container Co-Load',
  },
  {
    index: '03',
    name: 'Hammers',
    materialOrSpec: 'Tungsten-edge hammer blades & PS crusher tips',
    dispatchMethod: 'DHL / FedEx Air Express or Container Co-Load',
  },
  {
    index: '04',
    name: 'Screens',
    materialOrSpec: '1–12 mm perforated hammer-mill & chipper screens',
    dispatchMethod: 'DHL / FedEx Air Express or Container Co-Load',
  },
  {
    index: '05',
    name: 'V-Belts',
    materialOrSpec: 'Matched industrial multi-rib & banded drive belts',
    dispatchMethod: 'DHL / FedEx Air Express or Container Co-Load',
  },
  {
    index: '06',
    name: 'Bearings',
    materialOrSpec: 'Heavy spherical roller bearings & hydraulic seal kits',
    dispatchMethod: 'DHL / FedEx Air Express or Container Co-Load',
  },
];

export const SERVICE_PROOF_PHOTOS = [
  {
    badge: 'FREE STARTER KIT',
    title: 'GENUINE ALLOY BLADES & BOLTS',
    caption: 'Heat-treated reversible knives & bolts included free with every unit',
    image: getAsset(
      'products/tv-pto/tv-pto-detail-03-flywheel-blades-kit',
      'TIMBERVIK complimentary genuine alloy blades and high-tensile bolts starter kit'
    ),
  },
  {
    badge: 'STOCKED SPARES',
    title: 'STOCKED SCREENS & HAMMERS',
    caption: 'In-stock wear consumables ready for DHL / FedEx air express dispatch',
    image: getAsset(
      'products/tv-wc/tv-wc-detail-02-dual-screen-clamps',
      'TIMBERVIK stocked perforated hammer-mill screens and clamps ready for dispatch'
    ),
  },
] as const;

export const SERVICE_FAQS: FaqItem[] = [
  {
    question:
      'What does TIMBERVIK’s 12-month warranty cover, and what is included free in the crate?',
    answer:
      'All non-wear core structural components (main frame, rotor housing, main shaft, and gearbox) carry a 12-month warranty against manufacturing or material defects with free replacement parts shipped. In addition, every machine ships with a complimentary first wear-parts kit tailored to its tier.',
  },
  {
    question:
      'How quickly can we get replacement knives, hammers, or screens after the free starter kit is used?',
    answer:
      'Standard fast-moving wear parts—alloy knives, counter-knives, hammers, 1–12 mm perforated screens, V-belts, and bearings—are stocked in our warehouse at factory cost for immediate DHL/FedEx air express dispatch or container co-loading.',
  },
  {
    question:
      'How does TIMBERVIK support overseas maintenance and troubleshooting?',
    answer:
      'Our engineering team provides 24–48h remote video diagnostics via WhatsApp/Zoom, supported by English operation manuals, electrical schematics, and step-by-step blade-change and belt-tensioning videos.',
  },
];

export const SERVICE_SEO: SeoMeta = {
  title: '12-Month Warranty, Free Wear-Parts Kits & Lifetime Spares | TIMBERVIK',
  description:
    '12-month non-wear core warranty, 3-tier complimentary first wear-parts kits, 24–48h remote video support, and factory-cost alloy knives, hammers, screens & bearings via DHL/FedEx.',
};
