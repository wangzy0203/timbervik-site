import { getAsset } from './assets';
import type {
  FaqItem,
  HonorItem,
  ManufacturingKpi,
  ManufacturingStandard,
  QcStage,
  SeoMeta,
  ShippingPhoto,
} from './types';

export const ABOUT_OVERVIEW = {
  eyebrow: 'MANUFACTURING SCALE · FOUNDED 1973',
  title: 'Two Modern Campuses. 4-Stage Verifiable Production.',
  intro:
    'Founded in 1973 in Zhengzhou, Henan, China, our facility operates two integrated heavy-machinery campuses producing full-range wood processing and biomass preparation equipment for global dealers and industrial plants.',
  detailParagraph:
    'TIMBERVIK builds durable, field-proven equipment for forestry contractors, municipal fleets, farms, sawmills, pellet plants, bedding producers, and wood-waste recyclers across 50+ countries—combining CNC laser blanking, full-seam structural welding, dynamic rotor balancing, and 100% live-load testing under one roof.',
  campuses: [
    {
      id: 'east',
      badge: 'CAMPUS 01 · FABRICATION',
      caption: 'CAMPUS 01 · CNC LASER & WELDING BAY',
      image: getAsset(
        'factory/aerial-campus-east',
        'Aerial view of TIMBERVIK Campus 01 fabrication, CNC laser cutting, and structural welding facility'
      ),
    },
    {
      id: 'west',
      badge: 'CAMPUS 02 · ASSEMBLY & TEST',
      caption: 'CAMPUS 02 · ASSEMBLY, BALANCING & TEST YARD',
      image: getAsset(
        'factory/aerial-campus-west',
        'Aerial view of TIMBERVIK Campus 02 assembly bays, rotor balancing, and live-load test yard'
      ),
    },
  ],
  workshopProofs: [
    {
      id: 'serial-assembly',
      caption: 'SERIAL FABRICATION · STANDARDIZED DISC CHIPPER ASSEMBLY LINE',
      image: getAsset(
        'factory/workshop-serial-assembly',
        'Standardized serial assembly line of TIMBERVIK Signal Orange industrial disc wood chippers'
      ),
    },
    {
      id: 'load-qc',
      caption: 'PRE-SHIPMENT QC · INDIVIDUAL RUNNING & SAFETY VERIFICATION',
      image: getAsset(
        'factory/workshop-load-qc',
        'Serial line of TIMBERVIK horizontal wood shaving machines undergoing pre-shipment verification'
      ),
    },
  ],
} as const;

export const MANUFACTURING_KPIS: ManufacturingKpi[] = [
  {
    label: 'Production Footprint',
    value: '100,000 m² (150 Mu · 2 Campuses)',
  },
  {
    label: 'Workforce & Engineering',
    value: '300+ Staff (>20% R&D & Process Engineers)',
  },
  {
    label: 'Annual Sales Scale',
    value: 'RMB 200M (Approx. USD 28M)',
  },
  {
    label: 'Patents & Global Reach',
    value: '50+ Patents · Exported to 50+ Countries',
  },
  {
    label: 'Quality Systems',
    value: 'ISO 9001:2015 · ISO 14001:2015 · ISO 45001:2018',
  },
];

export const MANUFACTURING_STANDARDS: ManufacturingStandard[] = [
  {
    code: '01',
    title: 'Heavy-Duty Steel & Alloy Blades',
    summary:
      'Thickened structural steel housings, reinforced feed hoppers, and heat-treated alloy tool-steel knives, hammers, and shredder claws.',
  },
  {
    code: '02',
    title: 'CNC Laser & Full-Seam Welding',
    summary:
      'Precision CNC laser blanking, full-seam structural welding, and CNC-bored bearing seats keeping shafts aligned under continuous shock loads.',
  },
  {
    code: '03',
    title: 'Dynamic Rotor Balance',
    summary:
      'Every disc, drum, and hammer rotor is individually dynamically balanced to reduce vibration and extend spherical roller bearing life.',
  },
  {
    code: '04',
    title: 'Industrial Matte Coating',
    summary:
      'Shot-blasted steel finished in matte Signal Orange (RAL 2004/2009) and graphite powder coat built for outdoor forestry weather.',
  },
  {
    code: '05',
    title: '100% Pre-Shipment Load QC',
    summary:
      'Each unit passes no-load, loaded timber, and safety-interlock checks with archived inspection records and test video prior to crating.',
  },
];

export const QC_STAGES: QcStage[] = [
  {
    code: 'QC-01',
    title: 'Fabrication Sign-Off',
    summary:
      'Shop-floor photos of steel plate thickness, full-seam structural welding, and reinforced hoppers.',
  },
  {
    code: 'QC-02',
    title: 'CNC & Rotor Balance',
    summary:
      'CNC-machined bearing housings and individual dynamic balancing of every rotor prior to assembly.',
  },
  {
    code: 'QC-03',
    title: 'Shot-Blast & Coating',
    summary:
      'Matte heavy-duty RAL 2004/2009 Signal Orange and graphite powder coating for outdoor durability.',
  },
  {
    code: 'QC-04',
    title: '100% Live-Load Video',
    summary:
      'No-load, loaded timber, and safety-interlock test video archived per unit before export packing.',
  },
];

export const SHIPPING_PHOTOS: ShippingPhoto[] = [
  {
    id: 'ship-04',
    badge: '01 · HEAVY FLATBED LOADING',
    title: 'Overhead Crane Semi-Trailer Loading',
    caption:
      'OVERHEAD CRANE LOADING · HEAVY PALLET CRUSHER ON FLATBED SEMI-TRAILER',
    aspectLabel: '4:3',
    featuredOnHome: true,
    image: getAsset(
      'shipping/ship-04-2k',
      'Overhead crane loading TIMBERVIK heavy pallet crusher onto flatbed semi-trailer'
    ),
  },
  {
    id: 'ship-02',
    badge: '02 · OPEN CONTAINER LOADING',
    title: 'Direct 20GP / 40HQ Container Stuffing',
    caption:
      '20GP / 40HQ CONTAINER STUFFING · DUAL-SHAFT SHREDDER HOISTED AT DOOR',
    aspectLabel: '4:3',
    featuredOnHome: true,
    image: getAsset(
      'shipping/ship-02-2k',
      'TIMBERVIK dual-shaft wood shredder hoisted into open 20GP/40HQ shipping container'
    ),
  },
  {
    id: 'ship-07',
    badge: '03 · FACTORY BATCH DISPATCH',
    title: 'Serial-Built Fleet Ready for Export',
    caption:
      'BATCH EXPORT QUEUE · 5+ HEAVY STEEL-FRAME CHIPPERS STAGED FOR DISPATCH',
    aspectLabel: '4:3',
    featuredOnHome: true,
    image: getAsset(
      'shipping/ship-07-2k',
      'Batch queue of five or more heavy steel-frame TIMBERVIK wood chippers staged for export'
    ),
  },
  {
    id: 'ship-05',
    badge: '04 · OUTDOOR YARD DISPATCH',
    title: 'Outdoor Flatbed Port Transport',
    caption:
      'OUTDOOR YARD DISPATCH · FLATBED TRUCK TRANSPORT TO SEAPORT TERMINAL',
    aspectLabel: '4:3',
    featuredOnHome: true,
    image: getAsset(
      'shipping/ship-05-2k',
      'TIMBERVIK wood machinery loaded on outdoor flatbed truck departing for port'
    ),
  },
  {
    id: 'ship-09',
    badge: '05 · PALLETIZED DEALER STOCK',
    title: 'Warehouse Racking & Pallet Dispatch',
    caption:
      'PALLETIZED DEALER STOCK · PTO WOOD CHIPPER STRAPPED FOR MIXED CONTAINER EXPORT',
    aspectLabel: '3:4',
    featuredOnHome: false,
    image: getAsset(
      'shipping/ship-09-2k',
      'TIMBERVIK PTO wood chipper strapped on wooden pallet in warehouse racking for export'
    ),
  },
];

export const HOME_SHIPPING_PHOTOS: ShippingPhoto[] = SHIPPING_PHOTOS.filter(
  (p) => p.featuredOnHome
);

export const ISO_CERTIFICATES: HonorItem[] = [
  {
    id: 'cert-iso9001',
    category: 'iso',
    label: 'ISO 9001:2015',
    image: getAsset(
      'honors/cert-iso9001',
      'ISO 9001:2015 Quality Management Certificate Thumbnail'
    ),
  },
  {
    id: 'cert-iso14001',
    category: 'iso',
    label: 'ISO 14001:2015',
    image: getAsset(
      'honors/cert-iso14001',
      'ISO 14001:2015 Environmental Management Certificate Thumbnail'
    ),
  },
  {
    id: 'cert-iso45001',
    category: 'iso',
    label: 'ISO 45001:2018',
    image: getAsset(
      'honors/cert-iso45001',
      'ISO 45001:2018 Occupational Health and Safety Certificate Thumbnail'
    ),
  },
];

export const ARCHIVAL_PLAQUES: HonorItem[] = [
  {
    id: 'plaque-1999-moa-tqm',
    category: 'plaque',
    year: '1999',
    label: 'National Total Quality Management Recognition Plaque (1999)',
    image: getAsset(
      'honors/plaque-1999-moa-tqm',
      'National Total Quality Management Recognition Plaque 1999'
    ),
  },
  {
    id: 'plaque-1994-quality',
    category: 'plaque',
    year: '1994',
    label: 'Quality Trustworthy Manufacturing Award Plaque (1994)',
    image: getAsset(
      'honors/plaque-1994-quality',
      'Quality Trustworthy Manufacturing Award Plaque 1994'
    ),
  },
  {
    id: 'plaque-1999-quality',
    category: 'plaque',
    year: '1999',
    label: 'Quality Management Credential Plaque (1999)',
    image: getAsset(
      'honors/plaque-1999-quality',
      'Quality Management Credential Plaque 1999'
    ),
  },
  {
    id: 'plaque-1993-top100',
    category: 'plaque',
    year: '1993',
    label: 'Regional Top-100 Industrial Enterprise Plaque (1993)',
    image: getAsset(
      'honors/plaque-1993-top100',
      'Regional Top-100 Industrial Enterprise Plaque 1993'
    ),
  },
  {
    id: 'plaque-1987-contract',
    category: 'plaque',
    year: '1987',
    label: 'Contract-Honoring Enterprise Plaque (1987)',
    image: getAsset(
      'honors/plaque-1987-contract',
      'Contract Honoring Enterprise Plaque 1987'
    ),
  },
  {
    id: 'plaque-1993-taxpayer',
    category: 'plaque',
    year: '1993',
    label: 'A-Grade Tax Credit Enterprise Plaque (1993)',
    image: getAsset(
      'honors/plaque-1993-taxpayer',
      'A-Grade Tax Credit Enterprise Plaque 1993'
    ),
  },
  {
    id: 'plaque-1999-advanced',
    category: 'plaque',
    year: '1999',
    label: 'Advanced Manufacturing Enterprise Plaque (1999)',
    image: getAsset(
      'honors/plaque-1999-advanced',
      'Advanced Manufacturing Enterprise Plaque 1999'
    ),
  },
  {
    id: 'plaque-key-protected',
    category: 'plaque',
    label: 'Key Protected Industrial Enterprise Plaque',
    image: getAsset(
      'honors/plaque-key-protected',
      'Key Protected Industrial Enterprise Plaque'
    ),
  },
];

export const ABOUT_FAQS: FaqItem[] = [
  {
    question:
      'Can buyers inspect fabrication progress and witness live-load testing before balance payment?',
    answer:
      'Yes. Every machine follows our 4-stage QC workflow (QC-01 plate/weld sign-off, QC-02 CNC & rotor balancing, QC-03 coating, and QC-04 live-load test video). Buyers can also schedule live WhatsApp/Zoom workshop inspections or SGS/BV third-party audits prior to container loading.',
  },
  {
    question:
      'What is the scale of TIMBERVIK’s manufacturing campuses?',
    answer:
      'Our manufacturing facility—founded in 1973 in Xingyang, Zhengzhou, Henan, China—spans two integrated production campuses totaling 100,000 m² (150 mu) with 300+ employees (>20% R&D and engineering staff), 50+ patents, and ISO 9001:2015, ISO 14001:2015, and ISO 45001:2018 management systems.',
  },
  {
    question:
      'What export clearance documents ship with TIMBERVIK container orders?',
    answer:
      'Every export shipment includes Commercial Invoice (CI), Packing List (PL), Bill of Lading (BL), Certificate of Origin (CO), and ISPM-15 compliant export crating documentation alongside English operation manuals.',
  },
];

export const ABOUT_SEO: SeoMeta = {
  title: 'Manufacturing Campuses & 4-Stage Quality Protocol | TIMBERVIK',
  description:
    'Two modern campuses covering 100,000 m² (Founded 1973), 300+ staff, 50+ patents, ISO 9001/14001/45001 certification, 4-stage verifiable QC, and global 20GP/40HQ container dispatch.',
};
