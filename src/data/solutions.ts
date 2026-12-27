import type { HubIconName } from './hub';
import { cite, type PrimarySource } from './sources';

export type { PrimarySource } from './sources';

export const tagKeys = [
  'water',
  'forests',
  'waste',
  'cities',
  'materials',
  'oceans',
  'energy',
] as const;

export type TagKey = (typeof tagKeys)[number];

export const solutionsHub = [
  { key: 'water', icon: 'droplet' },
  { key: 'forests', icon: 'trees' },
  { key: 'waste', icon: 'recycle' },
  { key: 'cities', icon: 'city' },
  { key: 'materials', icon: 'hex' },
  { key: 'oceans', icon: 'wave' },
  { key: 'energy', icon: 'bolt' },
] as const satisfies ReadonlyArray<{
  key: TagKey;
  icon: HubIconName;
}>;

/** Hub-only hero. Shelf catalogs keep their own cards; `/solutions/all` stays a shelf. */
export const solutionsHubBackdrop = {
  file: 'solutions-hub-bg.jpg',
  credit: 'Founder-supplied laboratory reagent bottles',
  license: 'Site asset',
  width: 1280,
  height: 720,
} as const;

export const solutionsHubSrc = `/images/solutions/${solutionsHubBackdrop.file}`;

export type SolutionMeta = {
  slug: string;
  tag: TagKey;
  latest?: boolean;
  /**
   * Public detail-page slug when it must differ from the card slug.
   * The Forests mass-timber article uses this so it does not share an id
   * or image file with the Materials mass-timber card.
   */
  detailSlug?: string;
  /** Official project pages and agency briefs — not image credits. */
  sources?: readonly PrimarySource[];
};

export type SolutionCopy = {
  problemTitle: string;
  fixTitle: string;
  problem: string;
  fix: string;
  imageAlt: string;
  /** Shelf source line when the shared English label should not be shown. */
  sourceLabel?: string;
};

export type Solution = SolutionMeta & SolutionCopy;

/**
 * Curated Solutions catalog. To add a card:
 * 1. Add a row here (English slug, tag, optional latest, primary sources).
 * 2. Add the same slug to en / ru / pl / lv in `src/i18n/solutions.ts`.
 * 3. Drop a licensed image at `public/images/solutions/{slug}.jpg`
 *    and record it in `public/images/solutions/credits.json`.
 * 4. `npm run build`.
 *
 * Slugs stay English in every language. Prefer technologies already running
 * at scale or in serious deployment. Label pilots honestly. Do not invent
 * impact statistics. Primary sources are official agency or project pages —
 * not blogs. Hub tiles stay on `/solutions` (no All tile). Cards live on
 * `/solutions/{tag}` and `/solutions/all`. Water encyclopedia articles
 * live at `/solutions/water/{slug}` — the shelf stays `/solutions/water`.
 * Forests encyclopedia articles live at `/solutions/forests/{slug}`.
 * Cities encyclopedia articles live at `/solutions/cities/{slug}` for the
 * slugs listed in `solutions-cities.ts`, including district heating,
 * district cooling, sponge cities and street cooling. Other Cities cards
 * stay hub-only and keep their off-site source link.
 * Waste policy and stream articles live at `/solutions/waste/{slug}`.
 * The older Waste cards stay hub-only and keep their off-site source link.
 * Materials encyclopedia articles live at `/solutions/materials/{slug}`.
 * The older Materials cards stay hub-only and keep their off-site source link.
 * Energy encyclopedia articles live at `/solutions/energy/{slug}` for the
 * slugs listed in `solutions-energy.ts`. Other Energy cards stay hub-only.
 * Oceans stays hub-only: cards link to the primary source. Do not add
 * `/solutions/oceans/{slug}` until every oceans slug has a detail page.
 */
export const solutionMeta: SolutionMeta[] = [
  {
    slug: 'drip-irrigation',
    tag: 'water',
    latest: true,
    sources: [
      cite(
        'USGS Water Science School: Irrigation: drip or microirrigation',
        'https://www.usgs.gov/water-science-school/science/irrigation-drip-or-microirrigation',
      ),
      cite(
        'FAO: Irrigation water management: drip irrigation',
        'https://www.fao.org/4/s8684e/s8684e07.htm',
      ),
    ],
  },
  {
    slug: 'constructed-wetlands',
    tag: 'water',
    latest: true,
    sources: [
      cite('U.S. EPA: Constructed wetlands', 'https://www.epa.gov/wetlands/constructed-wetlands'),
      cite(
        'U.S. EPA: Constructed Wetlands Handbook (PDF)',
        'https://www.epa.gov/sites/default/files/2015-10/documents/constructed-wetlands-handbook.pdf',
      ),
    ],
  },
  {
    slug: 'membrane-desalination',
    tag: 'water',
    // Shelf note: leave the Water Corporation (WA) desalination primary. No resolving IEA desalination hub to swap in.
    sources: [
      cite(
        'Water Corporation (WA): Desalination',
        'https://www.watercorporation.com.au/Our-water/Desalination',
      ),
      cite(
        'Water Corporation (WA): Perth Seawater Desalination Plant',
        'https://www.watercorporation.com.au/Our-water/Desalination/Perth-Seawater-Desalination-Plant',
      ),
      cite(
        'USGS Water Science School: Desalination',
        'https://www.usgs.gov/special-topics/water-science-school/science/desalination',
      ),
    ],
  },
  {
    slug: 'managed-aquifer-recharge',
    tag: 'water',
    sources: [
      cite('Orange County Water District: GWRS', 'https://www.ocwd.com/gwrs/'),
      cite(
        'Water Corporation (WA): Groundwater replenishment',
        'https://www.watercorporation.com.au/Our-water/Groundwater/Groundwater-replenishment',
      ),
      cite(
        'Central Arizona Project: Recharge',
        'https://www.cap-az.com/water/water-supply/future-water-supplies/recharge/',
      ),
      cite(
        'NGWA: Orange County Water District case study',
        'https://www.ngwa.org/what-is-groundwater/groundwater-issues/managed-aquifer-recharge/case-studies/orange-county-water-district-california',
      ),
      cite('USGS Circular 1405: Artificial recharge / MAR', 'https://pubs.usgs.gov/circ/1405/'),
    ],
  },
  {
    slug: 'sustainable-forestry',
    tag: 'forests',
    latest: true,
    sources: [
      cite(
        'FAO, sustainable forest management overview',
        'https://www.fao.org/forestry/sfm/overview/',
      ),
    ],
  },
  {
    slug: 'assisted-natural-regeneration',
    tag: 'forests',
    sources: [
      cite(
        'Regreening Africa, farmer-managed natural regeneration',
        'https://regreeningafrica.org/',
      ),
    ],
  },
  {
    slug: 'fire-smart-forestry',
    tag: 'forests',
    sources: [
      cite(
        'National Wildfire Coordinating Group, prescribed fire guide',
        'https://www.nwcg.gov/publications/pms484',
      ),
    ],
  },
  {
    slug: 'shade-agroforestry',
    tag: 'forests',
    sources: [
      cite(
        'Smithsonian National Zoo, Bird Friendly coffee',
        'https://nationalzoo.si.edu/migratory-birds/bird-friendly-coffee',
      ),
    ],
  },
  {
    slug: 'anaerobic-digesters',
    tag: 'waste',
    sources: [
      cite(
        'United States Environmental Protection Agency, anaerobic digestion',
        'https://www.epa.gov/anaerobic-digestion',
      ),
    ],
  },
  {
    slug: 'pet-bottle-recycling',
    tag: 'waste',
    sources: [
      cite(
        'European Commission, single-use plastics',
        'https://environment.ec.europa.eu/topics/plastics/single-use-plastics_en',
      ),
    ],
  },
  {
    slug: 'municipal-composting',
    tag: 'waste',
    sources: [
      cite(
        'United States Environmental Protection Agency, composting wasted food',
        'https://www.epa.gov/sustainable-management-food/reducing-impact-wasted-food-feeding-soil-and-composting',
      ),
    ],
  },
  {
    slug: 'landfill-gas-capture',
    tag: 'waste',
    sources: [
      cite(
        'United States Environmental Protection Agency, landfill methane outreach',
        'https://www.epa.gov/lmop',
      ),
    ],
  },
  {
    slug: 'cool-roofs',
    detailSlug: 'cool-and-green-roofs',
    tag: 'cities',
    sources: [
      cite(
        'U.S. EPA: Cool roofs',
        'https://www.epa.gov/heatislands/using-cool-roofs-reduce-heat-islands',
      ),
    ],
  },
  {
    slug: 'permeable-pavement',
    detailSlug: 'cool-and-permeable-pavements',
    tag: 'cities',
    sources: [
      cite(
        'U.S. EPA: Permeable pavement',
        'https://www.epa.gov/soakuptherain/soak-rain-permeable-pavement',
      ),
    ],
  },
  {
    slug: 'urban-tree-canopy',
    detailSlug: 'street-trees',
    tag: 'cities',
    sources: [
      cite(
        'U.S. EPA: Trees and vegetation',
        'https://www.epa.gov/heatislands/using-trees-and-vegetation-reduce-heat-islands',
      ),
    ],
  },
  {
    slug: 'district-heating',
    tag: 'cities',
    sources: [
      cite(
        'IEA: District heating',
        'https://www.iea.org/energy-system/buildings/district-heating',
      ),
    ],
  },
  {
    slug: 'lower-clinker-cement',
    tag: 'materials',
    sources: [cite('IEA: Cement', 'https://www.iea.org/energy-system/industry/cement')],
  },
  {
    slug: 'mass-timber',
    tag: 'materials',
    sources: [
      cite(
        'USDA Forest Service: Forest Products Laboratory',
        'https://research.fs.usda.gov/fpl',
      ),
    ],
  },
  {
    slug: 'green-steel',
    tag: 'materials',
    sources: [
      cite('IEA: Iron and Steel', 'https://www.iea.org/energy-system/industry/iron-and-steel'),
      cite('HYBRIT', 'https://www.hybritdevelopment.se/'),
    ],
  },
  {
    slug: 'river-interceptors',
    tag: 'oceans',
    sources: [cite('The Ocean Cleanup: Rivers', 'https://theoceancleanup.com/rivers/')],
  },
  {
    slug: 'mangrove-restoration',
    tag: 'oceans',
    sources: [cite('Global Mangrove Watch', 'https://www.globalmangrovewatch.org/')],
  },
  {
    slug: 'bycatch-reduction',
    tag: 'oceans',
    sources: [cite('NOAA Fisheries: Bycatch', 'https://www.fisheries.noaa.gov/insight/bycatch')],
  },
  {
    slug: 'oyster-reefs',
    tag: 'oceans',
    sources: [
      cite('NOAA: Living shorelines', 'https://oceanservice.noaa.gov/facts/living-shoreline.html'),
    ],
  },
  {
    slug: 'solar-microgrids',
    tag: 'energy',
    latest: true,
    sources: [
      cite(
        'World Bank / ESMAP: Mini Grids for Half a Billion People',
        'https://www.worldbank.org/en/topic/energy/publication/mini-grids-for-half-a-billion-people',
      ),
    ],
  },
  {
    slug: 'onshore-wind',
    tag: 'energy',
    sources: [cite('IEA: Wind', 'https://www.iea.org/energy-system/renewables/wind')],
  },
  {
    slug: 'heat-pumps',
    tag: 'energy',
    sources: [cite('IEA: Heat pumps', 'https://www.iea.org/energy-system/buildings/heat-pumps')],
  },
  {
    slug: 'rainwater-harvesting',
    tag: 'water',
    sources: [
      cite(
        'WHO: Rainwater collection, storage and management advice sheet (PDF)',
        'https://www.who.int/docs/default-source/wash-documents/sanitary-inspection-packages/rainwater-collection-storage-management-advice-sheet.pdf',
      ),
      cite(
        'WHO: Guidelines for drinking-water quality',
        'https://www.who.int/teams/environment-climate-change-and-health/water-sanitation-and-health/water-safety-and-quality/drinking-water-quality-guidelines',
      ),
      cite(
        'WHO: Guidelines for drinking-water quality, 4th edition',
        'https://www.who.int/publications/i/item/9789241548151',
      ),
    ],
  },
  {
    slug: 'newater-reclaimed-wastewater',
    tag: 'water',
    sources: [
      cite(
        'PUB Singapore: NEWater',
        'https://www.pub.gov.sg/Public/WaterLoop/OurWaterStory/NEWater',
      ),
      cite(
        'PUB Singapore: Our Water Story',
        'https://www.pub.gov.sg/Public/WaterLoop/OurWaterStory',
      ),
    ],
  },
  {
    slug: 'fog-harvesting',
    tag: 'water',
    // Shelf note: FogQuest primary stays. The organisation says its project pages are no longer kept current (soft/stale). Do not swap the URL.
    sources: [
      cite('FogQuest: current projects', 'https://fogquest.org/projects/current-projects/'),
      cite(
        'Klemm et al., AMBIO 2012: Fog as a fresh-water resource (PDF)',
        'https://www.fogquest.org/wp-content/uploads/2012/11/AMBIO-2012-Fog-Review-10.1007_s13280-012-0247-8.pdf',
      ),
      cite(
        'Frontiers in Water: fog harvesting review (2021)',
        'https://www.frontiersin.org/journals/water/articles/10.3389/frwa.2021.675269/full',
      ),
    ],
  },
  {
    slug: 'constructed-floating-wetlands',
    tag: 'water',
    sources: [
      cite(
        'CSIRO: Constructed floating wetlands',
        'https://www.csiro.au/en/research/natural-environment/water/constructed-floating-wetlands',
      ),
      cite(
        'WetlandInfo (Queensland): floating wetlands design summary',
        'https://www.wetlandinfo.detsi.qld.gov.au/wetlands/management/treatment-systems/for-agriculture/treatment-sys-nav-page/floating-wetlands/design-summary.html',
      ),
    ],
  },
  {
    slug: 'solar-still',
    tag: 'water',
    sources: [
      cite(
        'MIT News: passive solar-powered water desalination (2020)',
        'https://news.mit.edu/2020/passive-solar-powered-water-desalination-0207',
      ),
      cite(
        'USGS Water Science School: Desalination',
        'https://www.usgs.gov/special-topics/water-science-school/science/desalination',
      ),
    ],
  },
  {
    slug: 'non-revenue-water-reduction',
    tag: 'water',
    sources: [
      cite(
        'World Bank: Reducing water losses',
        'https://www.worldbank.org/en/topic/water/brief/reducing-water-losses',
      ),
      cite('IWA: Water Loss', 'https://www.iwa-network.org/'),
      cite(
        'World Bank: The challenge of reducing non-revenue water',
        'https://documents.worldbank.org/en/publication/documents-reports/documentdetail/297191468176683069/the-challenge-of-reducing-non-revenue-water-nrw-in-developing-countries-how-the-private-sector-can-help-a-look-at-performance-based-service-contracting',
      ),
    ],
  },
  {
    slug: 'uv-disinfection',
    tag: 'water',
    sources: [
      cite(
        'U.S. EPA: Ultraviolet Disinfection Guidance Manual (PDF)',
        'https://www.epa.gov/system/files/documents/2022-10/ultraviolet-disinfection-guidance-manual-2006.pdf',
      ),
      cite(
        'U.S. EPA: Long Term 2 Enhanced Surface Water Treatment Rule documents',
        'https://www.epa.gov/dwreginfo/long-term-2-enhanced-surface-water-treatment-rule-documents',
      ),
    ],
  },
  {
    slug: 'onsite-greywater-reuse',
    tag: 'water',
    sources: [
      cite(
        'U.S. EPA: Onsite Non-Potable Water Reuse Resources',
        'https://www.epa.gov/waterreuse/onsite-non-potable-water-reuse-resources',
      ),
      cite(
        'WHO: Guidelines for the safe use of wastewater, excreta and greywater',
        'https://www.who.int/teams/environment-climate-change-and-health/water-sanitation-and-health/sanitation-safety/guidelines-for-safe-use-of-wastewater-greywater-and-excreta',
      ),
      cite(
        'U.S. EPA: Basic information about water reuse',
        'https://www.epa.gov/waterreuse/basic-information-about-water-reuse',
      ),
    ],
  },
  {
    slug: 'sand-dams',
    tag: 'water',
    sources: [
      cite(
        'Practical Action: Sand dams',
        'https://hdl.handle.net/11283/366142',
      ),
      cite(
        'IWMI GRIPP: Community sand dams in Kenya',
        'https://gripp.iwmi.org/natural-infrastructure/water-storage/ensuring-resilience-through-community-sand-dams-in-kenya/',
      ),
      cite(
        'Maddrell & Neal: Sand Dams: a Practical Guide (PDF)',
        'https://www.samsamwater.com/library/Maddrell_and_Neal_2012_Sand_Dams_a_Practical_Guide_LR.pdf',
      ),
    ],
  },
  {
    slug: 'agroforestry',
    tag: 'forests',
    sources: [
      cite(
        'FAO, agroforestry overview',
        'https://www.fao.org/agroforestry/about-agroforestry/overview/en',
      ),
    ],
  },
  {
    slug: 'windbreaks',
    tag: 'forests',
    sources: [
      cite(
        'U.S. Department of Agriculture National Agroforestry Center, windbreaks',
        'https://research.fs.usda.gov/centers/nac/windbreaks',
      ),
    ],
  },
  {
    slug: 'reduced-impact-logging',
    tag: 'forests',
    sources: [
      cite('FAO, reduced-impact logging', 'https://www.fao.org/4/ac805e/ac805e0n.htm'),
    ],
  },
  {
    slug: 'riparian-forest-restoration',
    tag: 'forests',
    sources: [
      cite(
        'U.S. Department of Agriculture Climate Hubs, riparian forest cover',
        'https://www.climatehubs.usda.gov/approach/maintain-or-restore-forest-and-vegetative-cover-riparian-areas',
      ),
    ],
  },
  {
    slug: 'community-forestry',
    tag: 'forests',
    sources: [
      cite(
        'FAO and the Federation of Community Forestry Users Nepal',
        'https://www.fao.org/nepal/news/detail/fao-and-fecofun-strengthen-collaboration-for-community-based-forest-management-and-climate-resilience/en',
      ),
    ],
  },
  {
    slug: 'forest-certification',
    tag: 'forests',
    sources: [
      cite(
        'Forest Stewardship Council, How the FSC System Works',
        'https://fsc.org/en/how-the-fsc-system-works',
      ),
    ],
  },
  {
    slug: 'redd-plus',
    tag: 'forests',
    sources: [
      cite(
        'World Bank Forest Carbon Partnership Facility, About the FCPF',
        'https://www.forestcarbonpartnership.org/about',
      ),
    ],
  },
  {
    slug: 'closer-to-nature-forestry',
    tag: 'forests',
    sources: [
      cite(
        'European Commission, Guidelines on Closer-to-Nature Forest Management',
        'https://environment.ec.europa.eu/publications/guidelines-closer-nature-forest-management_en',
      ),
    ],
  },
  {
    slug: 'enrichment-planting',
    tag: 'forests',
    sources: [
      cite(
        'FAO, Silviculture in Natural Forests',
        'https://www.fao.org/sustainable-forest-management-toolbox/modules/silviculture-in-natural-forests/en',
      ),
    ],
  },
  {
    slug: 'forest-mass-timber',
    detailSlug: 'mass-timber',
    tag: 'forests',
    sources: [
      cite(
        'U.S. Department of Agriculture Forest Service, Scaling up mass timber',
        'https://www.fs.usda.gov/about-agency/features/scaling-mass-timber-closing-gaps-fueling-innovation',
      ),
    ],
  },
  {
    slug: 'mrf-optical-sorting',
    tag: 'waste',
    sources: [
      cite(
        'United States Environmental Protection Agency, recycling',
        'https://www.epa.gov/recycle',
      ),
    ],
  },
  {
    slug: 'textile-to-textile-recycling',
    tag: 'waste',
    sources: [
      cite(
        'European Commission, textiles strategy',
        'https://environment.ec.europa.eu/strategy/textiles-strategy_en',
      ),
    ],
  },
  {
    slug: 'construction-demolition-recycling',
    tag: 'waste',
    sources: [
      cite(
        'European Commission, construction and demolition waste',
        'https://environment.ec.europa.eu/topics/waste-and-recycling/construction-and-demolition-waste_en',
      ),
    ],
  },
  {
    slug: 'black-soldier-fly',
    tag: 'waste',
    sources: [
      cite(
        'Food and Agriculture Organization, black soldier fly waste processing',
        'https://www.fao.org/newsroom/story/the-harmless-soldier-fighting-mounds-of-harmful-waste/en',
      ),
    ],
  },
  {
    slug: 'waste-to-energy',
    tag: 'waste',
    sources: [
      cite(
        'United States Environmental Protection Agency, energy recovery from waste',
        'https://archive.epa.gov/epawaste/nonhaz/municipal/web/html/basic.html',
      ),
    ],
  },
  {
    slug: 'ocean-cleanup',
    tag: 'waste',
    sources: [cite('The Ocean Cleanup', 'https://theoceancleanup.com/')],
  },
  {
    slug: 'interceptor',
    tag: 'waste',
    sources: [
      cite(
        'The Ocean Cleanup, interceptor',
        'https://theoceancleanup.com/faq/what-is-an-interceptor/',
      ),
    ],
  },
  {
    slug: 'deposit-return-systems',
    tag: 'waste',
    sources: [
      cite(
        'OECD, Deposit-refund systems',
        'https://www.oecd.org/en/publications/deposit-refund-systems-and-the-interplay-with-additional-mandatory-extended-producer-responsibility-policies_a80f4b26-en.html',
      ),
    ],
  },
  {
    slug: 'extended-producer-responsibility-packaging',
    tag: 'waste',
    sources: [
      cite(
        'European Commission, Packaging waste',
        'https://environment.ec.europa.eu/topics/waste-and-recycling/packaging-waste_en',
      ),
    ],
  },
  {
    slug: 'e-waste-recycling',
    tag: 'waste',
    sources: [
      cite(
        'ITU, The Global E-waste Monitor 2024',
        'https://www.itu.int/en/ITU-D/Environment/Pages/Publications/The-Global-E-waste-Monitor-2024.aspx',
      ),
    ],
  },
  {
    slug: 'lithium-ion-battery-recycling',
    tag: 'waste',
    sources: [
      cite(
        'IEA, Electric vehicle batteries',
        'https://www.iea.org/reports/global-ev-outlook-2026/electric-vehicle-batteries',
      ),
    ],
  },
  {
    slug: 'food-waste-reduction',
    tag: 'waste',
    sources: [
      cite(
        'UNEP, Food Waste Index Report 2024',
        'https://www.unep.org/resources/publication/food-waste-index-report-2024',
      ),
    ],
  },
  {
    slug: 'green-roofs',
    detailSlug: 'cool-and-green-roofs',
    tag: 'cities',
    sources: [
      cite(
        'GSA: planted roof case studies',
        'https://www.gsa.gov/governmentwide-initiatives/federal-highperformance-buildings/highperformance-building-clearinghouse/water/planted-roof/case-studies',
      ),
    ],
  },
  {
    slug: 'rain-gardens-bioswales',
    detailSlug: 'rain-gardens',
    tag: 'cities',
    sources: [cite('US EPA: types of green infrastructure', 'https://www.epa.gov/green-infrastructure/types-green-infrastructure')],
  },
  {
    slug: 'cool-pavements',
    detailSlug: 'cool-and-permeable-pavements',
    tag: 'cities',
    sources: [cite('US EPA: cool pavements', 'https://www.epa.gov/heatislands/using-cool-pavements-reduce-heat-islands')],
  },
  {
    slug: 'district-cooling',
    tag: 'cities',
    sources: [
      cite(
        'SP Group: district cooling and heating',
        'https://www.spgroup.com.sg/sustainable-energy-solutions/district-cooling-and-heating',
      ),
    ],
  },
  {
    slug: 'sponge-cities',
    tag: 'cities',
    sources: [
      cite(
        'World Bank: The Gray, Green, Blue Continuum',
        'https://documents1.worldbank.org/curated/en/510361622787005043/pdf/The-Gray-Green-Blue-Continuum-Valuing-the-Benefit-of-Nature-Based-Solutions-for-Integrated-Urban-Flood-Management-in-China.pdf',
      ),
    ],
  },
  {
    slug: 'street-cooling',
    tag: 'cities',
    sources: [
      cite(
        'World Health Organization: Urban health',
        'https://www.who.int/news-room/fact-sheets/detail/urban-health',
      ),
    ],
  },
  {
    slug: 'building-renovation-epbd',
    tag: 'cities',
    sources: [
      cite(
        'European Commission: energy renovation of buildings',
        'https://energy.ec.europa.eu/topics/energy-efficiency/energy-performance-buildings/energy-performance-buildings-directive/energy-renovation-buildings_en',
      ),
    ],
  },
  {
    slug: 'bus-rapid-transit',
    tag: 'cities',
    sources: [
      cite(
        'ITDP, The BRT Standard',
        'https://itdp.org/publication/the-brt-standard/',
      ),
    ],
  },
  {
    slug: 'walking-and-cycling-networks',
    tag: 'cities',
    sources: [
      cite(
        'OECD / ITF, Improving the Quality of Walking and Cycling in Cities',
        'https://www.oecd.org/en/publications/improving-the-quality-of-walking-and-cycling-in-cities_cdeb3fe8-en.html',
      ),
    ],
  },
  {
    slug: 'congestion-charging',
    tag: 'cities',
    sources: [
      cite(
        'World Bank, Urban and Interurban Road Pricing',
        'https://documents1.worldbank.org/curated/en/099031724120560318/pdf/P1766281e0163d01218640121bea8238a86.pdf',
      ),
    ],
  },
  {
    slug: 'low-emission-zones',
    tag: 'cities',
    sources: [
      cite(
        'ICCT, Low-emission zones',
        'https://theicct.org/lez-a-catalyst-for-improving-transit-infrastructure-in-cities-jul24/',
      ),
    ],
  },
  {
    slug: 'electric-buses',
    tag: 'cities',
    sources: [
      cite(
        'IEA, Global EV Outlook 2026',
        'https://www.iea.org/reports/global-ev-outlook-2026/trends-in-other-ev-modes',
      ),
    ],
  },
  {
    slug: 'recycled-aggregate-concrete',
    tag: 'materials',
    sources: [
      cite(
        'European Commission: Construction and demolition waste',
        'https://environment.ec.europa.eu/topics/waste-and-recycling/construction-and-demolition-waste_en',
      ),
    ],
  },
  {
    slug: 'geopolymer-binders',
    tag: 'materials',
    sources: [
      cite(
        'FHWA: TechBrief: Geopolymer Concrete',
        'https://www.fhwa.dot.gov/pavement/concrete/pubs/hif10014/hif10014.pdf',
      ),
    ],
  },
  {
    slug: 'recycled-aluminium',
    tag: 'materials',
    sources: [cite('International Aluminium Institute: aluminium facts', 'https://international-aluminium.org/landing/aluminium-facts/')],
  },
  {
    slug: 'hempcrete-bio-insulation',
    tag: 'materials',
    sources: [cite('ISO 24260:2022: hemp fibre mat and board', 'https://www.iso.org/standard/78231.html')],
  },
  {
    slug: 'cement-ccus',
    tag: 'materials',
    sources: [
      cite(
        'Global CCS Institute: Brevik CCS',
        'https://www.globalccsinstitute.com/brevikccsfacility/',
      ),
      cite(
        'IEA: CCUS',
        'https://www.iea.org/energy-system/renewables-and-low-emissions/carbon-capture-utilisation-and-storage',
      ),
    ],
  },
  {
    slug: 'reclaimed-asphalt-pavement',
    tag: 'materials',
    sources: [
      cite('FHWA: Pavement Recycling', 'https://www.fhwa.dot.gov/pavement/recycling/'),
      cite(
        'FHWA: Resource Responsible Use of RAP (HIF-22-003)',
        'https://www.fhwa.dot.gov/pavement/asphalt/pubs/hif22003.pdf',
      ),
    ],
  },
  {
    slug: 'glass-cullet',
    tag: 'materials',
    sources: [
      cite(
        'U.S. EPA: Glass: Material-Specific Data',
        'https://www.epa.gov/facts-and-figures-about-materials-waste-and-recycling/glass-material-specific-data',
      ),
      cite(
        'Close the Glass Loop: Performance of Packaging Glass Recycling in Europe (2024 report)',
        'https://closetheglassloop.eu/performance-of-packaging-glass-recycling-in-europe-2024-report/',
      ),
    ],
  },
  {
    slug: 'mineral-wool-insulation',
    tag: 'materials',
    sources: [
      cite('EURIMA: Benefits of mineral wool', 'https://www.eurima.org/benefits-of-mineral-wool'),
      cite(
        'IEA: Building envelopes',
        'https://www.iea.org/energy-system/buildings/building-envelopes',
      ),
    ],
  },
  {
    slug: 'recycled-copper',
    tag: 'materials',
    sources: [
      cite(
        'World Resources Institute: Recycled copper and the energy transition',
        'https://www.wri.org/insights/pivotal-role-recycled-copper-energy-transition',
      ),
      cite(
        'USGS: Recycling statistics and information',
        'https://www.usgs.gov/centers/national-minerals-information-center/recycling-statistics-and-information',
      ),
    ],
  },
  {
    slug: 'wood-fibre-insulation',
    tag: 'materials',
    sources: [
      cite(
        'Intertek, factory-made wood fibre insulation standard',
        'https://www.intertek.com/building/standards/en-13171/',
      ),
    ],
  },
  {
    slug: 'cellulose-insulation',
    tag: 'materials',
    sources: [
      cite(
        'United States Environmental Protection Agency, Comprehensive Procurement Guidelines for Construction Products',
        'https://www.epa.gov/smm/comprehensive-procurement-guidelines-construction-products',
      ),
    ],
  },
  {
    slug: 'engineered-bamboo',
    tag: 'materials',
    sources: [
      cite(
        'International Bamboo and Rattan Organization, structural glued laminated bamboo',
        'https://www.inbar.int/defining-the-future-of-structural-glued-laminated-bamboo/',
      ),
    ],
  },
  {
    slug: 'recycled-gypsum',
    tag: 'materials',
    sources: [
      cite(
        'Eurogypsum, Circularity',
        'https://eurogypsum.org/circularity-2923/',
      ),
    ],
  },
  {
    slug: 'structural-steel-reuse',
    tag: 'materials',
    sources: [
      cite(
        'Steel Construction Institute, structural steel reuse',
        'https://steel-sci.com/reduce-and-progress.html',
      ),
    ],
  },
  {
    slug: 'seagrass-restoration',
    tag: 'oceans',
    sources: [
      cite(
        'NOAA Fisheries: Indian River Lagoon seagrass and wetlands',
        'https://www.fisheries.noaa.gov/feature-story/restoring-indian-river-lagoons-seagrass-meadows-and-wetlands',
      ),
    ],
  },
  {
    slug: 'coral-restoration',
    tag: 'oceans',
    sources: [cite('NOAA Fisheries: restoring coral reefs', 'https://www.fisheries.noaa.gov/national/habitat-conservation/restoring-coral-reefs')],
  },
  {
    slug: 'ghost-gear',
    tag: 'oceans',
    sources: [cite('Global Ghost Gear Initiative', 'https://www.ghostgear.org/')],
  },
  {
    slug: 'kelp-farming',
    tag: 'oceans',
    sources: [
      cite(
        'UNEP: Into the Blue: kelp forests',
        'https://www.unep.org/resources/report/blue-securing-sustainable-future-kelp-forests',
      ),
    ],
  },
  {
    slug: 'salt-marsh-restoration',
    tag: 'oceans',
    sources: [
      cite(
        'U.S. Fish and Wildlife Service: salt marsh keystone',
        'https://www.fws.gov/story/2024-02/salt-marsh-keystone-coastal-conservation',
      ),
    ],
  },
  {
    slug: 'marine-protected-areas',
    tag: 'oceans',
    sources: [
      cite(
        'Protected Planet: Marine protected areas',
        'https://www.protectedplanet.net/en/thematic-areas/marine-protected-areas',
      ),
      cite(
        'IUCN: Marine protected areas and climate change',
        'https://www.iucn.org/resources/issues-brief/marine-protected-areas-and-climate-change',
      ),
      cite('Marine Protection Atlas', 'https://mpatlas.org/'),
    ],
  },
  {
    slug: 'ballast-water-management',
    tag: 'oceans',
    sources: [
      cite(
        'IMO: Ballast Water Management',
        'https://www.imo.org/en/OurWork/Environment/Pages/BallastWaterManagement.aspx',
      ),
      cite(
        'IMO: BWM Hot Topics',
        'https://www.imo.org/en/MediaCentre/HotTopics/Pages/BWM-Default.aspx',
      ),
    ],
  },
  {
    slug: 'shore-power',
    tag: 'oceans',
    sources: [
      cite(
        'EPA: Shore Power Technology Assessment at U.S. Ports',
        'https://www.epa.gov/ports-initiative/shore-power-technology-assessment-us-ports',
      ),
      cite('EPA: Ports Initiative', 'https://www.epa.gov/ports-initiative'),
      cite(
        'IEA: International shipping',
        'https://www.iea.org/energy-system/transport/international-shipping',
      ),
    ],
  },
  {
    slug: 'vessel-speed-reduction',
    tag: 'oceans',
    sources: [
      cite(
        'NOAA Office of National Marine Sanctuaries: Ship strikes',
        'https://sanctuaries.noaa.gov/protect/shipstrike/',
      ),
      cite(
        'NOAA Fisheries: Reducing vessel strikes to North Atlantic right whales',
        'https://www.fisheries.noaa.gov/national/endangered-species-conservation/reducing-ship-strikes-north-atlantic-right-whales',
      ),
      cite(
        'NOAA Fisheries: Understanding vessel strikes',
        'https://www.fisheries.noaa.gov/insight/understanding-vessel-strikes',
      ),
    ],
  },
  {
    slug: 'integrated-multi-trophic-aquaculture',
    tag: 'oceans',
    sources: [
      cite('FAO: Aquaculture', 'https://www.fao.org/fishery/en/aquaculture'),
      cite(
        'FAO Fisheries and Aquaculture Technical Paper 529: Integrated mariculture (PDF)',
        'https://www.fao.org/3/i4626e/i4626e.pdf',
      ),
      cite(
        'FAO: documents card cb7670en',
        'https://www.fao.org/documents/card/en/c/cb7670en',
      ),
    ],
  },
  {
    slug: 'utility-scale-solar',
    tag: 'energy',
    sources: [cite('IEA: solar PV', 'https://www.iea.org/energy-system/renewables/solar-pv')],
  },
  {
    slug: 'offshore-wind',
    tag: 'energy',
    sources: [cite('IEA: Wind', 'https://www.iea.org/energy-system/renewables/wind')],
  },
  {
    slug: 'grid-scale-batteries',
    tag: 'energy',
    sources: [
      cite(
        'IEA: Batteries and Secure Energy Transitions',
        'https://www.iea.org/reports/batteries-and-secure-energy-transitions',
      ),
    ],
  },
  {
    slug: 'geothermal',
    tag: 'energy',
    sources: [
      cite(
        'IEA: The Future of Geothermal Energy',
        'https://www.iea.org/reports/the-future-of-geothermal-energy',
      ),
    ],
  },
  {
    slug: 'pumped-hydro',
    tag: 'energy',
    sources: [
      cite(
        'IEA: Hydropower Special Market Report (executive summary)',
        'https://www.iea.org/reports/hydropower-special-market-report/executive-summary',
      ),
    ],
  },
  {
    slug: 'hydropower',
    tag: 'energy',
    sources: [
      cite(
        'IEA: Hydropower',
        'https://www.iea.org/energy-system/renewables-and-low-emissions-fuels/hydroelectricity',
      ),
    ],
  },
  {
    slug: 'nuclear-fission',
    tag: 'energy',
    sources: [
      cite('IEA: Nuclear', 'https://www.iea.org/energy-system/renewables-and-low-emissions/nuclear'),
      cite(
        'World Nuclear Association: Nuclear Power in the World Today',
        'https://world-nuclear.org/information-library/current-and-future-generation/nuclear-power-in-the-world-today',
      ),
    ],
  },
  {
    slug: 'concentrating-solar-power',
    tag: 'energy',
    sources: [
      cite(
        'U.S. DOE: Concentrating Solar-Thermal Power',
        'https://www.energy.gov/cmei/systems/concentrating-solar-thermal-power',
      ),
    ],
  },
  {
    slug: 'farm-biogas-power',
    tag: 'energy',
    sources: [
      cite('U.S. EPA: AgSTAR', 'https://www.epa.gov/agstar'),
      cite(
        'IEA: Biogases (Renewables 2025)',
        'https://www.iea.org/reports/renewables-2025/biogases',
      ),
    ],
  },
];

export function solutionPrimarySource(
  sources: readonly PrimarySource[] | undefined,
): PrimarySource | undefined {
  return sources?.[0];
}

export function isSolutionTag(value: string | undefined): value is TagKey {
  return !!value && (tagKeys as readonly string[]).includes(value);
}

export function solutionTagPath(tag: TagKey | 'all'): string {
  return `/solutions/${tag}`;
}
