import type { HubIconName } from './hub';
import { cite, type PrimarySource } from './sources';

export type { PrimarySource } from './sources';

export const innovationAreaKeys = ['ecology', 'energy', 'ai'] as const;

export type InnovationArea = (typeof innovationAreaKeys)[number];

export const innovationHub = [
  { key: 'ecology', icon: 'leaf' },
  { key: 'energy', icon: 'bolt' },
  { key: 'ai', icon: 'circuit' },
] as const satisfies ReadonlyArray<{ key: InnovationArea; icon: HubIconName }>;

export const innovationStatusKeys = [
  'research',
  'pilot',
  'deployed',
  'myth-busted',
] as const;

export type InnovationStatus = (typeof innovationStatusKeys)[number];

export type ImageCredit = {
  file: string;
  credit: string;
  license: string;
  sourceUrl: string;
  width?: number;
  height?: number;
};

export type InnovationMeta = {
  slug: string;
  area: InnovationArea;
  status: InnovationStatus;
  image: ImageCredit;
  /** Official project pages, papers, lab releases — not image credits. */
  sources: PrimarySource[];
  /** Short code on the hub card. Detail pages use `sources`. */
  gridSourceLabel?: string;
};

export type InnovationCopy = {
  title: string;
  hook: string;
  imageAlt: string;
  what: string;
  problem: string;
  how: string;
  players: string;
  risks: string;
  sourcesNote: string;
  /** Descriptive sentence under the detail figure. */
  caption?: string;
  /** Localized credit line. `licenseLabel` inside it is linked. */
  figureCredit?: string;
  licenseUrl?: string;
  licenseLabel?: string;
  /** Locale-specific detail source titles. Overrides the shared list. */
  sources?: PrimarySource[];
  /** When set, the detail page uses What it is / Why it matters / How to read it / Limits. */
  shape?: 'quad';
};

export type Innovation = InnovationMeta & InnovationCopy;

function img(
  file: string,
  credit: string,
  license: string,
  sourceUrl: string,
  size?: { width: number; height: number },
): ImageCredit {
  return size
    ? { file, credit, license, sourceUrl, width: size.width, height: size.height }
    : { file, credit, license, sourceUrl };
}

/**
 * Curated first catalog. To add a card:
 * 1. Add a row here (English slug, area, status, image credit, primary sources).
 * 2. Add the same slug to en / ru / pl / lv in `src/i18n/innovations.ts`
 *    (and the locale files beside it).
 * 3. Drop a licensed or generated image in `public/images/innovations/{file}`.
 * 4. `npm run build`.
 *
 * Slugs stay English in every language. Do not invent breakthroughs.
 * Perpetual-motion / “free energy” devices belong only as myth-busted cards.
 * Primary sources are official project pages, peer-reviewed papers, or lab
 * releases — not blogs. Image credits stay on `image`, separate from `sources`.
 */
export const innovationMeta: InnovationMeta[] = [
  {
    slug: 'climeworks-dac',
    area: 'ecology',
    status: 'pilot',
    image: img(
      'climeworks-dac.jpg',
      'ThinkGeoEnergy',
      'CC BY 2.0',
      'https://commons.wikimedia.org/wiki/File:HellisheidiPowerStation01.jpg',
    ),
    sources: [
      cite('Climeworks: Mammoth plant', 'https://climeworks.com/plant-mammoth'),
      cite(
        'Climeworks: Mammoth start (8 May 2024)',
        'https://climeworks.com/press-release/climeworks-switches-on-worlds-largest-direct-air-capture-plant-mammoth',
      ),
      cite(
        'IEA: Direct Air Capture',
        'https://www.iea.org/energy-system/carbon-capture-utilisation-and-storage/direct-air-capture',
      ),
    ],
  },
  {
    slug: 'northern-lights-ccs',
    area: 'ecology',
    status: 'deployed',
    image: img(
      'northern-lights-ccs.jpg',
      'Stan Shebs',
      'CC BY-SA 3.0',
      'https://commons.wikimedia.org/wiki/File:North_Sea_oil_platform.jpg',
    ),
    sources: [
      cite('Northern Lights: who we are', 'https://norlights.com/who-we-are/'),
      cite(
        'Equinor: first CO₂ volumes stored (25 Aug 2025)',
        'https://www.equinor.com/news/20250825-first-co2-volumes-stored-at-northern-lights',
      ),
      cite('CCS Norway: Longship', 'https://ccsnorway.com/'),
    ],
  },
  {
    slug: 'carbfix-mineralization',
    area: 'ecology',
    status: 'deployed',
    image: img(
      'carbfix-mineralization.jpg',
      'Martin Falbisoner',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:Svartifoss_July_2014.JPG',
    ),
    sources: [
      cite('Carbfix', 'https://www.carbfix.com/'),
      cite(
        'Matter et al., Science, 2016',
        'https://www.science.org/doi/10.1126/science.aad8132',
      ),
    ],
  },
  {
    slug: 'precision-fermentation',
    area: 'ecology',
    status: 'pilot',
    image: img(
      'precision-fermentation.jpg',
      'Luis Fernando Flores LAB',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:Bioreactor.jpg',
    ),
    sources: [
      cite('Perfect Day', 'https://perfectday.com/'),
      cite('Solar Foods', 'https://solarfoods.com/'),
      cite('Solein', 'https://www.solein.com/'),
    ],
  },
  {
    slug: 'coral-restoration',
    area: 'ecology',
    status: 'pilot',
    image: img(
      'coral-restoration.jpg',
      'Fix Planet generated documentary still: branching reef, not a named restoration project',
      'Site asset',
      '',
    ),
    sources: [
      cite('NOAA Coral Reef Conservation Program', 'https://coralreef.noaa.gov/'),
      cite('NOAA Coral Reef Watch', 'https://coralreefwatch.noaa.gov/'),
      cite('SECORE International', 'https://www.secore.org/'),
    ],
  },
  {
    slug: 'nano-water-membranes',
    area: 'ecology',
    status: 'research',
    image: img(
      'nano-water-membranes.jpg',
      'Tavo Romann',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:Graphene.jpg',
    ),
    sources: [
      cite(
        'Nair et al., Nature, 2012: graphene-oxide water permeation',
        'https://www.nature.com/articles/nature11704',
      ),
      cite(
        'Abraham et al., Nature Nanotechnology, 2017',
        'https://www.nature.com/articles/nnano.2017.21',
      ),
    ],
  },
  {
    slug: 'carbios-enzymes',
    area: 'ecology',
    status: 'pilot',
    image: img(
      'carbios-enzymes.jpg',
      'SusuGeo',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:PET_bottles.jpg',
    ),
    sources: [
      cite(
        'Yoshida et al., Science, 2016: Ideonella sakaiensis PETase',
        'https://www.science.org/doi/10.1126/science.aad6359',
      ),
    ],
  },
  {
    slug: 'methane-feed-additive',
    area: 'ecology',
    status: 'deployed',
    image: img(
      'methane-feed-additive.jpg',
      'Wikimedia Commons',
      'Public domain',
      'https://commons.wikimedia.org/wiki/File:Holstein_dairy_cows.jpg',
    ),
    sources: [
      cite(
        'dsm-firmenich: 20,000 cows, 18 months in the Netherlands',
        'https://www.dsm-firmenich.com/en/businesses/taste-texture-health/news-events/articles/dairy/20000-cows-18-months-what-large-scale-farm-data-tells-us-about-bovaer-in-the-netherlands.html',
      ),
      cite(
        'EUR-Lex: Regulation (EU) 2022/565 (3-NOP / Bovaer)',
        'https://eur-lex.europa.eu/eli/reg_impl/2022/565/oj',
      ),
      cite(
        'dsm-firmenich: Bovaer US FDA review (May 2024)',
        'https://our-company.dsm-firmenich.com/en/our-company/news/press-releases/2024/methane-reducing-feed-ingredient-bovaer-ready-for-us-market-launch.html',
      ),
    ],
  },
  {
    slug: 'deep-sky-alpha',
    area: 'ecology',
    status: 'pilot',
    image: img(
      'deep-sky-alpha.jpg',
      'Net Power Inc.',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:NET_Power_Plant.jpg',
    ),
    sources: [
      cite(
        'Reuters: Deep Sky delivers North America’s first DAC credits (29 June 2026)',
        'https://www.reuters.com/sustainability/climate-energy/canadian-company-delivers-north-americas-first-direct-air-capture-carbon-credits-2026-06-29/',
      ),
      cite('Deep Sky Alpha', 'https://www.deepskyclimate.com/alpha'),
    ],
  },
  {
    slug: 'avnos-project-brighton',
    area: 'ecology',
    status: 'pilot',
    image: img(
      'avnos-project-brighton.jpg',
      'National Institute for Occupational Safety and Health (NIOSH)',
      'Public domain',
      'https://commons.wikimedia.org/wiki/File:Water_treatment_plant.jpg',
    ),
    sources: [
      cite('Avnos', 'https://avnos.com/'),
      cite(
        'Avnos: Project Brighton enters operations',
        'https://avnos.com/avnos-largest-hybrid-direct-air-capture-deployment-enters-operations/',
      ),
    ],
  },
  {
    slug: 'yara-sluiskil-ccs',
    area: 'ecology',
    status: 'deployed',
    image: img(
      'yara-sluiskil-ccs.jpg',
      'Adriaan van Oost',
      'CC BY 3.0',
      'https://commons.wikimedia.org/wiki/File:TERNEUZEN_-_panoramio.jpg',
    ),
    sources: [
      cite('Yara: news and media', 'https://www.yara.com/news-and-media/'),
      cite('Northern Lights: who we are', 'https://norlights.com/who-we-are/'),
    ],
  },
  {
    slug: 'samsara-eco',
    area: 'ecology',
    status: 'pilot',
    image: img(
      'samsara-eco.jpg',
      'Grendelkhan',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:Bales_of_PET_bottles_closeup.jpg',
    ),
    sources: [
      cite('Samsara Eco', 'https://www.samsaraeco.com/'),
    ],
  },
  {
    slug: 'esa-biomass',
    area: 'ecology',
    status: 'deployed',
    image: img(
      'esa-biomass.jpg',
      'ESA / ATG Medialab (Wikimedia Commons)',
      'CC BY-SA 3.0 IGO',
      'https://commons.wikimedia.org/wiki/File:ESA_Biomass_Satellite_seeing_wood_through_trees.png',
    ),
    sources: [
      cite(
        'ESA: Biomass (FutureEO)',
        'https://www.esa.int/missions/about-us/directorates/earth-observation-programmes/futureeo/biomass',
      ),
    ],
  },
  {
    slug: 'edna-biodiversity-monitoring',
    area: 'ecology',
    status: 'pilot',
    image: img(
      'edna-biodiversity-monitoring.jpg',
      'Monica Blaser, U.S. Fish and Wildlife Service, Midwest Region',
      'Public domain',
      'https://commons.wikimedia.org/wiki/File:EDNA_Water_Sampling_(36024122736).jpg',
    ),
    sources: [
      cite(
        'NatureMetrics: Nature Intelligence Platform',
        'https://naturemetrics.com/products/nature-intelligence-platform',
      ),
      cite(
        'USGS: National Aquatic eDNA Strategy',
        'https://www.usgs.gov/news/science-snippet/a-new-strategy-help-unleash-usgs-edna-capabilities',
      ),
      cite(
        'NatureMetrics: Habitat Insights launch',
        'https://naturemetrics.com/news/naturemetrics-launches-habitat-insights',
      ),
    ],
  },
  {
    slug: 'marine-litter-satellite',
    area: 'ecology',
    status: 'research',
    image: img(
      'marine-litter-satellite.jpg',
      'Marek Ślusarczyk (Tupungato)',
      'CC BY 3.0',
      'https://commons.wikimedia.org/wiki/File:004_Beach_pollution_in_Tenerife_-_Atlantic_Ocean_beach_plastic_garbage_debris.jpg',
    ),
    sources: [
      cite(
        'Cózar et al., Nature Communications, 2024: marine litter from space',
        'https://www.nature.com/articles/s41467-024-48674-7',
      ),
      cite(
        'EU JRC: Surveilling marine litter from space becomes reality (14 June 2024)',
        'https://joint-research-centre.ec.europa.eu/jrc-news-and-updates/surveilling-marine-litter-space-becomes-reality-2024-06-14_en',
      ),
      cite(
        'ESA: Copernicus Sentinel-2',
        'https://www.esa.int/Applications/Observing_the_Earth/Copernicus/Sentinel-2',
      ),
    ],
  },
  {
    slug: 'encore-nature-risk',
    area: 'ecology',
    status: 'deployed',
    image: img(
      'encore-nature-risk.jpg',
      'lubasi',
      'CC BY-SA 2.0',
      'https://commons.wikimedia.org/wiki/File:Aerial_view_of_the_Amazon_Rainforest.jpg',
    ),
    sources: [
      cite(
        'ENCORE: Exploring Natural Capital Opportunities, Risks and Exposure',
        'https://encorenature.org/en',
      ),
      cite(
        'ENCORE: major upgrade, July 2024',
        'https://encorenature.org/news/major-upgrade-for-encore-launches-july-2024',
      ),
      cite(
        'TNFD: Tools Catalogue',
        'https://tnfd.global/assessment-guidance/tools-catalogue/',
      ),
    ],
  },
  {
    slug: 'nasa-pace',
    area: 'ecology',
    status: 'deployed',
    image: img(
      'nasa-pace.jpg',
      'NASA Scientific Visualization Studio',
      'Public domain',
      'https://commons.wikimedia.org/wiki/File:PACE_Observes_Namesake_Plankton,_Aerosols,_Clouds_and_Ocean_Ecosystem_(SVS31294_-_hyperw_PACE_OCI_2024040820240408).png',
    ),
    sources: [
      cite('NASA: PACE mission', 'https://www.nasa.gov/pace'),
      cite(
        'NASA: PACE launch (8 February 2024)',
        'https://www.nasa.gov/news-release/nasa-launches-new-climate-mission-to-study-ocean-atmosphere/',
      ),
      cite(
        'NASA Science: PACE',
        'https://science.nasa.gov/mission/pace/',
      ),
    ],
  },
  {
    slug: 'iter-fusion',
    gridSourceLabel: 'ITER',
    area: 'energy',
    status: 'research',
    image: img(
      'iter-fusion.jpg',
      'Oak Ridge National Laboratory',
      'CC BY 2.0',
      'https://commons.wikimedia.org/wiki/File:ITER_site_2018_aerial_view_(41809720041).jpg',
    ),
    sources: [
      cite('ITER Organization', 'https://www.iter.org/'),
      cite('ITER: FAQs', 'https://www.iter.org/faqs'),
    ],
  },
  {
    slug: 'nif-inertial-fusion',
    gridSourceLabel: 'LLNL',
    area: 'energy',
    status: 'research',
    image: img(
      'nif-inertial-fusion.jpg',
      'Lawrence Livermore National Security',
      'CC BY-SA 3.0',
      'https://commons.wikimedia.org/wiki/File:National_Ignition_Facility%27s_target_chamber.jpg',
    ),
    sources: [
      cite(
        'Lawrence Livermore National Laboratory: achieving fusion ignition',
        'https://lasers.llnl.gov/science/achieving-fusion-ignition',
      ),
      cite(
        'U.S. Department of Energy: ignition announcement (13 Dec 2022)',
        'https://www.energy.gov/articles/doe-national-laboratory-makes-history-achieving-fusion-ignition',
      ),
    ],
  },
  {
    slug: 'fervo-geothermal',
    gridSourceLabel: 'CNBC',
    area: 'energy',
    status: 'pilot',
    image: img(
      'fervo-geothermal.jpg',
      'Stepheng3',
      'CC0',
      'https://commons.wikimedia.org/wiki/File:Sonoma_Plant_at_The_Geysers_4778.png',
    ),
    sources: [
      cite(
        'CNBC: Fervo Cape Station aims to power the data-center boom (5 Sep 2026)',
        'https://www.cnbc.com/2026/09/05/fervo-energys-enhanced-geothermal-project-aims-to-power-data-center-boom.html',
      ),
      cite('Fervo Energy', 'https://fervoenergy.com/'),
      cite(
        'Google: Project Red operational (28 Nov 2023)',
        'https://blog.google/outreach-initiatives/sustainability/google-fervo-geothermal-energy-partnership/',
      ),
    ],
  },
  {
    slug: 'long-duration-storage',
    gridSourceLabel: 'Utility Dive',
    area: 'energy',
    status: 'pilot',
    image: img(
      'long-duration-storage.jpg',
      'UniEnergy Technologies',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:1_MW_4_MWh_Turner_Energy_Storage_Project_in_Pullman,_WA.jpg',
    ),
    sources: [
      cite(
        'Utility Dive: Form Energy 300 MW / 30 GWh in the Google and Xcel agreement',
        'https://www.utilitydive.com/news/worlds-largest-grid-battery-part-of-google-xcel-energy-agreement/813793/',
      ),
      cite('Form Energy', 'https://formenergy.com/'),
      cite(
        'Form Energy: iron-air chemistry',
        'https://formenergy.com/form-energy-unveils-chemistry-of-multi-day-storage-battery-technology/',
      ),
    ],
  },
  {
    slug: 'quaise-mmwave-drilling',
    gridSourceLabel: 'Energy Global',
    area: 'energy',
    status: 'research',
    image: img(
      'quaise-mmwave-drilling.jpg',
      'Calistemon',
      'CC BY-SA 3.0',
      'https://commons.wikimedia.org/wiki/File:Drill_rig,_Pilbara,_August_2007.jpg',
    ),
    sources: [
      cite(
        'Energy Global: Quaise millimetre-wave drilling milestone (24 July 2025)',
        'https://www.energyglobal.com/other-renewables/24072025/quaise-energy-achieves-drilling-milestone-with-millimetre-wave-technology/',
      ),
      cite('Quaise Energy', 'https://www.quaise.energy/'),
    ],
  },
  {
    slug: 'cfs-sparc',
    gridSourceLabel: 'CFS',
    area: 'energy',
    status: 'research',
    image: img(
      'cfs-sparc.jpg',
      'Johannes Reimer',
      'CC BY 4.0',
      'https://commons.wikimedia.org/wiki/File:ITER_Tokamak_mockup.jpg',
    ),
    sources: [
      cite(
        'Commonwealth Fusion Systems: SPARC progress and milestone approvals',
        'https://blog.cfs.energy/sparc-progress-doe-milestone-approvals-reflect-cfs-power-plant-maturity/',
      ),
      cite('Commonwealth Fusion Systems: SPARC', 'https://cfs.energy/technology/sparc/'),
    ],
  },
  {
    slug: 'form-energy-ireland',
    gridSourceLabel: 'Form Energy',
    area: 'energy',
    status: 'pilot',
    image: img(
      'form-energy-ireland.jpg',
      'Kecko',
      'CC BY 2.0',
      'https://commons.wikimedia.org/wiki/File:Tesvolt_battery_energy_storage_system_Rheineck.jpg',
    ),
    sources: [
      cite(
        'Form Energy: first iron-air project in Ireland with FuturEnergy Ireland',
        'https://formenergy.com/form-energy-and-futurenergy-ireland-announce-agreement-to-deploy-first-iron-air-battery-storage-project-in-ireland/',
      ),
    ],
  },
  {
    slug: 'green-hydrogen',
    gridSourceLabel: 'IEA',
    area: 'energy',
    status: 'pilot',
    image: img(
      'green-hydrogen.jpg',
      'TomFawls',
      'CC BY-SA 3.0',
      'https://commons.wikimedia.org/wiki/File:Liquid_hydrogen_storage_tank_at_Launch_Pad_39B.jpg',
    ),
    sources: [
      cite(
        'International Energy Agency: Hydrogen',
        'https://www.iea.org/energy-system/low-emission-fuels/hydrogen',
      ),
      cite(
        'International Energy Agency: Global Hydrogen Review 2024',
        'https://www.iea.org/reports/global-hydrogen-review-2024',
      ),
    ],
  },
  {
    slug: 'smr-nuclear',
    gridSourceLabel: 'WNN',
    area: 'energy',
    status: 'pilot',
    image: img(
      'smr-nuclear.jpg',
      'Stefan Kühn',
      'CC BY-SA 3.0',
      'https://commons.wikimedia.org/wiki/File:Nuclear_Power_Plant_Cattenom.jpg',
    ),
    sources: [
      cite(
        'World Nuclear News: high-temperature reactor commercial operation (6 Dec 2023)',
        'https://world-nuclear-news.org/articles/chinese-htr-pm-demo-begins-commercial-operation',
      ),
      cite(
        'Tsinghua University: high-temperature reactor demonstration',
        'https://www.tsinghua.edu.cn/en/info/1244/12578.htm',
      ),
      cite(
        'International Atomic Energy Agency: small modular reactors',
        'https://www.iaea.org/topics/small-modular-reactors',
      ),
    ],
  },
  {
    slug: 'space-solar-power',
    gridSourceLabel: 'Caltech',
    area: 'energy',
    status: 'research',
    image: img(
      'space-solar-power.jpg',
      'NASA',
      'Public domain',
      'https://commons.wikimedia.org/wiki/File:ISS_solar_arrays.jpg',
    ),
    sources: [
      cite(
        'Caltech: space solar power demonstrator wireless power (2023)',
        'https://www.caltech.edu/about/news/in-a-first-caltechs-space-solar-power-demonstrator-wirelessly-transmits-power-in-space',
      ),
      cite(
        'European Space Agency: SOLARIS',
        'https://www.esa.int/media/solaris-preparing-for-space-based-solar-power',
      ),
    ],
  },
  {
    slug: 'nano-electrolyzer-catalysts',
    gridSourceLabel: 'DOE',
    area: 'energy',
    status: 'research',
    image: img(
      'nano-electrolyzer-catalysts.jpg',
      'Tiia Monto',
      'CC BY 4.0',
      'https://commons.wikimedia.org/wiki/File:PEM_fuel_cell.jpg',
    ),
    sources: [
      cite(
        'U.S. Department of Energy: Hydrogen',
        'https://www.energy.gov/cmei/fuels/hydrogen',
      ),
      cite(
        'International Energy Agency: Electrolysers',
        'https://www.iea.org/energy-system/low-emission-fuels/electrolysers',
      ),
    ],
  },
  {
    slug: 'perpetual-motion',
    gridSourceLabel: 'USPTO',
    area: 'energy',
    status: 'myth-busted',
    image: img(
      'perpetual-motion.jpg',
      'George A. Bockler (historical engraving)',
      'Public domain',
      'https://commons.wikimedia.org/wiki/File:WaterScrewPerpetualMotion.png',
    ),
    sources: [
      cite(
        'U.S. Patent and Trademark Office: utility and perpetual motion',
        'https://www.uspto.gov/web/offices/pac/mpep/s2107.html',
      ),
      cite('ITER Organization: fusion research', 'https://www.iter.org/'),
    ],
  },
  {
    slug: 'sodium-ion-storage',
    gridSourceLabel: 'CATL',
    area: 'energy',
    status: 'pilot',
    image: img(
      'sodium-ion-storage.jpg',
      'Bureau of Land Management California, courtesy of NextEra',
      'Public domain',
      'https://commons.wikimedia.org/wiki/File:Desert_Sunlight_Battery_Energy_Storage_System_(52945816430).jpg',
      { width: 1280, height: 720 },
    ),
    sources: [
      cite(
        'Contemporary Amperex Technology Co., Limited: TENER Sodium release (22 June 2026)',
        'https://www.catl.com/en/news/6861.html',
      ),
      cite(
        'HyperStrong: 60 gigawatt-hour sodium-ion agreement (29 April 2026)',
        'https://www.hyperstrong.com/en/news/company-news/95',
      ),
      cite(
        'Wikimedia Commons: Desert Sunlight Battery Energy Storage System (photo)',
        'https://commons.wikimedia.org/wiki/File:Desert_Sunlight_Battery_Energy_Storage_System_(52945816430).jpg',
      ),
    ],
  },
  {
    slug: 'terrapower-natrium',
    gridSourceLabel: 'TerraPower',
    area: 'energy',
    status: 'pilot',
    image: img(
      'terrapower-natrium.jpg',
      'U.S. Department of Energy',
      'Public domain',
      'https://commons.wikimedia.org/wiki/File:View_of_Fast_Flux_Test_Facility_Looking_NW.jpg',
      { width: 1280, height: 1012 },
    ),
    sources: [
      cite(
        'TerraPower: construction permit for the Natrium reactor (4 March 2026)',
        'https://www.terrapower.com/NRC-Approves-Natrium-Reactor-Construction-Permit',
      ),
      cite(
        'TerraPower: construction start (23 April 2026)',
        'https://www.terrapower.com/terrapower-commences-construction-on-americas-first-utility-scale-advanced-nuclear-power-plant/',
      ),
      cite('TerraPower: Natrium technology', 'https://www.terrapower.com/natrium/'),
      cite(
        'Federal Register: Kemmerer Unit 1 construction permit (16 March 2026)',
        'https://www.govinfo.gov/content/pkg/FR-2026-03-16/html/2026-05067.htm',
      ),
      cite(
        'Hanford Site: 400 Area and Fast Flux Test Facility',
        'https://hanford.gov/page.cfm/400AreaFFTF',
      ),
      cite(
        'Wikimedia Commons: View of Fast Flux Test Facility Looking NW (photo)',
        'https://commons.wikimedia.org/wiki/File:View_of_Fast_Flux_Test_Facility_Looking_NW.jpg',
      ),
    ],
  },
  {
    slug: 'floating-offshore-wind',
    gridSourceLabel: 'Chubu Electric',
    area: 'energy',
    status: 'deployed',
    image: img(
      'floating-offshore-wind.jpg',
      'Mike Pennington',
      'CC BY-SA 2.0',
      'https://commons.wikimedia.org/wiki/File:Hywind_Wind_Farm,_off_Peterhead_-_geograph.org.uk_-_7226685.jpg',
      { width: 1280, height: 854 },
    ),
    sources: [
      cite(
        'TODA CORPORATION: Goto offshore wind farm commercial operation (5 January 2026)',
        'https://www.toda.co.jp/english/investor_relations/pdf/20260105_Notice_01.pdf',
      ),
      cite(
        'Chubu Electric Power: Goto offshore wind farm commercial operation (5 January 2026)',
        'https://www.chuden.co.jp/english/corporate/releases/pressreleases/1217247_5163.html',
      ),
      cite(
        'U.S. Department of Energy: Floating Offshore Wind Shot (May 2024)',
        'https://www.energy.gov/sites/default/files/2024-05/DOE-Wind-Floating-Offshore-WindShot-Report-May2024.pdf',
      ),
      cite(
        'Equinor: Hywind Scotland',
        'https://www.equinor.com/energy/hywind-scotland',
      ),
      cite(
        'Wikimedia Commons: Hywind Wind Farm, off Peterhead (photo)',
        'https://commons.wikimedia.org/wiki/File:Hywind_Wind_Farm,_off_Peterhead_-_geograph.org.uk_-_7226685.jpg',
      ),
    ],
  },
  {
    slug: 'perovskite-tandem',
    gridSourceLabel: 'Oxford PV',
    area: 'energy',
    status: 'pilot',
    image: img(
      'perovskite-tandem.jpg',
      'Dennis Schroeder, National Renewable Energy Laboratory',
      'Public domain',
      'https://commons.wikimedia.org/wiki/File:Perovskite_solar_cell.jpg',
      { width: 1280, height: 1079 },
    ),
    sources: [
      cite(
        'Oxford PV: first commercial shipment (5 September 2024)',
        'https://www.oxfordpv.com/press-releases/oxford-pv-solar-technology-patent',
      ),
      cite(
        'U.S. Department of Energy: Perovskite Solar Cells',
        'https://www.energy.gov/cmei/systems/perovskite-solar-cells',
      ),
      cite(
        'U.S. Department of Energy: laboratory renaming (1 December 2025)',
        'https://www.energy.gov/cmei/articles/energy-department-renames-nrel-national-lab-rockies',
      ),
      cite(
        'Wikimedia Commons: Perovskite solar cell (photo)',
        'https://commons.wikimedia.org/wiki/File:Perovskite_solar_cell.jpg',
      ),
    ],
  },
  {
    slug: 'energy-dome-co2',
    gridSourceLabel: 'IEEE Spectrum',
    area: 'energy',
    status: 'deployed',
    image: img(
      'energy-dome-co2.jpg',
      'Gianni Careddu',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:Bonorva_-_Parco_eolico_di_Campeda_(01).JPG',
      { width: 1280, height: 853 },
    ),
    sources: [
      cite(
        'IEEE Spectrum: carbon dioxide batteries for grid storage (21 December 2025)',
        'https://spectrum.ieee.org/co2-battery-energy-storage',
      ),
      cite(
        'Energy Dome: carbon dioxide battery',
        'https://www.energydome.com/co2-battery/',
      ),
      cite(
        'Energy Dome: Ireland project with Google (23 June 2026)',
        'https://energydome.com/google-and-energy-dome-advance-multi-continent-energy-storage-buildout-with-first-bilateral-project-in-ireland/',
      ),
      cite(
        'Energy Dome: Victoria project with SEC (10 July 2026)',
        'https://energydome.com/energy-dome-to-deliver-victorias-first-10-hour-battery-in-partnership-with-sec/',
      ),
      cite(
        'Wikimedia Commons: Campeda wind farm (photo)',
        'https://commons.wikimedia.org/wiki/File:Bonorva_-_Parco_eolico_di_Campeda_(01).JPG',
      ),
    ],
  },
  {
    slug: 'graphcast-ai-weather',
    area: 'ai',
    status: 'deployed',
    image: img(
      'graphcast-ai-weather.jpg',
      'NOAA',
      'Public domain',
      'https://commons.wikimedia.org/wiki/File:GOES-16_ABI_Full_Disk_(32440453126).jpg',
    ),
    sources: [
      cite(
        'Lam et al., Science, 2023: GraphCast',
        'https://www.science.org/doi/10.1126/science.adi2336',
      ),
      cite(
        'Google DeepMind: GraphCast',
        'https://deepmind.google/blog/graphcast-ai-model-for-faster-and-more-accurate-global-weather-forecasting/',
      ),
    ],
  },
  {
    slug: 'gnome-materials',
    area: 'ai',
    status: 'research',
    image: img(
      'gnome-materials.jpg',
      'Sanjay Acharya',
      'CC BY-SA 3.0',
      'https://commons.wikimedia.org/wiki/File:Quartz_crystal.jpg',
    ),
    sources: [
      cite(
        'Merchant et al., Nature, 2023: GNoME',
        'https://www.nature.com/articles/s41586-023-06735-9',
      ),
      cite(
        'Google DeepMind: GNoME',
        'https://deepmind.google/blog/millions-of-new-materials-discovered-with-deep-learning/',
      ),
    ],
  },
  {
    slug: 'ai-grid-optimization',
    area: 'ai',
    status: 'pilot',
    image: img(
      'ai-grid-optimization.jpg',
      'Bidgee',
      'CC BY-SA 3.0',
      'https://commons.wikimedia.org/wiki/File:Electricity_pylons.jpg',
    ),
    sources: [
      cite(
        'Google DeepMind: wind-energy value (26 Feb 2019)',
        'https://deepmind.google/blog/machine-learning-can-boost-the-value-of-wind-energy/',
      ),
      cite(
        'IEA: Digitalisation and Energy',
        'https://www.iea.org/reports/digitalisation-and-energy',
      ),
    ],
  },
  {
    slug: 'alphafold-proteins',
    area: 'ai',
    status: 'deployed',
    image: img(
      'alphafold-proteins.jpg',
      'Fix Planet generated molecular ribbon: not a named AlphaFold prediction',
      'Site asset',
      '',
    ),
    sources: [
      cite('Google DeepMind: AlphaFold', 'https://deepmind.google/science/alphafold/'),
      cite(
        'Jumper et al., Nature, 2021: AlphaFold 2',
        'https://www.nature.com/articles/s41586-021-03819-2',
      ),
      cite('AlphaFold Database: EMBL-EBI', 'https://alphafold.ebi.ac.uk/'),
    ],
  },
  {
    slug: 'amp-recycling-robots',
    area: 'ai',
    status: 'deployed',
    image: img(
      'amp-recycling-robots.jpg',
      'Fix Planet generated documentary still of a recycling robot on a conveyor: not an AMP Robotics press photo',
      'Site asset',
      '',
    ),
    sources: [
      cite('AMP Sortation', 'https://www.ampsortation.com/'),
    ],
  },
  {
    slug: 'quantum-computing',
    area: 'ai',
    status: 'research',
    image: img(
      'quantum-computing.jpg',
      'IBM Research',
      'CC BY 2.0',
      'https://commons.wikimedia.org/wiki/File:IBM_Q_system_(Fraunhofer_2).jpg',
    ),
    sources: [
      cite(
        'Google: Willow quantum chip (9 Dec 2024)',
        'https://blog.google/technology/research/google-willow-quantum-chip/',
      ),
      cite('IBM Quantum', 'https://www.ibm.com/quantum'),
    ],
  },
  {
    slug: 'climate-trace',
    area: 'ai',
    status: 'deployed',
    image: img(
      'climate-trace.jpg',
      'Trevor Harris',
      'CC BY-SA 2.0',
      'https://commons.wikimedia.org/wiki/File:Sunset_at_Coryton_Oil_Refinery_-_geograph.org.uk_-_1052273.jpg',
    ),
    sources: [
      cite(
        'Climate TRACE: v5.10 / first-half 2026 emissions (27 Aug 2026)',
        'https://climatetrace.org/news/climate-trace-data-show-marginal-increase-in-global-emissions-in-the-first-half-of-2026',
      ),
      cite('Climate TRACE: about the coalition', 'https://climatetrace.org/about'),
    ],
  },
  {
    slug: 'weathernext-3',
    area: 'ai',
    status: 'deployed',
    image: img(
      'weathernext-3.jpg',
      'NOAA Satellites',
      'Public domain',
      'https://commons.wikimedia.org/wiki/File:First_Full_Disk_Image_from_GOES-17_as_GOES_West_(40118037553).jpg',
    ),
    sources: [
      cite(
        'Google DeepMind: Introducing WeatherNext 3 (3 Sep 2026)',
        'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/introducing-weathernext-3/',
      ),
    ],
  },
  {
    slug: 'ecmwf-aifs',
    area: 'ai',
    status: 'deployed',
    image: img(
      'ecmwf-aifs.jpg',
      'James Hutchinson',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:European_Centre_for_Medium-Range_Weather_Forecasts.jpg',
    ),
    sources: [
      cite(
        'VAST Data: The weather model that taught itself physics (AIFS 1.1)',
        'https://www.vastdata.com/blog/the-weather-model-that-taught-itself-physics',
      ),
      cite(
        'Moldovan et al., GMD, 2026: AIFS Single 1.1.0',
        'https://gmd.copernicus.org/articles/19/4703/2026/',
      ),
      cite(
        'ECMWF: AIFS version history',
        'https://confluence.ecmwf.int/spaces/UDOC/pages/599165907/AIFS+Version+History',
      ),
    ],
  },
  {
    slug: 'prithvi-earth-ai',
    area: 'ai',
    status: 'research',
    image: img(
      'prithvi-earth-ai.jpg',
      'Apollo 17 crew / NASA (AS17-148-22727)',
      'Public domain',
      'https://commons.wikimedia.org/wiki/File:The_Blue_Marble.jpg',
    ),
    sources: [
      cite(
        'NASA Earthdata: Prithvi geospatial model (2023)',
        'https://www.earthdata.nasa.gov/news/nasa-ibm-openly-release-geospatial-ai-foundation-model-nasa-earth-observation-data',
      ),
      cite('IBM-NASA Prithvi models', 'https://huggingface.co/ibm-nasa-geospatial'),
    ],
  },
  {
    slug: 'vesuvius-challenge',
    area: 'ai',
    status: 'research',
    image: img(
      'vesuvius-challenge.jpg',
      'Sara Stabile, Francesca Palermo, Inna Bukreeva, Daniela Mele, Vincenzo Formoso, Roberto Bartolino & Alessia Cedola',
      'CC BY 4.0',
      'https://commons.wikimedia.org/wiki/File:Herculaneum_papyri.jpg',
    ),
    sources: [
      cite('Vesuvius Challenge', 'https://scrollprize.org/'),
      cite(
        'Vesuvius Challenge: 2023 Grand Prize',
        'https://scrollprize.org/grandprize',
      ),
      cite(
        'Vesuvius Challenge: first complete scroll (PHerc. 1667)',
        'https://scrollprize.org/firstscroll',
      ),
      cite('Vesuvius Challenge: FAQ', 'https://scrollprize.org/faq'),
      cite('Vesuvius Challenge: data', 'https://scrollprize.org/data'),
      cite('Vesuvius Challenge: prizes', 'https://scrollprize.org/prizes'),
      cite(
        'arXiv:2606.29085: complete virtual unwrapping of a rolled Herculaneum papyrus',
        'https://arxiv.org/abs/2606.29085',
      ),
      cite(
        'Angelotti et al., Scientific Reports, 2026: ink detection from surface topography',
        'https://www.nature.com/articles/s41598-026-58467-1',
      ),
      cite(
        'EduceLab: Vesuvius Challenge Grand Prize winners',
        'https://educelab.engr.uky.edu/news/vesuvius-challenge-grand-prize-winners-announced',
      ),
      cite(
        'Scroll Prize: First Title Prize ($60,000)',
        'https://scrollprize.substack.com/p/60000-first-title-prize-awarded',
      ),
      cite(
        'Scroll Prize: $1M Grand Prize for 2027',
        'https://scrollprize.substack.com/p/a-new-1m-grand-prize-for-2027',
      ),
      cite(
        'BBC: Herculaneum scrolls (5 Feb 2024)',
        'https://www.bbc.com/news/science-environment-68221243',
      ),
      cite(
        'Nature news: AI reads burnt scroll (2024)',
        'https://www.nature.com/articles/d41586-024-00488-9',
      ),
    ],
  },
  {
    slug: 'methanesat',
    area: 'ai',
    status: 'pilot',
    image: img(
      'methanesat.jpg',
      'CSU/CIRA and NOAA/NESDIS',
      'Public domain',
      'https://commons.wikimedia.org/wiki/File:Changes_in_the_Permian_Basin_Oil_Field_Over_the_Years_(CIRA_2024-05-23_-_202405230754_snpp_viirs_dnb_permianoil_nolabels0).png',
    ),
    sources: [
      cite(
        'MethaneSAT: successful launch (4 Mar 2024)',
        'https://www.methanesat.org/project-updates/orbit-successful-methanesat-launch-represents-groundbreaking-mission-protect',
      ),
      cite(
        'MethaneSAT: first look at a system-wide view (2 Feb 2026)',
        'https://www.methanesat.org/project-updates/first-look-system-wide-view',
      ),
      cite(
        'Varon et al., Atmos. Chem. Phys. 26, 5961-5980 (2026)',
        'https://acp.copernicus.org/articles/26/5961/2026/',
      ),
      cite(
        'MethaneSAT: anomaly investigation (6 Nov 2025)',
        'https://www.methanesat.org/project-updates/results-anomaly-investigation-loss-communication-methanesat',
      ),
    ],
  },
  {
    slug: 'firesat',
    area: 'ai',
    status: 'pilot',
    image: img(
      'firesat.jpg',
      'Pierre Markuse',
      'CC BY 2.0',
      'https://commons.wikimedia.org/wiki/File:Earth_from_Space_Wildfires_in_Portugal_and_Spain_(28347392594).jpg',
    ),
    sources: [
      cite(
        'Earth Fire Alliance: first three operational FireSats reach orbit (7 Jul 2026)',
        'https://earthfirealliance.org/news-article/earth-fire-alliances-first-three-operational-firesats-reach-orbit/',
      ),
      cite(
        'Google Research: FireSat',
        'https://sites.research.google/gr/wildfires/firesat/',
      ),
      cite(
        'Google: FireSat announcement (16 Sep 2024)',
        'https://blog.google/company-news/outreach-and-initiatives/sustainability/google-ai-wildfire-detection/',
      ),
      cite(
        'Muon Space: operational launch (7 Jul 2026)',
        'https://www.muonspace.com/muon-space-deploys-first-three-operational-firesat-satellites-for-earth-fire-alliance/',
      ),
    ],
  },
  {
    slug: 'google-flood-hub',
    area: 'ai',
    status: 'deployed',
    image: img(
      'google-flood-hub.jpg',
      'NASA Earth Observatory / Wanmei Liang; Landsat (USGS) and MODIS',
      'Public domain',
      'https://commons.wikimedia.org/wiki/File:Tanzania_flood_rufiji_river_on_20240429.jpg',
    ),
    sources: [
      cite(
        'Nearing et al., Nature: global flood prediction (20 Mar 2024)',
        'https://www.nature.com/articles/s41586-024-07145-1',
      ),
      cite(
        'Google: expanding flood forecasting coverage (11 Nov 2024)',
        'https://blog.google/innovation-and-ai/products/expanding-flood-forecasting-coverage-helping-partners/',
      ),
      cite('Flood Hub', 'https://g.co/floodhub'),
      cite(
        'Google Research: floods',
        'https://sites.research.google/floods/',
      ),
    ],
  },
  {
    slug: 'alphaearth-foundations',
    area: 'ai',
    status: 'deployed',
    image: img(
      'alphaearth-foundations.jpg',
      'NASA Earth Observatory / Michala Garrison',
      'Public domain',
      'https://commons.wikimedia.org/wiki/File:An_Agricultural_Mosaic_in_Taiwan_(1215103_-_taiwan_agriculture_oli2_20260318).jpg',
    ),
    sources: [
      cite(
        'Google DeepMind: AlphaEarth Foundations (30 Jul 2025)',
        'https://deepmind.google/blog/alphaearth-foundations-helps-map-our-planet-in-unprecedented-detail/',
      ),
      cite(
        'Earth Engine: Satellite Embedding V1 annual',
        'https://developers.google.com/earth-engine/datasets/catalog/GOOGLE_SATELLITE_EMBEDDING_V1_ANNUAL',
      ),
      cite(
        'arXiv 2507.22291: AlphaEarth Foundations',
        'https://arxiv.org/abs/2507.22291',
      ),
    ],
  },
  {
    slug: 'esm3-protein-model',
    gridSourceLabel: 'Europe PMC',
    area: 'ai',
    status: 'research',
    image: img(
      'esm3-protein-model.jpg',
      'Mnolf',
      'CC BY-SA 3.0',
      'https://commons.wikimedia.org/wiki/File:Aequorea_victoria.jpg',
      { width: 1280, height: 960 },
    ),
    sources: [
      cite(
        'Europe PubMed Central: Simulating 500 million years of evolution with a language model (Science, 16 January 2025)',
        'https://europepmc.org/article/MED/39818825',
      ),
      cite(
        'EvolutionaryScale: ESM3 announcement (January 2025 update)',
        'https://www.evolutionaryscale.ai/blog/esm3-release',
      ),
      cite(
        'Hugging Face: ESM3 open model card',
        'https://huggingface.co/biohub/esm3-sm-open-v1',
      ),
      cite(
        'Nobel Prize: Chemistry 2008 press release',
        'https://www.nobelprize.org/prizes/chemistry/2008/press-release/',
      ),
      cite(
        'Wikimedia Commons: Aequorea victoria (photo)',
        'https://commons.wikimedia.org/wiki/File:Aequorea_victoria.jpg',
      ),
    ],
  },
  {
    slug: 'mattergen',
    gridSourceLabel: 'Nature',
    area: 'ai',
    status: 'research',
    image: img(
      'mattergen.jpg',
      'JJ Harrison',
      'CC BY-SA 2.5',
      'https://commons.wikimedia.org/wiki/File:Quartz,_Tibet.jpg',
      { width: 1277, height: 1280 },
    ),
    sources: [
      cite(
        'Nature: A generative model for inorganic materials design (16 January 2025)',
        'https://www.nature.com/articles/s41586-025-08628-5',
      ),
      cite(
        'Microsoft Research: MatterGen (16 January 2025)',
        'https://www.microsoft.com/en-us/research/blog/mattergen-a-new-paradigm-of-materials-design-with-generative-ai/',
      ),
      cite('GitHub: microsoft/mattergen', 'https://github.com/microsoft/mattergen'),
      cite(
        'Wikimedia Commons: Quartz, Tibet (photo)',
        'https://commons.wikimedia.org/wiki/File:Quartz,_Tibet.jpg',
      ),
    ],
  },
  {
    slug: 'neuralgcm',
    gridSourceLabel: 'Nature',
    area: 'ai',
    status: 'research',
    image: img(
      'neuralgcm.jpg',
      'NASA Earth Observatory, International Space Station Expedition 13 crew',
      'Public domain',
      'https://commons.wikimedia.org/wiki/File:Top_of_Atmosphere.jpg',
      { width: 1280, height: 850 },
    ),
    sources: [
      cite(
        'Nature: Neural general circulation models for weather and climate (22 July 2024)',
        'https://www.nature.com/articles/s41586-024-07744-y',
      ),
      cite(
        'Google Research: Fast, accurate climate modeling with NeuralGCM (22 July 2024)',
        'https://research.google/blog/fast-accurate-climate-modeling-with-neuralgcm/',
      ),
      cite(
        'GitHub: neuralgcm/neuralgcm',
        'https://github.com/google-research/neuralgcm',
      ),
      cite(
        'Wikimedia Commons: Top of Atmosphere (photo)',
        'https://commons.wikimedia.org/wiki/File:Top_of_Atmosphere.jpg',
      ),
    ],
  },
  {
    slug: 'torax-fusion-ai',
    gridSourceLabel: 'DeepMind',
    area: 'ai',
    status: 'research',
    image: img(
      'torax-fusion-ai.jpg',
      'Kevan',
      'CC BY 2.0',
      'https://commons.wikimedia.org/wiki/File:Joint_European_Torus_(6055833306).jpg',
      { width: 959, height: 1280 },
    ),
    sources: [
      cite(
        'Google DeepMind: Bringing AI to the next generation of fusion energy (16 October 2025)',
        'https://deepmind.google/blog/bringing-ai-to-the-next-generation-of-fusion-energy/',
      ),
      cite(
        'Google DeepMind: Accelerating fusion science through learned plasma control',
        'https://deepmind.google/blog/accelerating-fusion-science-through-learned-plasma-control/',
      ),
      cite(
        'Commonwealth Fusion Systems: AI alliance with Google DeepMind (16 October 2025)',
        'https://blog.cfs.energy/with-ai-alliance-google-deepmind-and-cfs-take-fusion-to-the-next-level/',
      ),
      cite(
        'Commonwealth Fusion Systems: net fusion energy (28 August 2026)',
        'https://blog.cfs.energy/why-cfs-is-confident-well-demonstrate-net-fusion-energy-q1/',
      ),
      cite('GitHub: google-deepmind/torax', 'https://github.com/google-deepmind/torax'),
      cite(
        'Wikimedia Commons: Joint European Torus (photo)',
        'https://commons.wikimedia.org/wiki/File:Joint_European_Torus_(6055833306).jpg',
      ),
    ],
  },
  {
    slug: 'diiid-tearing-ai',
    gridSourceLabel: 'Nature',
    area: 'ai',
    status: 'research',
    image: img(
      'diiid-tearing-ai.jpg',
      'Rswilcox',
      'CC BY-SA 4.0',
      'https://commons.wikimedia.org/wiki/File:2017_TOCAMAC_Fusion_Chamber_N0689.jpg',
      { width: 1280, height: 853 },
    ),
    sources: [
      cite(
        'Nature: Avoiding fusion plasma tearing instability with deep reinforcement learning (21 February 2024)',
        'https://www.nature.com/articles/s41586-024-07024-9',
      ),
      cite(
        'Wikimedia Commons: DIII-D vacuum vessel (photo)',
        'https://commons.wikimedia.org/wiki/File:2017_TOCAMAC_Fusion_Chamber_N0689.jpg',
      ),
    ],
  },
  {
    slug: 'ai-animal-communication',
    gridSourceLabel: 'Nature',
    area: 'ai',
    status: 'research',
    image: img(
      'ai-animal-communication.webp',
      'Gabriel Barathieu',
      'CC BY-SA 2.0',
      'https://commons.wikimedia.org/wiki/File:Mother_and_baby_sperm_whale.jpg',
      { width: 1200, height: 675 },
    ),
    sources: [
      cite(
        'Nature Ecology & Evolution: African elephants address one another with individually specific name-like calls (10 June 2024)',
        'https://www.nature.com/articles/s41559-024-02420-w',
      ),
      cite(
        'Nature Communications: Contextual and combinatorial structure in sperm whale vocalisations (7 May 2024)',
        'https://www.nature.com/articles/s41467-024-47221-8',
      ),
      cite(
        'Springer Nature: Automatic Deep-Learning-Based Classification of Bottlenose Dolphin Signature Whistles (4 October 2024)',
        'https://link.springer.com/rwe/10.1007/978-3-031-50256-9_143',
      ),
    ],
  },
];

export function isInnovationArea(value: string | undefined): value is InnovationArea {
  return !!value && (innovationAreaKeys as readonly string[]).includes(value);
}

export function getInnovationMeta(slug: string): InnovationMeta | undefined {
  return innovationMeta.find((item) => item.slug === slug);
}

export function innovationImageSrc(image: ImageCredit): string {
  return `/images/innovations/${image.file}`;
}

/** Ecology cards whose detail lives under the shelf, not beside it. */
export const ecologyShelfDetailSlugs = [
  'edna-biodiversity-monitoring',
  'marine-litter-satellite',
  'encore-nature-risk',
  'nasa-pace',
] as const;

export function innovationAreaPath(area: InnovationArea | 'all'): string {
  return area === 'all' ? '/innovations' : `/innovations/${area}`;
}

export function innovationDetailPath(slug: string, area: InnovationArea): string {
  if (
    area === 'ecology' &&
    (ecologyShelfDetailSlugs as readonly string[]).includes(slug)
  ) {
    return `/innovations/ecology/${slug}`;
  }
  return `/innovations/${slug}`;
}

export function innovationPrimarySource(
  sources: PrimarySource[],
): PrimarySource | undefined {
  return sources[0];
}
