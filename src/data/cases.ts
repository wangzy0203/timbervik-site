import { getAsset } from './assets';
import type { CaseStudy, ProductSeriesSlug } from './types';

export const REAL_CASES: CaseStudy[] = [
  // TV-PS (3 cases)
  {
    id: 'tv-ps-case-01',
    seriesSlug: 'tv-ps',
    seriesCode: 'TV-PS',
    modelLabel: 'TV-PS1400',
    title: 'TV-PS1400 · Waste Wood Recycling Depot',
    feedstock: 'Nailed wooden pallets & mixed shipping crates',
    output: '30–80 mm nail-free boiler fuel',
    flowTag: 'NAILED PALLETS -> 30–80 MM BOILER FUEL',
    applicationTag: 'PALLET RECYCLING',
    summary:
      'Wheel-loader fed chain apron conveyor with continuous overband magnetic nail extraction for biomass boiler fuel production.',
    locationContext: 'Outdoor concrete waste-wood recycling yard',
    hasOperator: false,
    featuredOnHome: true,
    image: getAsset(
      'cases/tv-ps/tv-ps-case-01-2k',
      'Wheel loader feeding stacked wooden pallets into TIMBERVIK TV-PS1400 pallet crusher'
    ),
    productUrl: '/products/tv-ps/',
  },
  {
    id: 'tv-ps-case-02',
    seriesSlug: 'tv-ps',
    seriesCode: 'TV-PS',
    modelLabel: 'TV-PS1400 / TV-PS1600',
    title: 'TV-PS1400 / TV-PS1600 · Land Clearing & Timber Waste',
    feedstock: 'Demolition timber, mixed logs & clearing debris',
    output: '30–80 mm biomass fuel chips (20–45 t/h)',
    flowTag: 'MIXED TIMBER WASTE -> 30–80 MM FUEL CHIPS',
    applicationTag: 'LAND CLEARING & DEMOLITION',
    summary:
      'High-volume mixed timber waste and land-clearing crew operating with excavator feeding and direct high-sided truck load-out.',
    locationContext: 'Outdoor land-clearing & timber waste site',
    hasOperator: true,
    image: getAsset(
      'cases/tv-ps/tv-ps-case-02-2k',
      'TIMBERVIK TV-PS heavy timber crusher fed by excavator on outdoor land-clearing site'
    ),
    productUrl: '/products/tv-ps/',
  },
  {
    id: 'tv-ps-case-03',
    seriesSlug: 'tv-ps',
    seriesCode: 'TV-PS',
    modelLabel: 'TV-PS1600 / TV-HG',
    title: 'TV-PS1600 / TV-HG · Tri-Axle Mobile Yard Grinder',
    feedstock: 'Construction formwork & bulky demolition wood',
    output: '30–80 mm industrial biomass fuel',
    flowTag: 'DEMOLITION FORMWORK -> 30–80 MM BIOMASS FUEL',
    applicationTag: 'MOBILE HORIZONTAL GRINDING',
    summary:
      'Tri-axle towable horizontal grinder staged on open wood-waste recycling yard for high-inertia, anti-jam primary and secondary reduction.',
    locationContext: 'Open-sky timber recycling terminal',
    hasOperator: false,
    image: getAsset(
      'cases/tv-ps/tv-ps-case-03-2k',
      'TIMBERVIK tri-axle towable horizontal grinder staged at outdoor timber recycling yard'
    ),
    productUrl: '/products/tv-ps/',
  },

  // TV-DC (3 cases)
  {
    id: 'tv-dc-case-01',
    seriesSlug: 'tv-dc',
    seriesCode: 'TV-DC',
    modelLabel: 'TV-DC218',
    title: 'TV-DC218 · Biomass & Pellet Feed Line',
    feedstock: 'Logs, sawmill slabs & forestry thinnings',
    output: '15–35 mm uniform plant chips',
    flowTag: 'LOGS & SLABS -> 15–35 MM PLANT CHIPS',
    applicationTag: 'PELLET & BOARD MILL PREP',
    summary:
      'Stationary electric drum chipper paired with horizontal belt infeed and inclined discharge conveyor for continuous timber-yard operation.',
    locationContext: 'Industrial timber & biomass preparation yard',
    hasOperator: true,
    featuredOnHome: true,
    image: getAsset(
      'cases/tv-dc/tv-dc-case-01-2k',
      'TIMBERVIK TV-DC218 industrial drum wood chipper line with inclined discharge conveyor'
    ),
    productUrl: '/products/tv-dc/',
  },
  {
    id: 'tv-dc-case-02',
    seriesSlug: 'tv-dc',
    seriesCode: 'TV-DC',
    modelLabel: 'TV-DC216',
    title: 'TV-DC216 · Mobile Yard Drum Chipping',
    feedstock: 'Green branches, small trunks & plantation offcuts',
    output: '15–35 mm high-throw biomass chips',
    flowTag: 'BRANCHES & TRUNKS -> 15–35 MM CHIPS',
    applicationTag: 'MOBILE DRUM CHIPPING',
    summary:
      'Tractor/mobile-coupled drum chipper operated with ear protection and safety interlock bar for high-throw stockpile discharge.',
    locationContext: 'Gravel forestry & plantation chipping yard',
    hasOperator: true,
    image: getAsset(
      'cases/tv-dc/tv-dc-case-02-2k',
      'Operator with safety gear feeding branches into TIMBERVIK TV-DC216 drum chipper'
    ),
    productUrl: '/products/tv-dc/',
  },
  {
    id: 'tv-dc-case-03',
    seriesSlug: 'tv-dc',
    seriesCode: 'TV-DC',
    modelLabel: 'TV-DC218 / TV-DC2110',
    title: 'TV-DC218 / TV-DC2110 · Forestry Whole-Tree Chipping',
    feedstock: 'Whole felled trees & heavy timber limbs',
    output: '15–35 mm haul-ready biomass chips (10–35 t/h)',
    flowTag: 'WHOLE TREES -> 15–35 MM BIOMASS CHIPS',
    applicationTag: 'FORESTRY WHOLE-TREE CHIPPING',
    summary:
      'Excavator-fed forestry drum chipping line discharging clean biomass wood chips directly into high-side haul trucks.',
    locationContext: 'Forestry landing & roadside log depot',
    hasOperator: false,
    image: getAsset(
      'cases/tv-dc/tv-dc-case-03-2k',
      'Excavator-fed TIMBERVIK TV-DC drum chipper discharging wood chips into haul truck'
    ),
    productUrl: '/products/tv-dc/',
  },

  // TV-PC (3 cases)
  {
    id: 'tv-pc-case-01',
    seriesSlug: 'tv-pc',
    seriesCode: 'TV-PC',
    modelLabel: 'TV-PC1210',
    title: 'TV-PC1210 · Sawmill & Chip-Yard Line',
    feedstock: 'Sawmill slabs, edgings & round timber',
    output: 'Low-fines pulp & OSB grade chips',
    flowTag: 'MILL SLABS -> PULP & OSB GRADE CHIPS',
    applicationTag: 'PULP & PANEL CHIP YARD',
    summary:
      'Horizontal conveyor-fed stationary radial disc chipper slicing timber slabs cleanly beside industrial chip storage piles.',
    locationContext: 'Sawmill & chip-yard outdoor conveyor line',
    hasOperator: false,
    image: getAsset(
      'cases/tv-pc/tv-pc-case-01-2k',
      'TIMBERVIK TV-PC1210 industrial disc chipper fed by horizontal timber conveyor'
    ),
    productUrl: '/products/tv-pc/',
  },
  {
    id: 'tv-pc-case-02',
    seriesSlug: 'tv-pc',
    seriesCode: 'TV-PC',
    modelLabel: 'TV-PC1210',
    title: 'TV-PC1210 · Chain-Fed Pulp Mill Station',
    feedstock: 'Debarked roundwood logs up to 450 mm',
    output: 'Uniform-length chemical & board pulp chips',
    flowTag: 'ROUNDWOOD LOGS -> UNIFORM PULP CHIPS',
    applicationTag: 'PULP MILL INFEED STATION',
    summary:
      'Heavy-duty stationary disc chipper integrated into steel walkway platform with chain-trough log infeed for continuous mill shifts.',
    locationContext: 'Enclosed pulp & board mill preparation hall',
    hasOperator: false,
    image: getAsset(
      'cases/tv-pc/tv-pc-case-02-2k',
      'TIMBERVIK TV-PC1210 stationary disc chipper with chain-trough log feeder inside mill'
    ),
    productUrl: '/products/tv-pc/',
  },
  {
    id: 'tv-pc-case-03',
    seriesSlug: 'tv-pc',
    seriesCode: 'TV-PC',
    modelLabel: 'TV-PC1210',
    title: 'TV-PC1210 · Crane-Fed Disc Chipper',
    feedstock: 'Debarked round timber & plantation logs',
    output: '15–45 t/h uniform panel & pulp chips',
    flowTag: 'ROUND TIMBER -> PANEL & PULP CHIPS',
    applicationTag: 'CRANE-FED MILL CHIPPING',
    summary:
      'Hydraulic grapple crane feeding stacked roundwood directly into high-inertia radial disc chipper for uniform panel-mill feedstock.',
    locationContext: 'Outdoor mill timber yard with grapple loader',
    hasOperator: true,
    image: getAsset(
      'cases/tv-pc/tv-pc-case-03-2k',
      'Hydraulic grapple crane feeding logs into TIMBERVIK TV-PC1210 disc wood chipper'
    ),
    productUrl: '/products/tv-pc/',
  },

  // TV-SR (3 cases)
  {
    id: 'tv-sr-case-01',
    seriesSlug: 'tv-sr',
    seriesCode: 'TV-SR',
    modelLabel: 'TV-SR3000',
    title: 'TV-SR3000 · Plantation Stump & Root Yard',
    feedstock: '1.2–2.4 m uprooted tree stumps & root balls',
    output: '15–40 t/h coarse biomass root shred',
    flowTag: '1.2–2.4 M STUMPS -> COARSE ROOT SHRED',
    applicationTag: 'STUMP & ROOT RECOVERY',
    summary:
      'Rotary tub stump crusher operated alongside wheel loader for high-volume rubberwood, oil palm, and forestry stump reclamation.',
    locationContext: 'Outdoor stump stockpile & reclamation yard',
    hasOperator: false,
    image: getAsset(
      'cases/tv-sr/tv-sr-case-01-2k',
      'TIMBERVIK TV-SR3000 rotary stump crusher positioned beside large stump stockpile'
    ),
    productUrl: '/products/tv-sr/',
  },
  {
    id: 'tv-sr-case-02',
    seriesSlug: 'tv-sr',
    seriesCode: 'TV-SR',
    modelLabel: 'TV-SR3000',
    title: 'TV-SR3000 · Delegation Factory Acceptance',
    feedstock: 'Whole tree stumps, roots & entangled timber',
    output: 'Full-load verified coarse biomass shred',
    flowTag: 'WHOLE STUMPS -> VERIFIED COARSE SHRED',
    applicationTag: 'CLIENT LOAD ACCEPTANCE',
    summary:
      'Client delegation and factory engineers witnessing full-load wheel-loader feeding and crushing performance prior to export crating.',
    locationContext: 'Factory outdoor live-load test yard',
    hasOperator: true,
    image: getAsset(
      'cases/tv-sr/tv-sr-case-02-2k',
      'Client delegation witnessing live wheel-loader test of TIMBERVIK TV-SR3000 stump crusher'
    ),
    productUrl: '/products/tv-sr/',
  },
  {
    id: 'tv-sr-case-03',
    seriesSlug: 'tv-sr',
    seriesCode: 'TV-SR',
    modelLabel: 'TV-DS1200',
    title: 'TV-DS1200 · High-Torque Primary Shredding',
    feedstock: 'Nailed shipping crates, pallets & bulky furniture waste',
    output: '3–25 t/h coarse pre-shredded timber',
    flowTag: 'BULKY TIMBER -> COARSE PRE-SHRED',
    applicationTag: 'DUAL-SHAFT PRIMARY SHREDDING',
    summary:
      'Low-RPM counter-rotating alloy claw shafts handle tramp iron, nails, and bulky industrial wood packaging with smart PLC overload reverse.',
    locationContext: 'Indoor solid-waste & pallet pre-shredding hall',
    hasOperator: false,
    featuredOnHome: true,
    image: getAsset(
      'cases/tv-sr/tv-sr-case-03-2k',
      'TIMBERVIK TV-DS1200 dual-shaft wood shredder processing stacked pallets and crates'
    ),
    productUrl: '/products/tv-sr/',
  },

  // TV-BC (3 cases)
  {
    id: 'tv-bc-case-01',
    seriesSlug: 'tv-bc',
    seriesCode: 'TV-BC',
    modelLabel: 'TV-BC200',
    title: 'TV-BC200 · Roadside Arborist Chipping',
    feedstock: 'Tree limbs & roadside arborist brush up to 200 mm',
    output: '20–50 mm mulch & biomass wood chips',
    flowTag: 'ROADSIDE BRANCHES -> 20–50 MM CHIPS',
    applicationTag: 'ARBORIST FLEET OPERATION',
    summary:
      'Towable diesel brush chipper with dual hydraulic press rollers and 360-degree discharge chute operated by PPE-equipped arborist.',
    locationContext: 'Roadside tree-maintenance clearing zone',
    hasOperator: true,
    image: getAsset(
      'cases/tv-bc/tv-bc-case-01-2k',
      'TIMBERVIK Signal Orange mobile diesel wood chipper discharging wood chips while operator feeds branches'
    ),
    productUrl: '/products/tv-bc/',
  },
  {
    id: 'tv-bc-case-02',
    seriesSlug: 'tv-bc',
    seriesCode: 'TV-BC',
    modelLabel: 'TV-BC200',
    title: 'TV-BC200 · Municipal Tree Care',
    feedstock: 'Pruned canopy limbs & urban street-tree brush',
    output: '20–50 mm tipper-loaded wood chips',
    flowTag: 'CANOPY PRUNINGS -> TIPPER TRUCK CHIPS',
    applicationTag: 'MUNICIPAL TREE CARE',
    summary:
      'Arborist crew working alongside aerial spider lift, chipping pruned canopy limbs straight into a tipper truck bed.',
    locationContext: 'Parkland & municipal street tree-care site',
    hasOperator: true,
    image: getAsset(
      'cases/tv-bc/tv-bc-case-02-2k',
      'Municipal tree-care crew operating TIMBERVIK TV-BC200 beside aerial lift and tipper truck'
    ),
    productUrl: '/products/tv-bc/',
  },
  {
    id: 'tv-bc-case-03',
    seriesSlug: 'tv-bc',
    seriesCode: 'TV-BC',
    modelLabel: 'TV-BCT',
    title: 'TV-BCT · Tracked Slope & Forestry Clearing',
    feedstock: 'Woodland brush, storm debris & slope timber',
    output: '20–50 mm mulch (3–12 t/h)',
    flowTag: 'BRANCHES & BRUSH -> 20–50 MM MULCH',
    applicationTag: 'TRACKED FORESTRY CLEARING',
    summary:
      'Remote-control rubber/steel undercarriage accesses muddy timber tracts, orchards, and highway embankments.',
    locationContext: 'Woodland clearing & fenced estate slope',
    hasOperator: false,
    featuredOnHome: true,
    image: getAsset(
      'cases/tv-bc/tv-bc-case-03-2k',
      'TIMBERVIK TV-BCT tracked mobile brush chipper staged on woodland estate slope'
    ),
    productUrl: '/products/tv-bc/',
  },

  // TV-WC (3 cases)
  {
    id: 'tv-wc-case-01',
    seriesSlug: 'tv-wc',
    seriesCode: 'TV-WC',
    modelLabel: 'TV-WC600 / TV-WC800',
    title: 'TV-WC600 / TV-WC800 · Timber Offcut Milling',
    feedstock: 'Mill offcuts, wooden battens & small branches',
    output: '1–8 mm uniform sawdust in one pass',
    flowTag: 'TIMBER OFFCUTS -> 1–8 MM SAWDUST',
    applicationTag: 'WORKSHOP SAWDUST MILLING',
    summary:
      'Two-operator workshop run converting dry sawmill strips and trim blocks into uniform sawdust for briquette and charcoal production.',
    locationContext: 'Factory trial & timber workshop floor',
    hasOperator: true,
    image: getAsset(
      'cases/tv-wc/tv-wc-case-01-2k',
      'Operators feeding timber offcuts into TIMBERVIK TV-WC sawdust hammer mill'
    ),
    productUrl: '/products/tv-wc/',
  },
  {
    id: 'tv-wc-case-02',
    seriesSlug: 'tv-wc',
    seriesCode: 'TV-WC',
    modelLabel: 'TV-WC800 / TV-WC1000',
    title: 'TV-WC800 / TV-WC1000 · High-Output Sawdust Milling',
    feedstock: 'Pre-chipped wood & dry lumber trim',
    output: '1–10 mm pellet & briquette grade sawdust',
    flowTag: 'WOOD TRIM -> <= 5 MM PELLET SAWDUST',
    applicationTag: 'PELLET & BRIQUETTE PREP',
    summary:
      'Continuous timber-offcut milling generating fine, calibrated <= 5–6 mm wood fiber ready for biomass pelletizing presses.',
    locationContext: 'Indoor biomass preparation workshop',
    hasOperator: true,
    image: getAsset(
      'cases/tv-wc/tv-wc-case-02-2k',
      'TIMBERVIK TV-WC sawdust mill discharging high-velocity fine sawdust stream during test'
    ),
    productUrl: '/products/tv-wc/',
  },
  {
    id: 'tv-wc-case-03',
    seriesSlug: 'tv-wc',
    seriesCode: 'TV-WC',
    modelLabel: 'TV-WC1200',
    title: 'TV-WC1200 · Integrated Cyclone & Baghouse Line',
    feedstock: 'Wood chips & secondary hammer-mill feedstock',
    output: '2–12 mm dust-controlled sawdust (3.5–10 t/h)',
    flowTag: 'WOOD CHIPS -> DEDUSTED PELLET SAWDUST',
    applicationTag: 'TURNKEY CYCLONE LINE',
    summary:
      'Heavy hammer mill integrated with cyclone separator, rotary airlock, and multi-bag pulse dust collection tower.',
    locationContext: 'Turnkey indoor equipment demonstration hall',
    hasOperator: true,
    image: getAsset(
      'cases/tv-wc/tv-wc-case-03-2k',
      'TIMBERVIK TV-WC1200 integrated hammer mill line with cyclone separator and dust collector'
    ),
    productUrl: '/products/tv-wc/',
  },

  // TV-WS (3 cases)
  {
    id: 'tv-ws-case-01',
    seriesSlug: 'tv-ws',
    seriesCode: 'TV-WS',
    modelLabel: 'TV-WS1000',
    title: 'TV-WS1000 · Live-Material Validation & Trial',
    feedstock: 'Pine & softwood logs and mill cants',
    output: '0.2–1.5 mm soft curled shavings',
    flowTag: 'SOFTWOOD CANTS -> 0.2–1.5 MM SHAVINGS',
    applicationTag: 'PROTOTYPE & CLIENT TRIAL',
    summary:
      'Engineers and visiting buyers verifying shaving curl uniformity, low dust content, and thickness adjustment during live workshop trial.',
    locationContext: 'Factory prototype & client testing bay',
    hasOperator: true,
    image: getAsset(
      'cases/tv-ws/tv-ws-case-01-2k',
      'Engineers and international buyers inspecting shavings from TIMBERVIK TV-WS1000 in workshop'
    ),
    productUrl: '/products/tv-ws/',
  },
  {
    id: 'tv-ws-case-02',
    seriesSlug: 'tv-ws',
    seriesCode: 'TV-WS',
    modelLabel: 'TV-WS1000',
    title: 'TV-WS1000 · Equine & Poultry Bedding Plant',
    feedstock: 'Debarked timber cants & mill slabs up to 250 mm',
    output: '0.2–1.5 mm low-dust curled shavings',
    flowTag: 'TIMBER CANTS -> 0.2–1.5 MM SHAVINGS',
    applicationTag: 'ANIMAL BEDDING PRODUCTION',
    summary:
      'Soft, absorbent, low-dust curled shavings engineered for horse stables, poultry houses, and dairy cattle barns.',
    locationContext: 'Commercial bedding production workshop',
    hasOperator: true,
    featuredOnHome: true,
    image: getAsset(
      'cases/tv-ws/tv-ws-case-02-2k',
      'Operator feeding timber cants into TIMBERVIK TV-WS1000 wood shaving machine'
    ),
    productUrl: '/products/tv-ws/',
  },
  {
    id: 'tv-ws-case-03',
    seriesSlug: 'tv-ws',
    seriesCode: 'TV-WS',
    modelLabel: 'TV-WS800',
    title: 'TV-WS800 · International Buyer Shaving Audit',
    feedstock: 'Dimensional timber offcuts & cants',
    output: 'Bale-ready equine & small-pet bedding flakes',
    flowTag: 'MILL OFFCUTS -> BEDDING FLAKES',
    applicationTag: 'BUYER QUALITY AUDIT',
    summary:
      'International buyers inspecting curled, low-dust equine and poultry bedding shavings prior to screening and hydraulic baling.',
    locationContext: 'Indoor bedding demonstration & inspection bay',
    hasOperator: true,
    image: getAsset(
      'cases/tv-ws/tv-ws-case-03-2k',
      'International buyers inspecting low-dust wood shavings produced by TIMBERVIK TV-WS800'
    ),
    productUrl: '/products/tv-ws/',
  },

  // TV-PTO (3 cases)
  {
    id: 'tv-pto-case-01',
    seriesSlug: 'tv-pto',
    seriesCode: 'TV-PTO',
    modelLabel: 'TV-PTO150S / TV-PTO150R',
    title: 'TV-PTO150 · Farm Woodland Clearing',
    feedstock: 'Farm hedgerow branches & thinned timber',
    output: '20–40 mm farm & garden mulch chips',
    flowTag: 'FARM BRANCHES -> 20–40 MM WOOD CHIPS',
    applicationTag: 'TRACTOR WOODLAND CLEARING',
    summary:
      'Compact 3-point hitch PTO chipper powered by compact utility tractor, throwing clean wood chips across woodland floor.',
    locationContext: 'Small farm woodland & pasture edge',
    hasOperator: true,
    image: getAsset(
      'cases/tv-pto/tv-pto-case-01-2k',
      'Tractor-mounted TIMBERVIK TV-PTO wood chipper discharging wood chips in woodland clearing'
    ),
    productUrl: '/products/tv-pto/',
  },
  {
    id: 'tv-pto-case-02',
    seriesSlug: 'tv-pto',
    seriesCode: 'TV-PTO',
    modelLabel: 'TV-PTO150R',
    title: 'TV-PTO150R · Hydraulic 3-Point Hitch',
    feedstock: 'Felled orchard & woodland limbs up to 150 mm',
    output: '20–40 mm chips with zero engine emission hurdle',
    flowTag: 'TRACTOR 540 RPM -> ZERO EMISSION HURDLE',
    applicationTag: 'HYDRAULIC PTO CHIPPING',
    summary:
      'Bypasses EU Stage V and US EPA Tier 4 engine regulations by running directly off 540 RPM farm tractors with hydraulic forced feed.',
    locationContext: 'Forestry & estate clearing site',
    hasOperator: true,
    featuredOnHome: true,
    image: getAsset(
      'cases/tv-pto/tv-pto-case-02-2k',
      'Operator feeding logs into tractor-mounted TIMBERVIK TV-PTO150R hydraulic PTO wood chipper'
    ),
    productUrl: '/products/tv-pto/',
  },
  {
    id: 'tv-pto-case-03',
    seriesSlug: 'tv-pto',
    seriesCode: 'TV-PTO',
    modelLabel: 'TV-PTO200R',
    title: 'TV-PTO200R · High-Volume Farm Timber Crew',
    feedstock: 'Green leafy branches & hardwood limbs up to 200 mm',
    output: 'High-volume stockpile mulch chips',
    flowTag: 'GREEN LIMBS -> STOCKPILE MULCH CHIPS',
    applicationTag: 'ESTATE & RANCH CREW',
    summary:
      'Two-operator crew feeding green limbs continuously into hydraulic 8-inch tractor PTO chipper beside large woodchip stockpile.',
    locationContext: 'Open ranch & timber clearing stockpile',
    hasOperator: true,
    image: getAsset(
      'cases/tv-pto/tv-pto-case-03-2k',
      'Two-person crew feeding green branches into TIMBERVIK TV-PTO200R tractor chipper'
    ),
    productUrl: '/products/tv-pto/',
  },

  // TV-MC (3 cases)
  {
    id: 'tv-mc-case-01',
    seriesSlug: 'tv-mc',
    seriesCode: 'TV-MC',
    modelLabel: 'TV-MC100T',
    title: 'TV-MC100T · Mini Tracked Estate Shredding',
    feedstock: 'Orchard prunings & garden branches up to 120 mm',
    output: '10–40 mm compact garden mulch',
    flowTag: 'ESTATE PRUNINGS -> 10–40 MM MULCH',
    applicationTag: 'MINI TRACKED SHREDDING',
    summary:
      '420cc electric-start shredder on self-propelled rubber tracks navigating paved courtyards, terraced vineyards, and narrow orchard rows.',
    locationContext: 'Residential estate & courtyard pruning',
    hasOperator: true,
    image: getAsset(
      'cases/tv-mc/tv-mc-case-01-2k',
      'Operator feeding branches into TIMBERVIK TV-MC100T mini rubber-tracked garden shredder'
    ),
    productUrl: '/products/tv-mc/',
  },
  {
    id: 'tv-mc-case-02',
    seriesSlug: 'tv-mc',
    seriesCode: 'TV-MC',
    modelLabel: 'TV-MC100',
    title: 'TV-MC100 · Woodland Edge Mulching',
    feedstock: 'Woodland edge branches & sapling trimmings',
    output: '10–40 mm direct ground-cover mulch',
    flowTag: 'SAPLING BRANCHES -> GROUND MULCH',
    applicationTag: 'WOODLAND EDGE MULCHING',
    summary:
      'Single-operator woodland edge pruning with rapid twin-blade self-feeding intake and direct ground-cover mulch discharge.',
    locationContext: 'Mossy woodland edge & rural property',
    hasOperator: true,
    image: getAsset(
      'cases/tv-mc/tv-mc-case-02-2k',
      'Operator in leather gloves feeding branches into TIMBERVIK TV-MC100 compact shredder at woodland edge'
    ),
    productUrl: '/products/tv-mc/',
  },
  {
    id: 'tv-mc-case-03',
    seriesSlug: 'tv-mc',
    seriesCode: 'TV-MC',
    modelLabel: 'TV-MC100',
    title: 'TV-MC100 · Orchard & Forest Floor Mulch',
    feedstock: 'Fallen timber limbs & dry brush up to 120 mm',
    output: '10–40 mm compost & pathway mulch',
    flowTag: 'FALLEN LIMBS -> COMPOST & PATH MULCH',
    applicationTag: 'ORCHARD & FOREST FLOOR',
    summary:
      'Compact wheeled 15 HP shredder positioned directly in woodland terrain for fast on-site branch reduction without towing heavy rigs.',
    locationContext: 'Autumn deciduous forest clearing',
    hasOperator: false,
    image: getAsset(
      'cases/tv-mc/tv-mc-case-03-2k',
      'TIMBERVIK TV-MC100 compact gasoline drum shredder operating on forest floor'
    ),
    productUrl: '/products/tv-mc/',
  },
];

export const FEATURED_HOME_CASES: CaseStudy[] = REAL_CASES.filter(
  (c) => c.featuredOnHome
);

export function getCasesBySeries(seriesSlug: ProductSeriesSlug): CaseStudy[] {
  return REAL_CASES.filter((c) => c.seriesSlug === seriesSlug);
}

export function getCasesByIds(ids: string[]): CaseStudy[] {
  const byId = new Map(REAL_CASES.map((c) => [c.id, c]));
  return ids.map((id) => byId.get(id)).filter((c): c is CaseStudy => Boolean(c));
}
