import { oceanBlueMeta } from './ocean-blue';
import { cite, type PrimarySource } from './sources';

/** Oceans atlas thematic maps. Not Solutions→Oceans. */
export const oceanAtlasCoreSlugs = [
  'ocean-acidification',
  'dissolved-oxygen',
  'sea-ice-extent',
  'sea-level',
  'marine-heatwaves',
  'ocean-heat-content',
  'coral-reefs',
  'marine-fisheries',
  'marine-protected-areas',
  'ocean-plastic',
  'phytoplankton',
  'el-nino',
  'ocean-currents',
  'sea-surface-salinity',
  'seafloor-topography',
  'ocean-tides',
  'coastal-upwelling',
  'ocean-eddies',
] as const;

export const oceanAtlasSlugs = [
  ...oceanAtlasCoreSlugs,
  'mangroves',
  'seagrass-meadows',
  'salt-marshes',
  'kelp-forests',
  'blue-carbon',
] as const;

/** Related strips on the original atlas cards. Blue-ecosystem cards stay off this list. */
export const oceanAtlasRelatedSlugs = oceanAtlasCoreSlugs;

export type OceanAtlasSlug = (typeof oceanAtlasSlugs)[number];

export type OceanAtlasMeta = {
  slug: OceanAtlasSlug;
  preview: string;
  /** 7200×3600 frame when the layer is drawn from the source data. */
  detail?: string;
  /** Hub tile frame. 16:9 plates use the file’s own ratio. */
  plate?: '16x9';
  sourceOrg: string;
  /** Grid “Source:” link text. First URL in `sources` is the href. */
  sourceLabel: string;
  sourceUrl: string;
  sources: PrimarySource[];
  /** Natural Earth coastline under a Fix Planet field. */
  usesCoastline: boolean;
};

export const oceanAtlasLandCredit =
  'Coastline: Natural Earth 110m land, public domain.';

export const oceanAtlasMeta: OceanAtlasMeta[] = [
  {
    slug: 'ocean-acidification',
    preview: 'ocean-acidification.jpg',
    detail: 'detail/ocean-acidification.webp',
    sourceOrg: 'OceanSODA-ETHZ / NOAA NCEI OCADS',
    sourceLabel: 'OceanSODA-ETHZ',
    sourceUrl: 'https://www.ncei.noaa.gov/data/oceans/ncei/ocads/metadata/0220059.html',
    usesCoastline: true,
    sources: [
      cite(
        'NCEI OCADS: OceanSODA-ETHZ v2025 (accession 0220059)',
        'https://www.ncei.noaa.gov/data/oceans/ncei/ocads/metadata/0220059.html',
      ),
      cite('NOAA Ocean Acidification Program: hub', 'https://oceanacidification.noaa.gov/'),
      cite(
        'NOAA OAP: What is ocean acidification?',
        'https://oceanacidification.noaa.gov/what-is-ocean-acidification/',
      ),
      cite(
        'NOAA PMEL Carbon Program: Ocean Acidification',
        'https://www.pmel.noaa.gov/co2/story/Ocean+Acidification',
      ),
      cite('NOAA PMEL Carbon Program: hub', 'https://www.pmel.noaa.gov/co2/'),
      cite(
        'NOAA PMEL: Observations and Data',
        'https://www.pmel.noaa.gov/co2/story/Observations+and+Data',
      ),
      cite(
        'NOAA PMEL: Hydrographic Cruises',
        'https://www.pmel.noaa.gov/co2/story/Hydrographic+Cruises',
      ),
      cite(
        'NOAA PMEL: Consensus OA trend assessments',
        'https://www.pmel.noaa.gov/co2/story/Reaching+Consensus+on+Assessments+of+Ocean+Acidification+Trends',
      ),
      cite(
        'NOAA PMEL: Buoys and Autonomous Systems',
        'https://www.pmel.noaa.gov/co2/story/Buoys+and+Autonomous+Systems',
      ),
      cite(
        'NCEI: Ocean Carbon & Acidification Data System (OCADS)',
        'https://www.ncei.noaa.gov/access/oads/',
      ),
      cite(
        'Copernicus Marine: data access',
        'https://marine.copernicus.eu/access-data',
      ),
      cite(
        'Copernicus Marine: product catalogue',
        'https://data.marine.copernicus.eu/products',
      ),
    ],
  },
  {
    slug: 'dissolved-oxygen',
    preview: 'dissolved-oxygen.jpg',
    detail: 'detail/dissolved-oxygen.webp',
    sourceOrg: 'NOAA NCEI: World Ocean Atlas 2023',
    sourceLabel: 'NOAA WOA23',
    sourceUrl: 'https://www.ncei.noaa.gov/products/world-ocean-atlas',
    usesCoastline: true,
    sources: [
      cite(
        'NCEI: World Ocean Atlas (product hub)',
        'https://www.ncei.noaa.gov/products/world-ocean-atlas',
      ),
      cite(
        'NCEI: World Ocean Atlas 2023 access',
        'https://www.ncei.noaa.gov/access/world-ocean-atlas-2023/',
      ),
      cite(
        'WOA23 interactive selector',
        'https://www.ncei.noaa.gov/access/world-ocean-atlas-2023/bin/woa23.pl',
      ),
      cite(
        'WOA23 selector: oxygen parameter',
        'https://www.ncei.noaa.gov/access/world-ocean-atlas-2023/bin/woa23.pl?parameter=o',
      ),
      cite(
        'WOA23 documentation directory',
        'https://www.ncei.noaa.gov/data/oceans/woa/WOA23/DOCUMENTATION/',
      ),
      cite(
        'WOA23 Product Documentation (PDF)',
        'https://www.ncei.noaa.gov/data/oceans/woa/WOA23/DOCUMENTATION/WOA23_Product_Documentation.pdf',
      ),
      cite(
        'WOA23 Volume 3: Dissolved Oxygen (PDF)',
        'https://www.ncei.noaa.gov/data/oceans/woa/WOA23/DOCUMENTATION/WOA23_Oxygen.pdf',
      ),
      cite('WOA23 data tree', 'https://www.ncei.noaa.gov/data/oceans/woa/WOA23/'),
      cite(
        'IPCC SROCC: Summary for Policymakers (secondary)',
        'https://www.ipcc.ch/srocc/chapter/summary-for-policymakers/',
      ),
      cite(
        'IPCC SROCC: Chapter 5 Changing Ocean (secondary)',
        'https://www.ipcc.ch/srocc/chapter/chapter-5/',
      ),
      cite('IPCC SROCC hub (secondary)', 'https://www.ipcc.ch/srocc/'),
    ],
  },
  {
    slug: 'sea-ice-extent',
    preview: 'sea-ice-extent.jpg',
    detail: 'detail/sea-ice-extent.webp',
    sourceOrg: 'NSIDC Sea Ice Index G02135',
    sourceLabel: 'NSIDC G02135',
    sourceUrl: 'https://noaadata.apps.nsidc.org/NOAA/G02135/',
    usesCoastline: false,
    sources: [
      cite('NSIDC: Sea Ice Today', 'https://nsidc.org/sea-ice-today'),
      cite(
        'NSIDC: Sea Ice Index (daily / monthly viewer)',
        'https://nsidc.org/data/seaice_index',
      ),
      cite(
        'NSIDC: Sea Ice Index data & image archive',
        'https://nsidc.org/data/seaice_index/data-and-image-archive',
      ),
      cite('NSIDC: Sea Ice Today tools', 'https://nsidc.org/sea-ice-today/sea-ice-tools'),
      cite('NSIDC: Sea Ice Index G02135 v3', 'https://nsidc.org/data/g02135/versions/3'),
      cite(
        'NOAA/NSIDC: G02135 data FTP mirror',
        'https://noaadata.apps.nsidc.org/NOAA/G02135/',
      ),
      cite('NSIDC: Arctic Sea Ice News & Analysis', 'https://nsidc.org/arcticseaicenews/'),
      cite(
        'NSIDC: ChArctic interactive sea-ice graph',
        'https://nsidc.org/arcticseaicenews/charctic-interactive-sea-ice-graph/',
      ),
    ],
  },
  {
    slug: 'sea-level',
    preview: 'sea-level.jpg',
    detail: 'detail/sea-level.webp',
    sourceOrg: 'NOAA Laboratory for Satellite Altimetry',
    sourceLabel: 'NOAA LSA',
    sourceUrl: 'https://www.star.nesdis.noaa.gov/socd/lsa/SeaLevelRise/',
    usesCoastline: false,
    sources: [
      cite(
        'NOAA LSA: Sea Level Rise maps',
        'https://www.star.nesdis.noaa.gov/socd/lsa/SeaLevelRise/',
      ),
      cite('NASA Sea Level Change Portal: hub', 'https://sealevel.nasa.gov/'),
      cite(
        'NASA: Global Mean Sea Level (vital signs)',
        'https://sealevel.nasa.gov/vital-signs/global-mean-sea-level/',
      ),
      cite(
        'NASA: Sea Level 101 introduction',
        'https://sealevel.nasa.gov/sea-level-101/introduction/',
      ),
      cite('NASA: Assessment tools', 'https://sealevel.nasa.gov/tools'),
      cite(
        'NASA: IPCC AR6 Sea Level Projection Tool',
        'https://sealevel.nasa.gov/data_tools/17',
      ),
      cite('NASA: Sea Level Explorer', 'https://sealevel.nasa.gov/data_tools/22/'),
      cite(
        'Copernicus Marine: Ocean Climate Portal / Sea Level (secondary)',
        'https://marine.copernicus.eu/ocean-climate-portal/sea-level',
      ),
      cite(
        'Copernicus Marine: Ocean Monitoring Indicators',
        'https://marine.copernicus.eu/access-data/ocean-monitoring-indicators',
      ),
      cite(
        'Copernicus Marine: Global OMI sea-level anomalies product',
        'https://data.marine.copernicus.eu/product/GLOBAL_OMI_SL_area_averaged_anomalies/description',
      ),
      cite(
        'Copernicus Marine: Ocean Climate Portal hub',
        'https://marine.copernicus.eu/ocean-climate-portal',
      ),
      cite(
        'IPCC AR6 WG1 report (global mean, about 3.7 mm/yr, 2006-2018)',
        'https://www.ipcc.ch/report/ar6/wg1/',
      ),
    ],
  },
  {
    slug: 'marine-heatwaves',
    preview: 'marine-heatwaves.jpg',
    detail: 'detail/marine-heatwaves.webp',
    sourceOrg: 'NOAA Coral Reef Watch',
    sourceLabel: 'NOAA CRW',
    sourceUrl: 'https://coralreefwatch.noaa.gov/product/5km/',
    usesCoastline: true,
    sources: [
      cite(
        'NOAA Coral Reef Watch: 5 km sea-surface temperature products',
        'https://coralreefwatch.noaa.gov/product/5km/',
      ),
      cite(
        'NOAA Coral Reef Watch: Marine Heatwave product',
        'https://www.coralreefwatch.noaa.gov/product/marine_heatwave/',
      ),
      cite('NOAA PSL: Marine heatwaves hub', 'https://psl.noaa.gov/marine-heatwaves/'),
      cite(
        'NOAA PSL: Marine heatwaves overview',
        'https://psl.noaa.gov/marine-heatwaves/overview.html',
      ),
      cite(
        'marineheatwaves.org',
        'https://www.marineheatwaves.org/',
      ),
      cite(
        'marineheatwaves.org tracker',
        'https://www.marineheatwaves.org/tracker.html',
      ),
    ],
  },
  {
    slug: 'ocean-heat-content',
    preview: 'ocean-heat-content.jpg',
    detail: 'detail/ocean-heat-content.webp',
    sourceOrg: 'NOAA NCEI',
    sourceLabel: 'NOAA NCEI',
    sourceUrl: 'https://www.ncei.noaa.gov/products/ocean-heat-salt-sea-level',
    usesCoastline: false,
    sources: [
      cite(
        'NOAA NCEI: Ocean Heat Content, Salt Content, and Sea Level Anomalies',
        'https://www.ncei.noaa.gov/products/ocean-heat-salt-sea-level',
      ),
      cite('NASA: Ocean Warming, Earth Indicator', 'https://science.nasa.gov/earth/explore/earth-indicators/ocean-warming/'),
      cite(
        'Climate.gov: Ocean heat content explainer',
        'https://www.climate.gov/news-features/understanding-climate/climate-change-ocean-heat-content',
      ),
      cite(
        'Mercator Ocean: Ocean heat content',
        'https://www.mercator-ocean.eu/en/ocean-heat-content/',
      ),
      cite('IPCC SROCC hub (assessment framing)', 'https://www.ipcc.ch/srocc/'),
      cite('IPCC AR6 WG1 report', 'https://www.ipcc.ch/report/ar6/wg1/'),
    ],
  },
  {
    slug: 'coral-reefs',
    preview: 'coral-reefs.svg',
    sourceOrg: 'GCRMN / ICRI / NOAA Coral Reef Watch',
    sourceLabel: 'GCRMN',
    sourceUrl: 'https://gcrmn.net/2020-report/',
    usesCoastline: true,
    sources: [
      cite(
        'GCRMN: Status of Coral Reefs of the World: 2020 (report page)',
        'https://gcrmn.net/2020-report/',
      ),
      cite(
        'GCRMN: Status 2020 full PDF',
        'https://gcrmn.net/wp-content/uploads/2025/08/GCRMN_Status_of_Coral_Reefs_of_the_World_2020.pdf',
      ),
      cite('DOI: GCRMN Status 2020', 'https://doi.org/10.59387/WOTJ9184'),
      cite('GCRMN hub', 'https://gcrmn.net/'),
      cite('ICRI: GCRMN', 'https://www.icriforum.org/gcrmn/'),
      cite(
        'UNEP: Status of Coral Reefs of the World 2020',
        'https://www.unep.org/resources/status-coral-reefs-world-2020',
      ),
      cite(
        'NOAA Coral Reef Watch: 5 km product',
        'https://www.coralreefwatch.noaa.gov/product/5km/',
      ),
      cite(
        'NOAA Ocean Service: Coral bleaching facts',
        'https://oceanservice.noaa.gov/facts/coral_bleach.html',
      ),
      cite(
        'NOAA: Fourth global coral bleaching event (context)',
        'https://www.noaa.gov/news-release/noaa-confirms-4th-global-coral-bleaching-event',
      ),
    ],
  },
  {
    slug: 'marine-fisheries',
    preview: 'marine-fisheries.svg',
    sourceOrg: 'FAO',
    sourceLabel: 'FAO SOFIA',
    sourceUrl: 'https://www.fao.org/publications/sofia/en',
    usesCoastline: false,
    sources: [
      cite('FAO: SOFIA publications hub', 'https://www.fao.org/publications/sofia/en'),
      cite('FAO: Fishery SOFIA entry', 'https://www.fao.org/fishery/en/sofia'),
      cite(
        'FAO: State of fisheries and aquaculture hub',
        'https://www.fao.org/state-of-fisheries-aquaculture',
      ),
      cite('FAO Fishery hub', 'https://www.fao.org/fishery/en'),
      cite(
        'FAO FishStat data',
        'https://www.fao.org/fishery/en/fishstat/data',
      ),
    ],
  },
  {
    slug: 'marine-protected-areas',
    preview: 'marine-protected-areas-preview.webp',
    plate: '16x9',
    sourceOrg: 'UNEP-WCMC / Protected Planet',
    sourceLabel: 'Protected Planet',
    sourceUrl: 'https://www.protectedplanet.net/en/thematic-areas/marine-protected-areas',
    usesCoastline: false,
    sources: [
      cite(
        'Protected Planet: Marine Protected and Conserved Areas',
        'https://www.protectedplanet.net/en/thematic-areas/marine-protected-areas',
      ),
      cite(
        'Protected Planet: global protected area and OECM statistics (updated December 2026)',
        'https://www.protectedplanet.net/en',
      ),
      cite(
        'Protected Planet: Calculating protected area and OECM coverage',
        'https://www.protectedplanet.net/en/resources/calculating-protected-area-coverage',
      ),
      cite(
        'UNEP-WCMC and IUCN: Protected Planet Report 2024 (digital report)',
        'https://digitalreport.protectedplanet.net/',
      ),
      cite(
        'UNEP: World must act faster to protect 30% of the planet by 2030 (press release)',
        'https://www.unep.org/en/news-and-stories/press-release/world-must-act-faster-protect-30-planet-2030',
      ),
      cite(
        'Convention on Biological Diversity: Kunming-Montreal Global Biodiversity Framework, Target 3',
        'https://www.cbd.int/gbf/targets/3',
      ),
      cite(
        'United Nations: BBNJ Agreement (Agreement on Marine Biological Diversity of Areas beyond National Jurisdiction)',
        'https://www.un.org/bbnjagreement/en',
      ),
    ],
  },
  {
    slug: 'ocean-plastic',
    preview: 'plastic-five-gyres-2014.png',
    plate: '16x9',
    sourceOrg: 'PLOS ONE / Nature / Science / OECD / UNEP',
    sourceLabel: 'Eriksen et al. 2023',
    sourceUrl: 'https://doi.org/10.1371/journal.pone.0281596',
    usesCoastline: false,
    sources: [
      cite(
        'Eriksen et al., PLOS ONE (2023): A growing plastic smog, now estimated to be over 170 trillion plastic particles afloat in the world’s oceans. Urgent solutions required',
        'https://doi.org/10.1371/journal.pone.0281596',
      ),
      cite(
        'Eriksen et al., PLOS ONE (2014): Plastic Pollution in the World’s Oceans: More than 5 Trillion Plastic Pieces Weighing over 250,000 Tons Afloat at Sea',
        'https://doi.org/10.1371/journal.pone.0111913',
      ),
      cite(
        'Cottom, Cook and Velis, Nature (2024): A local-to-global emissions inventory of macroplastic pollution',
        'https://www.nature.com/articles/s41586-024-07758-6',
      ),
      cite(
        'Meijer et al., Science Advances (2021): More than 1000 rivers account for 80% of global riverine plastic emissions into the ocean',
        'https://www.science.org/doi/10.1126/sciadv.aaz5803',
      ),
      cite(
        'Qin et al., Science (2026): Hydroclimatic-driven pulse enrichment amplifies riverine microplastic export in developing countries',
        'https://www.science.org/doi/10.1126/science.aeb4487',
      ),
      cite(
        'OECD (2022): Plastic pollution is growing relentlessly as waste management and recycling fall short (press release on the Global Plastics Outlook)',
        'https://www.oecd.org/en/about/news/press-releases/2022/02/plastic-pollution-is-growing-relentlessly-as-waste-management-and-recycling-fall-short.html',
      ),
      cite(
        'ten Hietbrink et al., Nature (2025): Nanoplastic concentrations across the North Atlantic',
        'https://www.nature.com/articles/s41586-025-09218-1',
      ),
      cite(
        'Zhu, Law and Hoffman, Environmental Research Letters (2026): Comparison of inventories of plastic in different global marine reservoirs',
        'https://doi.org/10.1088/1748-9326/ae74e5',
      ),
      cite(
        'Cózar et al., Nature Communications (2024): Proof of concept for a new sensor to monitor marine litter from space',
        'https://www.nature.com/articles/s41467-024-48674-7',
      ),
      cite(
        'Uehara, Cordier and Lebreton, Communications Earth & Environment (2026): Halting marine plastic inputs by 2050 is necessary but not sufficient to avoid microplastic accumulation',
        'https://www.nature.com/articles/s43247-026-04054-1',
      ),
      cite(
        'UNEP (15 August 2025): Talks on global plastic pollution treaty adjourn without consensus',
        'https://www.unep.org/en/news-and-stories/press-release/talks-global-plastic-pollution-treaty-adjourn-without-consensus',
      ),
      cite(
        'UNEP: Third Part of the Fifth Session of the Intergovernmental Negotiating Committee on plastic pollution (7 February 2026)',
        'https://www.unep.org/en/inc-plastic-pollution/sessions/third-part-fifth-session',
      ),
      cite(
        'UNEP: Fourth Part of the Fifth Session of the Intergovernmental Negotiating Committee on plastic pollution (14 to 23 March 2027)',
        'https://www.unep.org/en/inc-plastic-pollution/sessions/fourth-part-fifth-session',
      ),
    ],
  },
  {
    slug: 'phytoplankton',
    preview: 'phytoplankton-pace-2025.webp',
    sourceOrg: 'NASA PACE / Science / Nature / NOAA',
    sourceLabel: 'NASA SVS, PACE OCI chlorophyll',
    sourceUrl: 'https://svs.gsfc.nasa.gov/31345/',
    usesCoastline: false,
    sources: [
      cite(
        'NASA Scientific Visualization Studio: One Year of PACE OCI Chlorophyll (released 11 June 2025)',
        'https://svs.gsfc.nasa.gov/31345/',
      ),
      cite(
        'Field et al., Science (1998): Primary Production of the Biosphere: Integrating Terrestrial and Oceanic Components',
        'https://doi.org/10.1126/science.281.5374.237',
      ),
      cite(
        'NOAA National Ocean Service: How much oxygen comes from the ocean?',
        'https://oceanservice.noaa.gov/facts/ocean-oxygen.html',
      ),
      cite(
        'Cael et al., Nature (2023): Global climate-change trends detected in indicators of ocean ecology',
        'https://doi.org/10.1038/s41586-023-06321-z',
      ),
      cite(
        'Zhao et al., Science (2025): Greener green and bluer blue: Ocean poleward greening over the past two decades',
        'https://doi.org/10.1126/science.adr9715',
      ),
      cite(
        'Kudela, Science (2025): Poleward greening of the global oceans (Perspective)',
        'https://doi.org/10.1126/science.ady6102',
      ),
      cite(
        'Duke University via EurekAlert! (19 June 2025): Ocean ‘greening’ at poles could spell changes for fisheries',
        'https://www.eurekalert.org/news-releases/1087565',
      ),
      cite(
        'Hong et al., Science Advances (2025): Declining ocean greenness and phytoplankton blooms in low to mid-latitudes under a warming climate',
        'https://doi.org/10.1126/sciadv.adx4857',
      ),
      cite(
        'Cael et al., Geophysical Research Letters (2026): Surface Ocean Chlorophyll: Do the Green Get Greener and the Blue Bluer?',
        'https://doi.org/10.1029/2025GL120527',
      ),
    ],
  },
  {
    slug: 'el-nino',
    preview: 'el-nino-sst-anomaly-2026-11.webp',
    sourceOrg: 'NOAA / WMO / Nature Climate Change',
    sourceLabel: 'NOAA NCEI OISST v2.1, November 2026',
    sourceUrl: 'https://www.ncei.noaa.gov/products/optimum-interpolation-sst',
    usesCoastline: false,
    sources: [
      cite(
        'NOAA Climate Prediction Center: ENSO Diagnostic Discussion, 10 December 2026',
        'https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_disc_dec2026/ensodisc.shtml',
      ),
      cite(
        'NOAA Climate Prediction Center: Oceanic Niño Index (ONI), data from 1950',
        'https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt',
      ),
      cite(
        'NOAA Climate Prediction Center: CPC adopts Relative Oceanic Niño Index (RONI) for reliable, responsive monitoring and tracking of ENSO (February 2026)',
        'https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/announcement.php',
      ),
      cite(
        'NOAA Pacific Marine Environmental Laboratory: What is El Niño?',
        'https://www.pmel.noaa.gov/elnino/what-is-el-nino',
      ),
      cite(
        'NOAA National Centers for Environmental Information: Optimum Interpolation Sea Surface Temperature (OISST) v2.1',
        'https://www.ncei.noaa.gov/products/optimum-interpolation-sst',
      ),
      cite(
        'World Meteorological Organization (10 January 2025): WMO confirms 2024 as warmest year on record at about 1.55°C above pre-industrial level',
        'https://wmo.int/media/press-release/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level',
      ),
      cite(
        'Cai et al., Nature Climate Change (2014): Increasing frequency of extreme El Niño events due to greenhouse warming',
        'https://doi.org/10.1038/nclimate2100',
      ),
    ],
  },
  {
    slug: 'ocean-currents',
    preview: "ocean-currents-ecco2.webp",
    sourceOrg: "NASA / NOC RAPID / IPCC / NOAA",
    sourceLabel: "NASA SVS Perpetual Ocean 2 (ECCO-2, 2021-2023)",
    sourceUrl: "https://svs.gsfc.nasa.gov/5505/",
    usesCoastline: false,
    sources: [
      cite(
        "NASA Scientific Visualization Studio (2024): Perpetual Ocean 2: Equirectangular (SVS 5505)",
        "https://svs.gsfc.nasa.gov/5505/",
      ),
      cite(
        "NASA/JPL and MIT: Estimating the Circulation and Climate of the Ocean (ECCO)",
        "https://ecco-group.org/",
      ),
      cite(
        "National Oceanography Centre (20 October 2026): Latest AMOC data continues to show a weakening trend",
        "https://www.noc.ac.uk/news/latest-amoc-data-continues-show-weakening-trend",
      ),
      cite(
        "RAPID 26°N array: Atlantic Meridional Overturning Circulation observations",
        "https://rapid.ac.uk/rapid-26degn-array",
      ),
      cite(
        "IPCC Sixth Assessment Report, Working Group I, Chapter 9: Ocean, Cryosphere and Sea Level Change",
        "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9",
      ),
      cite(
        "Lozier et al., Science (2019): A sea change in our view of overturning in the subpolar North Atlantic (NERC Open Research Archive)",
        "https://nora.nerc.ac.uk/id/eprint/522282/",
      ),
      cite(
        "NOAA National Ocean Service: What is the Atlantic Meridional Overturning Circulation (AMOC)?",
        "https://oceanservice.noaa.gov/facts/amoc.html",
      ),
    ],
  },
  {
    slug: 'sea-surface-salinity',
    preview: "sea-surface-salinity-nasa.webp",
    sourceOrg: "NASA SVS / SMAP / NOAA / Argo / IPCC",
    sourceLabel: "NASA SVS A Decade of Sea Surface Salinity (2011 to 2021)",
    sourceUrl: "https://svs.gsfc.nasa.gov/5017/",
    usesCoastline: false,
    sources: [
      cite(
        "NASA Scientific Visualization Studio (2022): A Decade of Sea Surface Salinity (SVS 5017)",
        "https://svs.gsfc.nasa.gov/5017/",
      ),
      cite(
        "NASA Salinity: Salinity Explained",
        "https://salinity.oceansciences.org/science-salinity.htm",
      ),
      cite(
        "NASA Salinity: RSS SMAP Sea Surface Salinity V6",
        "https://salinity.oceansciences.org/data-smap-v6.htm",
      ),
      cite(
        "NOAA National Ocean Service: Why is the ocean salty?",
        "https://oceanservice.noaa.gov/facts/whysalty.html",
      ),
      cite(
        "Argo International Program: About Argo",
        "https://argo.ucsd.edu/about/",
      ),
      cite(
        "Durack, Wijffels and Matear, Science (2012): Ocean Salinities Reveal Strong Global Water Cycle Intensification During 1950 to 2000",
        "https://www.science.org/doi/10.1126/science.1212222",
      ),
      cite(
        "IPCC Sixth Assessment Report, Working Group I, Chapter 9: Ocean, Cryosphere and Sea Level Change",
        "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9",
      ),
    ],
  },
  {
    slug: 'seafloor-topography',
    preview: "seafloor-topography-nasa.webp",
    sourceOrg: "NASA Earth Observatory / GEBCO / NOAA NCEI / IHO",
    sourceLabel: "NASA Blue Marble Topography and Bathymetry / GEBCO Seabed 2030",
    sourceUrl: "https://visibleearth.nasa.gov/images/73801/september-blue-marble-next-generation-w-topography-and-bathymetry",
    usesCoastline: false,
    sources: [
      cite(
        "NASA Earth Observatory / Visible Earth: Blue Marble Next Generation Topography and Bathymetry",
        "https://visibleearth.nasa.gov/images/73801/september-blue-marble-next-generation-w-topography-and-bathymetry",
      ),
      cite(
        "International Hydrographic Organization (2026): Global seabed mapping reaches 28.7% (Seabed 2030)",
        "https://iho.int/en/global-seabed-mapping-reaches-new-milestone-as-five-million-square-kilometres-added-in-a-year",
      ),
      cite(
        "GEBCO: General Bathymetric Chart of the Oceans mapping projects",
        "https://www.gebco.net/about/committees-and-groups/scrum/mapping-projects",
      ),
      cite(
        "NOAA National Centers for Environmental Information: ETOPO 2022 Global Relief Model",
        "https://www.ncei.noaa.gov/products/etopo-global-relief-model",
      ),
      cite(
        "NOAA National Ocean Service: What is bathymetry?",
        "https://oceanservice.noaa.gov/facts/bathymetry.html",
      ),
      cite(
        "NOAA National Ocean Service: How deep is the ocean?",
        "https://oceanservice.noaa.gov/facts/oceandepth.html",
      ),
      cite(
        "NASA Scientific Visualization Studio (2025): SWOT Vertical Gravity Gradient (SVS 5519)",
        "https://svs.gsfc.nasa.gov/5519/",
      ),
      cite(
        "Yu, Sandwell et al., Science (2024): Abyssal marine tectonics from the SWOT mission",
        "https://www.science.org/doi/10.1126/science.ads4472",
      ),
    ],
  },
  {
    slug: 'ocean-tides',
    preview: "ocean-tides-nasa.webp",
    sourceOrg: "NASA SVS / NOAA / Nature / Ocean Science",
    sourceLabel: "NASA SVS Barotropic Global Ocean Tides (SVS 4821)",
    sourceUrl: "https://svs.gsfc.nasa.gov/4821/",
    usesCoastline: false,
    sources: [
      cite(
        "NASA Scientific Visualization Studio (2020): Barotropic Global Ocean Tides (SVS 4821)",
        "https://svs.gsfc.nasa.gov/4821/",
      ),
      cite(
        "NASA Earth Observatory (2000): Dissipation of Tidal Energy",
        "https://science.nasa.gov/earth/earth-observatory/dissipation-of-tidal-energy-654/",
      ),
      cite(
        "Egbert and Ray, Nature (2000): Significant dissipation of tidal energy in the deep ocean inferred from satellite altimeter data",
        "https://www.nature.com/articles/35015531",
      ),
      cite(
        "Lyard et al., Ocean Science (2021): FES2014 global ocean tide atlas: design and performance",
        "https://os.copernicus.org/articles/17/615/2021/",
      ),
      cite(
        "NOAA National Ocean Service: What Causes Tides?",
        "https://oceanservice.noaa.gov/education/tutorial_tides/tides02_cause.html",
      ),
      cite(
        "NOAA National Ocean Service: Tidal Currents",
        "https://oceanservice.noaa.gov/education/tutorial_currents/02tidal2.html",
      ),
      cite(
        "NOAA National Ocean Service: Where is the highest tide?",
        "https://oceanservice.noaa.gov/facts/highesttide.html",
      ),
    ],
  },
  {
    slug: 'coastal-upwelling',
    preview: "coastal-upwelling-nasa.webp",
    sourceOrg: "NASA Earth Observatory / Nature Communications / NOAA",
    sourceLabel: "NASA Earth Observatory, California Coastal Current (Suomi NPP VIIRS, 2016)",
    sourceUrl: "https://science.nasa.gov/earth/earth-observatory/california-coastal-current-87575/",
    usesCoastline: false,
    sources: [
      cite(
        "NASA Earth Observatory (2016): California Coastal Current",
        "https://science.nasa.gov/earth/earth-observatory/california-coastal-current-87575/",
      ),
      cite(
        "Du et al., Nature Communications (2024): Future changes in coastal upwelling and biological production in eastern boundary upwelling systems",
        "https://www.nature.com/articles/s41467-024-50570-z",
      ),
      cite(
        "NOAA National Ocean Service: What is upwelling?",
        "https://oceanservice.noaa.gov/facts/upwelling.html",
      ),
      cite(
        "NOAA National Ocean Service: Currents Tutorial, Upwelling",
        "https://oceanservice.noaa.gov/education/tutorial_currents/03coastal4.html",
      ),
      cite(
        "NASA Earth Observatory (2014): Plankton and Sulfur in the Benguela Current",
        "https://science.nasa.gov/earth/earth-observatory/plankton-and-sulfur-in-the-benguela-current-83571/",
      ),
      cite(
        "NASA Earth Observatory (2004): Bright Waters off Peru",
        "https://science.nasa.gov/earth/earth-observatory/bright-waters-off-peru-4268/",
      ),
    ],
  },
  {
    slug: 'ocean-eddies',
    preview: "ocean-eddies-nasa.webp",
    sourceOrg: "NASA Scientific Visualization Studio / NOAA",
    sourceLabel: "NASA Scientific Visualization Studio, SOS, Sea Surface Height Anomaly (SVS 5504, 2025)",
    sourceUrl: "https://svs.gsfc.nasa.gov/5504/",
    usesCoastline: false,
    sources: [
      cite(
        "NASA Scientific Visualization Studio (2025): SOS, Sea Surface Height Anomaly (SVS 5504)",
        "https://svs.gsfc.nasa.gov/5504/",
      ),
      cite(
        "NOAA National Ocean Service: What is an eddy?",
        "https://oceanservice.noaa.gov/facts/eddy.html",
      ),
      cite(
        "NOAA Geophysical Fluid Dynamics Laboratory: Ocean Mesoscale Eddies",
        "https://www.gfdl.noaa.gov/ocean-mesoscale-eddies/",
      ),
    ],
  },
  ...oceanBlueMeta,
];

export const oceanAtlasPreviewSrc = (file: string) => `/images/oceans/${file}`;

export function isOceanAtlas(value: string | undefined): value is OceanAtlasSlug {
  return !!value && (oceanAtlasSlugs as readonly string[]).includes(value);
}

export function oceanAtlasPath(slug: OceanAtlasSlug): string {
  return `/oceans/${slug}`;
}
