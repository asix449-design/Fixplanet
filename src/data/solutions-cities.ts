import type { PrimarySource } from './sources';

export const citiesEncyclopediaSlugs = [
  'bus-rapid-transit',
  'walking-and-cycling-networks',
  'congestion-charging',
  'low-emission-zones',
  'electric-buses',
  'district-heating',
  'district-cooling',
  'sponge-cities',
  'street-cooling',
  'cool-and-green-roofs',
  'cool-and-permeable-pavements',
  'street-trees',
  'rain-gardens',
] as const;

export type CitiesEncyclopediaSlug = (typeof citiesEncyclopediaSlugs)[number];

/** Articles reached from existing cards and the city scales; they have no grid card of their own. */
export const citiesScaleArticleSlugs = [
  'cool-and-green-roofs',
  'cool-and-permeable-pavements',
  'street-trees',
  'rain-gardens',
] as const satisfies readonly CitiesEncyclopediaSlug[];

/** Slugs that also have their own card in the grid. */
export type CitiesGridSlug = Exclude<CitiesEncyclopediaSlug, (typeof citiesScaleArticleSlugs)[number]>;

export type CitiesImage = {
  file: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

export type CitiesDetailCopy = {
  title: string;
  hook: string;
  imageAlt: string;
  caption: string;
  credit: string;
  what: string[];
  why: string[];
  read: string[];
  limits: string[];
  sources: PrimarySource[];
  /** Colour key, same order as the swatches drawn in the figure. */
  legend?: string[];
  /** Numbered groups on a chart, same order as the axis numbers. */
  categories?: string[];
  findZone?: PrimarySource;
  /** Licence written out in words in the page language; falls back to image.license. */
  licenseLabel?: string;
};

export type CitiesEncyclopedia = {
  slug: CitiesEncyclopediaSlug;
  image: CitiesImage;
} & CitiesDetailCopy;

/**
 * Colours are the ones painted by scripts/render-cities-mobility-figures.py.
 * Labels live in the locale copy, not in the bitmap.
 */
export const citiesLegendColors: Partial<Record<CitiesEncyclopediaSlug, readonly string[]>> = {
  'congestion-charging': ['#0b3a5b', '#1a7a6d', '#c47b2b'],
  'low-emission-zones': ['#2b6cb0', '#e08a1e', '#c0392b'],
  'electric-buses': ['#0b3a5b', '#1a7a6d', '#c47b2b', '#8c3a4b', '#3d6b9a', '#6b5b4b'],
};

function img(file: string, license: string, licenseUrl: string, sourceUrl: string): CitiesImage {
  return { file, license, licenseUrl, sourceUrl };
}

export const citiesEncyclopediaMeta: { slug: CitiesEncyclopediaSlug; image: CitiesImage }[] = [
  {
    slug: 'bus-rapid-transit',
    image: img(
      'bus-rapid-transit.jpg',
      'CC BY-SA 4.0',
      'https://creativecommons.org/licenses/by-sa/4.0/',
      'https://commons.wikimedia.org/wiki/File:BRT_Bus_Station_in_Dar_es_Salaam_01.jpg',
    ),
  },
  {
    slug: 'walking-and-cycling-networks',
    image: img(
      'walking-and-cycling-networks.jpg',
      'CC BY 2.0',
      'https://creativecommons.org/licenses/by/2.0/',
      'https://commons.wikimedia.org/wiki/File:Holmens_Kanal_Cyclists_(15325678721).jpg',
    ),
  },
  {
    slug: 'congestion-charging',
    image: img(
      'congestion-charging.jpg',
      'CC BY 3.0 IGO',
      'https://creativecommons.org/licenses/by/3.0/igo/',
      'https://documents1.worldbank.org/curated/en/099031724120560318/pdf/P1766281e0163d01218640121bea8238a86.pdf',
    ),
  },
  {
    slug: 'low-emission-zones',
    image: img(
      'low-emission-zones.jpg',
      'CC BY 4.0',
      'https://creativecommons.org/licenses/by/4.0/',
      'https://www.eea.europa.eu/en/analysis/publications/europes-air-quality-status-2024#map-4-concentrations-of-no-2-in-2022-and-2023-in-relation-to-the-eu-annual-limit-value-and-the-who-annual-guideline-level',
    ),
  },
  {
    slug: 'electric-buses',
    image: img(
      'electric-buses.jpg',
      'CC BY 4.0',
      'https://creativecommons.org/licenses/by/4.0/',
      'https://www.iea.org/data-and-statistics/charts/electric-bus-sales-by-region-2020-2025',
    ),
  },
  {
    slug: 'district-heating',
    image: img(
      'district-heating.jpg',
      'CC BY-SA 4.0',
      'https://creativecommons.org/licenses/by-sa/4.0/',
      'https://commons.wikimedia.org/wiki/File:Power_plant_with_ski_slope_Amager_Bakke_05.jpg',
    ),
  },
  {
    slug: 'district-cooling',
    image: img(
      'district-cooling.jpg',
      'CC BY-SA 2.0',
      'https://creativecommons.org/licenses/by-sa/2.0/',
      'https://commons.wikimedia.org/wiki/File:KLCC_District_Cooling_(Kuala_Lumpur)_in_2013.jpeg',
    ),
  },
  {
    slug: 'sponge-cities',
    image: img(
      'sponge-cities.jpg',
      'CC BY 2.0',
      'https://creativecommons.org/licenses/by/2.0/',
      'https://commons.wikimedia.org/wiki/File:Bioswale_and_curb_extension_with_cutouts_(38067594726).jpg',
    ),
  },
  {
    slug: 'street-cooling',
    image: img(
      'street-cooling.jpg',
      'CC BY-SA 4.0',
      'https://creativecommons.org/licenses/by-sa/4.0/',
      'https://commons.wikimedia.org/wiki/File:Midtown_Sacramento_Tree_Canopy.jpg',
    ),
  },
  {
    slug: 'cool-and-green-roofs',
    image: img(
      'cool-and-green-roofs.webp',
      'CC BY-SA 3.0',
      'https://creativecommons.org/licenses/by-sa/3.0/',
      'https://commons.wikimedia.org/wiki/File:Toronto_City_Hall_Podium_green_roof_by_LiveRoof,_July_2010.jpg',
    ),
  },
  {
    slug: 'cool-and-permeable-pavements',
    image: img(
      'cool-and-permeable-pavements.webp',
      'Public domain',
      'https://commons.wikimedia.org/wiki/Template:PD-USGov-EPA',
      'https://commons.wikimedia.org/wiki/File:Permeable_pavers_alley_Chicago.jpg',
    ),
  },
  {
    slug: 'street-trees',
    image: img(
      'street-trees.webp',
      'CC BY 4.0',
      'https://creativecommons.org/licenses/by/4.0/',
      'https://commons.wikimedia.org/wiki/File:AUS_Melbourne,_Central_Business_District,_Collins_Street_031.jpg',
    ),
  },
  {
    slug: 'rain-gardens',
    image: img(
      'rain-gardens.webp',
      'CC0 1.0',
      'https://creativecommons.org/publicdomain/zero/1.0/',
      'https://commons.wikimedia.org/wiki/File:Rain_garden,_Sheffield.jpg',
    ),
  },
];

export function isCitiesEncyclopediaSlug(
  value: string | undefined,
): value is CitiesEncyclopediaSlug {
  return !!value && (citiesEncyclopediaSlugs as readonly string[]).includes(value);
}

export function citiesEncyclopediaPath(slug: CitiesEncyclopediaSlug): string {
  return `/solutions/cities/${slug}`;
}

export function citiesEncyclopediaImageSrc(image: CitiesImage): string {
  return `/images/solutions/${image.file}`;
}

export function getCitiesEncyclopediaMeta(slug: string) {
  return citiesEncyclopediaMeta.find((item) => item.slug === slug);
}
