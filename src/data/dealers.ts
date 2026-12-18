import { getAsset } from './assets';
import type {
  ContainerLoadExample,
  DealerBenefit,
  FaqItem,
  SeoMeta,
} from './types';

export const DEALERS_HERO = {
  eyebrow: 'DISTRIBUTORS & CONTAINER WHOLESALE · 20GP / 40HQ',
  title: 'Built for Overseas Machinery Dealers & Fleet Importers',
  summary:
    'Combine high-margin compact shredders (TV-MC), emission-free tractor PTO chippers (TV-PTO), and commercial sawdust/shaving units in single 20GP or 40HQ mixed containers—backed by flanged bolt-on packing, bundled wear-parts kits, and territory inquiry routing.',
  ctaLabel: 'Request Dealer Container Price Sheet',
  ctaHref: '/contact/?role=dealer',
  image: getAsset(
    'shipping/ship-09-2k',
    'TIMBERVIK PTO wood chipper palletized in warehouse racking for dealer container export'
  ),
} as const;

export const DEALER_BENEFITS: DealerBenefit[] = [
  {
    code: '01 · MIXED LOADS',
    title: '20GP / 40HQ Mixed-SKU Container Optimization',
    summary:
      'Start with a single 20GP or 40HQ container mixing TV-MC50/100/100T garden shredders, TV-PTO tractor chippers, and compact TV-WC/WS mills to test local demand without over-committing working capital.',
  },
  {
    code: '02 · FLANGED CHUTES',
    title: 'Detachable Flanged Chutes & Stackable KD Crates',
    summary:
      '360-degree discharge chutes on TV-BC and TV-PTO bolt off cleanly at flanged collars, and TV-MC steel-frame crates stack securely—cutting ocean freight cost per landed machine.',
  },
  {
    code: '03 · EMISSION STRATEGY',
    title: 'EPA Tier 4 / EU Stage V vs. Engine-Free PTO Mix',
    summary:
      'Bypass non-road diesel emission filings completely with 18–110 HP TV-PTO chippers, or stock EPA/Euro V compliant TV-MC100/100T and EPA/Stage V TV-BC diesel models where fleet buyers require onboard engines.',
  },
  {
    code: '04 · SPARE-PARTS MARGIN',
    title: 'High-Turn Dealer Wear-Parts Stocking Packs',
    summary:
      'Every unit ships with a free starter kit, and dealers can co-load palletized alloy knives, counter-knives, hammers, screens, V-belts, and shear bolts at factory cost for recurring after-sales revenue.',
  },
  {
    code: '05 · TIERED SUPPORT',
    title: 'Tiered Distributor Protection & Technical Training',
    summary:
      'Consistent Signal Orange (#E8541C / RAL 2004–2009) & Graphite finish, English manuals, blade-change service videos, 24–48h engineering backup, and regional dealer lead routing for qualified stocking partners.',
  },
];

export const CONTAINER_PROGRAMS: ContainerLoadExample[] = [
  {
    containerType: '20GP',
    programName: 'Compact & Farm Trial Container',
    modelsIncluded:
      'TV-MC50 / TV-MC100 / TV-MC100T + TV-PTO100S / TV-PTO150R + TV-WC420/500',
    packingNotes:
      'Steel-frame KD crates stacked cleanly with detachable chutes nested inside; leaves pallet space for bundled spare blades, belts, and PTO shear bolts.',
  },
  {
    containerType: '40HQ',
    programName: 'Full-Range Regional Dealer & Fleet Container',
    modelsIncluded:
      'TV-BC150 / TV-BC200 (flanged chutes detached) + TV-PTO150R/200R + TV-MC100/100T + TV-WS600/800',
    packingNotes:
      'Bolted discharge chutes and foldable PTO feed hoppers maximize high-cube floor & height density; includes 1–2 year dealer wear-parts stocking pack.',
  },
];

export const DEALER_FAQS: FaqItem[] = [
  {
    question:
      'What is the minimum order quantity (MOQ) for wholesale container orders?',
    answer:
      'Dealers can open with a single mixed 20GP or 40HQ container combining multiple models across TV-MC, TV-PTO, TV-BC, TV-WC, and TV-WS—or place single-unit sample orders on commercial/heavy models before committing to full-container stocking.',
  },
  {
    question:
      'How do EU and North American dealers handle diesel emission compliance?',
    answer:
      'Most EU, UK, North American, and Australian dealers pair zero-engine TV-PTO100S–250R tractor chippers (which bypass EPA Tier 4 and EU Stage V non-road engine rules completely) with EPA/Euro V certified TV-MC100/100T shredders and optional EPA/Stage V TV-BC units.',
  },
  {
    question:
      'How do flanged discharge chutes reduce container shipping costs?',
    answer:
      'Weld-on tall discharge chutes create dead vertical space inside sea containers. TIMBERVIK builds 360-degree chutes on TV-BC, TV-PTO, and TV-MC130 with bolted flanges so machines pack low and stack cleanly in 20GP and 40HQ containers.',
  },
  {
    question:
      'What spare parts should a dealer co-load in an initial container?',
    answer:
      'We recommend adding 2–3 extra sets of reversible alloy knives per stocked chipper, spare counter-knives, V-belt sets, PTO shear bolts, and 4 mm / 6 mm / 8 mm hammer-mill screens inside the unused crate void space.',
  },
];

export const DEALERS_SEO: SeoMeta = {
  title: 'Wood Chipper Wholesale & 20GP/40HQ Dealers | TIMBERVIK',
  description:
    'Partner with TIMBERVIK for 20GP/40HQ mixed-container wholesale across TV-MC compact shredders, emission-free TV-PTO tractor chippers, and TV-BC mobile chippers.',
};

export const CONTAINER_ENGINEERING_NOTE = "Fixed welded discharge chutes and protruding feed hoppers create wasted vertical clearance inside standard 20GP (approx. 2.28 m door height) and 40HQ (approx. 2.58 m door height) ocean containers, driving up landed freight cost per unit. TIMBERVIK engineers 360-degree discharge chutes on TV-BC, TV-PTO, and TV-MC130 with bolted flanged collars, builds foldable Cat I/II PTO feed hoppers, and packages TV-MC and compact TV-WC/TV-WS machines in stackable knock-down (KD) steel-frame crates. Nesting detached chutes, tow bars, and co-loaded spare-blade packs inside crate voids maximizes floor and vertical cube density across mixed-SKU shipments; exact unit counts per 20GP or 40HQ container are finalized on a factory loading layout drawing matched to each order's SKU mix and crate dimensions.";
