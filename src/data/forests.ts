import type { ForestAtlasSlug } from './forest-atlas';
import type { HubIconName } from './hub';
import forestsNumbersMeta from './value-scales/forests-numbers/meta.json';

export const forestPanelKeys = [
  'satellite',
  'history',
  'numbers',
  'outlook',
] as const;

export type ForestPanel = (typeof forestPanelKeys)[number];

/** Hub tiles only. Numbers stay as a sources deep-dive, not a duplicate shelf tile. */
export const forestHub = [
  { key: 'satellite', icon: 'grid' },
  { key: 'history', icon: 'compass' },
  { key: 'outlook', icon: 'leaf' },
] as const satisfies ReadonlyArray<{ key: ForestPanel; icon: HubIconName }>;

export type ForestFidelity = 'satellite' | 'reconstruction';

export type ForestFrameMeta = {
  id: string;
  mode: ForestFidelity;
  /** Sort key. BCE years are negative (approx.). */
  year: number;
  file: string;
  sourceOrg: string;
  sourceShort: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
  vintage: string;
};

export type ForestStatUnit =
  | 'billionHa'
  | 'millionHa'
  | 'millionHaYear'
  | 'percent'
  | 'ofLand'
  | 'gigatonnesC'
  | 'trillionTrees';

export type ForestStatMeta = {
  id: string;
  value: string;
  unitKey: ForestStatUnit;
  vintage: string;
  sourceShort: string;
  sourceUrl: string;
  /** Atlas page for this figure, when the hub already quotes it. */
  atlasSlug?: ForestAtlasSlug;
};

export type ForestFrameCopy = {
  label: string;
  title: string;
  caption: string;
  imageAlt: string;
};

export type ForestStatCopy = {
  label: string;
  text: string;
  /** Readable source line. The tile links this text; it does not print the URL. */
  sourceLine: string;
  /** Locale unit when the shared unit label would not agree with the number. */
  unit?: string;
};

export type ForestFrame = ForestFrameMeta & ForestFrameCopy;
export type ForestStat = ForestStatMeta & ForestStatCopy;

/**
 * Hosted frames for the Forests scrubber.
 *
 * To add a satellite year frame:
 * 1. Export a NASA Worldview Snapshot (public domain): layer
 *    `MODIS_Terra_L3_NDVI_Monthly`, TIME=YYYY-07-01, BBOX=-90,-180,90,180,
 *    CRS=EPSG:4326, 2400×1200 JPEG, plus `Coastlines_15m`.
 *    Example:
 *    https://wvs.earthdata.nasa.gov/api/v1/snapshot?REQUEST=GetSnapshot&TIME=2024-07-01T00:00:00Z&BBOX=-90,-180,90,180&CRS=EPSG:4326&LAYERS=MODIS_Terra_L3_NDVI_Monthly,Coastlines_15m&WRAP=day,x&FORMAT=image/jpeg&WIDTH=2400&HEIGHT=1200
 * 2. Save as `public/images/forests/ndvi-YYYY.jpg`.
 * 3. Append a row here (id `sat-YYYY`, year YYYY).
 * 4. Add the same id under `frames` in `src/i18n/forests-en.ts` (and -ru / -pl / -lv).
 * 5. Record the file in `public/images/forests/credits.json`.
 * 6. `npm run build`.
 *
 * These NDVI plates are canopy greenness, not Hansen 30 m loss pixels.
 * Do not invent a continuous year-by-year map from 10,000 BCE.
 */
export const satelliteFrames: ForestFrameMeta[] = [
  {
    id: 'sat-2001',
    mode: 'satellite',
    year: 2001,
    file: 'ndvi-2001.jpg',
    sourceOrg: 'NASA Worldview / GIBS; MODIS Terra L3 NDVI Monthly',
    sourceShort: 'NASA MODIS NDVI',
    sourceUrl: 'https://worldview.earthdata.nasa.gov/',
    license: 'Public domain (NASA)',
    licenseUrl: 'https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-information-guidance',
    vintage: 'July 2001',
  },
  {
    id: 'sat-2005',
    mode: 'satellite',
    year: 2005,
    file: 'ndvi-2005.jpg',
    sourceOrg: 'NASA Worldview / GIBS; MODIS Terra L3 NDVI Monthly',
    sourceShort: 'NASA MODIS NDVI',
    sourceUrl: 'https://worldview.earthdata.nasa.gov/',
    license: 'Public domain (NASA)',
    licenseUrl: 'https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-information-guidance',
    vintage: 'July 2005',
  },
  {
    id: 'sat-2010',
    mode: 'satellite',
    year: 2010,
    file: 'ndvi-2010.jpg',
    sourceOrg: 'NASA Worldview / GIBS; MODIS Terra L3 NDVI Monthly',
    sourceShort: 'NASA MODIS NDVI',
    sourceUrl: 'https://worldview.earthdata.nasa.gov/',
    license: 'Public domain (NASA)',
    licenseUrl: 'https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-information-guidance',
    vintage: 'July 2010',
  },
  {
    id: 'sat-2015',
    mode: 'satellite',
    year: 2015,
    file: 'ndvi-2015.jpg',
    sourceOrg: 'NASA Worldview / GIBS; MODIS Terra L3 NDVI Monthly',
    sourceShort: 'NASA MODIS NDVI',
    sourceUrl: 'https://worldview.earthdata.nasa.gov/',
    license: 'Public domain (NASA)',
    licenseUrl: 'https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-information-guidance',
    vintage: 'July 2015',
  },
  {
    id: 'sat-2020',
    mode: 'satellite',
    year: 2020,
    file: 'ndvi-2020.jpg',
    sourceOrg: 'NASA Worldview / GIBS; MODIS Terra L3 NDVI Monthly',
    sourceShort: 'NASA MODIS NDVI',
    sourceUrl: 'https://worldview.earthdata.nasa.gov/',
    license: 'Public domain (NASA)',
    licenseUrl: 'https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-information-guidance',
    vintage: 'July 2020',
  },
  {
    id: 'sat-2024',
    mode: 'satellite',
    year: 2024,
    file: 'ndvi-2024.jpg',
    sourceOrg: 'NASA Worldview / GIBS; MODIS Terra L3 NDVI Monthly',
    sourceShort: 'NASA MODIS NDVI',
    sourceUrl: 'https://worldview.earthdata.nasa.gov/',
    license: 'Public domain (NASA)',
    licenseUrl: 'https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-information-guidance',
    vintage: 'July 2024',
  },
  {
    id: 'sat-2025',
    mode: 'satellite',
    year: 2025,
    file: 'ndvi-2025.jpg',
    sourceOrg: 'NASA Worldview / GIBS; MODIS Terra L3 NDVI Monthly',
    sourceShort: 'NASA MODIS NDVI',
    sourceUrl: 'https://worldview.earthdata.nasa.gov/',
    license: 'Public domain (NASA)',
    licenseUrl: 'https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-information-guidance',
    vintage: 'July 2025',
  },
];

export const reconstructionFrames: ForestFrameMeta[] = [
  {
    id: 'recon-lgm',
    mode: 'reconstruction',
    year: -16000,
    file: 'recon-lgm.png',
    sourceOrg: 'Ray & Adams 2001; map by Locoluis after their GIS shapefile',
    sourceShort: 'Ray & Adams 2001',
    sourceUrl: 'https://intarch.ac.uk/journal/issue11/rayadams_toc.html',
    license: 'CC BY 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    vintage: '~25,000-15,000 BP',
  },
  {
    id: 'recon-midholocene',
    mode: 'reconstruction',
    year: -4000,
    file: 'recon-midholocene.png',
    sourceOrg: 'Ville Koistinen, Wikimedia biome plate (hand-compiled from atlas sources)',
    sourceShort: 'Koistinen biomes',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vegetation.png',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    vintage: 'Recent-climate biome plate',
  },
  {
    id: 'recon-1700',
    mode: 'reconstruction',
    year: 1700,
    file: 'recon-1700.jpg',
    sourceOrg: 'Ellis et al.; NASA SEDAC Anthropogenic Biomes v2, 1700',
    sourceShort: 'Ellis / SEDAC 1700',
    sourceUrl:
      'https://sedac.ciesin.columbia.edu/data/set/anthromes-anthropogenic-biomes-world-v2-1700',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    vintage: '1700 reconstruction',
  },
  {
    id: 'recon-1900',
    mode: 'reconstruction',
    year: 1900,
    file: 'recon-1900.jpg',
    sourceOrg: 'Ellis et al.; NASA SEDAC Anthropogenic Biomes v2, 1900',
    sourceShort: 'Ellis / SEDAC 1900',
    sourceUrl:
      'https://sedac.ciesin.columbia.edu/data/set/anthromes-anthropogenic-biomes-world-v2-1900',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    vintage: '1900 reconstruction',
  },
  {
    id: 'recon-2000',
    mode: 'reconstruction',
    year: 2000,
    file: 'recon-2000.jpg',
    sourceOrg: 'Ellis et al.; NASA SEDAC Anthropogenic Biomes v2, 2000',
    sourceShort: 'Ellis / SEDAC 2000',
    sourceUrl:
      'https://sedac.ciesin.columbia.edu/data/set/anthromes-anthropogenic-biomes-world-v2-2000',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
    vintage: '2000 reconstruction',
  },
];

export const forestFrames: ForestFrameMeta[] = [
  ...reconstructionFrames,
  ...satelliteFrames,
];

export const forestFrameSrc = (file: string) => `/images/forests/${file}`;

export const gfwMapUrl = 'https://www.globalforestwatch.org/map/';
export const gfw2024Url = 'https://gfr.wri.org/global-tree-cover-loss-data-2024';
export const gfw2025Url =
  'https://www.wri.org/news/release-tropical-rainforest-loss-drops-36-2025-fires-threaten-global-progress';
export const faoFra2025Url =
  'https://www.fao.org/newsroom/detail/global-deforestation-slows--but-forests-remain-under-pressure--fao-report-shows/en';
export const faoFra2025HubUrl =
  'https://www.fao.org/forest-resources-assessment/past-assessments/fra-2025/en';
export const gfr2025AnalysisUrl = 'https://gfr.wri.org/latest-analysis-deforestation-trends';
export const crowther2015Url = 'https://www.nature.com/articles/nature14967';
export const ellis2021Url = 'https://doi.org/10.1073/pnas.2023483118';
export const hansen2013Url = 'https://doi.org/10.1126/science.1244693';
export const ifl2025Url = 'https://doi.org/10.5281/zenodo.18011599';

export const longViewImage = {
  file: 'anthromes-12k-timeline.png',
  sourceOrg: 'Erle Ellis, Anthromes 12K DGG v1 (after Ellis et al. 2021)',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Anthromes_map_and_timeline_(10,000_BCE_to_2017_CE).png',
  license: 'CC BY 2.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  vintage: '10,000 BCE-2017',
} as const;

export const forestBackdrop = {
  file: 'forests-section-bg.jpg',
  sourceOrg: 'David Baron',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pinus_radiata_forest_Point_Lobos.jpg',
  license: 'CC BY-SA 2.0',
  width: 1920,
  height: 1396,
} as const;

/** Hub-only hero. Shelf pages keep `forestBackdrop`. */
export const forestHubBackdrop = {
  file: 'forests-hub-bg.jpg',
  sourceOrg: 'Sriram Rajkumar',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pine_Forest_in_Ooty.jpg',
  license: 'CC BY-SA 4.0',
  width: 1235,
  height: 1824,
} as const;

/**
 * Headline numbers that also sit on the forests value scale.
 * The scale meta is the figure. These helpers only keep the tile spelling.
 */
function forestsScaleMillions(slug: string): number {
  const item = forestsNumbersMeta.items.find((row) => row.slug === slug);
  if (!item || !(item.value > 0)) {
    throw new Error(`Forests tile is missing a scale value for ${slug}`);
  }
  return item.value;
}

function forestsTileMillions(slug: string): string {
  const value = forestsScaleMillions(slug);
  const raw = Number.isInteger(value)
    ? value.toFixed(0)
    : value.toFixed(8).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
  const [intPart, fracPart] = raw.split('.');
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return fracPart ? `${grouped}.${fracPart}` : grouped;
}

/** 4,140 million hectares is the same stock the tile shows as 4.14 billion. */
function forestsTileBillions(slug: string): string {
  const millions = forestsScaleMillions(slug);
  if (!Number.isInteger(millions) || millions % 10 !== 0) {
    throw new Error(`Forest area ${millions} million ha is not a whole tenth of a billion`);
  }
  const tenths = millions / 10;
  const whole = Math.trunc(tenths / 100);
  const frac = tenths % 100;
  if (frac === 0) return String(whole);
  const fracText = String(frac).padStart(2, '0').replace(/0+$/, '');
  return `${whole}.${fracText}`;
}

/**
 * Published figures only. Do not invent hectare counts or a single “forests gone on DATE”.
 * FAO forest (land use) ≠ Hansen/GFW tree cover (canopy ≥ ~5 m, 30 m pixels).
 * Tiles that repeat a forests-numbers mark read that mark, so the two cannot drift.
 */
export const forestStats: ForestStatMeta[] = [
  {
    id: 'remaining',
    value: forestsTileBillions('forest-area-2025'),
    unitKey: 'billionHa',
    vintage: '2025',
    sourceShort: 'FRA 2025',
    sourceUrl: faoFra2025HubUrl,
    atlasSlug: 'forest-remaining',
  },
  {
    id: 'landShare',
    value: '32',
    unitKey: 'ofLand',
    vintage: '2025',
    sourceShort: 'FRA 2025',
    sourceUrl: faoFra2025HubUrl,
    atlasSlug: 'forest-remaining',
  },
  {
    id: 'primaryRemaining',
    value: '1.18',
    unitKey: 'billionHa',
    vintage: '2025',
    sourceShort: 'FRA 2025',
    sourceUrl: faoFra2025HubUrl,
    atlasSlug: 'primary-forest',
  },
  {
    id: 'plantedForest',
    value: '312',
    unitKey: 'millionHa',
    vintage: '2025',
    sourceShort: 'FRA 2025',
    sourceUrl: faoFra2025HubUrl,
    atlasSlug: 'planted-forests',
  },
  {
    id: 'carbonStock',
    value: '714',
    unitKey: 'gigatonnesC',
    vintage: '2025',
    sourceShort: 'FRA 2025',
    sourceUrl: faoFra2025HubUrl,
    atlasSlug: 'forest-carbon-stock',
  },
  {
    id: 'deforestationSince1990',
    value: forestsTileMillions('deforested-1990-2025'),
    unitKey: 'millionHa',
    vintage: '1990 to 2025',
    sourceShort: 'FRA 2025',
    sourceUrl: faoFra2025Url,
    atlasSlug: 'net-forest-loss',
  },
  {
    id: 'netLossRecent',
    value: forestsTileMillions('net-loss-2015-2025'),
    unitKey: 'millionHaYear',
    vintage: '2015 to 2025',
    sourceShort: 'FRA 2025',
    sourceUrl: faoFra2025Url,
    atlasSlug: 'net-forest-loss',
  },
  {
    id: 'grossDeforestation',
    value: forestsTileMillions('gross-deforestation-2015-2025'),
    unitKey: 'millionHaYear',
    vintage: '2015 to 2025',
    sourceShort: 'FRA 2025',
    sourceUrl: faoFra2025Url,
    atlasSlug: 'net-forest-loss',
  },
  {
    id: 'tropicalPrimary2024',
    value: forestsTileMillions('tropical-primary-loss-2024'),
    unitKey: 'millionHa',
    vintage: '2024',
    sourceShort: 'WRI 2024',
    sourceUrl: gfw2024Url,
    atlasSlug: 'tropical-primary-loss',
  },
  {
    id: 'tropicalPrimary2025',
    value: '4.3',
    unitKey: 'millionHa',
    vintage: '2025',
    sourceShort: 'WRI 2025',
    sourceUrl: gfr2025AnalysisUrl,
    atlasSlug: 'tropical-primary-loss',
  },
  {
    id: 'treeCount',
    value: '~3.04',
    unitKey: 'trillionTrees',
    vintage: '2015',
    sourceShort: 'Nature 2015',
    sourceUrl: crowther2015Url,
    atlasSlug: 'trees-living',
  },
  {
    id: 'holoceneTrees',
    value: '~46',
    unitKey: 'percent',
    vintage: '2015',
    sourceShort: 'Nature 2015',
    sourceUrl: crowther2015Url,
    atlasSlug: 'trees-living',
  },
  {
    id: 'intactLandscapes',
    value: forestsTileMillions('ifl-remaining-2025'),
    unitKey: 'millionHa',
    vintage: '2025',
    sourceShort: 'Potapov / IFL 2025',
    sourceUrl: ifl2025Url,
  },
];

/**
 * Headline figures on the Forests hub hero. Full notes and the rest of the
 * published set stay on `/forests/numbers`. Ids must exist in `forestStats`.
 */
export const forestHeroStatIds = [
  'remaining',
  'landShare',
  'primaryRemaining',
  'plantedForest',
  'carbonStock',
  'netLossRecent',
  'tropicalPrimary2025',
  'treeCount',
] as const satisfies ReadonlyArray<(typeof forestStats)[number]['id']>;

export function isForestPanel(value: string | undefined): value is ForestPanel {
  return !!value && (forestPanelKeys as readonly string[]).includes(value);
}

export function forestPanelPath(panel: ForestPanel): string {
  return `/forests/${panel}`;
}

export function getForestFrameMeta(id: string): ForestFrameMeta | undefined {
  return forestFrames.find((item) => item.id === id);
}
