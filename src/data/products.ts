import { INDUSTRY_SOLUTIONS } from './solutions';
import { getAsset } from './assets';
import type {
  AuxiliariesPageData,
  MachineTierId,
  ProductSeries,
  ProductSeriesSlug,
} from './types';

export const SPEC_FOOTNOTE =
  'Reference specifications; final build configurable per raw material, voltage & local emission standards.';

export const VOLTAGE_OPTIONS = [
  '380V / 50Hz (3-Phase)',
  '480V / 60Hz (3-Phase)',
  '220V / 60Hz',
] as const;

export const MACHINE_TIERS: {
  id: MachineTierId;
  index: string;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: 'heavy-industrial',
    index: '01',
    label: 'Heavy Industrial & Biomass Processing',
    shortLabel: 'Heavy Industrial',
    description:
      'High-throughput pallet & formwork crushers, horizontal grinders, industrial drum and disc chippers, dual-shaft shredders, and rotary stump crushers up to 80 t/h.',
  },
  {
    id: 'commercial-municipal',
    index: '02',
    label: 'Commercial & Municipal Equipment',
    shortLabel: 'Commercial & Municipal',
    description:
      'Mobile diesel and tracked brush chippers, tractor 3-point hitch PTO chippers, commercial sawdust hammer mills, and low-dust wood shaving machines.',
  },
  {
    id: 'compact-farm',
    index: '03',
    label: 'Compact & Farm Dealer Wholesale',
    shortLabel: 'Compact Wholesale',
    description:
      'Hand-push gasoline, electric, and mini rubber-tracked garden shredders packaged in stackable crates for 20GP / 40HQ full and mixed container distribution.',
  },
];

// Derive backlinks from the same recommendations shown on solution pages.
function relatedSolutionSlugs(slug: ProductSeriesSlug) {
  return INDUSTRY_SOLUTIONS.filter(s => s.recommendedSeriesSlugs.includes(slug)).map(s => s.slug);
}

export const PRODUCT_SERIES: ProductSeries[] = [
  // 1. TV-PS (Heavy Industrial)
  {
    slug: 'tv-ps',
    "geoSummary": "The TIMBERVIK TV-PS series comprises chain-apron pallet crushers, tracked crushers (TV-PST), and horizontal grinders (TV-HG) built for nailed pallets and construction formwork. Spanning 1200-1800 mm feed widths, 90-315 kW electric or 160-600+ HP diesel power, and 10-60+ t/h capacity, TV-PS combines PLC auto-reverse with overband magnetic separation for 30-80 mm boiler fuel.",
    "comparisonTable": {
      "columns": [
        "Engineering Dimension",
        "TV-PS Pallet & Formwork Crusher (TV-PS1200–1600 / PST / HG)",
        "TV-SR / TV-DS Dual-Shaft & Stump Crusher (TV-DS800–1200 / SR3000)"
      ],
      "rows": [
        [
          "Cutting Action & RPM",
          "High-inertia impact hammers / horizontal grinder tips behind hydraulic press rollers",
          "Low-RPM high-torque counter-rotating alloy claws (TV-DS) or rotary tub hammer rotor (TV-SR3000)"
        ],
        [
          "Primary Feedstock",
          "Stacked nailed pallets, demolition formwork, crates, waste timber",
          "Bulky furniture, heavy tramp-iron crates (TV-DS), or 1.2–2.4 m uprooted tree stumps (TV-SR3000)"
        ],
        [
          "Output Sizing & Passes",
          "Single-pass calibrated 30–80 mm nail-free boiler fuel chips (with grate & overband magnet)",
          "Primary coarse torn shred / volume reduction ahead of secondary sizing or land-clearing mulch"
        ],
        [
          "Rated Throughput & Power",
          "10–60+ t/h; 90–315 kW electric or 160–600+ HP diesel",
          "3–25 t/h (TV-DS, 37–250 kW electric) / 15–40 t/h (TV-SR3000, 200–315 kW or 300–450 HP)"
        ],
        [
          "Selection Rule",
          "Choose TV-PS when converting nailed pallets or formwork into 30–80 mm boiler fuel in one continuous pass.",
          "Choose TV-SR / TV-DS when crushing 1.2–2.4 m stumps or pre-shredding bulky, heavy-steel demolition waste quietly before secondary grinding."
        ]
      ],
      "caption": "Selection Boundary: TV-PS vs. TV-SR / TV-DS"
    },
    "operations": [
      {
        "label": "Feedstock Moisture Tolerance:",
        "text": "Processes dry to moderately wet waste timber and weathered demolition formwork (typically 10–45% moisture); keep concrete grit minimal and pair with a coarse discharge screen when processing muddy site debris."
      },
      {
        "label": "Wear-Part Maintenance Rhythm:",
        "text": "Inspect alloy swing hammers, replaceable horizontal grinder tips, and rotor liners after each shift on nailed timber; rotate or swap tips in matched balanced sets using the included commissioning starter kit to preserve rotor balance."
      },
      {
        "label": "20GP / 40HQ Container Packing Logic:",
        "text": "Chain apron hoppers, inclined discharge belts, and overband magnet gantries unbolt at flanged joints so TV-PS1200, TV-PS1400, and TV-PS1600 load inside standard 40HQ high-cube containers; oversized TV-HG or tracked TV-PST builds ship via 40HQ or flat-rack per order packing drawing."
      }
    ],
    relatedSolutionSlugs: relatedSolutionSlugs('tv-ps'),
    compareSeriesSlugs: ['tv-sr'],
    showDealerLink: false,
    code: 'TV-PS',
    name: 'Pallet & Formwork Crusher / Horizontal Grinder',
    shortName: 'Pallet & Formwork Crusher',
    tier: 'heavy-industrial',
    tierLabel: 'Heavy Industrial',
    eyebrow: 'TV-PS SERIES · HEAVY INDUSTRIAL RECYCLING',
    tagline:
      'Chain-apron and overband-magnet timber crushers built for nailed pallets, demolition formwork, and boiler fuel.',
    summary:
      'Heavy chain apron feeder, dual hydraulic press rollers, and overband iron separator built for nailed pallets, demolition formwork, and continuous biomass boiler fuel preparation.',
    flagshipModel: 'TV-PS1400',
    heroCaption: 'SHOWN: TV-PS1400 · FEED WIDTH 1200–1800 MM · 10–60+ T/H',
    feedstockTags: [
      'Nailed Pallets',
      'Demolition Formwork',
      'Waste Timber',
      'Land Clearing Debris',
    ],
    powerTags: ['Electric 380V/480V', 'Heavy Diesel', 'Tracked Self-Propelled'],
    keyMetrics: [
      { label: 'Throughput', value: '10–60+ t/h' },
      { label: 'Feed Spec', value: '1200–1800 mm width' },
      { label: 'Power', value: '90–315 kW / 160–600+ HP' },
      { label: 'Output', value: '30–80 mm fuel chips' },
    ],
    maxDiameterOrFeed: '1200–1800 mm feed width',
    hourlyCapacity: '10–60+ t/h',
    outputSpec: '30–80 mm biomass fuel chips',
    powerRange: '90–315 kW Electric / 160–600+ HP Diesel',
    containerShortNote:
      'Modular bolt-on conveyors & overband magnet engineered for 40HQ container loading.',
    mainImage: getAsset(
      'products/tv-ps/tv-ps-white-4x3-2k',
      'TIMBERVIK TV-PS1400 Pallet and Formwork Crusher with chain apron feeder and outfeed belt'
    ),
    cutoutImage: getAsset(
      'products/tv-ps/tv-ps-cutout',
      'TIMBERVIK TV-PS1400 Pallet and Formwork Crusher transparent cutout'
    ),
    sellingPoints: [
      '01 · Heavy Chain Apron Feed',
      '02 · Overband Iron & Nail Magnet',
      '03 · Anti-Jam Reverse Overload',
    ],
    details: [
      {
        index: '01',
        title: 'Chain Feeder & Press Roller',
        subtitle: 'Heavy slat belt & toothed feed drum',
        description:
          'Heavy steel slat chain apron conveyor paired with hydraulic toothed press rollers pulls stacked pallets and irregular formwork cleanly into the rotor.',
        imageKey: 'products/tv-ps/tv-ps-detail-01-chain-conveyor-roller',
        image: getAsset(
          'products/tv-ps/tv-ps-detail-01-chain-conveyor-roller',
          'TIMBERVIK TV-PS heavy chain apron conveyor and toothed hydraulic press roller'
        ),
      },
      {
        index: '02',
        title: 'Overband Magnetic Separator',
        subtitle: 'Extracts nails & iron continuously',
        description:
          'Suspended self-cleaning overband magnet and magnetic head pulley continuously pull pallet nails, screws, and tramp steel away from discharge chips.',
        imageKey: 'products/tv-ps/tv-ps-detail-02-overband-magnet',
        image: getAsset(
          'products/tv-ps/tv-ps-detail-02-overband-magnet',
          'TIMBERVIK TV-PS overband magnetic iron and nail separator over discharge belt'
        ),
      },
      {
        index: '03',
        title: 'Heavy Drive & Service Doors',
        subtitle: 'High-torque drive & wide rotor access',
        description:
          'High-inertia multi-groove belt drive with hinged side inspection bays provides rapid access to hammers, grates, and rotor wear liners.',
        imageKey: 'products/tv-ps/tv-ps-detail-03-heavy-drive-inspection',
        image: getAsset(
          'products/tv-ps/tv-ps-detail-03-heavy-drive-inspection',
          'TIMBERVIK TV-PS heavy belt drive housing and hinged rotor inspection doors'
        ),
      },
      {
        index: '04',
        title: '30–80 mm Biomass Fuel',
        subtitle: 'Nail-free chips for power & boilers',
        description:
          'Calibrated grate sizing produces clean 30–80 mm shredded wood fuel ready for industrial biomass power boilers, CHP plants, and secondary grinding.',
        imageKey: 'products/tv-ps/tv-ps-detail-04-shredded-fuel-chips',
        image: getAsset(
          'products/tv-ps/tv-ps-detail-04-shredded-fuel-chips',
          'Clean nail-free 30 to 80 mm shredded wood boiler fuel produced by TIMBERVIK TV-PS'
        ),
      },
    ],
    specColumns: ['Model', 'Power', 'Feed Width', 'Capacity', 'Configuration'],
    specRows: [
      [
        'TV-PS1200',
        '90–110 kW Elec. / 160–200 HP Diesel',
        '1200 mm',
        '10–18 t/h',
        'Stationary / Wheeled, Chain Apron + Magnet',
      ],
      [
        'TV-PS1400',
        '132–200 kW Elec. / 240–300 HP Diesel',
        '1400 mm',
        '20–30 t/h',
        'Dual Press Rollers + Overband Magnet',
      ],
      [
        'TV-PS1600',
        '220–315 kW Elec. / 350–450 HP Diesel',
        '1600 mm',
        '30–45 t/h',
        'Heavy Chassis + PLC Anti-Jam Reverse',
      ],
      [
        'TV-PST',
        '250–450 HP Diesel + Tracked Drive',
        '1300–1600 mm',
        '15–35 t/h',
        'Tracked Self-Propelled + Slewing Discharge',
      ],
      [
        'TV-HG',
        '300–600+ HP Diesel / Heavy Elec.',
        '1500–1800 mm',
        '30–60+ t/h',
        'Low-Profile High-Inertia Horizontal Grinder',
      ],
    ],
    specFootnote: SPEC_FOOTNOTE,
    freeWearParts: {
      tierBadge: 'HEAVY INDUSTRIAL · INCLUDED FREE',
      title: 'Commissioning Wear-Parts Starter Kit',
      summary:
        'Commissioning wear-parts starter kit included free with every crusher. Optional 1–2 year bundled hammer, tip, screen & bearing packs available at container-load pricing.',
      items: [
        'Commissioning starter kit of alloy crusher hammers / replaceable tips & high-tensile fasteners',
        '12-month non-wear structural warranty (main frame, rotor housing, main shaft, gearbox)',
        'Optional 1–2 year bundled wear-parts & bearing stock packed inside 40HQ container',
      ],
    },
    exportConfig: {
      voltageOptions: [...VOLTAGE_OPTIONS],
      emissionNotes:
        'Available in stationary electric (zero local exhaust emissions) or heavy diesel (standard industrial or EPA Tier 4 / EU Stage V upon specification).',
      chassisNotes:
        'Available on stationary heavy steel skid, multi-axle yard-tow wheeled chassis, or wireless remote-control tracked undercarriage (TV-PST).',
      containerLoading:
        'Modular bolt-on chain apron hopper, detachable outfeed belt, and overband magnet frame dismantle cleanly for standard 40HQ high-cube container loading or flat-rack ocean freight.',
      bulletPoints: [
        'Electric (380V/50Hz | 480V/60Hz | 220V/60Hz) or heavy diesel drive',
        'Stationary, wheeled, or tracked (TV-PST) chassis options',
        'Bolt-on modular conveyors & magnet frame for 40HQ shipping',
        'Handles nail-embedded pallets, formwork & mixed demolition timber',
      ],
    },
    caseIds: ['tv-ps-case-01', 'tv-ps-case-02', 'tv-ps-case-03'],
    faqs: [
      {
        question:
          'How does the TV-PS crusher protect its rotor when processing nailed pallets and construction formwork?',
        answer:
          'The TV-PS range uses heavy-duty alloy swing hammers or high-inertia horizontal grinder tips paired with automatic PLC overload reverse on the chain-apron feeder. Downstream, a suspended overband magnetic separator and optional magnetic head roller continuously strip nails, staples, and steel hardware from the 30–80 mm output chips.',
      },
      {
        question:
          'Can a TV-PS1400 or TV-PS1600 ship inside standard 40HQ sea containers?',
        answer:
          'Yes. The chain apron conveyor, discharge belt, and overband magnet gantry are engineered with bolted flange joints so the machine fits inside 40HQ high-cube containers for lower ocean freight compared with flat-rack shipments.',
      },
      {
        question:
          'What electrical voltages and diesel emission builds are available?',
        answer:
          'Electric builds support 380V/50Hz, 480V/60Hz (North America), and 220V/60Hz 3-phase power cabinets. Mobile diesel builds can be configured with standard industrial diesels or EPA / EU Stage V compliant powerpacks depending on destination regulations.',
      },
    ],
    seo: {
      title: 'TV-PS Pallet Crusher & Horizontal Grinder | TIMBERVIK',
      description:
        'Industrial 10–60+ t/h pallet and construction formwork crushers and horizontal grinders with chain apron feed and overband magnetic nail extraction.',
    },
  },

  // 2. TV-DC (Heavy Industrial)
  {
    slug: 'tv-dc',
    "geoSummary": "The TIMBERVIK TV-DC industrial drum wood chipper series (TV-DC215 to TV-DC2116) processes 120-500 mm logs, irregular sawmill slabs, and forestry slash at 3-50 t/h (up to 80 t/h) using 30-400 kW electric or optional 60-200 HP diesel power. Dynamically balanced staggered-knife rotors and hydraulic dual press rollers output uniform 15-35 mm plant chips.",
    "comparisonTable": {
      "columns": [
        "Engineering Dimension",
        "TV-DC Industrial Drum Wood Chipper (TV-DC215–2116)",
        "TV-PC Industrial Disc Wood Chipper (TV-PC600 / TV-PC1210)"
      ],
      "rows": [
        [
          "Cutting Geometry",
          "Wide horizontal staggered-knife drum rotor + hydraulic dual press rollers + bottom screen",
          "Heavy solid radial flywheel disc slicing at fixed angle against precision counter-knife"
        ],
        [
          "Optimal Feedstock",
          "Irregular sawmill slabs, branches, logging slash, bundled offcuts, and logs up to 500 mm",
          "Straight debarked roundwood logs (up to 450 mm) and bamboo culms"
        ],
        [
          "Throughput & Power",
          "3–50 t/h (up to 80 t/h); 30–400 kW electric (60–200 HP diesel optional on DC215–218)",
          "3–45 t/h; 30–250 kW electric or 60–350+ HP diesel"
        ],
        [
          "Output Chip Grade",
          "Uniform 15–35 mm chips for biomass boilers, pellet hammer mills (TV-WC1200), and MDF",
          "Ultra-uniform, minimal-fines chips graded for chemical pulp digesters, OSB, and particleboard"
        ],
        [
          "Selection Rule",
          "Choose TV-DC when feeding mixed slabs, crooked limbs, and variable-length timber via continuous horizontal conveyors.",
          "Choose TV-PC when chipping straight debarked logs or bamboo where strict low-fines pulp or OSB chip thickness governs revenue."
        ]
      ],
      "caption": "Selection Boundary: TV-DC vs. TV-PC"
    },
    "operations": [
      {
        "label": "Feedstock Moisture Tolerance:",
        "text": "Handles green timber and wet sawmill slabs cleanly up to 45% moisture during primary chipping; for pellet plants, dry the 15–35 mm chips down to 10–15% moisture before secondary TV-WC1200 hammer milling."
      },
      {
        "label": "Wear-Part Maintenance Rhythm:",
        "text": "Raise the upper roller housing via the hydraulic lift cylinders to inspect alloy flying knives and bed-knife clearance at shift intervals; regrind full knife sets simultaneously on a straight-blade knife grinder to retain CNC dynamic rotor balance."
      },
      {
        "label": "20GP / 40HQ Container Packing Logic:",
        "text": "Flanged discharge hoods, motor brackets, and modular conveyor sections dismantle so TV-DC215 through TV-DC2110 pack inside standard 20GP or 40HQ containers; TV-DC2113 and TV-DC2116 ship via 40HQ, open-top, or flat-rack per conveyor layout."
      }
    ],
    relatedSolutionSlugs: relatedSolutionSlugs('tv-dc'),
    compareSeriesSlugs: ['tv-pc'],
    showDealerLink: false,
    code: 'TV-DC',
    name: 'Industrial Drum Wood Chipper',
    shortName: 'Industrial Drum Chipper',
    tier: 'heavy-industrial',
    tierLabel: 'Heavy Industrial',
    eyebrow: 'TV-DC SERIES · INDUSTRIAL DRUM CHIPPING',
    tagline:
      'Dynamically balanced staggered-knife drum chippers up to 80 t/h for biomass pellet plants, MDF mills, and chip yards.',
    summary:
      'Dynamically balanced staggered-knife drum rotor with hydraulic dual press rollers for continuous log, slab, and forestry residue chipping up to 500 mm diameter.',
    flagshipModel: 'TV-DC218',
    heroCaption: 'SHOWN: TV-DC218 · MAX DIA. 120–500 MM · 3–50 T/H (UP TO 80 T/H)',
    feedstockTags: [
      'Roundwood Logs',
      'Sawmill Slabs',
      'Forestry Residues',
      'Bamboo & Thinnings',
    ],
    powerTags: ['Electric 380V/480V', 'Optional Diesel Mobile (DC215–218)'],
    keyMetrics: [
      { label: 'Throughput', value: '3–50 t/h (up to 80 t/h)' },
      { label: 'Feed Spec', value: 'Max Dia. 120–500 mm' },
      { label: 'Power', value: '30–400 kW Elec. / Diesel opt.' },
      { label: 'Output', value: '15–35 mm uniform chips' },
    ],
    maxDiameterOrFeed: 'Max Dia. 120–500 mm',
    hourlyCapacity: '3–50 t/h (up to 80 t/h)',
    outputSpec: '15–35 mm uniform chips',
    powerRange: '30–400 kW Electric / Optional 60–200 HP Diesel',
    containerShortNote:
      'Detachable discharge hood and hydraulic feed deck optimized for 20GP / 40HQ shipment.',
    mainImage: getAsset(
      'products/tv-dc/tv-dc-white-4x3-2k',
      'TIMBERVIK TV-DC218 Industrial Drum Wood Chipper with hydraulic press rollers'
    ),
    cutoutImage: getAsset(
      'products/tv-dc/tv-dc-cutout',
      'TIMBERVIK TV-DC218 Industrial Drum Wood Chipper transparent cutout'
    ),
    sellingPoints: [
      '01 · Dynamically Balanced Drum',
      '02 · Hydraulic Dual Press Rollers',
      '03 · Continuous Conveyor Feeding',
    ],
    details: [
      {
        index: '01',
        title: 'Dual Press Rollers',
        subtitle: 'Hydraulic grip for logs & slabs',
        description:
          'Aggressive toothed upper and lower hydraulic press rollers clamp irregular sawmill slabs, bundled offcuts, and logs up to 500 mm positively.',
        imageKey: 'products/tv-dc/tv-dc-detail-01-dual-press-rollers',
        image: getAsset(
          'products/tv-dc/tv-dc-detail-01-dual-press-rollers',
          'TIMBERVIK TV-DC dual hydraulic toothed press rollers'
        ),
      },
      {
        index: '02',
        title: 'Staggered Drum Rotor',
        subtitle: 'Alloy flying knives & screen control',
        description:
          'Every steel drum rotor is dynamically balanced on CNC equipment and fitted with staggered heat-treated alloy flying knives and replaceable sizing screens.',
        imageKey: 'products/tv-dc/tv-dc-detail-02-staggered-drum-rotor',
        image: getAsset(
          'products/tv-dc/tv-dc-detail-02-staggered-drum-rotor',
          'TIMBERVIK TV-DC dynamically balanced staggered-knife drum rotor'
        ),
      },
      {
        index: '03',
        title: 'Hydraulic Power Station',
        subtitle: 'Upper roller lift & easy maintenance',
        description:
          'Dedicated hydraulic cylinder lift raises the upper roller housing cleanly for rapid knife clearance checks, anvil rotation, and scheduled service.',
        imageKey: 'products/tv-dc/tv-dc-detail-03-hydraulic-drive-station',
        image: getAsset(
          'products/tv-dc/tv-dc-detail-03-hydraulic-drive-station',
          'TIMBERVIK TV-DC hydraulic lift cylinders and drive station'
        ),
      },
      {
        index: '04',
        title: '15–35 mm Plant Chips',
        subtitle: 'Feedstock for pellets, MDF & boilers',
        description:
          'Uniform 15–35 mm wood chips ready to convey directly into a TV-WC1200 hammer mill for <= 5–6 mm pellet sawdust, MDF refiner, or biomass boiler.',
        imageKey: 'products/tv-dc/tv-dc-detail-04-industrial-wood-chips',
        image: getAsset(
          'products/tv-dc/tv-dc-detail-04-industrial-wood-chips',
          'Uniform 15 to 35 mm plant-grade wood chips produced by TIMBERVIK TV-DC'
        ),
      },
    ],
    specColumns: ['Model', 'Power', 'Max Dia.', 'Capacity', 'Weight'],
    specRows: [
      [
        'TV-DC215',
        '30–37 kW Elec. (60–80 HP diesel opt.)',
        '120–150 mm',
        '3–6 t/h',
        '~2.2–2.8 t',
      ],
      [
        'TV-DC216',
        '55 kW Elec. (100–120 HP diesel opt.)',
        '150–200 mm',
        '5–12 t/h',
        '~4.0 t',
      ],
      [
        'TV-DC218',
        '90–110 kW Elec. (180–200 HP opt.)',
        '200–250 mm',
        '10–22 t/h',
        '~7.0 t',
      ],
      [
        'TV-DC2110',
        '160–220 kW Stationary Electric',
        '230–280 mm',
        '25–35 t/h',
        '~8.5–9.5 t',
      ],
      [
        'TV-DC2113',
        '220–315 kW Stationary Electric',
        '300–400 mm',
        '35–50 t/h',
        '~11–12 t',
      ],
      [
        'TV-DC2116',
        '315–400 kW HV/LV Stationary Elec.',
        '400–500 mm',
        '50–80 t/h',
        '~16–22 t',
      ],
    ],
    specFootnote: SPEC_FOOTNOTE,
    freeWearParts: {
      tierBadge: 'COMMERCIAL / INDUSTRIAL · INCLUDED FREE',
      title: 'First Wear-Parts Kit',
      summary:
        'Includes 1 extra set of genuine alloy flying knives & counter-knife with high-tensile bolts + 1 spare belt & hydraulic seal set free of charge.',
      items: [
        '1 extra set of genuine heat-treated alloy flying knives & bed knife with high-tensile bolts',
        '1 spare V-belt drive set and hydraulic seal kit shipped inside the machine crate',
        '12-month non-wear core warranty on drum shaft, rotor housing, main frame, and hydraulic drive',
      ],
    },
    exportConfig: {
      voltageOptions: [...VOLTAGE_OPTIONS],
      emissionNotes:
        'Stationary electric drive standard across TV-DC215–2116 (400V/380V/480V); mobile diesel chassis available on TV-DC215, TV-DC216, and TV-DC218.',
      chassisNotes:
        'Heavy welded channel-steel skid frame for stationary foundation mounting, or yard-tow mobile frame on smaller DC215–218 builds.',
      containerLoading:
        'Detachable flanged discharge hood and modular infeed/outfeed belt conveyors fit TV-DC215–2110 cleanly inside standard 20GP / 40HQ ocean containers.',
      bulletPoints: [
        '380V/50Hz | 480V/60Hz | 220V/60Hz electric drive configurations',
        'Optional diesel mobile chassis on TV-DC215–218',
        'Dynamically balanced drum & hydraulic upper-roller lift',
        'Pairs with chain feeder, outfeed belt & log debarker',
      ],
    },
    caseIds: ['tv-dc-case-01', 'tv-dc-case-02', 'tv-dc-case-03'],
    faqs: [
      {
        question:
          'When should a biomass pellet plant choose a TV-DC drum chipper instead of a TV-PC disc chipper?',
        answer:
          'Choose a TV-DC drum chipper when your feedstock includes mixed sawmill slabs, branches, logging slash, and variable-length offcuts. Drum chippers accept wider, irregular slab bundles via conveyor feeding, whereas disc chippers excel on straight roundwood logs requiring ultra-uniform pulp/OSB chip length.',
      },
      {
        question:
          'What output chip size does the TV-DC series produce, and can it feed a pellet hammer mill?',
        answer:
          'TV-DC drum chippers output 15–35 mm wood chips controlled by knife projection and bottom screen aperture, which feeds directly into a TV-WC1200 hammer mill to produce <= 5–6 mm wood sawdust for biomass pellet mills.',
      },
      {
        question:
          'How are TV-DC218 and larger models packed for sea freight?',
        answer:
          'Discharge hoods, motor brackets, and conveyor sections are flanged for bolt-on assembly so TV-DC215 through TV-DC2110 load cleanly into 20GP or 40HQ containers; TV-DC2113 and TV-DC2116 ship via 40HQ or open-top/flat-rack depending on conveyor length.',
      },
    ],
    seo: {
      title: 'TV-DC Industrial Drum Wood Chipper (3–80 t/h) | TIMBERVIK',
      description:
        'Industrial drum wood chippers from 30 kW to 400 kW (TV-DC215 to TV-DC2116) for biomass pellet plants, MDF/particleboard mills, and timber yards.',
    },
  },

  // 3. TV-PC (Heavy Industrial)
  {
    slug: 'tv-pc',
    "geoSummary": "The TIMBERVIK TV-PC radial disc wood chipper series (TV-PC600 and TV-PC1210) slices straight debarked roundwood logs up to 450 mm and bamboo at 3-45 t/h with 30-250 kW electric or 60-350+ HP diesel power. Its wear-plate armored flywheel disc and quick-set knife cassette produce uniform, minimal-fines chips for pulp, OSB, and particleboard mills.",
    "comparisonTable": {
      "columns": [
        "Engineering Dimension",
        "TV-PC Industrial Disc Wood Chipper (TV-PC600 / TV-PC1210)",
        "TV-DC Industrial Drum Wood Chipper (TV-DC215–2116)"
      ],
      "rows": [
        [
          "Fines & Sliver Control",
          "Fixed radial slicing angle delivers minimal sawdust fines and tight chip thickness uniformity",
          "Screen-controlled drum chipping handles wide irregular shapes with slightly higher fines on brittle dry wood"
        ],
        [
          "Feedstock Shape Requirement",
          "Best on straight debarked roundwood (150–450 mm) and bamboo; crooked brush bridges the spout",
          "Wide rectangular throat with dual hydraulic rollers pulls crooked branches, slabs, and offcuts smoothly"
        ],
        [
          "Discharge Architecture",
          "Top-blower centrifugal chute (truck/pile loading) or bottom discharge onto vibrating chip screen",
          "Bottom or rear belt discharge paired with inclined outfeed conveyor"
        ],
        [
          "Peak Plant Capacity",
          "3–12 t/h (TV-PC600) to 15–45 t/h (TV-PC1210)",
          "3–80 t/h across six frame sizes (TV-DC215 to TV-DC2116)"
        ],
        [
          "Selection Rule",
          "Choose TV-PC for paper pulp mills, OSB/particleboard plants, and export chip yards selling graded low-fines chips from straight logs or bamboo.",
          "Choose TV-DC for biomass power stations, pellet lines, and sawmills processing mixed slabs, edgings, and forestry residues."
        ]
      ],
      "caption": "Selection Boundary: TV-PC vs. TV-DC"
    },
    "operations": [
      {
        "label": "Feedstock Moisture Tolerance:",
        "text": "Green debarked roundwood (25–50% moisture) slices cleanest with lowest fines on a radial disc; very dry brittle logs (< 15% moisture) generate more pin chips and require sharper knife bevels."
      },
      {
        "label": "Wear-Part Maintenance Rhythm:",
        "text": "Maintain tight radial knife-to-anvil clearance via the quick-set knife cassette and inspect armored disc wear plates periodically; sharpen matched knife sets on a straight-blade grinder and pair with an upstream debarker to eliminate bark sand."
      },
      {
        "label": "20GP / 40HQ Container Packing Logic:",
        "text": "Top-blower chutes, angled feed spouts, and motor skids separate at bolted structural flanges so both TV-PC600 and TV-PC1210 load inside standard 40HQ high-cube containers."
      }
    ],
    relatedSolutionSlugs: relatedSolutionSlugs('tv-pc'),
    compareSeriesSlugs: ['tv-dc'],
    showDealerLink: false,
    code: 'TV-PC',
    name: 'Industrial Disc Wood Chipper',
    shortName: 'Industrial Disc Chipper',
    tier: 'heavy-industrial',
    tierLabel: 'Heavy Industrial',
    eyebrow: 'TV-PC SERIES · PULP & PANEL MILL PREP',
    tagline:
      'Heavy balanced radial cutting disc chippers slicing large-diameter logs and bamboo with minimal fines for pulp and OSB plants.',
    summary:
      'Heavy balanced radial cutting disc slicing roundwood logs up to 450 mm and bamboo with minimal fines for paper pulp, OSB, and particleboard mills.',
    flagshipModel: 'TV-PC1210',
    heroCaption: 'SHOWN: TV-PC1210 · MAX DIA. 150–450 MM · 3–45 T/H',
    feedstockTags: [
      'Debarked Roundwood',
      'Large Logs (up to 450 mm)',
      'Bamboo',
      'Mill Slabs',
    ],
    powerTags: ['Electric 380V/480V', 'Heavy Diesel Skid/Mobile'],
    keyMetrics: [
      { label: 'Throughput', value: '3–45 t/h' },
      { label: 'Feed Spec', value: 'Max Dia. 150–450 mm' },
      { label: 'Power', value: '30–250 kW Elec. / Diesel' },
      { label: 'Output', value: 'Pulp & OSB grade chips' },
    ],
    maxDiameterOrFeed: 'Max Dia. 150–450 mm',
    hourlyCapacity: '3–45 t/h',
    outputSpec: 'Uniform pulp & OSB grade chips',
    powerRange: '30–250 kW Electric / 60–350 HP Diesel',
    containerShortNote:
      'Stationary steel skid or mobile chassis shipped in standard 40HQ ocean containers.',
    mainImage: getAsset(
      'products/tv-pc/tv-pc-white-4x3-2k',
      'TIMBERVIK TV-PC1210 Industrial Disc Wood Chipper on heavy steel skid'
    ),
    cutoutImage: getAsset(
      'products/tv-pc/tv-pc-cutout',
      'TIMBERVIK TV-PC1210 Industrial Disc Wood Chipper transparent cutout'
    ),
    sellingPoints: [
      '01 · Heavy Balanced Radial Disc',
      '02 · Uniform Low-Fines Chip Grade',
      '03 · Quick-Set Knife Cassette',
    ],
    details: [
      {
        index: '01',
        title: 'Radial Cutting Disc',
        subtitle: 'Wear-plate armored balanced steel disc',
        description:
          'Thick stress-relieved solid steel flywheel disc armored with replaceable wear plates delivers high rotational inertia and clean radial slicing.',
        imageKey: 'products/tv-pc/tv-pc-detail-01-open-radial-disc',
        image: getAsset(
          'products/tv-pc/tv-pc-detail-01-open-radial-disc',
          'TIMBERVIK TV-PC open radial cutting disc showing armored wear plates and knives'
        ),
      },
      {
        index: '02',
        title: 'Precision Knife Cassette',
        subtitle: 'Micro-adjustable chip length geometry',
        description:
          'Quick-set knife clamps and precision-ground counter-knives maintain tight chip-length tolerances with minimal sawdust fines.',
        imageKey: 'products/tv-pc/tv-pc-detail-02-knife-cassette',
        image: getAsset(
          'products/tv-pc/tv-pc-detail-02-knife-cassette',
          'TIMBERVIK TV-PC precision alloy knife cassette assembly'
        ),
      },
      {
        index: '03',
        title: 'CNC Bearing Housing',
        subtitle: 'Heavy spherical roller shaft support',
        description:
          'CNC-bored twin spherical roller bearing blocks keep main-shaft runout minimal under continuous heavy-log shock loads.',
        imageKey: 'products/tv-pc/tv-pc-detail-03-spout-bearing-housing',
        image: getAsset(
          'products/tv-pc/tv-pc-detail-03-spout-bearing-housing',
          'TIMBERVIK TV-PC heavy CNC-machined spherical roller bearing housing'
        ),
      },
      {
        index: '04',
        title: 'Pulp & OSB Grade Chips',
        subtitle: 'Minimal fines & consistent thickness',
        description:
          'Clean-sheared, low-fines wood chips meet strict chip-length grading specifications for chemical pulp digesters, OSB flakers, and particleboard lines.',
        imageKey: 'products/tv-pc/tv-pc-detail-04-pulp-grade-chips',
        image: getAsset(
          'products/tv-pc/tv-pc-detail-04-pulp-grade-chips',
          'Uniform low-fines pulp and OSB grade wood chips from TIMBERVIK TV-PC'
        ),
      },
    ],
    specColumns: ['Model / Build', 'Power', 'Max Dia.', 'Capacity', 'Typical Duty'],
    specRows: [
      [
        'TV-PC600 (Electric)',
        '30–75 kW Electric',
        '150–250 mm',
        '3–12 t/h',
        'Stationary Base · Timber & Bamboo Chipping',
      ],
      [
        'TV-PC600 (Diesel)',
        '60–120 HP Diesel',
        '150–250 mm',
        '3–12 t/h',
        'Optional Mobile Frame · Yard Chipping',
      ],
      [
        'TV-PC1210 (Electric)',
        '110–250 kW Electric',
        '280–450 mm',
        '15–45 t/h',
        'Forced-Infeed Stationary · Pulp & OSB Mills',
      ],
      [
        'TV-PC1210 (Diesel)',
        'High-HP Industrial Diesel',
        '280–450 mm',
        '15–45 t/h',
        'Heavy Skid / Mobile · Mill & Port Chip Yard',
      ],
    ],
    specFootnote: SPEC_FOOTNOTE,
    freeWearParts: {
      tierBadge: 'COMMERCIAL / INDUSTRIAL · INCLUDED FREE',
      title: 'First Wear-Parts Kit',
      summary:
        'Includes 1 extra set of genuine radial knives & counter-knife with high-tensile bolts + 1 spare drive belt & seal set shipped free with every unit.',
      items: [
        '1 extra set of radial alloy knives & counter-knife with high-tensile clamping bolts',
        '1 spare set of drive V-belts and bearing housing seal kit',
        '12-month structural warranty covering disc, main shaft, bearing housings, and base frame',
      ],
    },
    exportConfig: {
      voltageOptions: [...VOLTAGE_OPTIONS],
      emissionNotes:
        'Electric builds require zero engine emission certification; diesel yard builds available in standard export spec or EPA / EU Stage V upon request.',
      chassisNotes:
        'Heavy welded I-beam stationary skid standard; top-blower or bottom-discharge chute layout configurable to existing mill conveyors.',
      containerLoading:
        'Top-blower chute, feed spout, and main motor skid separate at bolted flanges to pack cleanly inside standard 40HQ containers.',
      bulletPoints: [
        'Stationary electric (380V/50Hz | 480V/60Hz | 220V/60Hz)',
        'Optional mobile diesel chassis for remote yard chipping',
        'Top-blower or bottom-discharge chute layout',
        'Pairs directly with log debarkers & vibrating chip screens',
      ],
    },
    caseIds: ['tv-pc-case-01', 'tv-pc-case-02', 'tv-pc-case-03'],
    faqs: [
      {
        question:
          'Why do pulp mills and OSB plants specify a TV-PC disc chipper over a drum chipper?',
        answer:
          'A radial cutting disc slices logs at a fixed geometric angle against the counter-knife, producing highly uniform chip length and thickness with very low fines and pin chips—critical for pulp digester yield and panel-board resin efficiency.',
      },
      {
        question:
          'Can the TV-PC series process bamboo and debarked plantation eucalyptus?',
        answer:
          'Yes. Both TV-PC600 and TV-PC1210 are engineered for dense hardwoods, eucalyptus, pine, and fibrous bamboo culms, and pair seamlessly with upstream trough or ring log debarkers.',
      },
      {
        question:
          'What discharge options are offered for mill integration?',
        answer:
          'Machines can be supplied with either an overhead centrifugal blower chute for truck/pile discharge or a bottom-discharge housing feeding directly onto a vibrating chip screen and belt conveyor.',
      },
    ],
    seo: {
      title: 'TV-PC Industrial Disc Wood Chipper (3–45 t/h) | TIMBERVIK',
      description:
        'Heavy-duty radial disc wood chippers (TV-PC600, TV-PC1210) slicing logs up to 450 mm for pulp mills, OSB, particleboard, and export chip yards.',
    },
  },

  // 4. TV-SR (Heavy Industrial)
  {
    slug: 'tv-sr',
    "geoSummary": "The TIMBERVIK TV-SR / TV-DS series pairs low-RPM, high-torque dual-shaft electric shredders (TV-DS800/1200, 37-250 kW, 3-25 t/h) with the grapple-fed TV-SR3000 rotary tub stump crusher (200-315 kW electric or 300-450 HP diesel, 15-40 t/h). It handles whole pallets, bulky furniture, and 1.2-2.4 m uprooted stumps without manual pre-splitting.",
    "comparisonTable": {
      "columns": [
        "Engineering Dimension",
        "TV-SR / TV-DS Dual-Shaft & Stump Crusher (TV-DS800–1200 / SR3000)",
        "TV-PS Pallet & Formwork Crusher (TV-PS1200–1600 / PST / HG)"
      ],
      "rows": [
        [
          "Feed Geometry",
          "Top-loaded wide shear chamber (TV-DS) or grapple-fed 1.2–2.4 m rotating tub (TV-SR3000)",
          "Horizontal 1200–1800 mm steel slat chain apron conveyor with hydraulic press rollers"
        ],
        [
          "Impurity & Root Tolerance",
          "Highest tolerance for soil-laden stumps, heavy steel brackets, and awkward furniture frames",
          "High tolerance for pallet nails, staples, and formwork ties with PLC overload reverse"
        ],
        [
          "Noise & Dust Profile",
          "Low-RPM shearing on TV-DS produces minimal airborne dust and low acoustic load",
          "High-energy impact crushing maximizes throughput; requires enclosed discharge or misting"
        ],
        [
          "Output Specification",
          "Coarse primary shred (requires secondary TV-PS/TV-WC if uniform boiler or pellet sizing is needed)",
          "Calibrated 30–80 mm nail-free fuel chips ready for industrial biomass boilers"
        ],
        [
          "Selection Rule",
          "Choose TV-SR / TV-DS for whole 1.2–2.4 m tree stumps or low-dust primary pre-shredding of heavy-impurity timber.",
          "Choose TV-PS when steady pallet/formwork streams require single-pass 30–80 mm fuel output with integrated overband iron extraction."
        ]
      ],
      "caption": "Selection Boundary: TV-SR / TV-DS vs. TV-PS"
    },
    "operations": [
      {
        "label": "Feedstock Moisture Tolerance:",
        "text": "Tolerates high-moisture freshly uprooted stumps and green root balls (up to 50–60% moisture on TV-SR3000) as well as dry demolition timber (TV-DS800/1200); shake loose soil and stones from root balls prior to tub loading to extend hammer life."
      },
      {
        "label": "Wear-Part Maintenance Rhythm:",
        "text": "Monitor heat-treated alloy claw edge clearance and locking spacers on TV-DS weekly, and check TV-SR3000 bottom hammer tips daily during abrasive soil-laden stump campaigns; maintain planetary reducer oil changes on schedule."
      },
      {
        "label": "20GP / 40HQ Container Packing Logic:",
        "text": "Top feed hoppers and service ladders unbolt at flange joints so TV-DS800 and TV-DS1200 pack cleanly inside standard 40HQ containers; TV-SR3000 ships via 40HQ or flat-rack depending on rotary tub diameter and axle configuration."
      }
    ],
    relatedSolutionSlugs: relatedSolutionSlugs('tv-sr'),
    compareSeriesSlugs: ['tv-ps'],
    showDealerLink: false,
    code: 'TV-SR',
    name: 'Dual-Shaft Wood Shredder & Stump Crusher',
    shortName: 'Dual-Shaft & Stump Crusher',
    tier: 'heavy-industrial',
    tierLabel: 'Heavy Industrial',
    eyebrow: 'TV-SR / TV-DS SERIES · PRIMARY HEAVY REDUCTION',
    tagline:
      'Low-RPM high-torque dual-shaft shredders and grapple-fed rotary stump crushers for 1.2–2.4 m stumps and bulky nailed waste.',
    summary:
      'Low-RPM high-torque alloy claw rotors and grapple-fed rotary tub crushers built for 1.2–2.4 m stumps, roots, whole pallets, and high-impurity waste timber.',
    flagshipModel: 'TV-DS1200 / TV-SR3000',
    heroCaption: 'SHOWN: TV-DS1200 · STUMPS UP TO 2.4 M / BULKY WASTE · 3–40 T/H',
    feedstockTags: [
      '1.2–2.4 m Tree Stumps',
      'Root Balls & Soil-Contaminated Wood',
      'Whole Pallets & Furniture',
      'Bulky Demolition Timber',
    ],
    powerTags: ['Dual-Motor Electric', '300–450 HP Diesel (SR3000)'],
    keyMetrics: [
      { label: 'Throughput', value: '3–40 t/h' },
      { label: 'Feed Spec', value: 'Whole pallets / 1.2–2.4 m stumps' },
      { label: 'Power', value: '37–315 kW / 300–450 HP' },
      { label: 'Output', value: 'Primary coarse shred' },
    ],
    maxDiameterOrFeed: '1.2–2.4 m stumps / whole pallets',
    hourlyCapacity: '3–40 t/h',
    outputSpec: 'Primary coarse shred / torn chips',
    powerRange: '37–315 kW Dual Electric / 300–450 HP Diesel',
    containerShortNote:
      'Bolted hopper and planetary drive assembly framed for 40HQ or flat-rack export.',
    mainImage: getAsset(
      'products/tv-sr/tv-sr-white-4x3-2k',
      'TIMBERVIK TV-DS1200 Dual-Shaft Wood Shredder with electrical control cabinet'
    ),
    cutoutImage: getAsset(
      'products/tv-sr/tv-sr-cutout',
      'TIMBERVIK TV-DS1200 Dual-Shaft Wood Shredder transparent cutout'
    ),
    sellingPoints: [
      '01 · Low-RPM High-Torque Shearing',
      '02 · Nail, Root & Impurity Tolerant',
      '03 · Smart PLC Auto-Reverse Control',
    ],
    details: [
      {
        index: '01',
        title: 'Alloy Claw Cutters',
        subtitle: 'Heat-treated multi-hook shear steel',
        description:
          'Thick hardened alloy claw discs bite into bulky pallets, furniture panels, and fibrous roots without shattering on incidental nails or grit.',
        imageKey: 'products/tv-sr/tv-sr-detail-01-alloy-claw-blades',
        image: getAsset(
          'products/tv-sr/tv-sr-detail-01-alloy-claw-blades',
          'TIMBERVIK TV-DS1200 heat-treated alloy claw shredder blades'
        ),
      },
      {
        index: '02',
        title: 'Twin Counter-Rotors',
        subtitle: 'High-torque low-speed tearing action',
        description:
          'Synchronized counter-rotating hexagonal shafts generate massive shearing torque at low RPM with low airborne dust and low noise.',
        imageKey: 'products/tv-sr/tv-sr-detail-02-dual-shaft-rotors',
        image: getAsset(
          'products/tv-sr/tv-sr-detail-02-dual-shaft-rotors',
          'TIMBERVIK TV-DS1200 interlocking dual-shaft counter-rotating rotors'
        ),
      },
      {
        index: '03',
        title: 'Bolted Shear Chamber',
        subtitle: 'Modular replaceable wear-liner housing',
        description:
          'Heavy bolted steel chamber walls and replaceable side wear liners simplify single-rotor servicing and long-term body refurbishment.',
        imageKey: 'products/tv-sr/tv-sr-detail-03-bolted-cutting-chamber',
        image: getAsset(
          'products/tv-sr/tv-sr-detail-03-bolted-cutting-chamber',
          'TIMBERVIK TV-DS1200 bolted heavy cutting chamber with service ladder'
        ),
      },
      {
        index: '04',
        title: 'Dual Gearboxes & PLC',
        subtitle: 'Planetary reducers & overload reverse',
        description:
          'Dual hardened/planetary gearboxes controlled by smart PLC current-sensing automatically reverse when uncrushable tramp metal enters.',
        imageKey: 'products/tv-sr/tv-sr-detail-04-dual-gearbox-control',
        image: getAsset(
          'products/tv-sr/tv-sr-detail-04-dual-gearbox-control',
          'TIMBERVIK TV-DS1200 dual planetary gearboxes and PLC control cabinet'
        ),
      },
    ],
    specColumns: ['Model', 'Power', 'Feed Capacity', 'Output', 'Architecture'],
    specRows: [
      [
        'TV-DS800',
        '37–90 kW Dual Electric',
        'Whole Pallets / Waste Furniture',
        '3–10 t/h',
        'Low-RPM Dual-Shaft + Hardened Reducers',
      ],
      [
        'TV-DS1200',
        '110–250 kW Dual Electric',
        'Nailed Formwork / Roots / Bulk Waste',
        '10–25 t/h',
        'Heavy Alloy Box + Planetary Reducers',
      ],
      [
        'TV-SR3000',
        '200–315 kW Elec. / 300–450 HP Diesel',
        '1.2–2.4 m Whole Tree Stumps',
        '15–40 t/h',
        'Rotary Feed Tub + Bottom Hammer Rotor',
      ],
    ],
    specFootnote: SPEC_FOOTNOTE,
    freeWearParts: {
      tierBadge: 'HEAVY INDUSTRIAL · INCLUDED FREE',
      title: 'Commissioning Wear-Parts Starter Kit',
      summary:
        'Commissioning wear-parts starter kit included free with every shredder or stump crusher. Optional 1–2 year bundled cutter & bearing packs available.',
      items: [
        'Commissioning starter kit of spare alloy claw cutters / hammer tips & locking spacers',
        '12-month non-wear core warranty covering main shafts, planetary gearboxes, and welded frame',
        'Optional overband magnetic separator and discharge conveyor integration',
      ],
    },
    exportConfig: {
      voltageOptions: [...VOLTAGE_OPTIONS],
      emissionNotes:
        'TV-DS800 and TV-DS1200 run on dual electric motors (zero local engine emissions); TV-SR3000 is available in 200–315 kW electric or 300–450 HP diesel mobile spec.',
      chassisNotes:
        'Heavy skid-mounted stationary frame with inspection platform on TV-DS; heavy tri-axle yard trailer or stationary base on TV-SR3000.',
      containerLoading:
        'Top feed hopper unbolts cleanly at flange joints so TV-DS800/1200 load into 40HQ containers; TV-SR3000 ships via 40HQ / flat-rack depending on tub diameter.',
      bulletPoints: [
        'Dual-motor electric (380V/50Hz | 480V/60Hz | 220V/60Hz)',
        '300–450 HP diesel mobile option on TV-SR3000',
        'Direct grapple or wheel-loader feeding with zero pre-splitting',
        'Integrates with overband magnets & secondary grinders',
      ],
    },
    caseIds: ['tv-sr-case-01', 'tv-sr-case-02', 'tv-sr-case-03'],
    faqs: [
      {
        question:
          'What is the difference between the TV-DS dual-shaft shredder and the TV-SR3000 rotary stump crusher?',
        answer:
          'TV-DS800 and TV-DS1200 use low-RPM, high-torque counter-rotating shafts for low-dust, quiet primary shredding of whole pallets, furniture, and nailed crates. TV-SR3000 uses a massive grapple-fed rotating tub above a bottom hammer rotor specifically to swallow 1.2–2.4 m uprooted tree stumps and rubber/oil-palm root balls directly without pre-splitting.',
      },
      {
        question:
          'How does the TV-DS series prevent damage from tramp iron and steel brackets?',
        answer:
          'Its PLC monitors motor current in real time; upon encountering oversized tramp steel, both shafts pause and automatically reverse for a programmed cycle to clear the obstruction and protect the planetary gearboxes.',
      },
      {
        question:
          'Can TV-DS1200 feed a secondary TV-PS or TV-WC line?',
        answer:
          'Yes. Many biomass power and recycling lines install TV-DS1200 as the primary volume-reduction stage followed by an overband magnetic separator and a secondary grinder or pellet hammer mill.',
      },
    ],
    seo: {
      title: 'TV-SR Dual-Shaft Wood Shredder & Stump Crusher | TIMBERVIK',
      description:
        'Heavy-duty dual-shaft wood shredders (TV-DS800, TV-DS1200) and rotary stump crushers (TV-SR3000) handling 1.2–2.4 m stumps and nailed bulky timber at 3–40 t/h.',
    },
  },

  // 5. TV-BC (Commercial & Municipal)
  {
    slug: 'tv-bc',
    "geoSummary": "The TIMBERVIK TV-BC mobile brush chipper series (TV-BC150 to TV-BC450 and remote-tracked TV-BCT) delivers 32-450 HP diesel power across 120-500 mm branch diameters at 1.5-30 t/h. Dual hydraulic press rollers, perimeter safety interlocks, and bolted 360-degree detachable chutes serve municipal arborist fleets and wet tropical plantations; yard-tow chassis is standard with optional braked highway axle.",
    "comparisonTable": {
      "columns": [
        "Engineering Dimension",
        "TV-BC Mobile Diesel & Tracked Brush Chipper (TV-BC150–450 / BCT)",
        "TV-PTO Tractor 3-Point Hitch Chipper (TV-PTO100S–250R)"
      ],
      "rows": [
        [
          "Power Architecture",
          "Onboard 32–450 HP diesel engine (autonomous operation without tractor)",
          "Driven by customer's existing 18–110 HP farm tractor via guarded 540 RPM PTO shaft"
        ],
        [
          "Tier 1 Emission Compliance",
          "Standard export diesels for Tier 2/3; EU/US/AU fleets must specify certified EPA Tier 4 / EU Stage V engine option",
          "Zero onboard combustion engine — completely bypasses EU Stage V and US EPA Tier 4 import filings"
        ],
        [
          "Mobility & Terrain",
          "Towable behind crew trucks (yard-tow standard; optional braked highway axle) or remote-tracked (TV-BCT)",
          "Follows any Cat I/II 3-point hitch tractor through orchards, mud, and rural estates"
        ],
        [
          "Max Feed & Throughput",
          "120–350 mm (up to 500 mm on TV-BC450 grapple station); 1.5–30 t/h",
          "100–300 mm (4\"–12\"); 2–10 t/h class"
        ],
        [
          "Selection Rule",
          "Choose TV-BC for municipal arborist fleets without tractors, highway/utility crews, or off-grid tropical oil-palm and rubberwood plantations.",
          "Choose TV-PTO when buyers already own 18–110 HP tractors and want lowest landed cost with zero diesel emission compliance hurdles."
        ]
      ],
      "caption": "Selection Boundary: TV-BC vs. TV-PTO"
    },
    "operations": [
      {
        "label": "Feedstock Moisture Tolerance:",
        "text": "Built for fresh green canopy limbs and high-moisture fibrous tropical brush (50–65% moisture on oil-palm fronds and rubberwood branches) using dual hydraulic press rollers, no-stress RPM feed control, and tight anti-wrap wiper clearances."
      },
      {
        "label": "Wear-Part Maintenance Rhythm:",
        "text": "Flip or resharpen reversible alloy chipper blades and inspect the bed knife every 25–50 operating hours (shorter on gritty roadside timber), lubricate grouped bearing grease points daily, and service diesel fuel/water separators on schedule."
      },
      {
        "label": "20GP / 40HQ Container Packing Logic:",
        "text": "The 360-degree discharge chute unbolts at a structural flange and the infeed tray folds flat, lowering shipping height so multiple TV-BC150 or TV-BC200 units pack efficiently inside 20GP or 40HQ containers; exact counts are fixed on the factory packing drawing."
      }
    ],
    relatedSolutionSlugs: relatedSolutionSlugs('tv-bc'),
    compareSeriesSlugs: ['tv-pto', 'tv-mc'],
    showDealerLink: false,
    code: 'TV-BC',
    name: 'Mobile Diesel & Tracked Brush Chipper',
    shortName: 'Mobile Brush Chipper',
    tier: 'commercial-municipal',
    tierLabel: 'Commercial & Municipal',
    eyebrow: 'TV-BC SERIES · MUNICIPAL & ARBORIST FLEET',
    tagline:
      'Wheel-tow and remote-tracked hydraulic brush chippers (120–350 mm+) with 360-degree detachable export chutes.',
    summary:
      'Wheel-tow and remote-control tracked brush chippers with dual hydraulic press rollers, perimeter safety interlock bar, and 360-degree detachable discharge chute.',
    flagshipModel: 'TV-BC200 / TV-BCT',
    heroCaption: 'SHOWN: TV-BC200 · MAX DIA. 120–350 MM · 1.5–15 T/H (UP TO 30 T/H)',
    feedstockTags: [
      'Arborist Brush & Limbs',
      'Municipal Canopy Prunings',
      'Oil Palm Fronds & Rubberwood',
      'Highway Slope Clearing',
    ],
    powerTags: ['32–450 HP Diesel', 'EPA / Stage V Optional', 'Tracked Self-Propelled'],
    keyMetrics: [
      { label: 'Throughput', value: '1.5–15 t/h (up to 30 t/h)' },
      { label: 'Feed Spec', value: 'Max Dia. 120–350 mm' },
      { label: 'Power', value: '32–220 HP Diesel' },
      { label: 'Output', value: '20–50 mm wood chips' },
    ],
    maxDiameterOrFeed: 'Max Dia. 120–350 mm (up to 500 mm on BC450)',
    hourlyCapacity: '1.5–15 t/h (up to 30 t/h)',
    outputSpec: '20–50 mm mulch & biomass chips',
    powerRange: '32–220 HP Diesel (up to 450 HP on BC450)',
    containerShortNote:
      'Flanged bolt-on chute fits multiple units per 20GP / 40HQ; yard-tow standard, highway axle opt.',
    mainImage: getAsset(
      'products/tv-bc/tv-bc-white-4x3-2k',
      'TIMBERVIK TV-BC200 Mobile Diesel Brush Chipper on towable chassis'
    ),
    cutoutImage: getAsset(
      'products/tv-bc/tv-bc-cutout',
      'TIMBERVIK TV-BC200 Mobile Diesel Brush Chipper transparent cutout'
    ),
    sellingPoints: [
      '01 · Dual Hydraulic Press Rollers',
      '02 · Interlock Safety Feed Bar',
      '03 · 360° Detachable Export Chute',
    ],
    details: [
      {
        index: '01',
        title: 'Safety Interlock Hopper',
        subtitle: 'Emergency stop & roller reverse bar',
        description:
          'Wide flared infeed hopper with three-position perimeter safety bar triggers instant hydraulic roller stop or reverse in emergency.',
        imageKey: 'products/tv-bc/tv-bc-detail-01-feed-safety',
        image: getAsset(
          'products/tv-bc/tv-bc-detail-01-feed-safety',
          'TIMBERVIK TV-BC wide feed hopper with perimeter safety interlock bar'
        ),
      },
      {
        index: '02',
        title: '360° Bolt-On Chute',
        subtitle: 'Detachable flange cuts sea freight',
        description:
          '360-degree rotating discharge chute with adjustable deflector attaches via bolted flange, reducing shipping height for 20GP / 40HQ containers.',
        imageKey: 'products/tv-bc/tv-bc-detail-02-chute-build',
        image: getAsset(
          'products/tv-bc/tv-bc-detail-02-chute-build',
          'TIMBERVIK TV-BC 360-degree flanged detachable discharge chute'
        ),
      },
      {
        index: '03',
        title: 'Easy-Service Engine Bay',
        subtitle: 'Centralized grease manifold & filters',
        description:
          'Hinged acoustic side hoods open wide for fast access to diesel fuel/oil filters, radiator screen, and grouped bearing grease nipples.',
        imageKey: 'products/tv-bc/tv-bc-detail-03-engine-service',
        image: getAsset(
          'products/tv-bc/tv-bc-detail-03-engine-service',
          'TIMBERVIK TV-BC centralized diesel engine service bay and grease manifold'
        ),
      },
      {
        index: '04',
        title: '20–50 mm Mulch Chips',
        subtitle: 'High-velocity throw into dump beds',
        description:
          'Consistent 20–50 mm wood chips thrown forcefully into municipal tipper beds or left on orchard floors for moisture-retaining mulch.',
        imageKey: 'products/tv-bc/tv-bc-detail-04-output-chips',
        image: getAsset(
          'products/tv-bc/tv-bc-detail-04-output-chips',
          'Consistent 20 to 50 mm arborist wood chips discharged by TIMBERVIK TV-BC'
        ),
      },
    ],
    specColumns: ['Model', 'Power', 'Max Dia.', 'Capacity', 'Chassis & Feed'],
    specRows: [
      [
        'TV-BC150',
        '32–40 HP Diesel',
        '120–150 mm',
        '1.5–2.5 t/h',
        'Single-Axle Yard Tow · Forced Press Roller',
      ],
      [
        'TV-BC200',
        '50–75 HP Diesel',
        '160–200 mm',
        '2.5–4.0 t/h',
        'Towable · Dual Hydraulic + Auto-Reverse',
      ],
      [
        'TV-BC250',
        '100–130 HP 4-Cyl. Diesel',
        '200–250 mm',
        '5–8 t/h',
        'Heavy Tow · Smart Anti-Jam Feed Control',
      ],
      [
        'TV-BC300',
        '160–220 HP Diesel',
        '280–350 mm',
        '8–15 t/h',
        'Tandem Axle · High-Flow Hydraulic Feed',
      ],
      [
        'TV-BCT',
        '50–220 HP Diesel',
        '160–320 mm',
        '3–12 t/h',
        'Remote-Control Tracked Undercarriage',
      ],
      [
        'TV-BC450',
        '260–450 HP Diesel',
        '400–500 mm',
        '15–30 t/h',
        'Heavy Trailer + Hydraulic Log Grapple Crane',
      ],
    ],
    specFootnote: SPEC_FOOTNOTE,
    freeWearParts: {
      tierBadge: 'COMMERCIAL TIER · INCLUDED FREE',
      title: 'First Wear-Parts Kit',
      summary:
        'Includes 1 extra set of genuine alloy blades & counter-knife with high-tensile bolts + 1 spare belt & hydraulic seal set free of charge.',
      items: [
        '1 extra set of reversible alloy chipper blades & bed knife with high-tensile mounting bolts',
        '1 spare drive belt set and hydraulic cylinder/motor seal kit',
        '12-month warranty on non-wear structural components (rotor, chassis, frame, hydraulic pump)',
      ],
    },
    exportConfig: {
      voltageOptions: ['12V / 24V DC Engine Electrical System'],
      emissionNotes:
        'Available with cost-effective domestic diesel engines (for Southeast Asia, Latin America, Africa, Middle East) or optional EPA Tier 4 / EU Stage V compliant engines for North America and EU markets.',
      chassisNotes:
        'Off-road / yard-use towable standard; optional braked highway axle with 2" US ball coupler, 50 mm EU ball hitch, or pintle ring and lighting kit.',
      containerLoading:
        'Flanged 360-degree discharge chute and foldable feed tray bolt off cleanly so multiple TV-BC150/200 units pack tightly inside 20GP or 40HQ containers.',
      bulletPoints: [
        'Off-road / yard-use towable standard; optional braked highway axle',
        '2" US or 50 mm EU hitch ball coupler options',
        'Optional EPA Tier 4 / EU Stage V compliant diesel engines',
        'Remote-control rubber/steel tracks on TV-BCT; crane station on TV-BC450',
      ],
    },
    caseIds: ['tv-bc-case-01', 'tv-bc-case-02', 'tv-bc-case-03'],
    faqs: [
      {
        question:
          'Is the TV-BC chassis rated for public highway towing or yard use?',
        answer:
          'Off-road / yard-use towable standard; optional braked highway axle with overrun/electric brakes, DOT/ECE lighting, and 2" US ball or 50 mm EU ball hitch can be specified to match your local road-registration rules.',
      },
      {
        question:
          'Can TV-BC200 and TV-BC250 chip wet tropical palm fronds and fibrous rubberwood without wrapping?',
        answer:
          'Yes. Dual hydraulic press rollers combined with anti-wrapping rotor clearances and no-stress feed control prevent long fibrous strands like oil palm fronds and rubberwood branches from binding around the shaft.',
      },
      {
        question:
          'How do emission rules work when importing diesel chippers into Europe or North America?',
        answer:
          'For EU Stage V and US EPA Tier 4 markets, we supply certified EPA/Stage V engine options on TV-BC models, or recommend our engine-free TV-PTO tractor series (18–110 HP) which bypasses non-road engine emission hurdles entirely.',
      },
    ],
    seo: {
      title: 'TV-BC Mobile Diesel & Tracked Brush Chipper | TIMBERVIK',
      description:
        'Mobile diesel brush chippers (32–450 HP, 120–500 mm capacity) including TV-BCT tracked units and TV-BC450 grapple stations for arborist and forestry fleets.',
    },
  },

  // 6. TV-WC (Commercial & Municipal)
  {
    slug: 'tv-wc',
    "geoSummary": "The TIMBERVIK TV-WC sawdust mill and heavy hammer mill series (TV-WC420 to TV-WC1200) grinds wood chips, slabs, and branches up to 300 mm into 1-12 mm sawdust at 0.3-10 t/h using 7.5-160 kW electric or 15-100 HP diesel drives. Quick-swap 4-6 mm screens calibrate <= 5-6 mm wood fiber specifically for biomass pellet ring dies.",
    "comparisonTable": {
      "columns": [
        "Engineering Dimension",
        "TV-WC Sawdust Mill & Heavy Hammer Mill (TV-WC420–1200)",
        "TV-WS Wood Shaving Machine (TV-WS420–1000)"
      ],
      "rows": [
        [
          "Cutting Mechanism",
          "Pre-chipping knives (WC420–1000) + high-speed teardrop hammer rotor + 1–12 mm perforated screen",
          "Staggered helical planer knives slicing clean flakes against pneumatic hold-down timber feed"
        ],
        [
          "Output Morphology & Size",
          "1–12 mm granular/fibrous wood sawdust (<= 5–6 mm pellet grade; 2–4 mm charcoal briquette grade)",
          "0.2–1.5 mm soft, springy, low-dust curled wood flakes (zero sharp splinters)"
        ],
        [
          "Rated Capacity & Power",
          "0.3–10 t/h; 7.5–160 kW electric or 15–100 HP diesel (WC420–1000)",
          "0.2–2.5 t/h; 7.5–75 kW electric or optional diesel"
        ],
        [
          "Target Industries",
          "Biomass wood pellet plants, charcoal briquette extruders, wood-flour and mushroom substrate mills",
          "Equine stables, poultry houses, dairy cattle barns, and bagged retail pet bedding plants"
        ],
        [
          "Selection Rule",
          "Choose TV-WC when you need calibrated fine sawdust (<= 5–6 mm) for pelletizing, briquetting, or boiler suspension firing.",
          "Choose TV-WS when producing dust-sensitive, absorbent curled shavings for horse, poultry, or dairy bedding."
        ]
      ],
      "caption": "Selection Boundary: TV-WC vs. TV-WS"
    },
    "operations": [
      {
        "label": "Feedstock Moisture Tolerance:",
        "text": "Single-pass TV-WC420–1000 handles air-dried branches and slabs up to ~30–35% moisture, but industrial fine grinding through 4–6 mm screens on TV-WC1200 achieves highest t/h and lowest specific kWh/t at 10–18% moisture (dry green chips before fine hammer milling to prevent screen blinding)."
      },
      {
        "label": "Wear-Part Maintenance Rhythm:",
        "text": "Flip four-corner reversible tungsten-edge hammers evenly across all four corners before replacement to keep rotor balance intact, and inspect 1–12 mm perforated screens via the quick-clamp side doors when sawdust particle size drifts upward."
      },
      {
        "label": "20GP / 40HQ Container Packing Logic:",
        "text": "TV-WC420–800 ship in fumigation-free ISPM-15 plywood crates suitable for mixed dealer containers; TV-WC1000 and belt-fed TV-WC1200 pack steel-braced inside 20GP/40HQ containers with cyclone ducting and baghouse sections nested efficiently."
      }
    ],
    relatedSolutionSlugs: relatedSolutionSlugs('tv-wc'),
    compareSeriesSlugs: ['tv-ws'],
    showDealerLink: false,
    code: 'TV-WC',
    name: 'Sawdust Mill & Heavy Hammer Mill',
    shortName: 'Sawdust & Hammer Mill',
    tier: 'commercial-municipal',
    tierLabel: 'Commercial & Municipal',
    eyebrow: 'TV-WC SERIES · PELLET & BRIQUETTE PREP',
    tagline:
      'Teardrop-chamber wood crushers and hammer mills (0.3–10 t/h) producing calibrated <= 5–6 mm sawdust for biomass pellets.',
    summary:
      'Teardrop hammer chamber with quick-swap 1–12 mm perforated screens producing <= 5–6 mm fine wood sawdust for biomass pelletizing, briquetting, and charcoal plants.',
    flagshipModel: 'TV-WC1200',
    heroCaption: 'SHOWN: TV-WC1200 · DIRECT SAWDUST IN ONE PASS · 0.3–10 T/H',
    feedstockTags: [
      'Wood Chips (15–35 mm)',
      'Mill Offcuts & Slabs',
      'Branches & Trimmings',
      'Dry Timber Scraps',
    ],
    powerTags: ['Electric 380V/480V/220V', 'Diesel Mobile (WC420–1000)'],
    keyMetrics: [
      { label: 'Throughput', value: '0.3–10 t/h' },
      { label: 'Feed Spec', value: 'Dia. 100–300 mm / 1200 mm belt' },
      { label: 'Power', value: '7.5–160 kW Elec. / Diesel' },
      { label: 'Output', value: '1–12 mm fine sawdust' },
    ],
    maxDiameterOrFeed: 'Dia. 100–300 mm / 1200 mm belt',
    hourlyCapacity: '0.3–10 t/h',
    outputSpec: '1–12 mm fine sawdust (<= 5–6 mm pellet grade)',
    powerRange: '7.5–160 kW Electric / 15–100 HP Diesel',
    containerShortNote:
      'Fumigation-free plywood crates for TV-WC420–800; steel-braced 20GP / 40HQ for WC1000–1200.',
    mainImage: getAsset(
      'products/tv-wc/tv-wc-white-4x3-2k',
      'TIMBERVIK TV-WC1200 Industrial Wood Crusher and Hammer Mill'
    ),
    cutoutImage: getAsset(
      'products/tv-wc/tv-wc-cutout',
      'TIMBERVIK TV-WC1200 Heavy Hammer Mill transparent cutout'
    ),
    sellingPoints: [
      '01 · Teardrop Hammer Chamber',
      '02 · 1–12 mm Quick-Swap Screens',
      '03 · Pellet & Charcoal Grade Output',
    ],
    details: [
      {
        index: '01',
        title: 'Balanced Hammer Rotor',
        subtitle: 'Hardened tungsten-edge hammers',
        description:
          'Dynamically balanced rotor fitted with four-corner reversible tungsten-carbide tipped hammers maximizes impact life on abrasive timber.',
        imageKey: 'products/tv-wc/tv-wc-detail-01-hammer-rotor-chamber',
        image: getAsset(
          'products/tv-wc/tv-wc-detail-01-hammer-rotor-chamber',
          'TIMBERVIK TV-WC teardrop hammer mill rotor chamber with hardened hammers'
        ),
      },
      {
        index: '02',
        title: 'Quick-Clamp Screens',
        subtitle: 'Fast aperture swap from 1 to 12 mm',
        description:
          'Spring-loaded cam clamps hold 360-degree perforated steel screens securely while allowing rapid aperture changes from 1 mm to 12 mm.',
        imageKey: 'products/tv-wc/tv-wc-detail-02-dual-screen-clamps',
        image: getAsset(
          'products/tv-wc/tv-wc-detail-02-dual-screen-clamps',
          'TIMBERVIK TV-WC quick-clamp dual perforated screens'
        ),
      },
      {
        index: '03',
        title: 'Feeder & Fan Drive',
        subtitle: 'Even intake & cyclone suction flow',
        description:
          'Rotary impeller feeder meters wood chips evenly into the grinding zone while high-static blower suction clears heat and fine sawdust.',
        imageKey: 'products/tv-wc/tv-wc-detail-03-impeller-feeder-drive',
        image: getAsset(
          'products/tv-wc/tv-wc-detail-03-impeller-feeder-drive',
          'TIMBERVIK TV-WC impeller feeder drive and cyclone blower fan'
        ),
      },
      {
        index: '04',
        title: 'Fine Sawdust (<= 5 mm)',
        subtitle: 'Ready for biomass pellets & briquettes',
        description:
          'Uniform <= 5–6 mm fibrous wood sawdust tailored for high-compression biomass wood pellet ring dies and charcoal briquette extruders.',
        imageKey: 'products/tv-wc/tv-wc-detail-04-fine-sawdust-output',
        image: getAsset(
          'products/tv-wc/tv-wc-detail-04-fine-sawdust-output',
          'Fine uniform sawdust <= 5 mm output for biomass pellets from TIMBERVIK TV-WC'
        ),
      },
    ],
    specColumns: ['Model', 'Power', 'Max Feed', 'Capacity', 'Output Fineness'],
    specRows: [
      [
        'TV-WC420',
        '7.5–11 kW Elec. / 15–20 HP Gas-Diesel',
        'Dia. <= 100 mm',
        '0.3–0.5 t/h',
        '1–8 mm Swappable Screen',
      ],
      [
        'TV-WC500',
        '11–15 kW Elec. / 22–28 HP Diesel',
        'Dia. <= 130 mm',
        '0.5–0.9 t/h',
        '1–8 mm Swappable Screen',
      ],
      [
        'TV-WC600',
        '18.5–30 kW Elec. / 32–40 HP Diesel',
        'Dia. <= 160–180 mm',
        '0.8–1.5 t/h',
        '1–10 mm Swappable Screen',
      ],
      [
        'TV-WC800',
        '37–45 kW Elec. / 60–75 HP Diesel',
        'Dia. <= 200–220 mm',
        '1.0–2.5 t/h',
        '1–10 mm Swappable Screen',
      ],
      [
        'TV-WC1000',
        '55–75 kW Elec. / 100 HP Diesel',
        'Dia. <= 280–300 mm',
        '2.0–4.0 t/h',
        '1–10 mm Swappable Screen',
      ],
      [
        'TV-WC1200',
        '90–160 kW Electric (Belt Infeed)',
        '1000–1200 mm Belt',
        '3.5–10 t/h',
        '2–12 mm + Cyclone & Baghouse',
      ],
    ],
    specFootnote: SPEC_FOOTNOTE,
    freeWearParts: {
      tierBadge: 'COMPACT & COMMERCIAL · INCLUDED FREE',
      title: 'First Wear-Parts Kit',
      summary:
        'Includes 1 extra set of genuine hammers/blades with bolts + 1 spare perforated screen + spare V-belts (plus tool kit on TV-WC420–800) free of charge.',
      items: [
        '1 extra set of genuine alloy hammers / chipper blades with high-tensile bolts',
        '1 spare perforated sizing screen (custom aperture) + 1 spare V-belt set',
        'Basic maintenance tool kit included on TV-WC420–800; 12-month non-wear core warranty across all models',
      ],
    },
    exportConfig: {
      voltageOptions: [...VOLTAGE_OPTIONS],
      emissionNotes:
        'Electric motors built to 380V/50Hz, 480V/60Hz, or 220V/60Hz; diesel mobile skids available on TV-WC420 through TV-WC1000 for off-grid yards.',
      chassisNotes:
        'Compact skid frame (WC420–1000) or optional wheeled diesel trailer; WC1200 is a stationary belt-fed industrial hammer mill.',
      containerLoading:
        'Fumigation-free ISPM-15 plywood crates for TV-WC420–800; steel-braced 20GP / 40HQ loading with cyclone ducting nested for WC1000–1200.',
      bulletPoints: [
        'Electric (380V/50Hz | 480V/60Hz | 220V/60Hz) across all sizes',
        'Diesel mobile option on TV-WC420–1000',
        'Cyclone separator & pulse-bag dedusting tower matched to throughput',
        'TV-WC1200 pairs downstream of TV-DC drum chippers in pellet lines',
      ],
    },
    caseIds: ['tv-wc-case-01', 'tv-wc-case-02', 'tv-wc-case-03'],
    faqs: [
      {
        question:
          'What particle size is required for biomass wood pellet production vs. charcoal briquettes?',
        answer:
          'Wood pellet mills require <= 5–6 mm fine fibrous sawdust (typically using a 4–6 mm screen at 10–15% moisture), whereas charcoal briquette screw extruders normally use 2–4 mm finer sawdust. Because wood fiber has higher friction and lower starch than grain/forage materials, wood pellet dies require specialized compression ratios and pre-sizing—never shared with feed-mill settings.',
      },
      {
        question:
          'Can TV-WC420–1000 crush round logs directly without a separate chipper?',
        answer:
          'Yes. TV-WC420 through TV-WC1000 integrate both pre-chipping rotor blades and a secondary hammer grinding chamber in one housing, turning branches and small logs up to 300 mm into sawdust in a single pass. For > 3.5 t/h industrial lines, pairing a TV-DC drum chipper upstream of a TV-WC1200 hammer mill maximizes throughput and reduces wear.',
      },
      {
        question:
          'Do you supply cyclone and pulse-bag dust collection with the TV-WC series?',
        answer:
          'Yes. Every model can be ordered with a matched high-efficiency cyclone separator, rotary airlock valve, and multi-bag pulse dust collector to keep workshops clean and capture fine airborne dust.',
      },
    ],
    seo: {
      title: 'TV-WC Wood Sawdust & Hammer Mill (0.3-10 t/h) | TIMBERVIK',
      description:
        'Wood crushers, sawdust machines, and industrial hammer mills (TV-WC420 to TV-WC1200) producing 1–12 mm sawdust for biomass pellet and briquette lines.',
    },
  },

  // 7. TV-WS (Commercial & Municipal)
  {
    slug: 'tv-ws',
    "geoSummary": "The TIMBERVIK TV-WS wood shaving series (TV-WS420 to dual-box TV-WS1000) slices debarked pine and softwood logs or cants up to 250 mm into 0.2-1.5 mm soft, low-dust curled shavings at 0.2-2.5 t/h with 7.5-75 kW power. Helical planer knives and pneumatic hold-down feeds serve equine stables, poultry houses, and dairy cattle barns.",
    "comparisonTable": {
      "columns": [
        "Engineering Dimension",
        "TV-WS Wood Shaving Machine (TV-WS420–1000)",
        "TV-WC Sawdust Mill & Heavy Hammer Mill (TV-WC420–1200)"
      ],
      "rows": [
        [
          "Bedding Dust & Footpad Safety",
          "Clean helical slicing yields curled flakes with minimal sub-0.2 mm airway dust and no splinters",
          "Impact hammer grinding generates fine dust unsuitable for equine airways and commercial horse stables"
        ],
        [
          "Feedstock Requirement",
          "Debarked pine, spruce, poplar logs, square cants, or sawmill offcuts (Dia./W <= 60–250 mm)",
          "Mixed wood chips (15–35 mm), branches, slabs, and dry timber scraps (bark acceptable for fuel)"
        ],
        [
          "Thickness Calibration",
          "Micro-adjustable knife projection dials 0.2–0.5 mm (poultry/pet) to 0.8–1.5 mm (fluffy equine stalls)",
          "Swappable 1–12 mm perforated screens calibrate granular sawdust fineness"
        ],
        [
          "Downstream Plant Modules",
          "Optional dryer (green logs > 20% moisture) + rotary trommel deduster + 20–25 kg hydraulic baler",
          "Cyclone separator + rotary airlock + pulse-bag dust collector -> wood pellet or briquette press"
        ],
        [
          "Selection Rule",
          "Choose TV-WS for commercial horse, poultry, dairy cattle, or small-pet curled wood shaving production.",
          "Choose TV-WC for wood pellet sawdust (<= 5–6 mm), charcoal briquettes, or industrial biomass powder."
        ]
      ],
      "caption": "Selection Boundary: TV-WS vs. TV-WC"
    },
    "operations": [
      {
        "label": "Feedstock Moisture Tolerance:",
        "text": "Green debarked softwood logs (25–45% moisture) actually shave into cleaner, lower-dust curls than brittle bone-dry wood; whenever raw timber exceeds 20% moisture, route wet shavings through a downstream airflow or rotary dryer to <= 15–18% before baling to prevent mold."
      },
      {
        "label": "Wear-Part Maintenance Rhythm:",
        "text": "Regrind helical planer knives cleanly on a straight-blade knife grinder as soon as flake edges begin tearing or fine dust rises; keep pneumatic hold-down pressure calibrated and replace knives in matched weight sets to preserve cutterhead balance."
      },
      {
        "label": "20GP / 40HQ Container Packing Logic:",
        "text": "Compact skid footprints allow TV-WS420–800 units to co-load cleanly inside mixed 20GP/40HQ dealer containers, while a full commercial TV-WS1000 line with trommel dedusting screen, cyclone, and hydraulic baler packs into dedicated 40HQ ocean containers."
      }
    ],
    relatedSolutionSlugs: relatedSolutionSlugs('tv-ws'),
    compareSeriesSlugs: ['tv-wc'],
    showDealerLink: false,
    code: 'TV-WS',
    name: 'Wood Shaving Machine (Equine & Poultry Bedding)',
    shortName: 'Wood Shaving Machine',
    tier: 'commercial-municipal',
    tierLabel: 'Commercial & Municipal',
    eyebrow: 'TV-WS SERIES · ANIMAL BEDDING PRODUCTION',
    tagline:
      'Helical planer-knife wood shavers producing 0.2–1.5 mm soft, low-dust curled shavings for horse stables and poultry houses.',
    summary:
      'Helical planer knives slice soft, absorbent, low-dust curled wood shavings (0.2–1.5 mm) for equestrian stables, poultry houses, dairy cattle barns, and small-pet bedding plants.',
    flagshipModel: 'TV-WS1000',
    heroCaption: 'SHOWN: TV-WS1000 · LOW-DUST SOFT CURLED SHAVINGS · 0.2–2.5 T/H',
    feedstockTags: [
      'Debarked Pine & Softwood Logs',
      'Timber Cants & Squares',
      'Sawmill Edgings & Offcuts',
      'Furniture Wood Scraps',
    ],
    powerTags: ['Electric 380V/480V/220V', 'Optional Diesel Skid'],
    keyMetrics: [
      { label: 'Throughput', value: '0.2–2.5 t/h' },
      { label: 'Feed Spec', value: 'Dia./W <= 60–250 mm' },
      { label: 'Power', value: '7.5–75 kW Elec. / Diesel opt.' },
      { label: 'Output', value: '0.2–1.5 mm curled shavings' },
    ],
    maxDiameterOrFeed: 'Dia./W <= 60–250 mm',
    hourlyCapacity: '0.2–2.5 t/h',
    outputSpec: '0.2–1.5 mm soft curled shavings',
    powerRange: '7.5–75 kW Electric / Optional Diesel',
    containerShortNote:
      'Compact crate shipping; connects downstream to dedusting screen, dryer, and hydraulic baler.',
    mainImage: getAsset(
      'products/tv-ws/tv-ws-white-4x3-2k',
      'TIMBERVIK TV-WS1000 Horizontal Wood Shaving Machine for equine and poultry bedding'
    ),
    cutoutImage: getAsset(
      'products/tv-ws/tv-ws-cutout',
      'TIMBERVIK TV-WS1000 Horizontal Wood Shaving Machine transparent cutout'
    ),
    sellingPoints: [
      '01 · 0.2–1.5 mm Adjustable Flakes',
      '02 · Soft Low-Dust Bedding Cut',
      '03 · Pneumatic Hold-Down Feed',
    ],
    details: [
      {
        index: '01',
        title: 'Helical Planer Knives',
        subtitle: 'Clean slicing without sharp splinters',
        description:
          'Precision-balanced cutterhead equipped with staggered helical planer blades shaves smooth curled flakes without splintering timber fibers.',
        imageKey: 'products/tv-ws/tv-ws-detail-01-helical-planer-knives',
        image: getAsset(
          'products/tv-ws/tv-ws-detail-01-helical-planer-knives',
          'TIMBERVIK TV-WS helical planer knife cutterhead assembly'
        ),
      },
      {
        index: '02',
        title: 'Thickness Adjust Dial',
        subtitle: 'Precise 0.2–1.5 mm shaving thickness',
        description:
          'Micro-adjustable blade projection lets operators dial flake thickness between 0.2 mm (fine poultry/pet bedding) and 1.5 mm (fluffy horse stall flakes).',
        imageKey: 'products/tv-ws/tv-ws-detail-02-thickness-adjust-bearing',
        image: getAsset(
          'products/tv-ws/tv-ws-detail-02-thickness-adjust-bearing',
          'TIMBERVIK TV-WS shaving thickness adjuster and heavy bearing housing'
        ),
      },
      {
        index: '03',
        title: 'Pneumatic Press Control',
        subtitle: 'Steady timber hold-down & PLC box',
        description:
          'Pneumatic hold-down cylinders stabilize timber cants and round logs inside the feed box for uniform shaving curl across the full pass.',
        imageKey: 'products/tv-ws/tv-ws-detail-03-pneumatic-press-control',
        image: getAsset(
          'products/tv-ws/tv-ws-detail-03-pneumatic-press-control',
          'TIMBERVIK TV-WS pneumatic hold-down press and PLC control panel'
        ),
      },
      {
        index: '04',
        title: 'Curled Wood Shavings',
        subtitle: 'Absorbent equine & poultry bedding',
        description:
          'Springy, absorbent, low-dust curled shavings engineered for horse stables, poultry houses, dairy cattle barns, and bagged retail pet bedding.',
        imageKey: 'products/tv-ws/tv-ws-detail-04-curled-wood-shavings',
        image: getAsset(
          'products/tv-ws/tv-ws-detail-04-curled-wood-shavings',
          'Soft low-dust curled wood shavings for horse and poultry bedding from TIMBERVIK TV-WS'
        ),
      },
    ],
    specColumns: ['Model', 'Power', 'Max Feed', 'Capacity', 'Shaving Spec'],
    specRows: [
      [
        'TV-WS420',
        '7.5 kW Elec. / Small Diesel',
        'Dia./W <= 60–80 mm',
        '0.2–0.3 t/h',
        '0.2–1.5 mm Adjustable Single-Box',
      ],
      [
        'TV-WS600',
        '15–22 kW Elec. / Diesel opt.',
        'Dia./W <= 120 mm',
        '0.4–0.6 t/h',
        '0.2–1.5 mm Adjustable Single-Box',
      ],
      [
        'TV-WS800',
        '30–37 kW Elec. (Diesel opt.)',
        'Dia./W <= 160 mm',
        '0.8–1.2 t/h',
        '0.2–1.5 mm Adjustable Commercial',
      ],
      [
        'TV-WS1000',
        '55–75 kW Electric',
        'Dia./W <= 200–250 mm',
        '1.5–2.5 t/h',
        '0.2–1.5 mm Heavy Dual-Box Horizontal',
      ],
    ],
    specFootnote: SPEC_FOOTNOTE,
    freeWearParts: {
      tierBadge: 'COMPACT & COMMERCIAL · INCLUDED FREE',
      title: 'First Wear-Parts Kit',
      summary:
        'Includes 1 extra set of genuine planer knives with high-tensile bolts + 1 spare belt & seal set (plus basic maintenance tool kit on TV-WS420–800) free.',
      items: [
        '1 extra set of genuine planer knives with high-tensile clamping bolts',
        '1 spare V-belt set & pneumatic seal kit (+ basic maintenance tool kit on TV-WS420–800)',
        '12-month non-wear core structural warranty on frame, cutter drum housing, and main shaft',
      ],
    },
    exportConfig: {
      voltageOptions: [...VOLTAGE_OPTIONS],
      emissionNotes:
        'Standard electric drives configured to 380V/50Hz, 480V/60Hz, or 220V/60Hz; diesel mobile configurations available for off-grid timber yards.',
      chassisNotes:
        'Heavy flat steel skid base; TV-WS1000 features dual-box horizontal reciprocating feed for continuous commercial output.',
      containerLoading:
        'Compact footprint allows multiple TV-WS420–800 units or complete TV-WS1000 + dedusting screen + baler lines inside 20GP / 40HQ containers.',
      bulletPoints: [
        'Electric (380V/50Hz | 480V/60Hz | 220V/60Hz) or diesel mobile option',
        'Adjustable 0.2–1.5 mm soft low-dust curled bedding flakes',
        'Links directly to rotary dedusting screen, dryer & hydraulic baler',
        'Processes debarked logs, timber cants & sawmill offcuts',
      ],
    },
    caseIds: ['tv-ws-case-01', 'tv-ws-case-02', 'tv-ws-case-03'],
    faqs: [
      {
        question:
          'Why do horse stables and poultry farms prefer curled shavings over sawdust?',
        answer:
          'Sawdust creates airborne fine dust that irritates equine and poultry respiratory tracts. TV-WS helical planer knives slice clean, springy 0.2–1.5 mm curled wood flakes with high moisture absorbency, low dust, and zero sharp splinters.',
      },
      {
        question:
          'Can TIMBERVIK supply a complete drying, dedusting, and bagging/baling line downstream of the TV-WS1000?',
        answer:
          'Yes. We match TV-WS shavers with rotary drum dedusting screens, airflow or rotary dryers (for green logs above 20% moisture), and semi-automatic or automatic hydraulic balers compressing export-ready 20–25 kg bedding bales.',
      },
      {
        question:
          'What raw wood sizes work best in the TV-WS series?',
        answer:
          'Debarked pine, spruce, poplar, or softwood logs, square cants, and sawmill slabs from 60 mm up to 250 mm diameter/width (depending on model) produce the highest-value light-colored bedding shavings.',
      },
    ],
    seo: {
      title: 'TV-WS Wood Shaving Machine (Horse & Poultry) | TIMBERVIK',
      description:
        'Commercial and heavy dual-box wood shaving machines (TV-WS420 to TV-WS1000) producing 0.2–1.5 mm low-dust curled shavings for horse stables and poultry farms.',
    },
  },

  // 8. TV-PTO (Commercial & Municipal)
  {
    slug: 'tv-pto',
    "geoSummary": "The TIMBERVIK TV-PTO series connects directly to 18-110 HP farm tractors via a guarded 540 RPM Cat I/II 3-point hitch, chipping 100-300 mm (4-12 inch) limbs in gravity (S) or dual hydraulic roller (R) builds. With zero onboard combustion engine, TV-PTO legally bypasses EU Stage V and US EPA Tier 4 diesel import rules.",
    "comparisonTable": {
      "columns": [
        "Engineering Dimension",
        "TV-PTO Tractor 3-Point Hitch Chipper (TV-PTO100S–250R)",
        "TV-BC Mobile Diesel & Tracked Brush Chipper (TV-BC150–450 / BCT)"
      ],
      "rows": [
        [
          "Capital & Compliance Cost",
          "Lowest cost per inch of capacity; zero non-road engine customs certificates required",
          "Higher BOM when fitted with certified EPA Tier 4 / EU Stage V diesel engine and DPF/SCR"
        ],
        [
          "Feed System Options",
          "Gravity self-feed (100S/150S) or hydraulic forced-feed (150R/200R/250R with self-contained pump or tractor remotes)",
          "Dual hydraulic forced-feed rollers + no-stress anti-jam control across commercial sizes"
        ],
        [
          "Maintenance Complexity",
          "Minimal: alloy blades, counter-knife, V-belts, PTO shear bolts, and grease fittings only",
          "Adds diesel engine oil/fuel filters, radiator cleaning, starter battery, and aftertreatment service"
        ],
        [
          "Best-Fit Buyer Profile",
          "Tier 1 (EU, UK, US, Canada, AU/NZ) machinery dealers, farms, orchards, and rural contractors",
          "Municipal arborists, roadside line-clearance crews without tractors, and Tier 2/3 tropical plantations"
        ],
        [
          "Selection Rule",
          "Choose TV-PTO for Tier 1 dealer stocking and tractor-owning farms seeking compliance-free, low-maintenance chipping up to 300 mm.",
          "Choose TV-BC when independent towable or remote-tracked mobility without a tractor is mandatory."
        ]
      ],
      "caption": "Selection Boundary: TV-PTO vs. TV-BC"
    },
    "operations": [
      {
        "label": "Feedstock Moisture Tolerance:",
        "text": "Processes green orchard prunings and seasoned hardwood limbs cleanly (15–55% moisture); for crooked, leafy, or fibrous wet branches, specify hydraulic R-series (TV-PTO150R/200R/250R) rather than gravity S-series."
      },
      {
        "label": "Wear-Part Maintenance Rhythm:",
        "text": "Reverse or regrind dual-edge flywheel blades as chip throw velocity drops, verify counter-knife clearance and V-belt tension periodically, and stock spare PTO driveline shear bolts inside the tractor cab for instant overload recovery."
      },
      {
        "label": "20GP / 40HQ Container Packing Logic:",
        "text": "Foldable feed hoppers and bolted 360-degree discharge chutes nest inside stackable steel-framed export crates, allowing high-density 20GP/40HQ mixed dealer loads alongside TV-MC units and co-loaded spare parts."
      }
    ],
    relatedSolutionSlugs: relatedSolutionSlugs('tv-pto'),
    compareSeriesSlugs: ['tv-bc', 'tv-mc'],
    showDealerLink: true,
    code: 'TV-PTO',
    name: 'Tractor 3-Point Hitch PTO Wood Chipper',
    shortName: 'Tractor PTO Chipper',
    tier: 'commercial-municipal',
    tierLabel: 'Commercial & Municipal',
    eyebrow: 'TV-PTO SERIES · TRACTOR 3-POINT HITCH',
    tagline:
      '540 RPM tractor-driven gravity and hydraulic wood chippers (18–110 HP)—zero onboard engine, bypassing EU Stage V & US EPA Tier 4.',
    summary:
      '540 RPM Cat I/II 3-point hitch tractor PTO chippers (100–300 mm capacity) in gravity (S) and hydraulic dual-roller (R) builds—eliminating onboard engine maintenance and emission hurdles.',
    flagshipModel: 'TV-PTO150R',
    heroCaption: 'SHOWN: TV-PTO150R · MAX DIA. 100–300 MM · 18–110 HP TRACTORS',
    feedstockTags: [
      'Farm & Orchard Limbs',
      'Woodland Thinning',
      'Hedgerow Brush',
      'Estate Forestry Timber',
    ],
    powerTags: ['540 RPM Tractor PTO (Zero Engine)', 'Gravity S / Hydraulic R'],
    keyMetrics: [
      { label: 'Tractor HP', value: '18–110 HP PTO' },
      { label: 'Feed Spec', value: 'Max Dia. 100–300 mm' },
      { label: 'Power', value: '540 RPM PTO (No Engine)' },
      { label: 'Output', value: '20–40 mm wood chips' },
    ],
    maxDiameterOrFeed: 'Max Dia. 100–300 mm (4"–12")',
    hourlyCapacity: '18–110 HP Tractor Drive (2–10 t/h class)',
    outputSpec: '20–40 mm wood chips',
    powerRange: '18–110 HP Tractor 540 RPM PTO (No Onboard Engine)',
    containerShortNote:
      'Foldable hopper & bolt-on chute allow high-density mixed 20GP / 40HQ dealer container loads.',
    mainImage: getAsset(
      'products/tv-pto/tv-pto-white-4x3-2k',
      'TIMBERVIK TV-PTO150R Tractor 3-Point Hitch Hydraulic PTO Wood Chipper'
    ),
    cutoutImage: getAsset(
      'products/tv-pto/tv-pto-cutout',
      'TIMBERVIK TV-PTO150R Tractor 3-Point Hitch PTO Wood Chipper transparent cutout'
    ),
    sellingPoints: [
      '01 · Powered by 540 RPM Tractor PTO',
      '02 · Gravity or Dual Hydraulic Feed',
      '03 · Cat I / II Hitch & Shear-Bolt Shaft',
    ],
    details: [
      {
        index: '01',
        title: 'Hydraulic Feed Roller',
        subtitle: 'Speed-controlled positive log grip',
        description:
          'Available in gravity self-feed (S) or hydraulic forced-feed (R) with speed-control valve and forward/neutral/reverse safety bar.',
        imageKey: 'products/tv-pto/tv-pto-detail-01-hydraulic-feed-roller',
        image: getAsset(
          'products/tv-pto/tv-pto-detail-01-hydraulic-feed-roller',
          'TIMBERVIK TV-PTO hydraulic forced-feed toothed roller'
        ),
      },
      {
        index: '02',
        title: 'Valves & Tension Springs',
        subtitle: 'Self-contained tank or tractor remotes',
        description:
          'R-series models operate with either an independent onboard hydraulic pump/tank or direct connection to tractor hydraulic remotes.',
        imageKey: 'products/tv-pto/tv-pto-detail-02-hydraulic-valves-springs',
        image: getAsset(
          'products/tv-pto/tv-pto-detail-02-hydraulic-valves-springs',
          'TIMBERVIK TV-PTO hydraulic control valves, braided hoses, and tension springs'
        ),
      },
      {
        index: '03',
        title: 'Flywheel & Blade Kit',
        subtitle: 'Reversible alloy knives + spare bolts',
        description:
          'Heavy balanced flywheel disc with reversible alloy steel blades stores kinetic energy to power through dense knots smoothly.',
        imageKey: 'products/tv-pto/tv-pto-detail-03-flywheel-blades-kit',
        image: getAsset(
          'products/tv-pto/tv-pto-detail-03-flywheel-blades-kit',
          'TIMBERVIK TV-PTO balanced flywheel disc and complimentary reversible blade kit'
        ),
      },
      {
        index: '04',
        title: '3-Point & PTO Shaft',
        subtitle: 'Cat I/II pins + shear-bolt protection',
        description:
          'Standard Cat I / Cat II 3-point hitch frame ships complete with guarded 540 RPM PTO driveline and shear-bolt torque protection.',
        imageKey: 'products/tv-pto/tv-pto-detail-04-three-point-pto-shaft',
        image: getAsset(
          'products/tv-pto/tv-pto-detail-04-three-point-pto-shaft',
          'TIMBERVIK TV-PTO 3-point hitch pins and shear-bolt protected PTO driveline'
        ),
      },
    ],
    specColumns: ['Model', 'Tractor HP', 'Max Dia.', 'Weight', 'Feed System'],
    specRows: [
      [
        'TV-PTO100S',
        '18–40 HP',
        '100 mm (4")',
        '190–240 kg',
        'Gravity Self-Feed Angled Chute',
      ],
      [
        'TV-PTO150S',
        '30–55 HP',
        '150 mm (6")',
        '300–360 kg',
        'Gravity Self-Feed Angled Chute',
      ],
      [
        'TV-PTO150R',
        '30–60 HP',
        '150 mm (6")',
        '380–500 kg',
        'Hydraulic Forced Feed (Self-Pump / Tractor Remote)',
      ],
      [
        'TV-PTO200R',
        '45–80 HP',
        '200 mm (8")',
        '550–680 kg',
        'Heavy Dual Hydraulic Rollers + Reverse Bar',
      ],
      [
        'TV-PTO250R',
        '60–110 HP',
        '250–300 mm (10–12")',
        '750–900 kg',
        'Independent Hydraulic Tank + Dual Rollers',
      ],
    ],
    specFootnote: SPEC_FOOTNOTE,
    freeWearParts: {
      tierBadge: 'COMPACT / FARM TIER · INCLUDED FREE',
      title: 'First Wear-Parts Kit',
      summary:
        'Includes 1 extra set of genuine reversible blades with high-tensile bolts + 1 spare set of drive belts + basic maintenance tool kit free with every unit.',
      items: [
        '1 extra set of genuine reversible flywheel knives with high-tensile bolts',
        '1 spare set of drive V-belts + basic field maintenance tool kit',
        '12-month non-wear core warranty on rotor housing, flywheel, main shaft, and 3-point frame',
      ],
    },
    exportConfig: {
      voltageOptions: ['540 RPM Tractor PTO Drive (No Electrical Supply Needed)'],
      emissionNotes:
        'Zero onboard combustion engine—completely bypasses EU Stage V and US EPA Tier 4 non-road diesel import hurdles and customs emission filings.',
      chassisNotes:
        'Cat I / Cat II 3-point hitch frame with foldable feed hopper and 360-degree rotating discharge chute.',
      containerLoading:
        'Foldable hopper and bolt-on discharge chute allow high-density steel-crated stacking inside 20GP and 40HQ mixed dealer containers.',
      bulletPoints: [
        'No onboard engine — bypasses EPA Tier 4 & EU Stage V import hurdles',
        'Independent hydraulic tank/pump or tractor hydraulic remote feed',
        'Foldable hopper & bolt-on chute for high-density 20GP / 40HQ loads',
        'Top-selling mixed-container dealer line across EU, North America & AU',
      ],
    },
    caseIds: ['tv-pto-case-01', 'tv-pto-case-02', 'tv-pto-case-03'],
    faqs: [
      {
        question:
          'Why are TV-PTO wood chippers popular with European, North American, and Australian dealers?',
        answer:
          'Because TV-PTO chippers draw power from the customer’s existing 18–110 HP farm tractor at 540 RPM, there is no onboard diesel engine—eliminating EPA Tier 4 / EU Stage V engine certification hurdles, reducing landed unit cost, and simplifying after-sales service.',
      },
      {
        question:
          'Should I choose an S-series gravity model or an R-series hydraulic model?',
        answer:
          'Choose TV-PTO100S or TV-PTO150S for straight, trimmed limbs where lowest purchase price and minimal hydraulic plumbing are priorities. Choose TV-PTO150R, 200R, or 250R when chipping crooked, leafy, or forked branches where hydraulic press rollers pull timber steadily and protect operators with forward/reverse control.',
      },
      {
        question:
          'Does the hydraulic R-series require tractor hydraulic remotes?',
        answer:
          'No—while models can use tractor hydraulic remotes, our self-contained hydraulic tank and pump build works on any tractor with a standard 540 RPM PTO shaft, making dealer stocking universal across tractor brands.',
      },
    ],
    seo: {
      title: 'TV-PTO Tractor 3-Point Hitch PTO Wood Chipper | TIMBERVIK',
      description:
        '18–110 HP tractor 3-point hitch PTO wood chippers (TV-PTO100S to TV-PTO250R) in gravity and hydraulic feed—zero emission hurdles for EU, US, and AU markets.',
    },
  },

  // 9. TV-MC (Compact & Farm / Dealer Wholesale)
  {
    slug: 'tv-mc',
    "geoSummary": "The TIMBERVIK TV-MC compact garden shredder series (TV-MC50, MC100, mini-tracked MC100T, MC130, and 4-7.5 kW electric TV-MCE) chips 50-130 mm orchard and estate branches into 10-40 mm mulch at 0.3-1.8 t/h. Available with EPA/Euro V engines and stackable KD steel crates, TV-MC anchors mixed 20GP and 40HQ overseas dealer wholesale containers.",
    "comparisonTable": {
      "columns": [
        "Engineering Dimension",
        "TV-MC Compact Garden Shredder (TV-MC50–130 / MC100T / MCE)",
        "TV-BC Mobile Brush Chipper (TV-BC150–450)",
        "TV-PTO Tractor PTO Chipper (TV-PTO100S–250R)"
      ],
      "rows": [
        [
          "Power & Drive Class",
          "7–22 HP gas/air-cooled diesel (EPA/Euro V opt.) or 4–7.5 kW electric (TV-MCE)",
          "32–450 HP liquid-cooled industrial diesel",
          "18–110 HP tractor 540 RPM PTO (zero onboard engine)"
        ],
        [
          "Max Branch Diameter",
          "50–130 mm",
          "120–350 mm (up to 500 mm on BC450)",
          "100–300 mm (4\"–12\")"
        ],
        [
          "Mobility & Access",
          "Hand-push, yard tow bar, or mini rubber tracks (TV-MC100T, 260–350 kg) for narrow terraces",
          "Towable commercial trailer or remote-tracked TV-BCT",
          "Tractor Cat I/II 3-point hitch mounted"
        ],
        [
          "Primary Buyer & Channel",
          "Hardware/garden importers, orchards, vineyards, nurseries, retail wholesale dealers",
          "Municipal arborist crews, roadside contractors, tropical plantations",
          "Farm machinery dealers & tractor-owning estates in EU/NA/AU"
        ],
        [
          "Selection Rule",
          "Choose TV-MC for compact orchard/estate branches <= 130 mm, narrow terraced rows (MC100T), or high-turn 20GP/40HQ retail dealer stock.",
          "Choose TV-BC for daily commercial tree-service fleets exceeding 130 mm diameter.",
          "Choose TV-PTO when tractor-owning customers want 100–300 mm capacity without onboard engine upkeep."
        ]
      ],
      "caption": "Selection Boundary: TV-MC vs. TV-BC & TV-PTO"
    },
    "operations": [
      {
        "label": "Feedstock Moisture Tolerance:",
        "text": "Processes fresh green orchard prunings and dry garden branches up to 50–130 mm cleanly; avoid feeding dense vine mats or wet palm fronds without trimming side shoots, as gravity self-feeding drums perform best on steady woody branches."
      },
      {
        "label": "Wear-Part Maintenance Rhythm:",
        "text": "Flip reversible hardened alloy drum blades when self-feeding pull weakens, verify belt tension and counter-knife gap after the initial break-in shift, and follow standard 420cc OHV engine oil and air-filter intervals on gasoline units."
      },
      {
        "label": "20GP / 40HQ Container Packing Logic:",
        "text": "Knock-down (KD) steel-frame export crates nest feed hoppers, wheel/tow assemblies, and flanged TV-MC130 chutes flat inside stackable frames, maximizing 20GP/40HQ mixed-container density alongside TV-PTO and compact TV-WC/TV-WS models."
      }
    ],
    relatedSolutionSlugs: relatedSolutionSlugs('tv-mc'),
    compareSeriesSlugs: ['tv-bc', 'tv-pto'],
    showDealerLink: true,
    code: 'TV-MC',
    name: 'Compact Gasoline & Electric Garden Shredder',
    shortName: 'Compact Garden Shredder',
    tier: 'compact-farm',
    tierLabel: 'Compact & Farm Wholesale',
    eyebrow: 'TV-MC SERIES · DEALER WHOLESALE & ORCHARD',
    tagline:
      '7–22 HP hand-push, yard-tow, and mini rubber-tracked garden shredders (50–130 mm) engineered for 20GP / 40HQ container wholesale.',
    summary:
      '7–22 HP hand-push, yard-tow, and mini rubber-tracked garden shredders plus 4–7.5 kW electric units engineered for orchards, estates, and 20GP / 40HQ dealer container wholesale.',
    flagshipModel: 'TV-MC100',
    heroCaption: 'SHOWN: TV-MC100 · MAX DIA. 50–130 MM · 20GP / 40HQ WHOLESALE',
    feedstockTags: [
      'Orchard Pruning Branches',
      'Vineyard & Tea Garden Brush',
      'Estate & Nursery Debris',
      'Greenhouse & Community Waste',
    ],
    powerTags: ['7–22 HP Gas / Diesel', '4–7.5 kW Electric (MCE)', 'Mini Tracked (MC100T)'],
    keyMetrics: [
      { label: 'Capacity', value: '50–130 mm branches' },
      { label: 'Feed Spec', value: 'Max Dia. 50–130 mm' },
      { label: 'Power', value: '7–22 HP Gas / 4–7.5 kW Elec.' },
      { label: 'Output', value: '10–40 mm garden mulch' },
    ],
    maxDiameterOrFeed: 'Max Dia. 50–130 mm',
    hourlyCapacity: '0.3–1.8 t/h (50–130 mm branches)',
    outputSpec: '10–40 mm garden mulch',
    powerRange: '7–22 HP Gas/Diesel / 4–7.5 kW Electric',
    containerShortNote:
      'Stackable steel-frame crates engineered specifically for full & mixed 20GP / 40HQ wholesale containers.',
    mainImage: getAsset(
      'products/tv-mc/tv-mc-white-4x3-2k',
      'TIMBERVIK TV-MC100 Compact 15 HP Gasoline Garden Shredder'
    ),
    cutoutImage: getAsset(
      'products/tv-mc/tv-mc-cutout',
      'TIMBERVIK TV-MC100 Compact Garden Shredder transparent cutout'
    ),
    sellingPoints: [
      '01 · Twin-Blade Self-Feeding Drum',
      '02 · Perimeter Emergency Stop Bar',
      '03 · Compact Steel Crate Packaging',
    ],
    details: [
      {
        index: '01',
        title: 'Twin-Blade Drum Rotor',
        subtitle: 'Reversible hardened alloy steel knives',
        description:
          'Balanced twin-knife cutting drum pulls branches inward via cutting geometry, minimizing kickback and doubling knife life with reversible edges.',
        imageKey: 'products/tv-mc/tv-mc-detail-01-drum-rotor-blades',
        image: getAsset(
          'products/tv-mc/tv-mc-detail-01-drum-rotor-blades',
          'TIMBERVIK TV-MC twin-blade reversible alloy drum rotor'
        ),
      },
      {
        index: '02',
        title: 'Feed Hopper & E-Stop',
        subtitle: 'Safety stop bar & anti-kickback flap',
        description:
          'Flared steel feed chute includes a wrap-around emergency stop bar and heavy rubber anti-kickback curtain at operator waist height.',
        imageKey: 'products/tv-mc/tv-mc-detail-02-feed-safety-bar',
        image: getAsset(
          'products/tv-mc/tv-mc-detail-02-feed-safety-bar',
          'TIMBERVIK TV-MC feed hopper with emergency stop bar and rubber safety curtain'
        ),
      },
      {
        index: '03',
        title: '420cc Electric Start',
        subtitle: 'Key start + recoil, EPA / Euro V opt.',
        description:
          'Reliable 420cc OHV engine with key electric start and backup recoil pull, available with EPA / Euro V emission compliance for export dealers.',
        imageKey: 'products/tv-mc/tv-mc-detail-03-engine-electric-start',
        image: getAsset(
          'products/tv-mc/tv-mc-detail-03-engine-electric-start',
          'TIMBERVIK TV-MC 420cc OHV electric-start engine bay'
        ),
      },
      {
        index: '04',
        title: '10–40 mm Garden Mulch',
        subtitle: 'Clean mulch for orchards & estates',
        description:
          'Uniform 10–40 mm mulch ready for orchard tree rings, vineyard rows, garden beds, and rapid aerobic composting.',
        imageKey: 'products/tv-mc/tv-mc-detail-04-output-mulch',
        image: getAsset(
          'products/tv-mc/tv-mc-detail-04-output-mulch',
          'Clean 10 to 40 mm garden and orchard mulch produced by TIMBERVIK TV-MC'
        ),
      },
    ],
    specColumns: ['Model', 'Power', 'Max Dia.', 'Weight', 'Mobility & Feed'],
    specRows: [
      [
        'TV-MC50',
        '196–212cc 7 HP Gas (Recoil)',
        '50–70 mm',
        '50–75 kg',
        '2-Wheel Hand-Push · Gravity Self-Feed',
      ],
      [
        'TV-MC100',
        '420cc 15 HP Gas (Electric + Recoil)',
        '80–120 mm',
        '150–210 kg',
        'Hand-Push + Detachable Yard Tow Bar',
      ],
      [
        'TV-MC100T',
        '420cc 15 HP Gas (Electric + Recoil)',
        '100–120 mm',
        '260–350 kg',
        'Self-Propelled Mini Rubber Tracks',
      ],
      [
        'TV-MC130',
        '20–22 HP Twin Gas / Air-Cooled Diesel',
        '100–130 mm',
        '280–400 kg',
        'Single-Axle Yard Tow + 360° Discharge Chute',
      ],
      [
        'TV-MCE',
        '4–7.5 kW Electric (220V 1-Ph / 380V 3-Ph)',
        '50–100 mm',
        '80–160 kg',
        '4-Wheel Push · Low-Noise Indoor/Nursery',
      ],
    ],
    specFootnote: SPEC_FOOTNOTE,
    freeWearParts: {
      tierBadge: 'COMPACT & DEALER TIER · INCLUDED FREE',
      title: 'First Wear-Parts Kit',
      summary:
        'Includes 1 extra set of genuine blades with high-tensile bolts + 1 spare set of drive belts + basic maintenance tool kit free with every machine.',
      items: [
        '1 extra set of genuine reversible drum blades with high-tensile bolts',
        '1 spare set of drive V-belts + basic assembly & blade-change tool kit',
        '12-month non-wear core warranty + 20GP / 40HQ dealer spare-part bundle pricing',
      ],
    },
    exportConfig: {
      voltageOptions: ['220V Single-Phase & 380V 3-Phase (TV-MCE)', '12V Key-Start (TV-MC100/100T/130)'],
      emissionNotes:
        'EPA and Euro V compliant gasoline engines available for North American, European, and Australian hardware & farm-equipment importers.',
      chassisNotes:
        'Two-wheel hand-push, detachable off-road yard tow bar (MC100/MC130), or self-propelled mini rubber tracks (MC100T) for narrow orchard rows and slopes.',
      containerLoading:
        'KD flat-pack steel frame crates allow high-density stacking in 20GP and 40HQ containers, and mix seamlessly with TV-PTO, TV-WC420/500, and TV-WS420/600 models.',
      bulletPoints: [
        'High-density 20GP / 40HQ full & mixed container wholesale',
        'EPA / Euro V gasoline engines or 220V / 380V electric (TV-MCE)',
        'Detachable off-road yard tow bar on TV-MC100 / MC130',
        'Self-propelled mini rubber tracks on TV-MC100T for hillside orchards',
      ],
    },
    caseIds: ['tv-mc-case-01', 'tv-mc-case-02', 'tv-mc-case-03'],
    faqs: [
      {
        question:
          'How can dealers maximize container loading density on TV-MC orders?',
        answer:
          'TV-MC50, TV-MC100, and TV-MC100T ship in stackable steel-framed export crates with hoppers and discharge chutes nested flat inside the crate, allowing mixed-SKU 20GP or 40HQ container loads alongside TV-PTO and compact TV-WC/WS units.',
      },
      {
        question:
          'Are EPA and Euro V compliant engines available on TV-MC100 and TV-MC100T?',
        answer:
          'Yes. We offer both standard 420cc OHV engines and EPA / Euro V certified engine builds for dealers importing into North America, the EU, UK, and Australia.',
      },
      {
        question:
          'When is the TV-MC100T mini tracked model recommended over the wheeled TV-MC100?',
        answer:
          'TV-MC100T adds a self-propelled rubber track undercarriage so one operator can drive the 15 HP shredder up terraced vineyards, hillside orchards, and soft woodland trails without manual pushing.',
      },
    ],
    seo: {
      title: 'TV-MC Compact Gas & Electric Garden Shredder | TIMBERVIK',
      description:
        '7–22 HP hand-push, yard-tow, electric, and mini rubber-tracked garden shredders (TV-MC50 to TV-MC130, TV-MCE) for orchards and 20GP/40HQ dealer wholesale.',
    },
  },
];

export const PRODUCT_SERIES_MAP: Record<ProductSeriesSlug, ProductSeries> =
  Object.fromEntries(PRODUCT_SERIES.map((s) => [s.slug, s])) as Record<
    ProductSeriesSlug,
    ProductSeries
  >;

export const PRODUCT_SERIES_BY_CODE: Record<string, ProductSeries> =
  Object.fromEntries(PRODUCT_SERIES.map((s) => [s.code, s]));

export function getSeriesByTier(tier: MachineTierId): ProductSeries[] {
  return PRODUCT_SERIES.filter((s) => s.tier === tier);
}

export function getSeriesBySlug(slug: string): ProductSeries | undefined {
  return PRODUCT_SERIES.find((s) => s.slug === slug);
}

export const AUXILIARIES_DATA: AuxiliariesPageData = {
  slug: 'auxiliaries',
  "geoSummary": "TIMBERVIK supplies seven factory-matched auxiliary modules—VFD-interlocked chain apron feeders, overband and head-pulley nail magnets, trough/ring log debarkers, hydraulic log splitters, straight-blade knife grinders, cyclone/trommel/dryer/baler systems, and 1-2 year co-loaded wear-parts packs—engineered with 380V/50Hz, 480V/60Hz, or 220V/60Hz PLC cabinets and CAD foundation footprints.",
  "comparisonTable": {
    "columns": [
      "Auxiliary Module",
      "Matched TIMBERVIK Main Series",
      "Matched Main Power Band",
      "Feed Width / Placement / Key Sizing Spec",
      "Primary Integration Role"
    ],
    "rows": [
      [
        "Heavy Chain Apron Feeder & Outfeed Belt",
        "TV-PS, TV-DC, TV-WC1200",
        "30–400 kW electric / 160–600+ HP diesel",
        "1200–1800 mm steel slat chain width (TV-PS), 1000–1200 mm belt infeed (TV-WC1200); VFD amperage-interlocked to main motor",
        "Eliminates surge stalling during wheel-loader/excavator feeding and enables direct truck or high-pile discharge"
      ],
      [
        "Overband & Head-Pulley Magnetic Separator",
        "TV-PS, TV-SR / TV-DS",
        "37–315 kW electric / 160–600+ HP diesel",
        "Suspended cross-belt overband magnet positioned over flat discharge belt + optional magnetic head pulley at belt nose with side scrap chute",
        "Dual-stage continuous extraction of pallet nails, screws, staples, and tramp steel ahead of boilers or TV-WC1200 mills"
      ],
      [
        "Log Debarker (Trough / Ring)",
        "TV-DC, TV-PC, TV-WS",
        "30–400 kW (TV-DC/TV-PC) / 15–75 kW (TV-WS)",
        "Installed upstream of chipper infeed conveyor; matched to 120–500 mm log diameter",
        "Removes bark, sand, and soil grit to meet low-ash wood pellet specs, clean pulp/OSB chips, and bright bedding flakes"
      ],
      [
        "Hydraulic Log Splitter",
        "TV-DC, TV-PC, TV-WS",
        "30–250 kW primary lines / 15–75 kW shavers",
        "Pre-splits oversized 500–900 mm trunks down to <= 250–450 mm intake limits",
        "Prevents oversizing the primary chipper or shaver rotor when yards receive occasional oversized butt logs"
      ],
      [
        "Straight-Blade Knife Grinder",
        "TV-DC, TV-PC, TV-BC, TV-PTO, TV-WS",
        "All knife-rotor series (7.5–400 kW / 18–450 HP)",
        "Precision straight-edge wet grinding rail maintaining factory bevel angle across matched multi-knife sets",
        "Cuts consumable replacement spend, preserves rotor dynamic balance, and lowers chipper kWh/t"
      ],
      [
        "Cyclone, Trommel Screen, Dryer & Hydraulic Baler",
        "TV-WC, TV-WS",
        "7.5–160 kW (TV-WC) / 7.5–75 kW (TV-WS)",
        "High-static suction fan + rotary airlock + pulse-bag dust collector; airflow/rotary dryer for green logs > 20% moisture; trommel removes < 0.2 mm fines ahead of 20–25 kg baler",
        "Delivers clean dust-controlled pellet sawdust capture (TV-WC) or low-dust retail-baled equine/poultry bedding (TV-WS)"
      ],
      [
        "1–2 Year Co-Loaded Wear-Parts Pack",
        "All 9 TIMBERVIK Series",
        "Full lineup (TV-PS to TV-MC)",
        "Alloy knives, 4-edge counter-knives, tungsten-edge hammers, 1–12 mm screens, matched V-belts, spherical bearings & hydraulic seals packed inside main 20GP/40HQ container",
        "Eliminates urgent air-freight downtime during the first 12–24 months at container-load factory pricing"
      ]
    ],
    "caption": "Auxiliary-to-Main-Machine Engineering Matching Table"
  },
  code: 'AUX-LINE',
  name: 'Turnkey Lines & Auxiliary Equipment',
  eyebrow: 'SYSTEM INTEGRATION · MATCHED MODULES FOR HIGHER UPTIME',
  summary:
    'Send your workshop footprint, raw material, and hourly target—our engineers deliver matched line configurations, 380V/50Hz, 480V/60Hz, or 220V/60Hz electrical cabinets, and floor-plan layout drawings.',
  photos: [
    {
      index: '01',
      badge: '01 · FEED LINE',
      title: 'Horizontal Chip-Yard Conveyor & Feed Line',
      caption: 'HORIZONTAL CHIP-YARD CONVEYOR & FEED LINE',
      image: getAsset(
        'cases/tv-pc/tv-pc-case-01-2k',
        'Horizontal chip-yard conveyor feeding TIMBERVIK industrial disc chipper'
      ),
    },
    {
      index: '02',
      badge: '02 · IRON REMOVAL',
      title: 'Overband Magnetic Iron & Nail Separator',
      caption: 'OVERBAND MAGNETIC IRON & NAIL SEPARATOR',
      image: getAsset(
        'products/tv-ps/tv-ps-detail-02-overband-magnet',
        'TIMBERVIK overband magnetic iron and nail separator extracting metal over outfeed belt'
      ),
    },
    {
      index: '03',
      badge: '03 · DEDUSTING',
      title: 'Cyclone & Pulse-Bag Dust Collection System',
      caption: 'CYCLONE & PULSE-BAG DUST COLLECTION SYSTEM',
      image: getAsset(
        'cases/tv-wc/tv-wc-case-03-2k',
        'TIMBERVIK integrated cyclone separator and multi-bag pulse dust collector line'
      ),
    },
    {
      index: '04',
      badge: '04 · HEAVY INFEED',
      title: 'Heavy Chain Apron Feeder & Hydraulic Roller',
      caption: 'HEAVY CHAIN APRON FEEDER & HYDRAULIC ROLLER',
      image: getAsset(
        'products/tv-ps/tv-ps-detail-01-chain-conveyor-roller',
        'TIMBERVIK heavy steel chain apron feeder and hydraulic toothed press roller'
      ),
    },
  ],
  modules: [
    {
      id: 'chain-conveyor',
      name: 'Chain Feeder & Outfeed Belt',
      matchedSeries: 'TV-DC / TV-PS / TV-WC1200',
      matchedSeriesSlugs: ['tv-dc', 'tv-ps', 'tv-wc'],
      primaryFunction:
        'Mechanized continuous infeed & high-pile or truck-loading discharge',
      integrationNotes:
        'Variable-frequency drive (VFD) interlocked with main chipper/crusher motor amperage prevents surge overloading during loader or excavator feeding.',
    },
    {
      id: 'magnetic-separator',
      name: 'Overband / Drum Magnet',
      matchedSeries: 'TV-PS / TV-SR',
      matchedSeriesSlugs: ['tv-ps', 'tv-sr'],
      primaryFunction:
        'Extracts nails, screws & tramp metal from demolition formwork & pallets',
      integrationNotes:
        'Suspended self-cleaning overband magnet plus optional magnetic discharge head pulley deliver clean fuel chips for biomass boilers and secondary hammer mills.',
    },
    {
      id: 'log-debarker',
      name: 'Log Debarker (Trough / Ring)',
      matchedSeries: 'TV-DC / TV-PC',
      matchedSeriesSlugs: ['tv-dc', 'tv-pc'],
      primaryFunction:
        'Strips bark upstream to meet clean pulp, OSB & panel chip specs',
      integrationNotes:
        'Reduces ash content in wood pellets and prevents premature knife dulling caused by bark-embedded sand and grit.',
    },
    {
      id: 'log-splitter',
      name: 'Hydraulic Log Splitter',
      matchedSeries: 'TV-DC / TV-PC / TV-WS',
      matchedSeriesSlugs: ['tv-dc', 'tv-pc', 'tv-ws'],
      primaryFunction:
        'Horizontal / vertical splitting reduces oversized trunks to fit chipper intake',
      integrationNotes:
        'Allows mills processing mixed 500–900 mm logs to feed mid-sized chippers or wood shavers without over-sizing the entire primary rotor.',
    },
    {
      id: 'knife-grinder',
      name: 'Straight-Blade Knife Grinder',
      matchedSeries: 'TV-BC / TV-PTO / TV-DC / TV-WS',
      matchedSeriesSlugs: ['tv-bc', 'tv-pto', 'tv-dc', 'tv-ws'],
      primaryFunction:
        'Precision in-house blade re-sharpening cuts consumable cost & downtime',
      integrationNotes:
        'Maintains factory bevel angle across multi-knife sets in one setup, extending flying-knife life and keeping chipper power draw low.',
    },
    {
      id: 'cyclone-screen-baler',
      name: 'Cyclone, Screen & Baler Line',
      matchedSeries: 'TV-WS / TV-WC',
      matchedSeriesSlugs: ['tv-ws', 'tv-wc'],
      primaryFunction:
        'Dedusts, grades shavings or sawdust, and compresses export bedding bales',
      integrationNotes:
        'Combines rotary trommel screen, airflow/rotary dryer (when feedstock exceeds 20% moisture), pulse-bag dust collector, and hydraulic baler.',
    },
    {
      id: 'wear-parts-pack',
      name: '1–2 Year Wear-Parts Pack',
      matchedSeries: 'All TIMBERVIK Series',
      matchedSeriesSlugs: [
        'tv-ps',
        'tv-dc',
        'tv-pc',
        'tv-sr',
        'tv-bc',
        'tv-wc',
        'tv-ws',
        'tv-pto',
        'tv-mc',
      ],
      primaryFunction:
        'Container-loaded knives, counter-knives, hammers, screens, belts & bearings',
      integrationNotes:
        'Co-loaded inside your primary machine container at factory cost to eliminate urgent air-freight downtime during the first 12–24 months.',
    },
  ],
  turnkeyBanner: {
    title: 'TURNKEY LAYOUT · CUSTOM PROCESS DESIGN',
    subtitle: 'MATCHED MODULES FOR HIGHER UPTIME',
    body: 'Send your workshop footprint, raw material, and hourly target—our engineers deliver matched line configurations, 380V/50Hz · 480V/60Hz · 220V/60Hz electrical cabinets, and floor-plan layout drawings.',
  },
  voltageOptions: [...VOLTAGE_OPTIONS],
  faqs: [
    {
      question:
        'Can TIMBERVIK provide full PLC interlocking between conveyors, chippers, magnets, and dust collectors?',
      answer:
        'Yes. Turnkey control cabinets synchronize start/stop sequencing, overload current protection (auto-reversing infeed belts when main rotor amperage spikes), and emergency E-stop loops across all line modules.',
    },
    {
      question:
        'Do you supply layout drawings before we pour factory concrete foundations?',
      answer:
        'Yes. Upon specification confirmation, we issue workshop floor-plan CAD footprints, anchor-bolt foundation drawings, and electrical kW load schedules calibrated to 380V/50Hz, 480V/60Hz, or 220V/60Hz.',
    },
    {
      question:
        'Can a 1–2 year spare-parts pack ship inside the same container as the main line?',
      answer:
        'Yes. Bundling extra alloy knives, counter-knives, hammers, perforated screens, V-belts, and bearings into the main equipment container saves substantial ocean/air freight over separate urgent shipments.',
    },
  ],
  seo: {
    title: 'Wood Processing Line Auxiliaries & Conveyors | TIMBERVIK',
    description:
      'Factory-matched chain feeders, overband nail magnets, log debarkers, splitters, knife grinders, cyclones & balers for turnkey lines. Request a quote.',
  },
};
