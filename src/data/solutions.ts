import type { SolutionPage, SolutionSlug } from './types';

export const INDUSTRY_SOLUTIONS: SolutionPage[] = [
  {
    slug: 'biomass-power-pellet-plants',
    code: 'SOL-01',
    title: 'Biomass Power & Wood Pellet Pre-Processing',
    eyebrow: 'SOLUTION 01 · BIOMASS FUEL & PELLET LINES',
    targetBuyers:
      'Wood pellet plants, biomass CHP power stations, briquette factories, and MDF/particleboard mills',
    feedstockInput:
      'Roundwood logs (up to 500 mm), sawmill slabs, bamboo, and mixed forestry residues',
    targetOutput:
      '15–35 mm boiler/chipper feedstock or <= 5–6 mm fine fibrous sawdust for wood pelletizing',
    throughputRange: '1–80 t/h',
    summary:
      'Two-stage primary chipping (TV-DC / TV-PC) and secondary hammer milling (TV-WC1200) engineered specifically for high-friction wood fiber—calibrated to <= 5–6 mm sawdust sizing and distinct from animal-feed pelletizing dies.',
    recommendedSeriesSlugs: ['tv-dc', 'tv-pc', 'tv-wc'],
    recommendedAuxiliaries: [
      'Log Debarker (Trough / Ring) to lower pellet ash content',
      'Chain Feeder & Outfeed Belt with VFD amperage interlock',
      'Cyclone Separator & Pulse-Bag Dust Collection Tower',
      'Straight-Blade Knife Grinder & 1–2 Year Wear-Parts Pack',
    ],
    processFlow: [
      {
        step: '01',
        title: 'Debarking & Splitting (Optional)',
        description:
          'Upstream trough/ring debarkers strip bark and grit to meet ENplus A1/A2 low-ash specs; hydraulic splitters reduce > 500 mm trunks.',
      },
      {
        step: '02',
        title: 'Primary Drum or Disc Chipping',
        description:
          'TV-DC drum chippers handle irregular slabs and branches; TV-PC radial disc chippers slice roundwood logs into uniform 15–35 mm chips with minimal fines.',
      },
      {
        step: '03',
        title: 'Secondary Hammer Milling (<= 5–6 mm)',
        description:
          'TV-WC1200 teardrop hammer mill with 4–6 mm quick-swap screens grinds chips into consistent <= 5–6 mm fibrous sawdust ready for drying and pellet presses.',
      },
      {
        step: '04',
        title: 'Cyclone Capture & Baghouse Dedusting',
        description:
          'High-static fan suction, rotary airlock, and pulse-bag dust collector recover clean wood fiber while maintaining workshop air quality.',
      },
    ],
    challenges: [
      {
        challenge:
          'Wood pellet sawdust sizing and die compression differ completely from agricultural feed pellets.',
        solution:
          'Wood fiber lacks natural starch and creates far higher friction inside pellet dies. TIMBERVIK prepares <= 5–6 mm uniform wood sawdust (using 4–6 mm hammer-mill screens at 10–15% moisture) calibrated for wood-grade ring dies—never using animal-feed die compression ratios or forage grinder screens.',
      },
      {
        challenge:
          'Moisture spikes in green logs overload hammer mills and bottleneck pellet output.',
        solution:
          'Separating size reduction into primary TV-DC/PC chipping (tolerable on green timber up to 45% moisture) followed by drying and dry-pass TV-WC1200 milling reduces specific kWh per ton and stabilizes rotor amperage.',
      },
      {
        challenge:
          'Bark sand accelerates knife and hammer wear.',
        solution:
          'Adding an upstream trough or ring log debarker removes abrasive soil and bark before chipping, extending alloy knife edge intervals and reducing ash content in finished pellets.',
      },
    ],
    engineeringNotes: [
      'Wood pellet plants require <= 5–6 mm sawdust particle distribution; biomass CHP power boilers burn 15–35 mm chips directly from TV-DC lines.',
      'Electrical cabinets configurable to 380V/50Hz, 480V/60Hz, or 220V/60Hz with VFD-interlocked conveyor feeding.',
      'Dynamic balancing of every drum, disc, and hammer rotor minimizes bearing heat during 16–24 hour continuous shifts.',
    ],
    caseIds: ['tv-dc-case-01', 'tv-pc-case-01', 'tv-wc-case-02'],
    faqs: [
      {
        question:
          'Can a wood pellet pre-processing line use the same hammer-mill screens or pellet dies as a grain/forage feed mill?',
        answer:
          'No. Timber fiber is denser, more abrasive, and relies on natural lignin plasticizing under high pressure and temperature rather than grain starch. TIMBERVIK configures TV-WC hammer mills with reinforced teardrop chambers, tungsten-edge hammers, and 4–6 mm wood-grade perforated screens to produce <= 5–6 mm sawdust tailored for wood pellet ring dies.',
      },
      {
        question:
          'Should our pellet plant buy a TV-DC drum chipper or a TV-PC disc chipper upstream of the hammer mill?',
        answer:
          'If your raw material includes sawmill slabs, branches, and variable-length timber offcuts, choose TV-DC drum chippers for wider horizontal feeding. If you process uniform debarked round logs and want minimal fines before drying, TV-PC disc chippers deliver the highest chip consistency.',
      },
      {
        question:
          'What throughput range can TIMBERVIK configure for turnkey chipping-to-sawdust lines?',
        answer:
          'Single-line front-end chipping and milling configurations scale from 1–2.5 t/h (TV-WC800/1000) for compact pellet workshops up to 10–80 t/h (TV-DC2110–2116 + parallel TV-WC1200 mills) for industrial biomass and board plants.',
      },
    ],
    seo: {
      title:
        'Biomass Power & Wood Pellet Pre-Processing Solutions | TIMBERVIK',
      description:
        'Industrial wood chipping and <= 5–6 mm sawdust milling lines (TV-DC, TV-PC, TV-WC1200) engineered for wood pellet plants and biomass CHP boilers.',
    },
  },
  {
    slug: 'pallet-sawmill-recycling',
    code: 'SOL-02',
    title: 'Nail-Embedded Pallet, Formwork & Sawmill Recycling',
    eyebrow: 'SOLUTION 02 · PALLET & DEMOLITION WOOD RECYCLING',
    targetBuyers:
      'Waste wood recyclers, pallet depots, demolition contractors, furniture factories, and RDF/biomass fuel suppliers',
    feedstockInput:
      'Nail-embedded pallets, concrete formwork panels, shipping crates, bulky waste furniture, and sawmill offcuts',
    targetOutput:
      'Nail-free 30–80 mm industrial boiler fuel or coarse pre-shredded timber for secondary grinding',
    throughputRange: '3–60+ t/h',
    summary:
      'Heavy chain-plate apron feeding, low-RPM dual-shaft pre-shredding, PLC overload auto-reverse, and suspended overband magnetic nail extraction engineered to convert contaminated demolition and pallet timber into clean biomass fuel.',
    recommendedSeriesSlugs: ['tv-ps', 'tv-sr', 'tv-wc'],
    recommendedAuxiliaries: [
      'Overband Self-Cleaning Magnetic Iron Separator & Magnetic Head Pulley',
      'Heavy Steel Slat Chain Apron Feeder & Hydraulic Press Roller',
      'Inclined Outfeed Conveyor with Truck-Loading Height',
      '1–2 Year Bundled Hammer, Claw & Wear-Liner Packs',
    ],
    processFlow: [
      {
        step: '01',
        title: 'Bulk Loader or Grapple Infeed',
        description:
          'Wheel loaders or excavators dump whole pallets and demolition formwork directly onto wide 1200–1800 mm chain-apron hoppers or into dual-shaft shredder boxes.',
      },
      {
        step: '02',
        title: 'PLC Anti-Jam Shearing / Grinding',
        description:
          'Hydraulic dual press rollers (TV-PS) or counter-rotating alloy claw shafts (TV-DS) crush bulky timber; automatic PLC reverse protects drives if heavy tramp iron enters.',
      },
      {
        step: '03',
        title: 'Continuous Overband Magnetic Extraction',
        description:
          'Suspended overband magnet and magnetic discharge head roller strip nails, screws, staples, and steel strapping into a side scrap chute.',
      },
      {
        step: '04',
        title: 'Clean 30–80 mm Fuel or Fine Milling',
        description:
          'Nail-free 30–80 mm chips load directly onto biomass power haulers or pass through a secondary TV-WC1200 hammer mill for briquette/pellet sizing.',
      },
    ],
    challenges: [
      {
        challenge:
          'High-speed chipper knives shatter immediately on pallet nails, hinges, and concrete formwork ties.',
        solution:
          'Never feed nailed wood into knife chippers. TV-PS crushers and TV-HG horizontal grinders use heavy impact hammers/tips behind a steel chain-apron feeder, while TV-DS dual-shaft shredders shear metal-bearing timber at low RPM.',
      },
      {
        challenge:
          'Bulky pallets bridge above narrow feed chutes and stall single-roller infeeds.',
        solution:
          '1200–1800 mm wide steel slat chain conveyors paired with large toothed hydraulic press rollers collapse whole stacked pallets into the cutting chamber without manual pre-breaking.',
      },
      {
        challenge:
          'Oversized tramp steel or heavy steel brackets risk gearbox and rotor shaft failure.',
        solution:
          'Smart PLC current monitoring halts and reverses the infeed apron and rotor shafts automatically on overload spikes, preventing mechanical breakage.',
      },
    ],
    engineeringNotes: [
      'For high-iron demolition timber or bulky sofas/crates, deploy TV-DS1200 primary shredding ahead of TV-PS secondary sizing and overband magnet.',
      'Modular bolt-on chain conveyor, outfeed belt, and overband magnet frame ship inside standard 40HQ high-cube containers.',
      'Steel scrap recovered by the overband magnet becomes a secondary recyclable revenue stream.',
    ],
    caseIds: ['tv-ps-case-01', 'tv-ps-case-03', 'tv-sr-case-03'],
    faqs: [
      {
        question:
          'Can TV-PS1400 process whole wooden pallets with nails without manual de-nailing?',
        answer:
          'Yes. Stacked pallets are loaded directly onto the 1400 mm chain apron conveyor by wheel loader. Heavy hammers crush wood and free the nails, which are continuously pulled out downstream by the suspended overband magnetic separator.',
      },
      {
        question:
          'When should we choose a TV-DS dual-shaft shredder vs. a TV-PS pallet crusher?',
        answer:
          'Choose TV-PS when you want single-pass 30–80 mm boiler fuel directly from pallets and formwork. Choose TV-DS800/1200 when you need quiet, low-dust volume reduction of very bulky furniture/crates or heavy tramp-iron timber ahead of secondary processing.',
      },
      {
        question:
          'How clean is the wood chip output after overband magnetic separation?',
        answer:
          'Pairing a suspended self-cleaning overband magnet with a magnetic discharge head pulley removes loose nails, screws, and ferrous staples continuously, delivering clean 30–80 mm wood fuel suitable for biomass boilers and secondary grinders.',
      },
    ],
    seo: {
      title:
        'Pallet, Formwork & Sawmill Wood Waste Recycling Solutions | TIMBERVIK',
      description:
        'Heavy-duty nailed pallet crushers, dual-shaft shredders, chain apron feeders, and overband magnetic iron separators (3–60+ t/h) for wood waste recyclers.',
    },
  },
  {
    slug: 'municipal-land-clearing',
    code: 'SOL-03',
    title: 'Municipal Tree Care, Forestry & Tropical Land Clearing',
    eyebrow: 'SOLUTION 03 · MOBILE & PLANTATION CLEARING',
    targetBuyers:
      'Municipal arborist departments, highway/utility line-clearance contractors, and oil-palm, rubberwood & orchard operators',
    feedstockInput:
      'Pruned canopy limbs, green leafy brush, wet fibrous oil-palm fronds, rubberwood trunks, and uprooted stumps up to 2.4 m',
    targetOutput:
      '20–50 mm arborist mulch chips, roadside biomass haul-out, or coarse plantation root shred',
    throughputRange: '1.5–40 t/h',
    summary:
      'Anti-wrapping hydraulic dual-roller brush chippers (TV-BC), remote-tracked slope units (TV-BCT), grapple-fed 1.2–2.4 m stump crushers (TV-SR3000), and yard-use vs. optional braked highway axle configurations.',
    recommendedSeriesSlugs: ['tv-bc', 'tv-sr', 'tv-pto'],
    recommendedAuxiliaries: [
      'Straight-Blade Knife Grinder for depot blade maintenance',
      'Optional Braked Highway Axle & DOT/ECE Lighting Kit on TV-BC',
      '1–2 Year Alloy Blade, Anvil & Hydraulic Filter Field Packs',
    ],
    processFlow: [
      {
        step: '01',
        title: 'Roadside or Off-Road Access',
        description:
          'Towable TV-BC chippers deploy behind crew trucks (yard-tow standard, optional braked highway axle); TV-BCT tracked units climb wet slopes and soft plantation soil.',
      },
      {
        step: '02',
        title: 'Anti-Wrap Hydraulic Forced Feeding',
        description:
          'Dual hydraulic press rollers with no-stress RPM sensing feed leafy green limbs, wet palm fronds, and fibrous rubberwood steadily without rotor wrapping.',
      },
      {
        step: '03',
        title: 'High-Throw Tipper Load-Out or Stump Grinding',
        description:
          '360-degree rotating chutes fill dump trucks cleanly; during plantation replanting, TV-SR3000 rotary tub crushers reduce 1.2–2.4 m stumps without open burning.',
      },
      {
        step: '04',
        title: 'Compost, Mulch or Biomass Recovery',
        description:
          'Converts zero-burn clearing waste into 20–50 mm moisture-retaining plantation mulch or sellable biomass boiler chips.',
      },
    ],
    challenges: [
      {
        challenge:
          'Wet, fibrous tropical oil-palm fronds and green branches wrap around conventional chipper shafts.',
        solution:
          'TIMBERVIK TV-BC hydraulic models combine aggressive dual-roller clamping with tight rotor-housing wiper tolerances and anti-wrap blade geometry to shear long fibers cleanly instead of winding them.',
      },
      {
        challenge:
          'Zero-burn plantation regulations leave massive 1.2–2.4 m rubberwood and oil-palm stumps in the field.',
        solution:
          'The TV-SR3000 rotary tub stump crusher accepts whole grapple-loaded stumps up to 2.4 m diameter directly, eliminating slow manual splitting and open burning.',
      },
      {
        challenge:
          'Regional trailer and diesel emission laws vary widely between municipal markets.',
        solution:
          'TV-BC ships standard with off-road/yard-use towable chassis and offers an optional braked highway axle (2" US or 50 mm EU coupler), while power options span domestic diesel, EPA/Stage V diesel, and engine-free 540 RPM TV-PTO tractor units.',
      },
    ],
    engineeringNotes: [
      'TV-BC is off-road / yard-use towable standard; specify optional braked highway axle during RFQ when road registration is required.',
      'TV-BCT remote-control tracked chassis handles muddy timber tracts, ditches, and highway embankments safely.',
      '360-degree discharge chutes detach at a bolted flange to pack multiple units per 20GP/40HQ container.',
    ],
    caseIds: ['tv-bc-case-02', 'tv-bc-case-03', 'tv-sr-case-01'],
    faqs: [
      {
        question:
          'Are TV-BC mobile brush chippers certified for public highway towing?',
        answer:
          'TV-BC units are supplied off-road / yard-use towable as standard. For municipal and arborist fleets requiring public road transit, an optional braked highway axle with 2" US ball or 50 mm EU ball hitch and road lighting can be configured to match local regulations.',
      },
      {
        question:
          'How do TIMBERVIK chippers handle wet oil-palm fronds and high-moisture tropical brush?',
        answer:
          'Dual hydraulic press rollers force bulky fronds flat into the cutting chamber while tight housing clearances and no-stress feed control prevent long fibers from wrapping around the rotor shaft.',
      },
      {
        question:
          'What equipment handles whole uprooted plantation stumps without pre-splitting?',
        answer:
          'The TV-SR3000 rotary stump crusher uses a 1.2–2.4 m rotating feed tub fed directly by excavator or wheel loader, crushing soil-contaminated stumps at 15–40 t/h.',
      },
    ],
    seo: {
      title:
        'Municipal Tree Care, Forestry & Tropical Land Clearing Solutions | TIMBERVIK',
      description:
        'Mobile diesel and tracked brush chippers (TV-BC, TV-BCT), rotary stump crushers (TV-SR3000), and tractor PTO chippers for municipal crews and plantations.',
    },
  },
  {
    slug: 'bedding-dealer-distribution',
    code: 'SOL-04',
    title: 'Equine/Poultry Bedding & Dealer Container Wholesale',
    eyebrow: 'SOLUTION 04 · BEDDING PLANTS & 20GP/40HQ DEALERS',
    targetBuyers:
      'Commercial horse/poultry/dairy bedding producers and overseas farm, forestry & hardware machinery distributors',
    feedstockInput:
      'Debarked softwood logs & cants (bedding lines) or orchard/farm prunings up to 300 mm (dealer fleets)',
    targetOutput:
      '0.2–1.5 mm soft low-dust curled bedding shavings (bale-ready) + mixed-SKU dealer inventory',
    throughputRange: '0.2–2.5 t/h shavings / Multi-unit 20GP & 40HQ container loads',
    summary:
      'Turnkey low-dust curled wood-shaving production (TV-WS + dryer + trommel screen + baler) alongside 20GP/40HQ mixed-container dealer programs combining EPA/Euro V compact shredders (TV-MC) and emission-free tractor PTO chippers (TV-PTO).',
    recommendedSeriesSlugs: ['tv-ws', 'tv-pto', 'tv-mc'],
    recommendedAuxiliaries: [
      'Cyclone, Trommel Dedusting Screen & Hydraulic Bale Press (for TV-WS)',
      'Airflow / Rotary Shaving Dryer (for green logs > 20% moisture)',
      'Straight-Blade Knife Grinder for helical planer & PTO knives',
      'Dealer Spare-Parts Stocking Kit (blades, belts, shear bolts, seals)',
    ],
    processFlow: [
      {
        step: '01',
        title: 'Debarked Timber Slicing (TV-WS) or Dealer SKU Selection',
        description:
          'Bedding plants feed debarked softwood logs/cants into TV-WS420–1000 helical shavers; dealers build 20GP/40HQ mixes across TV-MC, TV-PTO, and compact TV-WC/WS.',
      },
      {
        step: '02',
        title: 'Drying & Fines Dedusting (Bedding Line)',
        description:
          'Wet shavings pass through matched drying and rotary trommel screening to remove fine dust below 0.2 mm and protect equine and poultry airways.',
      },
      {
        step: '03',
        title: 'Hydraulic Compression Baling',
        description:
          'Clean 0.2–1.5 mm curled shavings are compressed into uniform 20–25 kg plastic-wrapped bales for stable logistics and retail distribution.',
      },
      {
        step: '04',
        title: 'Nested 20GP / 40HQ Container Loading',
        description:
          'Foldable PTO hoppers, bolt-on chutes, and stackable steel TV-MC crates pack tightly to cut landed ocean freight per machine.',
      },
    ],
    challenges: [
      {
        challenge:
          'Dusty or splintered wood waste harms horse respiratory health and poultry footpads.',
        solution:
          'TV-WS helical planer knives slice smooth curled flakes (adjustable 0.2–1.5 mm) rather than smashing fibers, and downstream cyclone + trommel screening strips residual fines before hydraulic baling.',
      },
      {
        challenge:
          'EU Stage V and US EPA Tier 4 rules raise landed costs and customs paperwork on diesel chippers.',
        solution:
          'Dealers anchor EU/NA/AU showrooms with engine-free TV-PTO100S/150S/150R/200R/250R tractor chippers (zero combustion emission compliance hurdles) paired with EPA/Euro V compliant TV-MC100/100T units.',
      },
      {
        challenge:
          'Bulky assembled hoppers waste container cube during ocean shipping.',
        solution:
          'Stackable steel KD crates, foldable PTO feed chutes, and flanged discharge hoods maximize 20GP/40HQ unit density so trial and mixed-SKU containers remain profitable.',
      },
    ],
    engineeringNotes: [
      'Bedding terminology and applications strictly cover equine stables, poultry houses, dairy cattle barns, and small-pet bedding.',
      'TV-WS1000 dual-box horizontal shavers deliver 1.5–2.5 t/h continuous output for commercial bedding suppliers.',
      'Mixed-container dealer orders combine TV-MC, TV-PTO, TV-WC420–800, and TV-WS420–800 under one bill of lading.',
    ],
    caseIds: ['tv-ws-case-02', 'tv-pto-case-02', 'tv-mc-case-01'],
    faqs: [
      {
        question:
          'Do green logs need drying before or after the TV-WS wood shaving machine?',
        answer:
          'TV-WS shavers slice green softwood logs cleanly (in fact green pine shaves with less dust than bone-dry wood). If finished bedding moisture exceeds 15–18% before baling, we integrate an airflow or rotary dryer between the shaver and the trommel screen / hydraulic baler.',
      },
      {
        question:
          'Can a distributor order a mixed 20GP or 40HQ container combining TV-MC, TV-PTO, and TV-WS machines?',
        answer:
          'Yes. Most regional dealers start with a mixed 20GP or 40HQ trial container combining 15 HP TV-MC100/100T shredders, 4"–8" TV-PTO tractor chippers, and compact TV-WC/TV-WS units plus bundled fast-moving spare blades.',
      },
      {
        question:
          'How does TIMBERVIK protect dealers on replacement parts and warranty?',
        answer:
          'Every machine includes a free first wear-parts kit and 12-month non-wear core warranty, backed by factory-cost dealer stocking packs of alloy blades, hammers, screens, V-belts, and shear bolts.',
      },
    ],
    seo: {
      title:
        'Equine/Poultry Bedding & 20GP/40HQ Dealer Wholesale Solutions | TIMBERVIK',
      description:
        'Low-dust 0.2–1.5 mm curled wood shaving lines (TV-WS + dryer + baler) and mixed-container 20GP/40HQ dealer wholesale programs (TV-MC & emission-free TV-PTO).',
    },
  },
];

export const SOLUTIONS_MAP: Record<SolutionSlug, SolutionPage> =
  Object.fromEntries(INDUSTRY_SOLUTIONS.map((s) => [s.slug, s])) as Record<
    SolutionSlug,
    SolutionPage
  >;

export function getSolutionBySlug(slug: string): SolutionPage | undefined {
  return INDUSTRY_SOLUTIONS.find((s) => s.slug === slug);
}
