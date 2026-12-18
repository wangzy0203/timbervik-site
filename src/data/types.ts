export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
  bytes?: number;
}

export interface AssetManifestEntry {
  src: string;
  width: number;
  height: number;
  bytes: number;
}

export interface SeoMeta {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type MachineTierId =
  | 'heavy-industrial'
  | 'commercial-municipal'
  | 'compact-farm';

export type ProductSeriesSlug =
  | 'tv-ps'
  | 'tv-dc'
  | 'tv-pc'
  | 'tv-sr'
  | 'tv-bc'
  | 'tv-wc'
  | 'tv-ws'
  | 'tv-pto'
  | 'tv-mc';

export type SolutionSlug =
  | 'biomass-power-pellet-plants'
  | 'pallet-sawmill-recycling'
  | 'municipal-land-clearing'
  | 'bedding-dealer-distribution';

export interface ProductMetric {
  label: string;
  value: string;
}

export interface ProductDetailFeature {
  index: '01' | '02' | '03' | '04';
  title: string;
  subtitle: string;
  description: string;
  imageKey: string;
  image: ImageAsset;
}

export interface FreeWearPartsInfo {
  tierBadge: string;
  title: string;
  summary: string;
  items: string[];
}

export interface ExportConfigInfo {
  voltageOptions: string[];
  emissionNotes: string;
  chassisNotes: string;
  containerLoading: string;
  bulletPoints: string[];
}

export interface GeoTable {
  caption: string;
  columns: string[];
  rows: string[][];
  footnote?: string;
}

export interface GeoContent {
  operations?: { label: string; text: string }[];
  geoSummary?: string;
  comparisonTable?: GeoTable;
  capacityTable?: GeoTable;
  faqs?: FaqItem[];
}

export interface ProductSeries extends GeoContent {
  relatedSolutionSlugs: SolutionSlug[];
  compareSeriesSlugs: ProductSeriesSlug[];
  showDealerLink: boolean;
  slug: ProductSeriesSlug;
  code: string;
  name: string;
  shortName: string;
  tier: MachineTierId;
  tierLabel: string;
  eyebrow: string;
  tagline: string;
  summary: string;
  flagshipModel: string;
  heroCaption: string;
  feedstockTags: string[];
  powerTags: string[];
  keyMetrics: ProductMetric[];
  maxDiameterOrFeed: string;
  hourlyCapacity: string;
  outputSpec: string;
  powerRange: string;
  containerShortNote: string;
  mainImage: ImageAsset;
  cutoutImage?: ImageAsset;
  sellingPoints: [string, string, string];
  details: [
    ProductDetailFeature,
    ProductDetailFeature,
    ProductDetailFeature,
    ProductDetailFeature,
  ];
  specColumns: string[];
  specRows: string[][];
  specFootnote: string;
  freeWearParts: FreeWearPartsInfo;
  exportConfig: ExportConfigInfo;
  caseIds: string[];
  faqs: FaqItem[];
  seo: SeoMeta;
}

export interface AuxiliaryModule {
  id: string;
  name: string;
  matchedSeries: string;
  matchedSeriesSlugs: ProductSeriesSlug[];
  primaryFunction: string;
  integrationNotes: string;
}

export interface AuxiliaryPhoto {
  index: string;
  badge: string;
  title: string;
  caption: string;
  image: ImageAsset;
}

export interface AuxiliariesPageData extends GeoContent {
  slug: 'auxiliaries';
  code: string;
  name: string;
  eyebrow: string;
  summary: string;
  photos: AuxiliaryPhoto[];
  modules: AuxiliaryModule[];
  turnkeyBanner: {
    title: string;
    subtitle: string;
    body: string;
  };
  voltageOptions: string[];
  faqs: FaqItem[];
  seo: SeoMeta;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export interface SolutionPage extends GeoContent {
  slug: SolutionSlug;
  code: string;
  title: string;
  eyebrow: string;
  targetBuyers: string;
  feedstockInput: string;
  targetOutput: string;
  throughputRange: string;
  summary: string;
  recommendedSeriesSlugs: ProductSeriesSlug[];
  recommendedAuxiliaries: string[];
  processFlow: ProcessStep[];
  challenges: ChallengeSolution[];
  engineeringNotes: string[];
  caseIds: string[];
  faqs: FaqItem[];
  seo: SeoMeta;
}

export interface CaseStudy {
  id: string;
  seriesSlug: ProductSeriesSlug;
  seriesCode: string;
  modelLabel: string;
  title: string;
  feedstock: string;
  output: string;
  flowTag: string;
  applicationTag: string;
  summary: string;
  locationContext: string;
  hasOperator: boolean;
  featuredOnHome?: boolean;
  image: ImageAsset;
  productUrl: string;
}

export interface ShippingPhoto {
  id: string;
  badge: string;
  title: string;
  caption: string;
  aspectLabel: '4:3' | '3:4';
  featuredOnHome: boolean;
  image: ImageAsset;
}

export interface HonorItem {
  id: string;
  category: 'iso' | 'plaque';
  label: string;
  year?: string;
  image: ImageAsset;
}

export interface ManufacturingKpi {
  label: string;
  value: string;
}

export interface ManufacturingStandard {
  code: string;
  title: string;
  summary: string;
}

export interface QcStage {
  code: string;
  title: string;
  summary: string;
}

export interface WearPartTier {
  tierCode: string;
  tierName: string;
  coveredSeries: string;
  freeKitSummary: string;
  warrantyAndSupport: string;
}

export interface StockedWearPart {
  index: string;
  name: string;
  materialOrSpec: string;
  dispatchMethod: string;
}

export interface SupportSlaItem {
  highlight: string;
  title: string;
  description: string;
}

export interface DealerBenefit {
  code: string;
  title: string;
  summary: string;
}

export interface ContainerLoadExample {
  containerType: '20GP' | '40HQ';
  programName: string;
  modelsIncluded: string;
  packingNotes: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
  key: string;
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string; external?: boolean }[];
}
