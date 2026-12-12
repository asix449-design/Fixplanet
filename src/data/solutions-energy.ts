import type { PrimarySource } from './sources';

/**
 * Energy encyclopedia articles. Each article sits on an existing Energy card
 * slug, so the card opens the article instead of an off-site source.
 * Other Energy cards stay hub-only and keep their off-site source link.
 * Adding an article is a data change: append the slug here, an image row,
 * copy in the four `solutions-energy-*.ts` files, and an image in
 * `public/images/solutions/`.
 *
 * Every figure in the copy comes from the primary source listed under the
 * article. No openly licensed photo of the Hornsdale battery was found, so
 * the grid-scale batteries article shows a comparable battery plant in Nevada
 * and says so in the caption.
 */
export const energyEncyclopediaSlugs = [
  'onshore-wind',
  'concentrating-solar-power',
  'grid-scale-batteries',
  'geothermal',
  'utility-scale-solar',
  'offshore-wind',
  'hydropower',
  'pumped-hydro',
  'nuclear-fission',
  'heat-pumps',
  'solar-microgrids',
  'farm-biogas-power',
] as const;

export type EnergyEncyclopediaSlug = (typeof energyEncyclopediaSlugs)[number];

export type EnergyImage = {
  file: string;
  width: number;
  height: number;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

export type EnergyDetailCopy = {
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
};

export type EnergyEncyclopedia = {
  slug: EnergyEncyclopediaSlug;
  image: EnergyImage;
} & EnergyDetailCopy;

function img(
  file: string,
  width: number,
  height: number,
  license: string,
  licenseUrl: string,
  sourceUrl: string,
): EnergyImage {
  return { file, width, height, license, licenseUrl, sourceUrl };
}

export const energyEncyclopediaMeta: {
  slug: EnergyEncyclopediaSlug;
  image: EnergyImage;
}[] = [
  {
    slug: 'onshore-wind',
    image: img(
      'samso-onshore-wind.webp',
      1200,
      799,
      'CC BY 4.0',
      'https://creativecommons.org/licenses/by/4.0/',
      'https://commons.wikimedia.org/wiki/File:The_island_of_Samsoe-_an_example_of_a_self-sufficient_community_in_renewable_energy_%28P-015696-00-10%29.tiff',
    ),
  },
  {
    slug: 'concentrating-solar-power',
    image: img(
      'noor-ouarzazate-iii.webp',
      900,
      1200,
      'CC BY 2.0',
      'https://creativecommons.org/licenses/by/2.0/',
      'https://commons.wikimedia.org/wiki/File:Noor_3_-_Ouarzazate_Solar_Power_Station_%2848985145947%29.jpg',
    ),
  },
  {
    slug: 'grid-scale-batteries',
    image: img(
      'reid-gardner-battery.webp',
      1000,
      750,
      'CC0 1.0',
      'https://creativecommons.org/publicdomain/zero/1.0/',
      'https://commons.wikimedia.org/wiki/File:Reid_Gardner_BESS.jpg',
    ),
  },
  {
    slug: 'geothermal',
    image: img(
      'olkaria-geothermal.webp',
      900,
      675,
      'CC BY-SA 4.0',
      'https://creativecommons.org/licenses/by-sa/4.0/',
      'https://commons.wikimedia.org/wiki/File:Olkaria_V_Geothermal_Power_Station.jpg',
    ),
  },
  {
    slug: 'utility-scale-solar',
    image: img(
      'topaz-solar-farm.webp',
      1200,
      797,
      'Public domain',
      'https://commons.wikimedia.org/wiki/Template:PD-USGov-FWS',
      'https://commons.wikimedia.org/wiki/File:Solar_Panels_at_Topaz_Solar_2_%288159035028%29.jpg',
    ),
  },
  {
    slug: 'offshore-wind',
    image: img(
      'middelgrunden-offshore-wind.webp',
      1200,
      704,
      'CC BY 2.0',
      'https://creativecommons.org/licenses/by/2.0/',
      'https://commons.wikimedia.org/wiki/File:DK-84_-_K%C3%B8benhavn_-_Energy_-_Copenhagen_-_Denmark_-_Wind_Farm_%284890897324%29.jpg',
    ),
  },
  {
    slug: 'hydropower',
    image: img(
      'three-gorges-dam.webp',
      1200,
      803,
      'CC BY-SA 2.0',
      'https://creativecommons.org/licenses/by-sa/2.0/',
      'https://commons.wikimedia.org/wiki/File:Three_Gorges_Dam_%282872397048%29.jpg',
    ),
  },
  {
    slug: 'pumped-hydro',
    image: img(
      'bath-county-pumped-storage.webp',
      1000,
      510,
      'CC BY-SA 4.0',
      'https://creativecommons.org/licenses/by-sa/4.0/',
      'https://commons.wikimedia.org/wiki/File:Bath_County_Pumped_Storage_Station.jpg',
    ),
  },
  {
    slug: 'nuclear-fission',
    image: img(
      'cattenom-nuclear-plant.webp',
      1100,
      733,
      'CC BY 4.0',
      'https://creativecommons.org/licenses/by/4.0/',
      'https://commons.wikimedia.org/wiki/File:Cattenom-Kernkraftwerk-02-2013-gje.jpg',
    ),
  },
  {
    slug: 'heat-pumps',
    image: img(
      'heat-pump-in-snow.webp',
      1200,
      788,
      'CC BY-SA 4.0',
      'https://creativecommons.org/licenses/by-sa/4.0/',
      'https://commons.wikimedia.org/wiki/File:Ecodan_outdoor_unit_in_the_snow.jpg',
    ),
  },
  {
    slug: 'solar-microgrids',
    image: img(
      'bayelsa-solar-mini-grid.webp',
      800,
      600,
      'CC BY-SA 4.0',
      'https://creativecommons.org/licenses/by-sa/4.0/',
      'https://commons.wikimedia.org/wiki/File:Mini-Grid_Bayelsa.jpg',
    ),
  },
  {
    slug: 'farm-biogas-power',
    image: img(
      'great-thorns-biogas-plant.webp',
      1200,
      676,
      'CC BY-SA 2.0',
      'https://creativecommons.org/licenses/by-sa/2.0/',
      'https://commons.wikimedia.org/wiki/File:Biogas_plant_at_Great_Thorns_Farm_near_Swaffham_-_geograph.org.uk_-_5621243.jpg',
    ),
  },
];

export function isEnergyEncyclopediaSlug(
  value: string | undefined,
): value is EnergyEncyclopediaSlug {
  return !!value && (energyEncyclopediaSlugs as readonly string[]).includes(value);
}

export function energyEncyclopediaPath(slug: EnergyEncyclopediaSlug): string {
  return `/solutions/energy/${slug}`;
}

export function energyEncyclopediaImageSrc(image: EnergyImage): string {
  return `/images/solutions/${image.file}`;
}

export function getEnergyEncyclopediaMeta(slug: string) {
  return energyEncyclopediaMeta.find((item) => item.slug === slug);
}
