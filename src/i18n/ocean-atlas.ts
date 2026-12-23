import {
  oceanAtlasLandCredit,
  oceanAtlasMeta,
  type OceanAtlasMeta,
  type OceanAtlasSlug,
} from '../data/ocean-atlas';
import type { PrimarySource } from '../data/sources';
import type { Locale } from './config';
import { oceanBlueCopy, oceanBlueLede } from './ocean-blue';

export type OceanAtlasCopy = {
  title: string;
  meta: string;
  blurb: string;
  what?: string;
  why?: string;
  /** Reader heading for `why`. Falls back to the shared atlas label. */
  whyHeading?: string;
  howToRead?: string;
  limits?: string;
  caption?: string;
  credit?: string;
  /** Localized numbered sources. Overrides the English list on the meta. */
  sources?: PrimarySource[];
  detailShort?: string;
};

export type OceanAtlasEntry = OceanAtlasMeta & OceanAtlasCopy;

/** English section headings from the pack. Other locales use detail short only. */
export const oceanAtlasSectionLabels = {
  what: 'What it is',
  why: 'Why it is on this shelf',
  how: 'How to read it',
} as const;

/** Oceans hub lede above the atlas grid, in all four languages. */
export const oceanAtlasHubLede: Record<Locale, string> = oceanBlueLede;

/** Coastline line on schematic ocean maps. English stays the shared data string. */
export const oceanAtlasLandCreditByLocale: Record<Locale, string> = {
  en: oceanAtlasLandCredit,
  ru: 'Береговая линия: Natural Earth, суша в масштабе 1:110 000 000, общественное достояние.',
  pl: 'Linia brzegowa: Natural Earth, ląd w skali 1:110 000 000, domena publiczna.',
  lv: 'Krasta līnija: Natural Earth, sauszeme mērogā 1:110 000 000, publiskais domēns.',
};

const en: Record<OceanAtlasSlug, OceanAtlasCopy> = {
  'ocean-acidification': {
    title: 'Ocean acidification',
    meta: 'OceanSODA-ETHZ · surface pH change · 1985-1989 to 2020-2024',
    blurb:
      'How much surface-ocean pH changed from the late 1980s to the early 2020s. A carbonate-chemistry trend, not temperature and not a pollution map.',
    what: 'The map is the change in OceanSODA-ETHZ v2025 surface pH on the total scale, from the 1985-1989 mean to the 2020-2024 mean, published through NOAA NCEI OCADS. A negative number is acidification. The longer figure used on this site, about 0.1 pH units of open-ocean decline since about 1750, still comes from IPCC AR6 and the NOAA PMEL Carbon Program. The NOAA Ocean Acidification Program describes the observing network behind that longer record.',
    why: 'Currents, salinity, surface temperature, and pollution answer other questions. This card is the recent change in surface pH. It is not a sea-surface temperature map and not a map of plastic, oil, or coastal hypoxia.',
    howToRead:
      'The colour is the change in pH, not the pH itself. The open ocean is still alkaline; the shift matters for calcifying organisms and for carbonate minerals. Coastal water can add local nutrient and upwelling signals on top of the global uptake of carbon dioxide. NOAA’s Ocean Acidification Program and the PMEL Carbon Program explain the observations behind the long-term figure.',
  },
  'dissolved-oxygen': {
    title: 'Dissolved oxygen',
    meta: 'NOAA WOA23 · minimum dissolved oxygen · 100-1000 m',
    blurb:
      'The lowest dissolved oxygen between 100 and 1000 metres in the World Ocean Atlas 2023 climatology. Open-ocean oxygen, not the coastal dead-zone pins on Pollution.',
    what: 'The map is the minimum of the World Ocean Atlas 2023 dissolved-oxygen field between 100 m and 1000 m, in micromoles per kilogram. WOA23, from NOAA NCEI, is an objectively analysed climatology for 1965-2022. IPCC SROCC reports that open-ocean oxygen in the upper 1000 m fell about 0.5-3.3% over 1970-2010, and that oxygen-minimum zones expanded about 3-8%.',
    why: 'Pollution’s “Dead zones” figure is a coastal hypoxia compilation (after Diaz / Breitburg context). Chlorophyll stays on Pollution as a biomass proxy. This card answers a different question: where is the open-ocean oxygen field low, and what does the WOA climatology show?',
    howToRead:
      'Darker colour is a lower minimum in that depth range. The field is a long-term mean, not a single cruise and not a forecast. Oxygen-minimum zones are mid-depth layers in the open ocean. Coastal dead zones, often driven by nutrients, sit on the Pollution page. The WOA23 oxygen documentation describes the climatology. IPCC SROCC is the assessment of the multi-decadal decline.',
  },
  'sea-ice-extent': {
    title: 'Sea ice extent',
    meta: 'NSIDC G02135 · concentration · Arctic March 2026 · Antarctic September 2025',
    blurb:
      'Sea-ice concentration for a recent Arctic March and Antarctic September, side by side. Frozen ocean cover, not surface temperature and not land ice.',
    what: 'The map is monthly sea-ice concentration from the NSIDC Sea Ice Index, dataset G02135 version 4. The left panel is the Arctic in March 2026. The right panel is the Antarctic in September 2025. The number is percent concentration. Sea Ice Today remains the public discussion of extent, which is the ocean area with at least 15 percent ice, set against a 1981-2010 median.',
    why: 'Surface temperature is a different measurement. Sea ice is frozen seawater. It reflects sunlight and follows its own calendar: the Arctic is near its maximum in March and its minimum in September, and the Antarctic is roughly the other way around. It is not glacier or ice-sheet mass on land.',
    howToRead:
      'Lighter colour is higher concentration. Dark blue is open water or very little ice. Land is the NSIDC mask. Extent, the area above 15 percent, is a separate summary in the Sea Ice Index time series. Read the Arctic and Antarctic panels as two seasons, not as one global average.',
  },
  'sea-level': {
    title: 'Sea level',
    meta: 'NOAA LSA · regional trend · millimetres per year',
    blurb:
      'Where the ocean surface is rising faster or more slowly, in millimetres per year. The global average cited on this site comes from the NASA Sea Level Change Portal.',
    what: 'The map is the NOAA Laboratory for Satellite Altimetry regional sea-level trend for 1992.96-2025.10, from the TOPEX, Jason, and Sentinel-6 reference series. The colour is millimetres per year. The global mean used on this site, about 3.7 millimetres per year in 2006-2018, is the IPCC AR6 figure. The NASA Sea Level Change Portal publishes that global mean as a time series, with the Sea Level Explorer and the AR6 projection tool.',
    why: 'One global number hides the places where the surface is rising faster or falling. Sea level is separate from surface temperature, salinity, and pollution.',
    howToRead:
      'Red is a faster rise. Blue is a slower rise or a fall. Currents, winds, and the vertical motion of the land make regional rates differ from the global mean. The NASA time series is the global average. This map is the regional rate over the altimeter record, not a single tide-gauge day and not a map of a future coastline.',
  },
  'marine-heatwaves': {
    title: 'Marine heatwaves',
    meta: 'NOAA CRW · 5 km sea-surface temperature anomaly',
    blurb:
      'Where the sea surface was warmer or cooler than usual on 25 September 2026. A temperature anomaly from NOAA Coral Reef Watch, not a classified heatwave category.',
    what: 'The map is the NOAA Coral Reef Watch daily 5 km sea-surface temperature anomaly for 25 September 2026, in degrees Celsius. A marine heatwave is a longer event: a region that stays much warmer than its seasonal norm. Coral Reef Watch also publishes heat-stress products, and the NOAA Physical Sciences Laboratory explains category definitions. Those category maps are not this plate. marineheatwaves.org keeps a separate tracker.',
    whyHeading: 'Why it matters',
    why: 'Average sea-surface temperature describes the usual state of the ocean. This map shows where that day was unusually warm or cool. Sustained warmth is what stresses coral reefs. A single anomaly day is the field those heatwave definitions start from.',
    howToRead:
      'The colour is degrees Celsius above or below the usual temperature for that place. It is one day, not a count of heatwave days. It is also different from ocean heat content, which measures heat stored through the depth of the water. The Physical Sciences Laboratory and marineheatwaves.org pages define the event.',
  },
  'ocean-heat-content': {
    title: 'Ocean heat content',
    meta: 'NOAA NCEI · 0-700 m anomaly · 2025',
    blurb:
      'Heat stored in the upper 700 metres in 2025, as an anomaly in each 1° cell, from NOAA NCEI.',
    what: 'The map is the NOAA NCEI yearly ocean heat content anomaly for 0-700 m in 2025. The number is 10¹⁸ joules in each 1° cell, calculated from temperature profiles. NCEI also publishes a 0-2000 m series. NASA and Climate.gov explain the global total over time. Mercator Ocean offers a European view of the same idea.',
    whyHeading: 'Why it matters',
    why: 'About 90 percent of the excess heat in the climate system is stored in the ocean (IPCC AR6). Sea-surface temperature describes only the top. This map shows where the upper 700 metres held more or less heat than the long-term reference in 2025.',
    howToRead:
      'The colour is the 2025 anomaly in the upper 700 metres. It is not sea-surface temperature and not the 0-2000 m layer. Deeper layers have been measured well for a shorter time, with the strongest coverage since the Argo float era. NASA and Climate.gov show the global total as a time series.',
  },
  'coral-reefs': {
    title: 'Coral reefs',
    meta: 'GCRMN 2020 · NOAA Coral Reef Watch · hard-coral status',
    blurb:
      'Where hard coral cover stands today and how heat stress bleaches reefs, based on global monitoring and satellite observations.',
    what: 'The Global Coral Reef Monitoring Network (GCRMN) report Status of Coral Reefs of the World: 2020 is the main quantitative global report on reef status. About 14 percent of the world’s hard coral was lost from coral reefs between 2009 and 2018 (GCRMN Status of Coral Reefs of the World: 2020). The report is available from GCRMN, the International Coral Reef Initiative (ICRI), and UNEP. For heat stress and bleaching, NOAA’s Coral Reef Watch provides 5 km satellite products, and NOAA’s Ocean Service explains how bleaching works.',
    whyHeading: 'Why it matters',
    why: 'The GCRMN report shows how reefs are doing worldwide, based on measurements. Coral restoration is a management practice; the status report tracks the condition of the reefs themselves.',
    howToRead:
      'GCRMN combines in-water surveys of hard-coral and algae cover across reef regions. Coral Reef Watch uses satellites to track heat stress, which can come before bleaching. Long-term status trends and near-real-time heat stress are related but different, so it helps to look at both. Announcements of global bleaching events, such as NOAA’s, add useful context, while the GCRMN data remain the reference for reef status.',
  },
  'marine-fisheries': {
    title: 'Marine fisheries',
    meta: 'FAO SOFIA · marine stock status · capture fisheries',
    blurb:
      'How assessed marine fish stocks are doing worldwide, according to FAO’s global stock-status figures.',
    what: 'FAO’s State of World Fisheries and Aquaculture (SOFIA) is the flagship global assessment of fisheries and aquaculture. 35.5 percent of assessed marine fishery stocks were classified as overfished (FAO Review of the State of World Marine Fishery Resources 2025; status year 2021). The reports are published on FAO’s website and in its Open Knowledge repository. FAO’s FishStat database adds detailed catch statistics.',
    whyHeading: 'Why it matters',
    why: 'The overfished share is a simple global measure of how fish stocks are doing. Selective fishing gear, marine protected areas, and similar measures are ways to respond; FAO’s figures track the state of the stocks themselves.',
    howToRead:
      'FAO’s stock-status shares cover assessed marine stocks only. SOFIA defines the categories and the year each figure refers to, so check the current report for the latest figures. Catch statistics from FishStat are useful context, but they measure something different from the overfished share.',
  },
  'marine-protected-areas': {
    "title": "Marine protected areas",
    "meta": "Share of the ocean protected, December 2026 update",
    "blurb": "How much of the global ocean lies inside marine protected areas and other area-based conservation measures. The December 2026 update of Protected Planet puts the total at 10.01 percent of the ocean, against a target of 30 percent by 2030.",
    "what": "Protected Planet is the global source of statistics on protected areas and other effective area-based conservation measures, and it is updated monthly with submissions from governments, non-governmental organisations, landowners and communities. The coverage figures are calculated from the World Database on Protected and Conserved Areas by the United Nations Environment Programme World Conservation Monitoring Centre. In its December 2026 update, Protected Planet lists 17,439 marine protected areas, which cover 9.73 percent of the ocean, and 268 marine areas under other effective area-based conservation measures, which cover a further 0.28 percent. Together they cover 10.01 percent of the ocean, an area of 36,332,684 km².",
    "why": "In December 2022 the Parties to the Convention on Biological Diversity agreed Target 3 of the Kunming-Montreal Global Biodiversity Framework: by 2030, at least 30 percent of coastal and marine areas are to be effectively conserved and managed through protected areas and other effective area-based conservation measures. For the marine realm the earlier target was 10 percent. The Protected Planet Report 2024, by the United Nations Environment Programme World Conservation Monitoring Centre and the International Union for Conservation of Nature, found 8.44 percent of marine and coastal areas covered and calculated that a further 21.56 percent, or 78.26 million km², would be needed to reach 30 percent. It also names 31 countries and territories with more than 30 percent coverage at sea. The United Nations Environment Programme says that protected and conserved areas play a critical role in halting and reversing biodiversity loss.",
    "howToRead": "The photograph illustrates a marine habitat and carries no data, so the numbers are in the text. Each percentage is a share of the area of the ocean. Protected Planet counts protected areas and other effective area-based conservation measures separately, and it removes overlaps so that an area under several designations is counted once. The ocean is reported in two parts. National waters reach the edge of the exclusive economic zone, 200 nautical miles from the baseline of the coast, and make up 39 percent of the ocean; 22.85 percent of them lie inside protected areas or other effective area-based conservation measures. Areas beyond national jurisdiction, meaning the high seas and the seabed beyond national waters, make up 61 percent of the ocean, and 1.45 percent of them are covered. The United Nations agreement on marine biodiversity beyond national jurisdiction entered into force on 17 January 2026, and it lets its parties propose marine protected areas there.",
    "limits": "Coverage measures area and says little about what happens inside it. Protected Planet states that these areas benefit biodiversity only if they are well governed and managed. Using a method called the MPA Guide, the Protected Planet Report 2024 found that 5.7 percent of the ocean lies in marine protected areas that are implemented or actively managed, and 2.8 percent in fully or highly protected areas, where no extractive activities or only light ones with a low total impact are allowed. Management effectiveness had been assessed for 1.26 percent of the marine realm. The figures also depend on method. Protected Planet leaves out proposed areas, draws a buffer around areas reported only as points, and calculates against one global base map, so its results can differ slightly from national statistics. Coverage changes from month to month, and the report notes that it rises both with new designations and with the recognition of conservation measures that already existed. The 2024 figure of 8.44 percent and the December 2026 figure of 10.01 percent come from different publications and dates, so they are two separate readings.",
    "caption": "Reef fish at a depth of 90 metres off Kure Atoll, within Papahānaumokuākea Marine National Monument in the Northwestern Hawaiian Islands, 17 September 2015. Frame from a video.",
    "credit": "Photo: Richard L. Pyle, frame from a video taken on 17 September 2015, via Wikimedia Commons (https://commons.wikimedia.org/wiki/File:100%25_reef-fish_Endemism_at_90_m_off_Kure_Atoll.jpg). Licence: public domain, Creative Commons Zero 1.0 Universal (https://creativecommons.org/publicdomain/zero/1.0/). The image was scaled to 1200 by 675 pixels.",
    "sources": [
      {
        "label": "Protected Planet: Marine Protected and Conserved Areas",
        "url": "https://www.protectedplanet.net/en/thematic-areas/marine-protected-areas"
      },
      {
        "label": "Protected Planet: global protected area and OECM statistics (updated December 2026)",
        "url": "https://www.protectedplanet.net/en"
      },
      {
        "label": "Protected Planet: Calculating protected area and OECM coverage",
        "url": "https://www.protectedplanet.net/en/resources/calculating-protected-area-coverage"
      },
      {
        "label": "UNEP-WCMC and IUCN: Protected Planet Report 2024 (digital report)",
        "url": "https://digitalreport.protectedplanet.net/"
      },
      {
        "label": "UNEP: World must act faster to protect 30% of the planet by 2030 (press release)",
        "url": "https://www.unep.org/en/news-and-stories/press-release/world-must-act-faster-protect-30-planet-2030"
      },
      {
        "label": "Convention on Biological Diversity: Kunming-Montreal Global Biodiversity Framework, Target 3",
        "url": "https://www.cbd.int/gbf/targets/3"
      },
      {
        "label": "United Nations: BBNJ Agreement (Agreement on Marine Biological Diversity of Areas beyond National Jurisdiction)",
        "url": "https://www.un.org/bbnjagreement/en"
      }
    ]
  },
  'ocean-plastic': {
    "title": "Plastic in the ocean",
    "meta": "Studies and estimates from 2021 to 2026",
    "blurb": "How much plastic is in the ocean and where it comes from. A 2023 study puts the plastic afloat at the surface in 2019 at 171 trillion particles weighing 2.3 million tonnes, and a 2024 inventory counts 52.1 million tonnes of plastic waste emitted into the environment in 2020.",
    "what": "Several separate measurements describe plastic in the ocean, and each counts something different. Eriksen and colleagues (PLOS ONE, 2023) turned surface net tows and visual surveys into a time series and estimated that about 171 trillion plastic particles, weighing 2.3 million tonnes, were afloat in the world’s oceans in 2019, mostly as microplastics. Cottom, Cook and Velis (Nature, 2024) built an inventory of land-based sources and estimated that 52.1 million tonnes of plastic waste were emitted into the environment in 2020, of which 57 percent was burned in the open. The Organisation for Economic Co-operation and Development estimated that 6.1 million tonnes of plastic waste leaked into aquatic environments in 2019 and that 1.7 million tonnes flowed into the ocean. It put the plastic waste now lying in seas and oceans at 30 million tonnes and the amount built up in rivers at 109 million tonnes. For microplastics alone, a 2026 study in Science estimated that rivers delivered about 263,000 tonnes to the ocean in 2022.",
    "why": "Plastic in the sea lasts a long time and breaks into ever smaller pieces, so what enters now adds to a stock that stays for decades. The Organisation for Economic Co-operation and Development notes that the plastic already built up in rivers means leakage into the ocean will continue for decades, even if mismanaged waste is cut substantially. Rivers are one of the main routes. Meijer and colleagues (Science Advances, 2021) estimated that more than 1000 rivers account for 80 percent of global annual plastic emissions from rivers into the ocean, which range from 0.8 to 2.7 million tonnes a year, with small urban rivers among the most polluting. The 2026 study in Science found that 96 percent of river microplastic export to the ocean came from developing countries. Governments have been negotiating a legally binding treaty on plastic pollution, including in the marine environment, since 2022. The session in Geneva adjourned on 15 August 2025 without consensus on a text. A one-day session on 7 February 2026 dealt only with organisational matters, with no substantive negotiations, and the next negotiating session is scheduled for 14 to 23 March 2027 in Nairobi.",
    "howToRead": "The map comes from Eriksen and colleagues (PLOS ONE, 2014). It shows modelled counts of floating plastic pieces per square kilometre in four size classes, based on 24 expeditions between 2007 and 2013, and the five subtropical gyres stand out as zones of higher counts. The map is older than the figures in the text: that study estimated a minimum of 5.25 trillion pieces weighing 268,940 tonnes, and the 2023 study is a separate, later estimate, so the two totals do not show a measured change. Each number should be read for what it counts. Plastic afloat at the surface and plastic lying in seas and rivers are stocks. Waste emitted from land and leakage into rivers and the ocean are yearly flows. Particle counts and masses, stocks and flows, and microplastics and macroplastics should not be added together. Other cards on this site cover parts of the picture: Mismanaged plastic waste, River interceptor barriers, The Ocean Cleanup, Ghost-gear recovery, Marine litter from space and UN plastics treaty.",
    "limits": "Estimates differ widely. A 2026 review in Environmental Research Letters compiled 22 global estimates from 14 studies of plastic in marine reservoirs. The 12 estimates for the ocean surface span three orders of magnitude, the single estimate for the water column is 40 to 90 million tonnes and the single estimate for the ocean floor is 3 to 11 million tonnes. The authors conclude that a full mass balance would carry substantial uncertainty with current knowledge. Size matters as well. A 2025 study in Nature measured nanoplastics, particles smaller than one micrometre, along a transect of the North Atlantic and estimated that the mixed layer of the temperate to subtropical North Atlantic may hold 27 million tonnes, in the same range as or above earlier budgets of larger plastic for the whole Atlantic or the global ocean. The 171 trillion particles and 2.3 million tonnes are for small plastics in the surface layer in 2019, with a range of 82 to 358 trillion particles and 1.1 to 4.9 million tonnes. The 52.1 million tonnes, with a range of 48.3 to 56.3, covers five land-based sources, which leaves out fishing gear lost at sea, and counts emissions into the environment as a whole, on land and in water. Satellites can map hot spots of floating litter: a 2024 study in Nature Communications followed metre-sized aggregations of floating debris in 300,000 images of the Mediterranean Sea and found that torrential rains largely control inputs from land. Removal is uncertain too. A 2026 model study in Communications Earth & Environment found that halting new marine inputs by 2050 and removing existing floating macroplastics may not prevent substantial microplastic accumulation, and it put annual cleanup costs at 0.1 to 5.6 billion euros. One of its authors works for The Ocean Cleanup.",
    "caption": "Modelled count density of floating plastic pieces per square kilometre in four size classes, from 24 expeditions between 2007 and 2013. The five subtropical gyres stand out as zones of higher counts.",
    "credit": "Map: Marcus Eriksen and co-authors, figure 2 of the article published in PLOS ONE in 2014 (https://doi.org/10.1371/journal.pone.0111913). Licence: public domain, Creative Commons Zero 1.0 Universal (https://creativecommons.org/publicdomain/zero/1.0/).",
    "sources": [
      {
        "label": "Eriksen et al., PLOS ONE (2023): A growing plastic smog, now estimated to be over 170 trillion plastic particles afloat in the world’s oceans. Urgent solutions required",
        "url": "https://doi.org/10.1371/journal.pone.0281596"
      },
      {
        "label": "Eriksen et al., PLOS ONE (2014): Plastic Pollution in the World’s Oceans: More than 5 Trillion Plastic Pieces Weighing over 250,000 Tons Afloat at Sea",
        "url": "https://doi.org/10.1371/journal.pone.0111913"
      },
      {
        "label": "Cottom, Cook and Velis, Nature (2024): A local-to-global emissions inventory of macroplastic pollution",
        "url": "https://www.nature.com/articles/s41586-024-07758-6"
      },
      {
        "label": "Meijer et al., Science Advances (2021): More than 1000 rivers account for 80% of global riverine plastic emissions into the ocean",
        "url": "https://www.science.org/doi/10.1126/sciadv.aaz5803"
      },
      {
        "label": "Qin et al., Science (2026): Hydroclimatic-driven pulse enrichment amplifies riverine microplastic export in developing countries",
        "url": "https://www.science.org/doi/10.1126/science.aeb4487"
      },
      {
        "label": "OECD (2022): Plastic pollution is growing relentlessly as waste management and recycling fall short (press release on the Global Plastics Outlook)",
        "url": "https://www.oecd.org/en/about/news/press-releases/2022/02/plastic-pollution-is-growing-relentlessly-as-waste-management-and-recycling-fall-short.html"
      },
      {
        "label": "ten Hietbrink et al., Nature (2025): Nanoplastic concentrations across the North Atlantic",
        "url": "https://www.nature.com/articles/s41586-025-09218-1"
      },
      {
        "label": "Zhu, Law and Hoffman, Environmental Research Letters (2026): Comparison of inventories of plastic in different global marine reservoirs",
        "url": "https://doi.org/10.1088/1748-9326/ae74e5"
      },
      {
        "label": "Cózar et al., Nature Communications (2024): Proof of concept for a new sensor to monitor marine litter from space",
        "url": "https://www.nature.com/articles/s41467-024-48674-7"
      },
      {
        "label": "Uehara, Cordier and Lebreton, Communications Earth & Environment (2026): Halting marine plastic inputs by 2050 is necessary but not sufficient to avoid microplastic accumulation",
        "url": "https://www.nature.com/articles/s43247-026-04054-1"
      },
      {
        "label": "UNEP (15 August 2025): Talks on global plastic pollution treaty adjourn without consensus",
        "url": "https://www.unep.org/en/news-and-stories/press-release/talks-global-plastic-pollution-treaty-adjourn-without-consensus"
      },
      {
        "label": "UNEP: Third Part of the Fifth Session of the Intergovernmental Negotiating Committee on plastic pollution (7 February 2026)",
        "url": "https://www.unep.org/en/inc-plastic-pollution/sessions/third-part-fifth-session"
      },
      {
        "label": "UNEP: Fourth Part of the Fifth Session of the Intergovernmental Negotiating Committee on plastic pollution (14 to 23 March 2027)",
        "url": "https://www.unep.org/en/inc-plastic-pollution/sessions/fourth-part-fifth-session"
      }
    ]
  },
  'phytoplankton': {
    "title": "Phytoplankton and ocean colour",
    "meta": "Satellite records and studies from 2023 to 2026",
    "blurb": "Where the ocean is green with microscopic algae and how that is changing. Phytoplankton make about half of the planet’s primary production, and a 2025 study of satellite records from 2003 to 2022 found the polar oceans growing greener while subtropical waters lost chlorophyll.",
    "what": "Phytoplankton are microscopic algae and bacteria that drift in the sunlit surface layer of the sea and photosynthesise. Field and colleagues (Science, 1998) estimated global net primary production at 104.9 billion tonnes of carbon a year, with roughly equal contributions from land and ocean. The National Oceanic and Atmospheric Administration notes that roughly half of the oxygen production on Earth comes from the ocean, mostly from plankton, and that a single tiny bacterium, Prochlorococcus, produces up to 20 percent of the oxygen in the biosphere. Marine life uses about the same amount of oxygen again. Phytoplankton contain chlorophyll, a pigment that absorbs blue light and reflects green, so where they are abundant the water looks greener from space. Satellites measure this ocean colour, and the chlorophyll concentration worked out from it stands in for phytoplankton biomass.",
    "why": "Phytoplankton sit at the base of the marine food web, so a change in where they grow can pass up to fish and to the fisheries and economies that depend on them. Zhao and colleagues (Science, 2025) analysed satellite chlorophyll over the open ocean from 2003 to 2022 and found a poleward greening: chlorophyll rose towards the poles, while the subtropical regions of the Northern Hemisphere lost it. Using the Gini index, a measure of inequality borrowed from economics, they found that the gap between greener and bluer waters had grown, especially in the Northern Hemisphere, and they name rising water temperatures as the most likely main driver. Hong and colleagues (Science Advances, 2025) built a chlorophyll record from 2001 to 2023 for the band between 45 degrees north and 45 degrees south and found a widespread decline, steeper in coastal waters, where the frequency of high chlorophyll events fell by 1.78 percent a year. They link the trend to warmer surface water, which strengthens the layering of the ocean and reduces the supply of nutrients from below.",
    "howToRead": "The map is a 30 day average of chlorophyll concentration from 3 March to 1 April 2025, measured by the Ocean Color Instrument on the PACE satellite of the National Aeronautics and Space Administration, launched on 8 February 2024. Red and yellow show high concentrations, green medium ones and blue and purple low ones, on a scale from 0.01 to 20 milligrams per cubic metre. Land is dark grey. The large blue and purple areas lie in the subtropics, where chlorophyll is lowest, while coasts and the higher latitudes stand out in green, yellow and red. One map shows one season: chlorophyll follows a strong seasonal cycle, and the trends in the text come from records of 20 years or more, not from a single image. Other cards on this site cover related parts of the picture: Dissolved oxygen, Marine heatwaves, Ocean heat content, Ocean acidification and Marine fisheries.",
    "limits": "Chlorophyll seen from space is a stand-in. It covers only the surface layer, clouds and sea ice block the view, and in coastal waters suspended sediments change the colour, which is why Zhao and colleagues left coastal waters out. Trends are hard to separate from natural variation. Cael and colleagues (Nature, 2023) note that more than 30 years of data were thought necessary to detect a climate trend in phytoplankton, but by using the full colour spectrum of 20 years of data from the MODIS sensor on the Aqua satellite they found significant trends in ocean colour over 40 percent of the global surface ocean, and on the whole the low-latitude oceans had become greener. A change in colour is not the same as a change in chlorophyll, and that result differs from the later chlorophyll studies. Method matters too. In 2026 Cael and colleagues (Geophysical Research Letters) tested the idea that green waters get greener and blue waters bluer and did not find strong evidence for it. Chlorophyll trends were instead much more strongly tied to warming of the sea surface, and ocean warming was associated with falling surface chlorophyll almost everywhere. The 2025 record built with deep learning covers only the band from 45 degrees north to 45 degrees south. PACE measures the whole spectrum of reflected sunlight, but its record began in 2024, so it cannot yet show long-term trends.",
    "caption": "Chlorophyll concentration in the surface ocean, 30 day average from 3 March to 1 April 2025, from the Ocean Color Instrument on the PACE satellite. Red and yellow are high concentrations, green medium, blue and purple low.",
    "credit": "Map: NASA Scientific Visualization Studio, data from the NASA Ocean Biology Processing Group, one frame of the visualisation One Year of PACE OCI Chlorophyll, released on 11 June 2025, via Wikimedia Commons (https://commons.wikimedia.org/wiki/File:One_Year_of_PACE_OCI_Chlorophyll_%28SVS31345%29.png). Licence: public domain. The image was cropped at the bottom and sides to remove the title, the date bar and the colour scale, and scaled to 1100 by 550 pixels.",
    "sources": [
      {
        "label": "NASA Scientific Visualization Studio: One Year of PACE OCI Chlorophyll (released 11 June 2025)",
        "url": "https://svs.gsfc.nasa.gov/31345/"
      },
      {
        "label": "Field et al., Science (1998): Primary Production of the Biosphere: Integrating Terrestrial and Oceanic Components",
        "url": "https://doi.org/10.1126/science.281.5374.237"
      },
      {
        "label": "NOAA National Ocean Service: How much oxygen comes from the ocean?",
        "url": "https://oceanservice.noaa.gov/facts/ocean-oxygen.html"
      },
      {
        "label": "Cael et al., Nature (2023): Global climate-change trends detected in indicators of ocean ecology",
        "url": "https://doi.org/10.1038/s41586-023-06321-z"
      },
      {
        "label": "Zhao et al., Science (2025): Greener green and bluer blue: Ocean poleward greening over the past two decades",
        "url": "https://doi.org/10.1126/science.adr9715"
      },
      {
        "label": "Kudela, Science (2025): Poleward greening of the global oceans (Perspective)",
        "url": "https://doi.org/10.1126/science.ady6102"
      },
      {
        "label": "Duke University via EurekAlert! (19 June 2025): Ocean ‘greening’ at poles could spell changes for fisheries",
        "url": "https://www.eurekalert.org/news-releases/1087565"
      },
      {
        "label": "Hong et al., Science Advances (2025): Declining ocean greenness and phytoplankton blooms in low to mid-latitudes under a warming climate",
        "url": "https://doi.org/10.1126/sciadv.adx4857"
      },
      {
        "label": "Cael et al., Geophysical Research Letters (2026): Surface Ocean Chlorophyll: Do the Green Get Greener and the Blue Bluer?",
        "url": "https://doi.org/10.1029/2025GL120527"
      }
    ]
  },
  'el-nino': {
    "title": "El Niño and La Niña",
    "meta": "NOAA records from 1950 to 2026 and studies",
    "blurb": "How the tropical Pacific swings between warm El Niño and cool La Niña years. From September to November 2026 the Oceanic Niño Index reached 2.73 °C, its highest three-month value since the record began in 1950, and forecasters expect a strong to very strong El Niño to continue through January to March 2027.",
    "what": "El Niño is an unusual warming of the surface waters of the central and eastern equatorial Pacific, and La Niña is the opposite, an unusual cooling of the same waters. Together with the swings in air pressure, winds and rainfall above them they make up the El Niño Southern Oscillation. In normal years the trade winds blow west along the equator from South America towards Asia and pile up warm surface water off Asia, so the sea surface is about half a metre higher at Indonesia than at Ecuador and about 8 °C warmer than in the eastern Pacific, where cold, nutrient-rich water wells up from below. During El Niño the trade winds relax, the warm water spreads east, the layer of cold water sinks deeper in the east and upwelling brings up less of it, so the surface warms further. The National Oceanic and Atmospheric Administration of the United States tracks these events with the Oceanic Niño Index, the sea surface temperature anomaly in the Niño 3.4 region of the central equatorial Pacific averaged over three months.",
    "why": "The effects of El Niño and La Niña reach far beyond the Pacific. During El Niño, rainfall follows the warm water east, with floods in Peru and drought in Indonesia and Australia, and the shift of the main heat source of the tropical atmosphere changes the weather in regions far from the Pacific. Weaker upwelling cuts the supply of nutrients to the sunlit layer, primary production falls and the losses pass up the food chain to the commercial fisheries of the eastern Pacific, which links this card to the Phytoplankton and ocean colour and Marine fisheries cards in this atlas. The ocean also hands heat to the atmosphere. The World Meteorological Organization confirmed 2024 as the warmest year on record, at about 1.55 °C above the pre-industrial level, and noted that short-term spikes in long-term warming can come from natural events such as the El Niño that lasted from mid-2023 to May 2024.",
    "howToRead": "The map shows the average sea surface temperature anomaly from 1 to 30 November 2026. Fix Planet drew it from the daily Optimum Interpolation Sea Surface Temperature analysis, version 2.1, of the National Centers for Environmental Information of the United States, on a grid of a quarter of a degree, centred on the Pacific. Red is warmer than the 1971 to 2000 average for the same days and blue is colder; the darker the colour, the larger the difference. Land is grey. The long dark red tongue along the equator, from the date line to the coast of South America, is the El Niño. In its discussion of 10 December 2026 the Climate Prediction Center of the United States gave November values of +2.3 °C for the Niño 3.4 index, +3.6 °C for Niño 3 further east and +5.0 °C for Niño 1+2 off South America, and said the event already rivals the strongest on record.",
    "limits": "An anomaly depends on its baseline. The analysis behind the map compares each day with the 1971 to 2000 average, and because the oceans have warmed since then, much of the map looks warm even far from the Pacific. A fixed baseline also makes it harder to tell El Niño apart from that general warming, so in February 2026 the Climate Prediction Center moved to a Relative Oceanic Niño Index, which compares the central Pacific with the whole tropics instead. On that index the chance of the event reaching +2.5 °C in November to January had fallen to 1 in 4 by December 2026. The traditional index begins in 1950, so the record holds only a few very strong events: before 2026 its highest values came in late 2015 (2.59 °C) and late 1997 (2.37 °C). How El Niño will change as the climate warms is still being studied. Cai and colleagues (Nature Climate Change, 2014) found in climate models a doubling in how often extreme El Niño events occur in response to greenhouse warming.",
    "caption": "Average sea surface temperature anomaly from 1 to 30 November 2026, against the 1971 to 2000 average. Red is warmer, blue is colder, land is grey. The warm tongue along the equatorial Pacific is the El Niño.",
    "credit": "Map: Fix Planet, drawn from daily Optimum Interpolation Sea Surface Temperature data, version 2.1, of the National Centers for Environmental Information of the United States National Oceanic and Atmospheric Administration (https://www.ncei.noaa.gov/products/optimum-interpolation-sst). Licence: public domain.",
    "sources": [
      {
        "label": "NOAA Climate Prediction Center: ENSO Diagnostic Discussion, 10 December 2026",
        "url": "https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_disc_dec2026/ensodisc.shtml"
      },
      {
        "label": "NOAA Climate Prediction Center: Oceanic Niño Index (ONI), data from 1950",
        "url": "https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt"
      },
      {
        "label": "NOAA Climate Prediction Center: CPC adopts Relative Oceanic Niño Index (RONI) for reliable, responsive monitoring and tracking of ENSO (February 2026)",
        "url": "https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/announcement.php"
      },
      {
        "label": "NOAA Pacific Marine Environmental Laboratory: What is El Niño?",
        "url": "https://www.pmel.noaa.gov/elnino/what-is-el-nino"
      },
      {
        "label": "NOAA National Centers for Environmental Information: Optimum Interpolation Sea Surface Temperature (OISST) v2.1",
        "url": "https://www.ncei.noaa.gov/products/optimum-interpolation-sst"
      },
      {
        "label": "World Meteorological Organization (10 January 2025): WMO confirms 2024 as warmest year on record at about 1.55°C above pre-industrial level",
        "url": "https://wmo.int/media/press-release/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level"
      },
      {
        "label": "Cai et al., Nature Climate Change (2014): Increasing frequency of extreme El Niño events due to greenhouse warming",
        "url": "https://doi.org/10.1038/nclimate2100"
      }
    ]
  },
  'ocean-currents': {
    "title": "Ocean currents and overturning",
    "meta": "NASA ECCO-2, RAPID 26°N array and IPCC AR6",
    "blurb": "How wind-driven surface streams and deep density-driven overturning move heat, salt and nutrients around the planet. Twenty years of direct mooring observations across the Atlantic at 26°N show the overturning circulation weakening by about 0.7 sverdrups per decade.",
    "what": "Ocean water moves continuously in two linked systems. Near the surface, prevailing winds and the rotation of the Earth drive fast boundary currents such as the Gulf Stream in the North Atlantic and the Kuroshio in the North Pacific, together with vast gyres and the Antarctic Circumpolar Current. Below them, slower currents running from the surface to the seafloor are driven by differences in temperature and salinity, a process called thermohaline circulation. In the North Atlantic, warm salty surface water flows north, loses heat to the atmosphere, becomes dense enough to sink and returns southwards at depth. This Atlantic Meridional Overturning Circulation carries about 1.2 petawatts of heat northwards, roughly a quarter of the combined poleward heat transport of the atmosphere and ocean.",
    "why": "Global circulation shapes regional climates, coastal sea level and marine ecosystems. Heat carried northwards by the Atlantic overturning moderates winters in northwestern Europe, while multi-decadal swings in its strength are linked to Sahel rainfall, Atlantic hurricane activity and sea level along the eastern coast of the United States, connecting this card to the Ocean heat content, Sea ice extent and Sea level cards in this atlas. Deep overturning also ventilates the abyssal ocean with oxygen and returns nutrients to sunlit waters where phytoplankton grow, linking circulation to the Dissolved oxygen and Phytoplankton and ocean colour cards.",
    "howToRead": "The map shows a frame from Perpetual Ocean 2, produced by the Scientific Visualization Studio of the National Aeronautics and Space Administration from the Estimating the Circulation and Climate of the Ocean model, version 2, covering 2021 to 2023. The model blends satellite measurements with buoys and other in-water observations. White filaments trace currents shallower than 600 m, where bright ribbons mark the Gulf Stream off eastern North America, the Kuroshio off Japan, spinning eddies shedding off southern Africa and the continuous ring of currents around Antarctica. Darker blue bands show deeper flows below 600 m.",
    "limits": "Direct continuous measurements of full-depth overturning are still young. The longest mooring array, across 26°N in the Atlantic, began in April 2004, and its October 2026 update reports a weakening trend of 0.7 plus or minus 0.6 sverdrups per decade over twenty years. Scientists at the National Oceanography Centre note that observations must continue at least to 2034 to separate human-driven decline from natural multi-decadal variability. In the subpolar North Atlantic, the Overturning in the Subpolar North Atlantic Program showed that most overturning happens in the eastern basins rather than the Labrador Sea. The Intergovernmental Panel on Climate Change assesses that the Atlantic overturning is very likely to weaken over the 21st century, with medium confidence that it will not collapse abruptly before 2100.",
    "caption": "Global ocean currents at all depths from the NASA/JPL and MIT ECCO-2 model (2021 to 2023); shallower currents above 600 m are white and deeper currents below 600 m are darker blue.",
    "credit": "Visualisation: NASA Scientific Visualization Studio (SVS 5505, Perpetual Ocean 2: Equirectangular), Public domain",
    "sources": [
      {
        "label": "NASA Scientific Visualization Studio (2024): Perpetual Ocean 2: Equirectangular (SVS 5505)",
        "url": "https://svs.gsfc.nasa.gov/5505/"
      },
      {
        "label": "NASA/JPL and MIT: Estimating the Circulation and Climate of the Ocean (ECCO)",
        "url": "https://ecco-group.org/"
      },
      {
        "label": "National Oceanography Centre (20 October 2026): Latest AMOC data continues to show a weakening trend",
        "url": "https://www.noc.ac.uk/news/latest-amoc-data-continues-show-weakening-trend"
      },
      {
        "label": "RAPID 26°N array: Atlantic Meridional Overturning Circulation observations",
        "url": "https://rapid.ac.uk/rapid-26degn-array"
      },
      {
        "label": "IPCC Sixth Assessment Report, Working Group I, Chapter 9: Ocean, Cryosphere and Sea Level Change",
        "url": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9"
      },
      {
        "label": "Lozier et al., Science (2019): A sea change in our view of overturning in the subpolar North Atlantic (NERC Open Research Archive)",
        "url": "https://nora.nerc.ac.uk/id/eprint/522282/"
      },
      {
        "label": "NOAA National Ocean Service: What is the Atlantic Meridional Overturning Circulation (AMOC)?",
        "url": "https://oceanservice.noaa.gov/facts/amoc.html"
      }
    ]
  },
  'sea-surface-salinity': {
    "title": "Sea surface salinity",
    "meta": "NASA Aquarius and SMAP, Argo and IPCC AR6",
    "blurb": "How evaporation, rainfall, rivers and polar ice shape the saltiness of the ocean surface. Averaging about 35 grams of dissolved salt per kilogram of seawater, surface salinity acts as a global rain gauge and helps steer deep ocean circulation.",
    "what": "Seawater contains an average of about 35 grams of dissolved salts per kilogram, or roughly 3.5% by weight, with chloride and sodium ions accounting for about 85% of the dissolved total and magnesium and sulfate making up another 10%. Because salt stays behind when surface water evaporates and is diluted when rain falls, rivers discharge or ice melts, sea surface salinity maps the balance between evaporation and freshwater input across the planet. The saltiest open-ocean waters sit in the warm subtropical gyres of the North and South Atlantic, while the freshest regions lie under the rainy equatorial Pacific, off the Amazon and Congo river mouths, in the Bay of Bengal and along polar margins.",
    "why": "Salinity is half of what determines seawater density alongside temperature, so changes in surface saltiness directly influence where dense water sinks and how deep overturning runs, connecting this card to the Ocean currents and overturning and Sea ice extent cards in this atlas. Surface salinity also tracks changes in Earth’s water cycle over the ocean, where direct rain-gauge coverage is sparse. Multi-decade ship and float records from 1950 to 2000 and satellite observations since 2011 show that salty, evaporation-dominated subtropical regions have generally become saltier while fresher, rain-dominated tropical and subpolar regions have grown fresher, linking this layer to Ocean heat content and El Niño and La Niña.",
    "howToRead": "The map shows a global equirectangular frame from A Decade of Sea Surface Salinity, produced by the Scientific Visualization Studio of the National Aeronautics and Space Administration from satellite microwave radiometer measurements covering 2011 to 2021. Warm yellow and orange tones highlight saltier waters in the subtropical Atlantic, the Mediterranean outflow region and the Arabian Sea. Cooler purple and blue tones trace fresher surface waters under the tropical rain belts, in major river plumes such as the Amazon and Ganges-Brahmaputra, and around melting sea ice at high latitudes.",
    "limits": "Satellite L-band radiometers such as Aquarius (from 2011 to 2015) and the Soil Moisture Active Passive mission (since 2015) sense only the top centimetre of the sea and lose accuracy near coastlines, sea ice and strong radio-frequency interference, as well as in very cold polar waters. To measure the ocean interior, scientists combine satellite maps with the international Argo network of autonomous profiling floats, which sample temperature and salinity down to 2,000 m depth. Regional salinity changes also shift local water density and regional sea level, even though global mean halosteric sea level change is small, as assessed in the Sixth Assessment Report of the Intergovernmental Panel on Climate Change.",
    "caption": "Global sea surface salinity from NASA Aquarius and SMAP satellite observations (2011 to 2021); warm yellow and orange tones show saltier waters and purple and blue tones show fresher waters.",
    "credit": "Visualisation: NASA Scientific Visualization Studio (SVS 5017, A Decade of Sea Surface Salinity), Public domain",
    "sources": [
      {
        "label": "NASA Scientific Visualization Studio (2022): A Decade of Sea Surface Salinity (SVS 5017)",
        "url": "https://svs.gsfc.nasa.gov/5017/"
      },
      {
        "label": "NASA Salinity: Salinity Explained",
        "url": "https://salinity.oceansciences.org/science-salinity.htm"
      },
      {
        "label": "NASA Salinity: RSS SMAP Sea Surface Salinity V6",
        "url": "https://salinity.oceansciences.org/data-smap-v6.htm"
      },
      {
        "label": "NOAA National Ocean Service: Why is the ocean salty?",
        "url": "https://oceanservice.noaa.gov/facts/whysalty.html"
      },
      {
        "label": "Argo International Program: About Argo",
        "url": "https://argo.ucsd.edu/about/"
      },
      {
        "label": "Durack, Wijffels and Matear, Science (2012): Ocean Salinities Reveal Strong Global Water Cycle Intensification During 1950 to 2000",
        "url": "https://www.science.org/doi/10.1126/science.1212222"
      },
      {
        "label": "IPCC Sixth Assessment Report, Working Group I, Chapter 9: Ocean, Cryosphere and Sea Level Change",
        "url": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9"
      }
    ]
  },
  'seafloor-topography': {
    "title": "Seafloor topography",
    "meta": "NASA Blue Marble, GEBCO Seabed 2030, NOAA ETOPO and SWOT",
    "blurb": "The hidden terrain beneath the waves: shallow continental shelves, mid-ocean ridges, vast abyssal plains and trenches plunging nearly 11 km deep. By April 2026, direct soundings had mapped 28.7% of the global ocean floor.",
    "what": "Beneath the ocean surface lies a rugged landscape shaped by plate tectonics, volcanism and sedimentation. The ocean averages about 3,682 m in depth, ranging from broad, shallow continental shelves around the continents to flat abyssal plains and narrow subduction trenches that reach approximately 10,935 m at Challenger Deep in the Mariana Trench, first sounded in 1875. Winding mid-ocean ridges, where new oceanic crust forms, run through the Atlantic, Indian and Pacific basins.",
    "why": "Seafloor terrain steers deep water masses, drives internal tidal mixing and sets where nutrient-rich bottom water rises towards sunlit surface layers, connecting this card to the Ocean currents and overturning and Phytoplankton and ocean colour cards in this atlas. Submerged seamounts, ridges and shelves also anchor cold-water and shallow marine ecosystems, linking seafloor mapping directly to Coral reefs and Marine protected areas as well as tsunami modelling and coastal Sea level planning.",
    "howToRead": "The map shows a global equirectangular composite from Blue Marble: Next Generation, produced by the Earth Observatory of the National Aeronautics and Space Administration using General Bathymetric Chart of the Oceans depth data. Pale turquoise and light blue rims trace shallow continental shelves around Southeast Asia, Europe, Patagonia and the Arctic. Winding lighter bands running down the centres of ocean basins reveal mid-ocean ridges, while the deepest blue tones mark abyssal plains and steep trenches along the Pacific Rim.",
    "limits": "Because light cannot penetrate deep seawater, high-resolution mapping requires shipborne multibeam sonar or autonomous underwater vehicles. According to the International Hydrographic Organization and the Seabed 2030 project, 28.7% of the world’s ocean floor had been mapped with direct data by April 2026, after nearly 5 million square kilometres were added in one year. Across the remaining unmapped basins, global grids such as the ETOPO 2022 model rely on satellite radar altimetry, including the Surface Water and Ocean Topography mission launched in December 2022, whose first year of gravity measurements resolved abyssal hills spanning 200 to 300 km and thousands of previously unmapped seamounts at roughly 8 km resolution.",
    "caption": "Global land topography and ocean bathymetry from NASA Blue Marble: Next Generation; pale blue rims mark shallow continental shelves, lighter mid-basin bands trace mid-ocean ridges and dark blue bands show abyssal plains and trenches.",
    "credit": "Visualisation: NASA Earth Observatory (Blue Marble: Next Generation Topography and Bathymetry, GEBCO), Public domain",
    "sources": [
      {
        "label": "NASA Earth Observatory / Visible Earth: Blue Marble Next Generation Topography and Bathymetry",
        "url": "https://visibleearth.nasa.gov/images/73801/september-blue-marble-next-generation-w-topography-and-bathymetry"
      },
      {
        "label": "International Hydrographic Organization (2026): Global seabed mapping reaches 28.7% (Seabed 2030)",
        "url": "https://iho.int/en/global-seabed-mapping-reaches-new-milestone-as-five-million-square-kilometres-added-in-a-year"
      },
      {
        "label": "GEBCO: General Bathymetric Chart of the Oceans mapping projects",
        "url": "https://www.gebco.net/about/committees-and-groups/scrum/mapping-projects"
      },
      {
        "label": "NOAA National Centers for Environmental Information: ETOPO 2022 Global Relief Model",
        "url": "https://www.ncei.noaa.gov/products/etopo-global-relief-model"
      },
      {
        "label": "NOAA National Ocean Service: What is bathymetry?",
        "url": "https://oceanservice.noaa.gov/facts/bathymetry.html"
      },
      {
        "label": "NOAA National Ocean Service: How deep is the ocean?",
        "url": "https://oceanservice.noaa.gov/facts/oceandepth.html"
      },
      {
        "label": "NASA Scientific Visualization Studio (2025): SWOT Vertical Gravity Gradient (SVS 5519)",
        "url": "https://svs.gsfc.nasa.gov/5519/"
      },
      {
        "label": "Yu, Sandwell et al., Science (2024): Abyssal marine tectonics from the SWOT mission",
        "url": "https://www.science.org/doi/10.1126/science.ads4472"
      }
    ]
  },
  'ocean-tides': {
    "title": "Ocean tides",
    "meta": "NASA SVS, TOPEX/Poseidon, FES2014 and NOAA",
    "blurb": "Planetary-scale waves driven by the gravity of the Moon and Sun, shaped by continents and seafloor ridges. Roughly 1 terawatt of tidal energy dissipates in the deep ocean, powering abyssal mixing.",
    "what": "First explained by Isaac Newton in 1687 as the gravitational pull of the Moon and Sun acting on Earth’s oceans, tides behave not as two simple bulges but as a global system of rotating and coastally trapped waves. Continents deflect these waves into basin-scale rotary patterns with quiet nodes in mid-ocean and amplified ranges along shelves and funnel-shaped bays. The world’s largest tides occur in Canada’s Bay of Fundy at Burntcoat Head, where the tidal range exceeds 15 m, while Cook Inlet near Anchorage, Alaska averages around 9 m.",
    "why": "Tides stir coastal ecosystems, drive strong shelf currents and supply a vital fraction of the energy that mixes the deep ocean. Satellite altimetry from TOPEX/Poseidon, launched in 1992, revealed that roughly 1 terawatt, or 25% to 30% of all tidal energy dissipation, occurs in the deep ocean where tidal flows sweep over mid-ocean ridges and seamounts, linking this card directly to Seafloor topography and Ocean currents and overturning. Tidally driven vertical mixing also lifts nutrients towards sunlit surface waters and shapes coastal flooding extremes, connecting to Phytoplankton and ocean colour, Coral reefs and Sea level.",
    "howToRead": "The map is a global snapshot from the Barotropic Global Ocean Tides simulation produced by the Scientific Visualization Studio of the National Aeronautics and Space Administration. Raised pale-blue surfaces mark high tidal bulges sweeping across ocean basins, while bright elevated rims along coasts such as northwestern Europe, Patagonia and East Asia show where shallow shelves and bays amplify tidal height. Darker flat basins indicate lower amplitudes around rotary nodes.",
    "limits": "While astronomical forcing from the Moon and Sun can be predicted with high precision, actual local water levels also depend on seafloor depth, coastline geometry, wind setup and passing storm surges. Modern global tide atlases such as FES2014 assimilate decades of satellite altimetry and coastal tide-gauge records to remove tidal signals from sea-surface height measurements, yet fine-scale shallow estuaries, polar ice shelves and internal tides over rough abyssal terrain remain active frontiers of measurement.",
    "caption": "Global barotropic ocean tides simulated by NASA Goddard Space Flight Center; bright raised bands mark high tidal amplitudes along continental shelves and rotating open-ocean crests.",
    "credit": "Visualisation: NASA Scientific Visualization Studio (SVS 4821, Barotropic Global Ocean Tides), Public domain",
    "sources": [
      {
        "label": "NASA Scientific Visualization Studio (2020): Barotropic Global Ocean Tides (SVS 4821)",
        "url": "https://svs.gsfc.nasa.gov/4821/"
      },
      {
        "label": "NASA Earth Observatory (2000): Dissipation of Tidal Energy",
        "url": "https://science.nasa.gov/earth/earth-observatory/dissipation-of-tidal-energy-654/"
      },
      {
        "label": "Egbert and Ray, Nature (2000): Significant dissipation of tidal energy in the deep ocean inferred from satellite altimeter data",
        "url": "https://www.nature.com/articles/35015531"
      },
      {
        "label": "Lyard et al., Ocean Science (2021): FES2014 global ocean tide atlas: design and performance",
        "url": "https://os.copernicus.org/articles/17/615/2021/"
      },
      {
        "label": "NOAA National Ocean Service: What Causes Tides?",
        "url": "https://oceanservice.noaa.gov/education/tutorial_tides/tides02_cause.html"
      },
      {
        "label": "NOAA National Ocean Service: Tidal Currents",
        "url": "https://oceanservice.noaa.gov/education/tutorial_currents/02tidal2.html"
      },
      {
        "label": "NOAA National Ocean Service: Where is the highest tide?",
        "url": "https://oceanservice.noaa.gov/facts/highesttide.html"
      }
    ]
  },
  'coastal-upwelling': {
      "title": "Coastal upwelling",
      "meta": "NASA Earth Observatory, Nature Communications and NOAA",
      "blurb": "Equatorward winds push warm surface water offshore and draw cold, nutrient-rich deep water into sunlit coastal shelves. Less than 1% of the ocean surface supplies up to 7% of marine primary production and 20% of global wild fish catch.",
      "what": "Coastal upwelling occurs where persistent winds blow parallel to a continental coast and Earth’s rotation deflects the moving surface layer offshore. Cold, dense water from deeper layers rises to replace the displaced surface water, fertilising sunlit coastal seas with nitrate, phosphate and iron. The four major eastern boundary upwelling systems lie along the California, Canary, Humboldt and Benguela currents.",
      "why": "Although the four major eastern boundary upwelling systems cover less than 1% of the global ocean surface, they generate up to 7% of global marine primary production and about 20% of the world’s wild capture fisheries, linking this card directly to Phytoplankton and ocean colour, Marine fisheries and Ocean currents and overturning. Because upwelled deep water is also naturally lower in oxygen and richer in dissolved carbon dioxide, intense upwelling events interact with Dissolved oxygen and dead zones, Ocean acidification and El Niño and La Niña.",
      "howToRead": "The satellite image from the Visible Infrared Imaging Radiometer Suite aboard the Suomi National Polar-orbiting Partnership satellite, published by the Earth Observatory of the National Aeronautics and Space Administration, captures the California Coastal Current on 8 February 2016. Bright emerald-green swirls and filaments hugging the North American Pacific coast trace dense phytoplankton blooms fed by cold upwelled water, contrasting sharply with the deep blue, nutrient-poor open Pacific offshore.",
      "limits": "Satellite ocean colour shows the biological response near the surface rather than the vertical velocity of rising water directly, and persistent coastal fog or low clouds can obscure upwelling plumes. High-resolution climate simulations published in 2024 project earlier seasonal onset and longer duration of upwelling in major systems, while total upwelling intensity weakens in equatorward sectors and stays steady or intensifies at higher latitudes, closely tracking future changes in primary production.",
      "caption": "Suomi NPP VIIRS satellite view of the California Coastal Current on 8 February 2016; bright green filaments trace phytoplankton blooms fed by cold coastal upwelling.",
      "credit": "Visualisation: NASA Earth Observatory (California Coastal Current, Suomi NPP VIIRS), Public domain",
      "sources": [
          {
              "label": "NASA Earth Observatory (2016): California Coastal Current",
              "url": "https://science.nasa.gov/earth/earth-observatory/california-coastal-current-87575/"
          },
          {
              "label": "Du et al., Nature Communications (2024): Future changes in coastal upwelling and biological production in eastern boundary upwelling systems",
              "url": "https://www.nature.com/articles/s41467-024-50570-z"
          },
          {
              "label": "NOAA National Ocean Service: What is upwelling?",
              "url": "https://oceanservice.noaa.gov/facts/upwelling.html"
          },
          {
              "label": "NOAA National Ocean Service: Currents Tutorial, Upwelling",
              "url": "https://oceanservice.noaa.gov/education/tutorial_currents/03coastal4.html"
          },
          {
              "label": "NASA Earth Observatory (2014): Plankton and Sulfur in the Benguela Current",
              "url": "https://science.nasa.gov/earth/earth-observatory/plankton-and-sulfur-in-the-benguela-current-83571/"
          },
          {
              "label": "NASA Earth Observatory (2004): Bright Waters off Peru",
              "url": "https://science.nasa.gov/earth/earth-observatory/bright-waters-off-peru-4268/"
          }
      ]
  },
  "ocean-eddies": {
    "title": "Ocean eddies",
    "meta": "NASA Scientific Visualization Studio and NOAA",
    "blurb": "Ocean eddies are circular currents of water that break away from larger flows. They stir heat, salt and nutrients across the sea, and more than half of the kinetic energy of ocean circulation is held in the mesoscale eddy field.",
    "what": "An eddy is a circular current of water. The general flow of the ocean sometimes pinches off sections of a current and creates these swirling circles. Mesoscale eddies are often called the weather of the ocean: their typical horizontal scale is less than 100 km and their typical lifetime is on the order of a month. Alongside coherent vortices, the mesoscale field includes a rich variety of filaments, squirts and spirals.",
    "why": "The swirling motion of eddies brings nutrients that are normally found in colder, deeper waters up to the surface, where plankton blooms may follow, which links this card to Phytoplankton and ocean colour and Coastal upwelling. Eddies also carry water with its temperature and salt content over long distances, and in the Southern Ocean they account for the majority of oceanic poleward heat transport across the Antarctic Circumpolar Current, connecting this card with Ocean currents and overturning, Ocean heat content and Sea surface salinity.",
    "howToRead": "The map is one frame from the flat map visualisation SOS, Sea Surface Height Anomaly, published by the Scientific Visualization Studio of the National Aeronautics and Space Administration on 16 May 2025. It is based on sea surface height measured by satellite altimeters operated by NASA and its partners. Dark blue shows where the sea surface is lower than average, and red shows where it is higher than average. The many small round patches of blue and red scattered across the oceans are the surface signature of eddies, most clearly along strong currents such as the Gulf Stream in the North Atlantic and the Kuroshio east of Japan.",
    "limits": "Sea surface height shows the imprint that eddies leave on the surface, not the flow of water at depth. One frame captures a single moment, so individual eddies move, grow and fade from week to week. The colour scale of the original visualisation runs from 0.3 m below to 0.3 m above the average height. Grey areas are land and sea ice.",
    "caption": "Global map of sea surface height anomaly from satellite altimetry; small round patches of red and blue mark eddies where the sea surface stands higher or lower than average.",
    "credit": "Visualisation: NASA Scientific Visualization Studio (SVS 5504, SOS, Sea Surface Height Anomaly), Public domain",
    "sources": [
      {
        "label": "NASA Scientific Visualization Studio (2025): SOS, Sea Surface Height Anomaly (SVS 5504)",
        "url": "https://svs.gsfc.nasa.gov/5504/"
      },
      {
        "label": "NOAA National Ocean Service: What is an eddy?",
        "url": "https://oceanservice.noaa.gov/facts/eddy.html"
      },
      {
        "label": "NOAA Geophysical Fluid Dynamics Laboratory: Ocean Mesoscale Eddies",
        "url": "https://www.gfdl.noaa.gov/ocean-mesoscale-eddies/"
      }
    ]
  },
  ...oceanBlueCopy.en,
};

const ru: Record<OceanAtlasSlug, OceanAtlasCopy> = {
  'ocean-acidification': {
    title: 'Закисление океана',
    meta: 'OceanSODA-ETHZ · изменение поверхностного pH · 1985-1989 к 2020-2024',
    blurb:
      'Насколько изменился pH поверхности океана от конца 1980-х к началу 2020-х. Тренд карбонатной химии, не температура и не карта загрязнения.',
    detailShort:
      'Карта: изменение поверхностного pH OceanSODA-ETHZ v2025 от среднего за 1985-1989 к среднему за 2020-2024. Отрицательное значение: закисление. Оценка около 0,1 единицы pH с примерно 1750 года по-прежнему из IPCC AR6 и NOAA PMEL. Сеть наблюдений описывает NOAA Ocean Acidification Program.',
  },
  'dissolved-oxygen': {
    title: 'Растворённый кислород',
    meta: 'NOAA WOA23 · минимум растворённого кислорода · 100-1000 м',
    blurb:
      'Самый низкий растворённый кислород между 100 и 1000 метрами в климатологии World Ocean Atlas 2023. Открытый океан, не прибрежные «мёртвые зоны».',
    detailShort:
      'Карта: минимум растворённого кислорода World Ocean Atlas 2023 между 100 и 1000 м, в микромолях на килограмм, климатология 1965-2022. IPCC SROCC оценивает потерю кислорода в верхних 1000 м и расширение зон минимума. Прибрежная гипоксия остаётся на странице загрязнения.',
  },
  'sea-ice-extent': {
    title: 'Площадь морского льда',
    meta: 'NSIDC G02135 · концентрация · Арктика, март 2026 · Антарктика, сентябрь 2025',
    blurb:
      'Концентрация морского льда: недавний март в Арктике и сентябрь в Антарктике, рядом. Ледяной покров океана, не температура поверхности и не материковый лёд.',
    detailShort:
      'Карта: месячная концентрация NSIDC Sea Ice Index (G02135 v4). Слева Арктика в марте 2026, справа Антарктика в сентябре 2025. Число: проценты. Площадь льда при пороге 15 процентов и сравнение с медианой 1981-2010 остаются в обзорах Sea Ice Today.',
  },
  'sea-level': {
    title: 'Уровень моря',
    meta: 'NOAA LSA · региональный тренд · миллиметры в год',
    blurb:
      'Где поверхность океана поднимается быстрее или медленнее, в миллиметрах в год. Среднее по всему океану, которое приводит этот сайт, берётся с портала NASA Sea Level Change.',
    detailShort:
      'Карта: региональный тренд NOAA Laboratory for Satellite Altimetry за 1992,96-2025,10, в миллиметрах в год. Средняя глобальная скорость около 3,7 мм/год за 2006-2018: оценка IPCC AR6; ряд этого среднего публикует портал NASA Sea Level Change. Это не один день мареографа и не температура поверхности.',
  },
  'marine-heatwaves': {
    title: 'Морские волны тепла',
    meta: 'NOAA CRW · аномалия температуры поверхности · 5 км',
    blurb:
      'Где поверхность моря 25 сентября 2026 года была теплее или холоднее обычного. Аномалия NOAA Coral Reef Watch, не карта категорий волн тепла.',
    detailShort:
      'Карта: суточная аномалия температуры поверхности моря NOAA Coral Reef Watch, 5 км, 25 сентября 2026, в градусах Цельсия. Волна тепла: более долгое событие, когда регион остаётся намного теплее сезонной нормы. Категории таких событий объясняет NOAA Physical Sciences Laboratory; на этой плите их нет. Отдельный трекер ведёт marineheatwaves.org.',
  },
  'ocean-heat-content': {
    title: 'Запас тепла океана',
    meta: 'NOAA NCEI · аномалия 0-700 м · 2025',
    blurb: 'Тепло в верхних 700 метрах в 2025 году: аномалия в каждой ячейке 1°, по данным NOAA NCEI.',
    detailShort:
      'Карта: годовая аномалия запаса тепла NOAA NCEI в слое 0-700 м за 2025 год. Число: 10¹⁸ джоулей в ячейке 1°. NCEI публикует и ряд 0-2000 м. NASA и Climate.gov показывают глобальную сумму во времени. Около 90 процентов избыточного тепла климатической системы хранится в океане (IPCC AR6).',
  },
  'coral-reefs': {
    title: 'Коралловые рифы',
    meta: 'GCRMN 2020 · NOAA Coral Reef Watch · статус твёрдых кораллов',
    blurb:
      'Каково сегодня покрытие твёрдых кораллов и как тепловой стресс вызывает обесцвечивание рифов: по данным глобального мониторинга и спутников.',
    detailShort:
      'Доклад Глобальной сети мониторинга коралловых рифов (GCRMN) Status of Coral Reefs of the World: 2020: главный количественный обзор состояния рифов в мире. Около 14 процентов мирового твёрдого коралла потеряно с рифов в 2009-2018 (GCRMN, Status of Coral Reefs of the World: 2020). Тепловой стресс, который может предшествовать обесцвечиванию, отслеживает со спутников программа NOAA Coral Reef Watch с разрешением 5 км. Восстановление кораллов: это мера управления, а доклад показывает состояние самих рифов.',
  },
  'marine-fisheries': {
    title: 'Морское рыболовство',
    meta: 'FAO SOFIA · статус морских запасов · промысел',
    blurb:
      'Как обстоят дела с оценёнными морскими рыбными запасами: по глобальным данным ФАО о состоянии запасов.',
    detailShort:
      'Доклад ФАО «Состояние мирового рыболовства и аквакультуры» (SOFIA): главная глобальная оценка рыболовства и аквакультуры. 35,5 процента оценённых морских промысловых запасов классифицированы как переловленные (обзор ФАО 2025; состояние на 2021). Доклады доступны на сайте ФАО и в репозитории Open Knowledge, а база FishStat дополняет их статистикой уловов. Избирательные орудия лова и морские охраняемые районы: это способы решения проблемы, а данные ФАО показывают состояние самих запасов.',
  },
  'marine-protected-areas': {
    "title": "Морские охраняемые районы",
    "meta": "Доля океана под охраной, обновление за декабрь 2026 года",
    "blurb": "Какая часть Мирового океана входит в морские охраняемые районы и другие территориальные меры охраны. По обновлению Protected Planet за декабрь 2026 года, под охраной находится 10,01 процента океана при цели в 30 процентов к 2030 году.",
    "what": "Protected Planet это мировой источник статистики об охраняемых районах и других эффективных территориальных мерах охраны; сайт обновляется ежемесячно по данным правительств, неправительственных организаций, землевладельцев и сообществ. Показатели охвата рассчитывает по Всемирной базе данных об охраняемых и сохраняемых территориях Всемирный центр мониторинга охраны природы Программы Организации Объединённых Наций по окружающей среде. В обновлении за декабрь 2026 года Protected Planet указывает 17 439 морских охраняемых районов, которые занимают 9,73 процента океана, и 268 морских районов под другими эффективными территориальными мерами охраны, которые занимают ещё 0,28 процента. Вместе они занимают 10,01 процента океана, то есть 36 332 684 км².",
    "why": "В декабре 2022 года стороны Конвенции о биологическом разнообразии приняли задачу 3 Куньминско-Монреальской глобальной рамочной программы по биоразнообразию: к 2030 году не менее 30 процентов прибрежных и морских районов должны эффективно сохраняться и управляться через охраняемые районы и другие эффективные территориальные меры охраны. Прежняя цель для моря составляла 10 процентов. Доклад Protected Planet Report 2024 года, подготовленный Всемирным центром мониторинга охраны природы Программы Организации Объединённых Наций по окружающей среде и Международным союзом охраны природы, насчитал 8,44 процента морских и прибрежных районов под охраной и подсчитал, что для достижения 30 процентов нужно ещё 21,56 процента, то есть 78,26 миллиона км². В докладе также названы 31 страна и территория, где охват в море превышает 30 процентов. Программа Организации Объединённых Наций по окружающей среде пишет, что охраняемые и сохраняемые районы играют ключевую роль в том, чтобы остановить и обратить вспять утрату биоразнообразия.",
    "howToRead": "Фотография иллюстрирует морскую среду обитания и не содержит данных, поэтому числа приведены в тексте. Каждый процент означает долю площади океана. Protected Planet считает охраняемые районы и другие эффективные территориальные меры охраны отдельно и убирает наложения, чтобы территория с несколькими статусами учитывалась один раз. Океан показан в двух частях. Национальные воды доходят до границы исключительной экономической зоны, в 200 морских милях от исходной линии побережья, и составляют 39 процентов океана; 22,85 процента из них находятся в охраняемых районах или под другими эффективными территориальными мерами охраны. Районы за пределами национальной юрисдикции, то есть открытое море и морское дно за пределами национальных вод, составляют 61 процент океана, и охвачен 1,45 процента из них. Соглашение Организации Объединённых Наций о морском биологическом разнообразии за пределами национальной юрисдикции вступило в силу 17 января 2026 года и позволяет его сторонам предлагать там морские охраняемые районы.",
    "limits": "Охват измеряет площадь и мало говорит о том, что происходит внутри. Protected Planet указывает, что такие районы приносят пользу биоразнообразию только при хорошем управлении. По методике Руководства по морским охраняемым районам доклад Protected Planet Report 2024 года установил, что 5,7 процента океана находится в морских охраняемых районах, где управление введено в действие или ведётся активно, а 2,8 процента в полностью или в высокой степени охраняемых районах, где добыча ресурсов запрещена или разрешена лишь лёгкая, с малым суммарным воздействием. Эффективность управления была оценена для 1,26 процента морской зоны. Цифры зависят и от метода. Protected Planet не учитывает предложенные районы, строит буфер вокруг районов, заданных только точками, и считает по одной общей мировой основе, поэтому результаты могут немного отличаться от национальной статистики. Охват меняется от месяца к месяцу, и в докладе отмечено, что он растёт как из-за новых решений о создании районов, так и из-за признания мер охраны, существовавших раньше. Показатель 8,44 процента за 2024 год и показатель 10,01 процента за декабрь 2026 года взяты из разных публикаций и относятся к разным датам, поэтому это два отдельных замера.",
    "caption": "Рифовые рыбы на глубине 90 метров у атолла Куре, в пределах морского национального памятника Papahānaumokuākea на Северо-Западных Гавайских островах, 17 сентября 2015 года. Кадр из видео.",
    "credit": "Фото: Richard L. Pyle, кадр из видео, снятого 17 сентября 2015 года, через Wikimedia Commons (https://commons.wikimedia.org/wiki/File:100%25_reef-fish_Endemism_at_90_m_off_Kure_Atoll.jpg). Лицензия: Общественное достояние, Creative Commons Zero 1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Изображение уменьшено до 1200 на 675 пикселей.",
    "sources": [
      {
        "label": "Protected Planet: морские охраняемые и сохраняемые районы",
        "url": "https://www.protectedplanet.net/en/thematic-areas/marine-protected-areas"
      },
      {
        "label": "Protected Planet: мировая статистика по охраняемым районам и другим эффективным территориальным мерам охраны, обновление за декабрь 2026 года",
        "url": "https://www.protectedplanet.net/en"
      },
      {
        "label": "Protected Planet: как рассчитывается охват охраняемыми районами и другими эффективными территориальными мерами охраны",
        "url": "https://www.protectedplanet.net/en/resources/calculating-protected-area-coverage"
      },
      {
        "label": "Всемирный центр мониторинга охраны природы Программы Организации Объединённых Наций по окружающей среде и Международный союз охраны природы: доклад Protected Planet Report 2024",
        "url": "https://digitalreport.protectedplanet.net/"
      },
      {
        "label": "Программа Организации Объединённых Наций по окружающей среде: мир должен действовать быстрее, чтобы защитить 30 процентов планеты к 2030 году (пресс-релиз)",
        "url": "https://www.unep.org/en/news-and-stories/press-release/world-must-act-faster-protect-30-planet-2030"
      },
      {
        "label": "Секретариат Конвенции о биологическом разнообразии: Куньминско-Монреальская глобальная рамочная программа по биоразнообразию, задача 3",
        "url": "https://www.cbd.int/gbf/targets/3"
      },
      {
        "label": "Организация Объединённых Наций: Соглашение о морском биологическом разнообразии за пределами национальной юрисдикции",
        "url": "https://www.un.org/bbnjagreement/en"
      }
    ]
  },
  'ocean-plastic': {
    "title": "Пластик в океане",
    "meta": "Исследования и оценки с 2021 по 2026 год",
    "blurb": "Сколько пластика в океане и откуда он берётся. По исследованию 2023 года, в 2019 году на поверхности океана плавало 171 триллион частиц пластика общей массой 2,3 миллиона тонн, а по инвентаризации 2024 года в 2020 году в окружающую среду поступило 52,1 миллиона тонн пластиковых отходов.",
    "what": "Пластик в океане описывают несколько отдельных измерений, и каждое считает своё. Eriksen с соавторами (PLOS ONE, 2023) превратили данные поверхностных сетных ловов и визуальных учётов во временной ряд и оценили, что в 2019 году в мировых океанах плавало около 171 триллиона частиц пластика массой 2,3 миллиона тонн, в основном микропластика. Cottom, Cook и Velis (Nature, 2024) составили инвентаризацию наземных источников и оценили, что в 2020 году в окружающую среду поступило 52,1 миллиона тонн пластиковых отходов, из них 57 процентов сожжено на открытом воздухе. Организация экономического сотрудничества и развития оценила, что в 2019 году в водную среду просочилось 6,1 миллиона тонн пластиковых отходов, а в океан попало 1,7 миллиона тонн. Количество пластиковых отходов, лежащих сейчас в морях и океанах, она оценила в 30 миллионов тонн, а накопленных в реках в 109 миллионов тонн. Только для микропластика исследование в Science 2026 года оценило, что реки доставили в океан около 263 000 тонн в 2022 году.",
    "why": "Пластик в море долго не разрушается и дробится на всё более мелкие части, поэтому то, что попадает туда сейчас, пополняет запас, который остаётся на десятилетия. Организация экономического сотрудничества и развития отмечает, что пластик, уже накопленный в реках, означает: утечка в океан продолжится ещё десятилетия, даже если неправильно управляемые отходы значительно сократить. Реки остаются одним из главных путей. Meijer с соавторами (Science Advances, 2021) оценили, что более 1000 рек дают 80 процентов мировых ежегодных выбросов пластика из рек в океан, которые составляют от 0,8 до 2,7 миллиона тонн в год, причём малые городские реки входят в число самых загрязняющих. По исследованию в Science 2026 года, 96 процентов речного выноса микропластика в океан приходилось на развивающиеся страны. С 2022 года правительства ведут переговоры о юридически обязывающем договоре о пластиковом загрязнении, включая морскую среду. Сессия в Женеве закончилась 15 августа 2025 года без консенсуса по тексту. Однодневная сессия 7 февраля 2026 года занималась только организационными вопросами, содержательных переговоров на ней не было, а следующая переговорная сессия назначена на период с 14 по 23 марта 2027 года в Найроби.",
    "howToRead": "Карта взята из работы Eriksen с соавторами (PLOS ONE, 2014). Она показывает модельную плотность плавающих кусков пластика на квадратный километр в четырёх классах размера по данным 24 экспедиций с 2007 по 2013 год; пять субтропических круговоротов выделяются зонами повышенной плотности. Карта старше цифр в тексте: то исследование оценило минимум в 5,25 триллиона кусков массой 268 940 тонн, а исследование 2023 года является отдельной, более поздней оценкой, поэтому две суммы не показывают измеренного изменения. Каждое число нужно читать по тому, что оно считает. Пластик, плавающий на поверхности, и пластик, лежащий в морях и реках, это запасы. Отходы, поступающие с суши, и утечка в реки и океан это годовые потоки. Числа частиц и массы, запасы и потоки, микропластик и макропластик складывать нельзя. Другие карточки на этом сайте освещают части картины: «Бесконтрольные пластиковые отходы», «Речные барьеры-перехватчики», «The Ocean Cleanup», «Сбор брошенных орудий лова», «Морской мусор из космоса» и «Договор ООН о пластике».",
    "limits": "Оценки сильно расходятся. Обзор 2026 года в Environmental Research Letters собрал 22 мировые оценки запасов пластика в морских резервуарах из 14 исследований. Для поверхности океана 12 оценок охватывают три порядка величины, единственная оценка для толщи воды составляет от 40 до 90 миллионов тонн, а единственная оценка для океанского дна от 3 до 11 миллионов тонн. Авторы заключают, что полный баланс масс при нынешних знаниях связан со значительной неопределённостью. Важен и размер частиц. Исследование 2025 года в Nature измерило наночастицы пластика, то есть частицы меньше одного микрометра, на разрезе через Северную Атлантику и оценило, что перемешанный слой умеренной и субтропической частей Северной Атлантики может содержать 27 миллионов тонн, то есть столько же, сколько прежние оценки более крупного пластика для всей Атлантики или всего океана, или больше. Цифры 171 триллион частиц и 2,3 миллиона тонн относятся к мелкому пластику в поверхностном слое в 2019 году, с диапазоном от 82 до 358 триллионов частиц и от 1,1 до 4,9 миллиона тонн. Цифра 52,1 миллиона тонн, с диапазоном от 48,3 до 56,3, охватывает пять наземных источников, поэтому орудия лова, потерянные в море, в неё не входят, и считает поступление в окружающую среду в целом, на суше и в воде. Спутники могут картировать очаги плавающего мусора: исследование 2024 года в Nature Communications проследило метровые скопления плавающих отходов на 300 000 снимков Средиземного моря и показало, что ливни во многом определяют поступление мусора с суши. Неопределённо и удаление пластика. Модельное исследование 2026 года в Communications Earth & Environment показало, что прекращение новых поступлений в море к 2050 году и удаление уже плавающего макропластика могут не предотвратить значительного накопления микропластика; годовые расходы на очистку оно оценило от 0,1 до 5,6 миллиарда евро. Один из его авторов работает в The Ocean Cleanup.",
    "caption": "Модельная плотность плавающих кусков пластика на квадратный километр в четырёх классах размера по данным 24 экспедиций с 2007 по 2013 год. Пять субтропических круговоротов выделяются зонами повышенной плотности.",
    "credit": "Карта: Marcus Eriksen и соавторы, рисунок 2 статьи, опубликованной в PLOS ONE в 2014 году (https://doi.org/10.1371/journal.pone.0111913). Лицензия: Общественное достояние, Creative Commons Zero 1.0 (https://creativecommons.org/publicdomain/zero/1.0/).",
    "sources": [
      {
        "label": "Eriksen и соавторы, PLOS ONE (2023): растущий пластиковый смог, по оценке более 170 триллионов частиц пластика на поверхности мировых океанов. Нужны срочные решения",
        "url": "https://doi.org/10.1371/journal.pone.0281596"
      },
      {
        "label": "Eriksen и соавторы, PLOS ONE (2014): загрязнение пластиком мировых океанов, более 5 триллионов кусков пластика общей массой свыше 250 000 тонн на поверхности моря",
        "url": "https://doi.org/10.1371/journal.pone.0111913"
      },
      {
        "label": "Cottom, Cook и Velis, Nature (2024): инвентаризация выбросов макропластика от местного до мирового уровня",
        "url": "https://www.nature.com/articles/s41586-024-07758-6"
      },
      {
        "label": "Meijer и соавторы, Science Advances (2021): более 1000 рек дают 80 процентов мировых выбросов пластика из рек в океан",
        "url": "https://www.science.org/doi/10.1126/sciadv.aaz5803"
      },
      {
        "label": "Qin и соавторы, Science (2026): импульсное обогащение, вызванное гидроклиматом, усиливает речной вынос микропластика в развивающихся странах",
        "url": "https://www.science.org/doi/10.1126/science.aeb4487"
      },
      {
        "label": "Организация экономического сотрудничества и развития (2022): загрязнение пластиком неумолимо растёт, пока обращение с отходами и переработка отстают (пресс-релиз к докладу «Глобальный прогноз по пластику»)",
        "url": "https://www.oecd.org/en/about/news/press-releases/2022/02/plastic-pollution-is-growing-relentlessly-as-waste-management-and-recycling-fall-short.html"
      },
      {
        "label": "ten Hietbrink и соавторы, Nature (2025): концентрации наночастиц пластика в Северной Атлантике",
        "url": "https://www.nature.com/articles/s41586-025-09218-1"
      },
      {
        "label": "Zhu, Law и Hoffman, Environmental Research Letters (2026): сравнение оценок запасов пластика в разных мировых морских резервуарах",
        "url": "https://doi.org/10.1088/1748-9326/ae74e5"
      },
      {
        "label": "Cózar и соавторы, Nature Communications (2024): доказательство концепции нового датчика для наблюдения за морским мусором из космоса",
        "url": "https://www.nature.com/articles/s41467-024-48674-7"
      },
      {
        "label": "Uehara, Cordier и Lebreton, Communications Earth & Environment (2026): прекращения поступления пластика в море к 2050 году необходимо, но недостаточно, чтобы избежать накопления микропластика",
        "url": "https://www.nature.com/articles/s43247-026-04054-1"
      },
      {
        "label": "Программа Организации Объединённых Наций по окружающей среде (15 августа 2025 года): переговоры о мировом договоре о пластиковом загрязнении прерваны без консенсуса",
        "url": "https://www.unep.org/en/news-and-stories/press-release/talks-global-plastic-pollution-treaty-adjourn-without-consensus"
      },
      {
        "label": "Программа Организации Объединённых Наций по окружающей среде: третья часть пятой сессии Межправительственного переговорного комитета по пластиковому загрязнению (7 февраля 2026 года)",
        "url": "https://www.unep.org/en/inc-plastic-pollution/sessions/third-part-fifth-session"
      },
      {
        "label": "Программа Организации Объединённых Наций по окружающей среде: четвёртая часть пятой сессии Межправительственного переговорного комитета по пластиковому загрязнению (с 14 по 23 марта 2027 года)",
        "url": "https://www.unep.org/en/inc-plastic-pollution/sessions/fourth-part-fifth-session"
      }
    ]
  },
  'phytoplankton': {
    "title": "Фитопланктон и цвет океана",
    "meta": "Спутниковые ряды и исследования с 2023 по 2026 год",
    "blurb": "Где океан зеленеет от микроскопических водорослей и как это меняется. Фитопланктон даёт около половины первичной продукции планеты, а исследование 2025 года по спутниковым данным с 2003 по 2022 год показало, что полярные океаны зеленеют, а субтропические воды теряют хлорофилл.",
    "what": "Фитопланктон состоит из микроскопических водорослей и бактерий, которые дрейфуют в освещённом поверхностном слое моря и фотосинтезируют. Field с соавторами (Science, 1998) оценили мировую чистую первичную продукцию в 104,9 миллиарда тонн углерода в год, причём суша и океан вносят примерно равный вклад. Национальное управление океанических и атмосферных исследований США отмечает, что примерно половина производства кислорода на Земле приходится на океан, в основном на планктон, и что одна крошечная бактерия, Prochlorococcus, производит до 20 процентов кислорода в биосфере. Примерно столько же кислорода снова расходуют морские организмы. Фитопланктон содержит хлорофилл, пигмент, который поглощает синий свет и отражает зелёный, поэтому там, где его много, вода из космоса выглядит зеленее. Спутники измеряют этот цвет океана, а рассчитанная по нему концентрация хлорофилла служит заменой биомассы фитопланктона.",
    "why": "Фитопланктон находится в основании морской пищевой сети, поэтому перемены в том, где он растёт, могут передаваться рыбе, а через неё рыболовству и экономике, которые от неё зависят. Zhao с соавторами (Science, 2025) проанализировали спутниковые данные о хлорофилле в открытом океане с 2003 по 2022 год и обнаружили позеленение в сторону полюсов: к полюсам хлорофилла становилось больше, а субтропические районы Северного полушария его теряли. С помощью индекса Джини, меры неравенства, заимствованной из экономики, они показали, что разрыв между более зелёными и более синими водами вырос, особенно в Северном полушарии, и называют вероятной главной причиной повышение температуры воды. Hong с соавторами (Science Advances, 2025) построили ряд данных о хлорофилле с 2001 по 2023 год для пояса между 45 градусами северной и 45 градусами южной широты и обнаружили широкое снижение, более резкое в прибрежных водах, где частота случаев высокой концентрации хлорофилла падала на 1,78 процента в год. Они связывают этот тренд с потеплением поверхностной воды, которое усиливает расслоение океана и уменьшает приток питательных веществ снизу.",
    "howToRead": "Карта показывает концентрацию хлорофилла, усреднённую за 30 дней с 3 марта по 1 апреля 2025 года, по измерениям прибора для наблюдения за цветом океана на спутнике PACE Национального управления США по аэронавтике и исследованию космического пространства, запущенном 8 февраля 2024 года. Красный и жёлтый цвета означают высокую концентрацию, зелёный среднюю, синий и фиолетовый низкую, по шкале от 0,01 до 20 миллиграммов на кубический метр. Суша показана тёмно-серым. Большие синие и фиолетовые области лежат в субтропиках, где хлорофилла меньше всего, а побережья и высокие широты выделяются зелёным, жёлтым и красным. Одна карта показывает один сезон: у хлорофилла сильный сезонный цикл, а тренды в тексте получены по рядам длиной 20 лет и больше, а не по одному снимку. Другие карточки на этом сайте освещают связанные части картины: «Растворённый кислород», «Морские волны тепла», «Запас тепла океана», «Закисление океана» и «Морское рыболовство».",
    "limits": "Хлорофилл, видимый из космоса, лишь заменяет прямые измерения. Он охватывает только поверхностный слой, облака и морской лёд закрывают обзор, а в прибрежных водах цвет меняют взвешенные наносы, поэтому Zhao с соавторами исключили прибрежные воды. Тренды трудно отделить от естественной изменчивости. Cael с соавторами (Nature, 2023) отмечают, что для обнаружения климатического тренда у фитопланктона считались нужными данные больше чем за 30 лет, но, используя весь цветовой спектр 20-летнего ряда прибора MODIS на спутнике Aqua, они нашли значимые тренды цвета океана на 40 процентах мировой поверхности океана, причём в целом океаны низких широт стали зеленее. Изменение цвета не равно изменению хлорофилла, и этот результат расходится с более поздними исследованиями хлорофилла. Важен и метод. В 2026 году Cael с соавторами (Geophysical Research Letters) проверили идею о том, что зелёные воды становятся зеленее, а синие синее, и не нашли для неё убедительных подтверждений. Тренды хлорофилла оказались гораздо сильнее связаны с потеплением поверхности моря, и потепление океана почти везде сопровождалось снижением поверхностного хлорофилла. Ряд 2025 года, построенный с помощью глубокого обучения, охватывает только пояс от 45 градусов северной до 45 градусов южной широты. PACE измеряет весь спектр отражённого солнечного света, но его ряд начался только в 2024 году, поэтому долгосрочных трендов он пока показать не может.",
    "caption": "Концентрация хлорофилла в поверхностном слое океана, среднее за 30 дней с 3 марта по 1 апреля 2025 года, по данным прибора для наблюдения за цветом океана на спутнике PACE. Красный и жёлтый означают высокую концентрацию, зелёный среднюю, синий и фиолетовый низкую.",
    "credit": "Карта: Студия научной визуализации Национального управления США по аэронавтике и исследованию космического пространства, данные группы обработки данных по биологии океана того же управления, один кадр визуализации «Год хлорофилла по данным PACE», опубликованной 11 июня 2025 года, через Викисклад (https://commons.wikimedia.org/wiki/File:One_Year_of_PACE_OCI_Chlorophyll_%28SVS31345%29.png). Лицензия: общественное достояние. Изображение обрезано снизу и по бокам, чтобы убрать заголовок, шкалу дат и цветовую шкалу, и уменьшено до 1100 на 550 пикселей.",
    "sources": [
      {
        "label": "Студия научной визуализации Национального управления США по аэронавтике и исследованию космического пространства: год хлорофилла по данным PACE, опубликовано 11 июня 2025 года",
        "url": "https://svs.gsfc.nasa.gov/31345/"
      },
      {
        "label": "Field и соавторы, Science (1998): первичная продукция биосферы, объединение наземной и океанической составляющих",
        "url": "https://doi.org/10.1126/science.281.5374.237"
      },
      {
        "label": "Национальная океаническая служба Национального управления океанических и атмосферных исследований США: сколько кислорода даёт океан?",
        "url": "https://oceanservice.noaa.gov/facts/ocean-oxygen.html"
      },
      {
        "label": "Cael и соавторы, Nature (2023): глобальные тренды изменения климата в показателях экологии океана",
        "url": "https://doi.org/10.1038/s41586-023-06321-z"
      },
      {
        "label": "Zhao и соавторы, Science (2025): зелёное зеленее, синее синее, позеленение океана в сторону полюсов за последние два десятилетия",
        "url": "https://doi.org/10.1126/science.adr9715"
      },
      {
        "label": "Kudela, Science (2025): позеленение мирового океана в сторону полюсов (обзорный комментарий)",
        "url": "https://doi.org/10.1126/science.ady6102"
      },
      {
        "label": "Университет Дьюка через EurekAlert! (19 июня 2025 года): позеленение океана у полюсов может изменить рыболовство",
        "url": "https://www.eurekalert.org/news-releases/1087565"
      },
      {
        "label": "Hong и соавторы, Science Advances (2025): снижение зелёности океана и цветения фитопланктона в низких и средних широтах при потеплении климата",
        "url": "https://doi.org/10.1126/sciadv.adx4857"
      },
      {
        "label": "Cael и соавторы, Geophysical Research Letters (2026): хлорофилл поверхности океана, становится ли зелёное зеленее, а синее синее?",
        "url": "https://doi.org/10.1029/2025GL120527"
      }
    ]
  },
  'el-nino': {
    "title": "Эль-Ниньо и Ла-Нинья",
    "meta": "Данные Национального управления океанических и атмосферных исследований США с 1950 по 2026 год и исследования",
    "blurb": "Как тропическая часть Тихого океана колеблется между тёплыми годами Эль-Ниньо и холодными годами Ла-Нинья. С сентября по ноябрь 2026 года океанический индекс Эль-Ниньо достиг 2,73 °C, самого высокого трёхмесячного значения с начала ряда в 1950 году, а прогнозисты ожидают, что сильное или очень сильное Эль-Ниньо продлится с января по март 2027 года.",
    "what": "Эль-Ниньо называют необычное потепление поверхностных вод в центральной и восточной части экваториального Тихого океана, а Ла-Нинья противоположное явление, необычное похолодание тех же вод. Вместе с колебаниями атмосферного давления, ветров и осадков над ними они составляют Эль-Ниньо и Южное колебание. В обычные годы пассаты дуют вдоль экватора на запад, от Южной Америки к Азии, и нагоняют тёплую поверхностную воду к берегам Азии, поэтому уровень моря у Индонезии примерно на полметра выше, чем у Эквадора, а поверхность моря примерно на 8 °C теплее, чем на востоке Тихого океана, где из глубины поднимается холодная, богатая питательными веществами вода. Во время Эль-Ниньо пассаты ослабевают, тёплая вода растекается на восток, слой холодной воды на востоке опускается глубже и подъём глубинных вод приносит её меньше, поэтому поверхность прогревается ещё сильнее. Национальное управление океанических и атмосферных исследований США следит за этими событиями по океаническому индексу Эль-Ниньо, аномалии температуры поверхности моря в районе Ниньо 3.4 в центральной части экваториального Тихого океана, усреднённой за три месяца.",
    "why": "Влияние Эль-Ниньо и Ла-Нинья выходит далеко за пределы Тихого океана. Во время Эль-Ниньо дожди смещаются на восток вслед за тёплой водой: в Перу случаются наводнения, а в Индонезии и Австралии засухи, и смещение главного источника тепла тропической атмосферы меняет погоду в районах, далёких от Тихого океана. Ослабленный подъём глубинных вод сокращает поступление питательных веществ в освещённый слой, первичная продукция падает, и потери передаются вверх по пищевой цепи, вплоть до промыслового рыболовства на востоке Тихого океана; поэтому эта карточка связана с карточками «Фитопланктон и цвет океана» и «Морское рыболовство» в этом атласе. Океан также отдаёт тепло атмосфере. Всемирная метеорологическая организация подтвердила, что 2024 год стал самым тёплым за историю наблюдений, примерно на 1,55 °C выше доиндустриального уровня, и отметила, что кратковременные скачки на фоне долгосрочного потепления могут вызывать природные явления, такие как Эль-Ниньо, длившееся с середины 2023 года до мая 2024 года.",
    "howToRead": "Карта показывает среднюю аномалию температуры поверхности моря с 1 по 30 ноября 2026 года. Fix Planet построил её по ежедневному анализу оптимальной интерполяции температуры поверхности моря, версия 2.1, Национальных центров экологической информации США, на сетке в четверть градуса, с Тихим океаном в центре. Красный цвет означает воду теплее среднего за период с 1971 по 2000 год для тех же дней, синий холоднее; чем темнее цвет, тем больше разница. Суша серая. Длинный тёмно-красный язык вдоль экватора, от линии перемены дат до берегов Южной Америки, и есть Эль-Ниньо. В обсуждении от 10 декабря 2026 года Центр прогнозирования климата США привёл ноябрьские значения: +2,3 °C для индекса Ниньо 3.4, +3,6 °C для района Ниньо 3 восточнее и +5,0 °C для района Ниньо 1+2 у Южной Америки, и отметил, что событие уже соперничает с сильнейшими за историю наблюдений.",
    "limits": "Аномалия зависит от базового периода. Анализ, по которому построена карта, сравнивает каждый день со средним за период с 1971 по 2000 год, а поскольку океаны с тех пор потеплели, большая часть карты выглядит тёплой даже вдали от Тихого океана. Неподвижная база также мешает отличить Эль-Ниньо от этого общего потепления, поэтому в феврале 2026 года Центр прогнозирования климата перешёл на относительный океанический индекс Эль-Ниньо, который сравнивает центральную часть Тихого океана со всеми тропиками. По этому индексу к декабрю 2026 года вероятность того, что событие достигнет +2,5 °C в ноябре, декабре и январе, снизилась до 1 из 4. Традиционный индекс начинается в 1950 году, поэтому в ряду мало очень сильных событий: до 2026 года самые высокие значения приходились на конец 2015 года (2,59 °C) и конец 1997 года (2,37 °C). Как Эль-Ниньо изменится при потеплении климата, ещё изучают. Cai с соавторами (Nature Climate Change, 2014) обнаружили в климатических моделях удвоение частоты экстремальных Эль-Ниньо в ответ на парниковое потепление.",
    "caption": "Средняя аномалия температуры поверхности моря с 1 по 30 ноября 2026 года относительно среднего за период с 1971 по 2000 год. Красный теплее, синий холоднее, суша серая. Тёплый язык вдоль экваториальной части Тихого океана и есть Эль-Ниньо.",
    "credit": "Карта: Fix Planet, по ежедневным данным оптимальной интерполяции температуры поверхности моря, версия 2.1, Национальных центров экологической информации Национального управления океанических и атмосферных исследований США (https://www.ncei.noaa.gov/products/optimum-interpolation-sst). Лицензия: общественное достояние.",
    "sources": [
      {
        "label": "Центр прогнозирования климата Национального управления океанических и атмосферных исследований США: диагностическое обсуждение Эль-Ниньо и Южного колебания, 10 декабря 2026 года",
        "url": "https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_disc_dec2026/ensodisc.shtml"
      },
      {
        "label": "Центр прогнозирования климата Национального управления океанических и атмосферных исследований США: океанический индекс Эль-Ниньо, данные с 1950 года",
        "url": "https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt"
      },
      {
        "label": "Центр прогнозирования климата Национального управления океанических и атмосферных исследований США: переход на относительный океанический индекс Эль-Ниньо (февраль 2026 года)",
        "url": "https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/announcement.php"
      },
      {
        "label": "Тихоокеанская лаборатория морской среды Национального управления океанических и атмосферных исследований США: что такое Эль-Ниньо?",
        "url": "https://www.pmel.noaa.gov/elnino/what-is-el-nino"
      },
      {
        "label": "Национальные центры экологической информации США: оптимальная интерполяция температуры поверхности моря, версия 2.1",
        "url": "https://www.ncei.noaa.gov/products/optimum-interpolation-sst"
      },
      {
        "label": "Всемирная метеорологическая организация (10 января 2025 года): ВМО подтверждает, что 2024 год стал самым тёплым за историю наблюдений, примерно на 1,55 °C выше доиндустриального уровня",
        "url": "https://wmo.int/media/press-release/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level"
      },
      {
        "label": "Cai и соавторы, Nature Climate Change (2014): учащение экстремальных Эль-Ниньо из-за парникового потепления",
        "url": "https://doi.org/10.1038/nclimate2100"
      }
    ]
  },
  'ocean-currents': {
    "title": "Океанические течения и меридиональная циркуляция",
    "meta": "Модель ECCO-2, наблюдения на 26° с. ш. и доклад МГЭИК",
    "blurb": "Как ветровые поверхностные течения и глубинная плотностная циркуляция переносят тепло, соль и питательные вещества по всей планете. Двадцать лет прямых измерений через Атлантику на 26° северной широты показывают ослабление меридиональной циркуляции примерно на 0,7 свердрупа за десятилетие.",
    "what": "Воды океана непрерывно движутся в двух связанных системах. У поверхности господствующие ветры и вращение Земли создают быстрые пограничные течения, такие как Гольфстрим в Северной Атлантике и Куросио в северной части Тихого океана, а также гигантские круговороты и Антарктическое циркумполярное течение. Глубже, от поверхности до дна, действуют более медленные течения, вызванные различиями температуры и солёности, так называемая термохалинная циркуляция. В Северной Атлантике тёплая солёная поверхностная вода течёт на север, отдаёт тепло атмосфере, становится достаточно плотной, чтобы опуститься вниз, и возвращается на юг на глубине. Эта Атлантическая меридиональная опрокидывающая циркуляция переносит на север около 1,2 петаватта тепла, примерно четверть всего переноса тепла к полюсам в системе атмосферы и океана.",
    "why": "Глобальная циркуляция формирует региональный климат, прибрежный уровень моря и морские экосистемы. Тепло, переносимое на север атлантической циркуляцией, смягчает зимы в северо-западной Европе, а её многодесятилетние колебания связаны с осадками в Сахеле, активностью атлантических ураганов и уровнем моря у восточного побережья Соединённых Штатов, что связывает эту карточку с карточками «Теплосодержание океана», «Площадь морского льда» и «Уровень моря» в этом атласе. Глубинное перемешивание также насыщает глубинные воды кислородом и возвращает питательные вещества в освещённый слой, где растёт фитопланктон, связывая течения с карточками «Растворённый кислород» и «Фитопланктон и цвет океана».",
    "howToRead": "На карте показан кадр визуализации «Вечный океан 2», созданной Научной студией визуализации Национального управления по аэронавтике и исследованию космического пространства США по модели оценки циркуляции и климата океана версии 2 с 2021 по 2023 год. Модель объединяет спутниковые измерения с данными буёв и судовых наблюдений. Белые нити показывают течения выше глубины 600 м: яркими лентами выделяются Гольфстрим у восточного побережья Северной Америки, Куросио у Японии, вихри у юга Африки и сплошное кольцо течений вокруг Антарктиды. Более тёмные синие полосы отражают глубинные потоки ниже 600 м.",
    "limits": "Прямые непрерывные измерения циркуляции на всю глубину океана ещё молоды. Самый длинный ряд буйковых станций вдоль 26° северной широты в Атлантике ведётся с апреля 2004 года, и его обновление от октября 2026 года фиксирует тренд ослабления на 0,7 плюс-минус 0,6 свердрупа за десятилетие за двадцать лет. Исследователи Национального океанографического центра Великобритании подчёркивают, что наблюдения нужно продолжать как минимум до 2034 года, чтобы отделить антропогенное ослабление от естественных многодесятилетних колебаний. В субполярной Северной Атлантике программа прямых измерений показала, что основная часть опускания вод происходит в восточных бассейнах, а не в море Лабрадор. Межправительственная группа экспертов по изменению климата оценивает, что атлантическая циркуляция с очень высокой вероятностью ослабнет в XXI веке, при средней уверенности в том, что резкого обрушения до 2100 года не произойдёт.",
    "caption": "Мировые океанические течения на всех глубинах по модели циркуляции и климата океана с 2021 по 2023 год; течения выше 600 м показаны белым, более глубокие ниже 600 м тёмно-синим.",
    "credit": "Визуализация: Научная студия визуализации Национального управления по аэронавтике и исследованию космического пространства США, общественное достояние",
    "sources": [
      {
        "label": "Научная студия визуализации Национального управления по аэронавтике и исследованию космического пространства США (2024): «Вечный океан 2», равнопромежуточная проекция",
        "url": "https://svs.gsfc.nasa.gov/5505/"
      },
      {
        "label": "Лаборатория реактивного движения и Массачусетский технологический институт: оценка циркуляции и климата океана",
        "url": "https://ecco-group.org/"
      },
      {
        "label": "Национальный океанографический центр Великобритании (20 октября 2026 года): новые данные по атлантической циркуляции продолжают показывать тренд ослабления",
        "url": "https://www.noc.ac.uk/news/latest-amoc-data-continues-show-weakening-trend"
      },
      {
        "label": "Наблюдательный разрез на 26° северной широты: измерения Атлантической меридиональной опрокидывающей циркуляции",
        "url": "https://rapid.ac.uk/rapid-26degn-array"
      },
      {
        "label": "Шестой оценочный доклад Межправительственной группы экспертов по изменению климата, рабочая группа I, глава 9: океан, криосфера и изменение уровня моря",
        "url": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9"
      },
      {
        "label": "Lozier и соавторы, Science (2019): пересмотр представлений о меридиональной циркуляции в субполярной Северной Атлантике",
        "url": "https://nora.nerc.ac.uk/id/eprint/522282/"
      },
      {
        "label": "Национальная океаническая служба США: что такое Атлантическая меридиональная опрокидывающая циркуляция?",
        "url": "https://oceanservice.noaa.gov/facts/amoc.html"
      }
    ]
  },
  'sea-surface-salinity': {
    "title": "Солёность поверхности океана",
    "meta": "Спутники Aquarius и SMAP, программа Argo и доклад МГЭИК",
    "blurb": "Как испарение, осадки, речной сток и полярные льды формируют солёность поверхностных вод океана. При средней концентрации около 35 граммов солей на килограмм воды солёность служит глобальным дождемером и управляет глубинной циркуляцией.",
    "what": "Морская вода содержит в среднем около 35 граммов растворённых солей на килограмм, или примерно 3,5% по массе; около 85% растворённых ионов приходится на хлор и натрий, ещё около 10% на магний и сульфаты. Поскольку при испарении соль остаётся в океане, а дожди, речной сток и таяние льдов разбавляют воду, солёность поверхности отражает баланс испарения и притока пресной воды на планете. Наиболее солёные воды открытого океана находятся в тёплых субтропических круговоротах Северной и Южной Атлантики, а наиболее пресные под дождливым экваториальным поясом Тихого океана, у устьев Амазонки и Конго, в Бенгальском заливе и у полярных окраин.",
    "why": "Наряду с температурой солёность определяет плотность морской воды, поэтому её изменения напрямую влияют на опускание плотных вод и работу глубинной циркуляции, связывая эту карточку с материалами об океанических течениях и площади морского льда в этом атласе. Поверхностная солёность также фиксирует сдвиги в глобальном круговороте воды над океаном, где прямых осадкометрических станций почти нет. Многолетние судовые и буйковые наблюдения с 1950 по 2000 год и спутниковые ряды с 2011 года показывают, что солёные субтропические районы с преобладанием испарения в целом становятся ещё более солёными, а более пресные дождливые тропические и субполярные зоны опресняются, что связывает этот слой с теплосодержанием океана и Эль-Ниньо.",
    "howToRead": "На карте показан глобальный кадр в равнопромежуточной проекции из визуализации «Десятилетие солёности поверхности океана», подготовленной Студией научной визуализации Национального управления по аэронавтике и исследованию космического пространства США по спутниковым микроволновым наблюдениям с 2011 по 2021 год. Тёплые жёлтые и оранжевые оттенки выделяют более солёные воды субтропической Атлантики, района стока Средиземного моря и Аравийского моря. Холодные фиолетовые и синие оттенки прослеживают более пресные воды в тропических поясах дождей, шлейфах крупных рек вроде Амазонки и Ганга с Брахмапутрой и у тающего морского льда в высоких широтах.",
    "limits": "Спутниковые радиометры L-диапазона на аппаратах Aquarius (с 2011 по 2015 год) и миссии по измерению влажности почв и солёности SMAP (с 2015 года) измеряют лишь верхний сантиметр воды и теряют точность у берегов, рядом с морским льдом, при сильных радиопомехах и в очень холодных полярных водах. Чтобы наблюдать толщу океана, учёные объединяют спутниковые карты с данными международной сети автономных буёв Argo, которые измеряют температуру и солёность до глубины 2000 м. Региональные сдвиги солёности меняют локальную плотность и уровень моря, хотя вклад солёности в средний глобальный уровень океана невелик, как отмечается в Шестом оценочном докладе Межправительственной группы экспертов по изменению климата.",
    "caption": "Глобальная солёность поверхности океана по спутниковым данным Aquarius и SMAP с 2011 по 2021 год; жёлтые и оранжевые оттенки соответствуют более солёным водам, фиолетовые и синие более пресным.",
    "credit": "Визуализация: Студия научной визуализации Национального управления по аэронавтике и исследованию космического пространства США (SVS 5017), Общественное достояние",
    "sources": [
      {
        "label": "Студия научной визуализации НАСА (2022): десятилетие солёности поверхности океана (SVS 5017)",
        "url": "https://svs.gsfc.nasa.gov/5017/"
      },
      {
        "label": "Портал солёности НАСА: объяснение солёности океана",
        "url": "https://salinity.oceansciences.org/science-salinity.htm"
      },
      {
        "label": "Портал солёности НАСА: набор данных солёности поверхности океана SMAP шестой версии",
        "url": "https://salinity.oceansciences.org/data-smap-v6.htm"
      },
      {
        "label": "Национальная океаническая служба США: почему океан солёный",
        "url": "https://oceanservice.noaa.gov/facts/whysalty.html"
      },
      {
        "label": "Международная программа Argo: о сети профилирующих буёв",
        "url": "https://argo.ucsd.edu/about/"
      },
      {
        "label": "Дьюрак, Вейффелс и Матир, журнал Science (2012): солёность океана показывает усиление глобального круговорота воды с 1950 по 2000 год",
        "url": "https://www.science.org/doi/10.1126/science.1212222"
      },
      {
        "label": "Межправительственная группа экспертов по изменению климата, Шестой оценочный доклад, Рабочая группа I, глава 9",
        "url": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9"
      }
    ]
  },
  'seafloor-topography': {
    "title": "Рельеф морского дна",
    "meta": "Батиметрия, проект «Морское дно 2030», модель ETOPO и спутник SWOT",
    "blurb": "Скрытый под водой рельеф Земли: мелководные континентальные шельфы, срединно-океанические хребты, обширные абиссальные равнины и желоба глубиной почти 11 км. К апрелю 2026 года прямыми промерами было картографировано 28,7% дна Мирового океана.",
    "what": "Под толщей океана скрыт сложный рельеф, сформированный тектоникой плит, вулканизмом и накоплением осадков. Средняя глубина Мирового океана составляет около 3 682 м, меняясь от широких мелководных континентальных шельфов у берегов материков до ровных абиссальных равнин и узких глубоководных желобов, достигающих примерно 10 935 м в Бездне Челленджера Марианского желоба, впервые промеренной в 1875 году. Через Атлантический, Индийский и Тихий океаны протянулись срединно-океанические хребты, где рождается новая океаническая кора.",
    "why": "Рельеф дна направляет глубинные водные массы, усиливает внутреннее приливное перемешивание и определяет зоны подъёма богатых питательными веществами глубинных вод к освещённой поверхности, связывая эту карточку с карточками «Океанические течения и циркуляция» и «Фитопланктон и цвет океана» в этом атласе. Подводные горы, хребты и шельфы также служат основой для морских экосистем, соединяя картографирование дна с карточками «Коралловые рифы» и «Морские охраняемые районы», а также с моделированием цунами и оценками уровня моря.",
    "howToRead": "На карте представлена глобальная равнопромежуточная композиция из серии Blue Marble: Next Generation Обсерватории Земли Национального управления по аэронавтике и исследованию космического пространства США на основе батиметрических данных Генеральной батиметрической карты океанов. Светло-голубые и бирюзовые окаймления показывают мелководные шельфы Юго-Восточной Азии, Европы, Патагонии и Арктики. Извилистые более светлые полосы посередине океанических бассейнов прослеживают срединно-океанические хребты, а самые тёмно-синие участки соответствуют абиссальным равнинам и глубоководным желобам по краям Тихого океана.",
    "limits": "Поскольку свет не проникает в глубокие слои воды, детальное картографирование требует судовых многолучевых эхолотов или автономных подводных аппаратов. По данным Международной гидрографической организации и проекта «Морское дно 2030», к апрелю 2026 года прямыми измерениями было охвачено 28,7% дна Мирового океана после добавления почти 5 млн кв. км за год. На остальной площади глобальные модели, такие как ETOPO 2022, опираются на спутниковую радиолокационную альтиметрию, включая миссию по изучению поверхностных вод и топографии океана, запущенную в декабре 2022 года: первый год её гравиметрических данных позволил выявить абиссальные холмы шириной от 200 до 300 км и тысячи ранее не нанесённых на карты подводных гор с разрешением около 8 км.",
    "caption": "Глобальный рельеф суши и батиметрия океана по данным Blue Marble: Next Generation; светло-голубые полосы показывают мелководные шельфы, более светлые линии в центрах бассейнов отмечают срединно-океанические хребты, а тёмно-синие области соответствуют абиссальным равнинам и желобам.",
    "credit": "Визуализация: Обсерватория Земли Национального управления по аэронавтике и исследованию космического пространства США (Blue Marble: Next Generation, GEBCO), Общественное достояние",
    "sources": [
      {
        "label": "Обсерватория Земли США: карта топографии и батиметрии Blue Marble Next Generation",
        "url": "https://visibleearth.nasa.gov/images/73801/september-blue-marble-next-generation-w-topography-and-bathymetry"
      },
      {
        "label": "Международная гидрографическая организация (2026): картографировано 28,7% дна Мирового океана",
        "url": "https://iho.int/en/global-seabed-mapping-reaches-new-milestone-as-five-million-square-kilometres-added-in-a-year"
      },
      {
        "label": "Генеральная батиметрическая карта океанов (GEBCO): проекты картографирования дна",
        "url": "https://www.gebco.net/about/committees-and-groups/scrum/mapping-projects"
      },
      {
        "label": "Национальные центры экологической информации США: глобальная модель рельефа ETOPO 2022",
        "url": "https://www.ncei.noaa.gov/products/etopo-global-relief-model"
      },
      {
        "label": "Национальная океаническая служба США: что такое батиметрия",
        "url": "https://oceanservice.noaa.gov/facts/bathymetry.html"
      },
      {
        "label": "Национальная океаническая служба США: какова глубина океана",
        "url": "https://oceanservice.noaa.gov/facts/oceandepth.html"
      },
      {
        "label": "Студия научной визуализации США (2025): вертикальный градиент силы тяжести миссии SWOT (SVS 5519)",
        "url": "https://svs.gsfc.nasa.gov/5519/"
      },
      {
        "label": "Ю, Сэндуэлл и соавт., Science (2024): тектоника абиссального дна по данным миссии SWOT",
        "url": "https://www.science.org/doi/10.1126/science.ads4472"
      }
    ]
  },
  'ocean-tides': {
    "title": "Океанские приливы",
    "meta": "Модель приливов, спутниковая альтиметрия, атлас FES2014 и наблюдения",
    "blurb": "Волны планетарного масштаба, вызванные притяжением Луны и Солнца и преобразованные континентами и подводными хребтами. Около 1 тераватта приливной энергии рассеивается в глубоком океане, питая глубинное перемешивание.",
    "what": "Впервые объяснённые Исааком Ньютоном в 1687 году как результат гравитационного притяжения Луны и Солнца, океанские приливы ведут себя не как два простых вздутия, а как глобальная система вращающихся и захваченных берегами волн. Континенты перенаправляют эти волны в бассейновые вихревые структуры со спокойными узлами в открытом океане и усиленным размахом на шельфах и в воронкообразных заливах. Самые высокие приливы на Земле наблюдаются в канадском заливе Фанди у мыса Бёрнткоут-Хед, где перепад уровня превышает 15 м, а в заливе Кука у Анкориджа на Аляске средний размах составляет около 9 м.",
    "why": "Приливы перемешивают прибрежные экосистемы, порождают сильные течения на шельфе и поставляют важную долю энергии, необходимой для перемешивания глубинных вод. Спутниковая альтиметрия миссии Топекс/Посейдон, запущенной в 1992 году, показала, что около 1 тераватта, то есть от 25% до 30% всей диссипации приливной энергии, приходится на глубокий океан над срединно-океаническими хребтами и подводными горами, что напрямую связывает эту карточку с карточками Рельеф морского дна и Океанские течения и циркуляция. Приливное вертикальное перемешивание также поднимает питательные вещества к освещённому поверхностному слою и усиливает прибрежные наводнения, связывая тему с карточками Фитопланктон и цвет океана, Коралловые рифы и Уровень моря.",
    "howToRead": "Карта представляет собой глобальный кадр модели баротропных приливов Мирового океана, подготовленной Студией научной визуализации Национального управления по аэронавтике и исследованию космического пространства Соединённых Штатов. Приподнятые светло-голубые поверхности показывают гребни приливных волн в открытых бассейнах, а яркие высокие кромки у побережий Северо-Западной Европы, Патагонии и Восточной Азии отмечают участки, где мелководные шельфы и заливы усиливают высоту прилива. Более тёмные и ровные участки соответствуют малым амплитудам вокруг узлов вращения.",
    "limits": "Хотя астрономическое воздействие Луны и Солнца поддаётся очень точному прогнозу, реальный уровень воды у берега зависит также от глубины дна, очертаний береговой линии, ветрового нагона и штормовых циклонов. Современные глобальные атласы приливов, такие как модель 2014 года, объединяют десятилетия спутниковой альтиметрии и данных береговых мареографов, однако мелководные эстуарии, полярные шельфовые ледники и внутренние приливы над расчленённым абиссальным дном остаются сложной областью измерений.",
    "caption": "Глобальная модель баротропных океанских приливов Центра космических полётов имени Годдарда; светлые приподнятые полосы отмечают высокие амплитуды на шельфах и вращающиеся гребни волн в открытом океане.",
    "credit": "Визуализация: Студия научной визуализации Национального управления по аэронавтике и исследованию космического пространства США (SVS 4821), Общественное достояние",
    "sources": [
      {
        "label": "Студия научной визуализации Национального управления по аэронавтике и исследованию космического пространства США (2020): Баротропные глобальные океанские приливы (SVS 4821)",
        "url": "https://svs.gsfc.nasa.gov/4821/"
      },
      {
        "label": "Обсерватория Земли Национального управления по аэронавтике и исследованию космического пространства США (2000): Рассеяние приливной энергии",
        "url": "https://science.nasa.gov/earth/earth-observatory/dissipation-of-tidal-energy-654/"
      },
      {
        "label": "Эгберт и Рэй, Nature (2000): Значительное рассеяние приливной энергии в глубоком океане по данным спутниковой альтиметрии",
        "url": "https://www.nature.com/articles/35015531"
      },
      {
        "label": "Лиар и соавт., Ocean Science (2021): Глобальный атлас океанских приливов FES2014",
        "url": "https://os.copernicus.org/articles/17/615/2021/"
      },
      {
        "label": "Национальная океаническая служба США: Что вызывает приливы",
        "url": "https://oceanservice.noaa.gov/education/tutorial_tides/tides02_cause.html"
      },
      {
        "label": "Национальная океаническая служба США: Приливные течения",
        "url": "https://oceanservice.noaa.gov/education/tutorial_currents/02tidal2.html"
      },
      {
        "label": "Национальная океаническая служба США: Где наблюдаются самые высокие приливы",
        "url": "https://oceanservice.noaa.gov/facts/highesttide.html"
      }
    ]
  },
  'coastal-upwelling': {
      "title": "Прибрежный апвеллинг",
      "meta": "Спутниковые наблюдения, климатические модели и океанография",
      "blurb": "Ветры вдоль берегов отгоняют тёплую поверхностную воду в открытый океан и поднимают холодную, богатую питательными веществами глубинную воду. Менее 1% площади океана даёт до 7% морской первичной продукции и 20% мирового улова рыбы.",
      "what": "Прибрежный апвеллинг возникает там, где устойчивые ветры дуют вдоль побережья материка в сторону экватора, а вращение Земли отклоняет поверхностный слой воды от берега. На его место из глубин поднимается холодная плотная вода, обогащающая освещённые прибрежные шельфы нитратами, фосфатами и железом. Четыре крупнейшие восточные системы прибрежного апвеллинга связаны с Калифорнийским, Канарским, Перуанским и Бенгельским течениями.",
      "why": "Хотя четыре главные восточные системы апвеллинга занимают менее 1% поверхности Мирового океана, они обеспечивают до 7% глобальной морской первичной продукции и около 20% мирового промыслового вылова рыбы, напрямую связывая эту карточку с разделами «Фитопланктон и цвет океана», «Морское рыболовство» и «Океанские течения и циркуляция». Поскольку глубинные воды также беднее кислородом и богаче растворённым углекислым газом, сильный апвеллинг тесно связан с разделами «Растворённый кислород и мёртвые зоны», «Закисление океана» и «Эль-Ниньо и Ла-Нинья».",
      "howToRead": "Спутниковый снимок, опубликованный Обсерваторией Земли Национального управления по аэронавтике и исследованию космического пространства США, запечатлел Калифорнийское прибрежное течение 8 февраля 2016 года. Яркие изумрудно-зелёные вихри и полосы вдоль тихоокеанского побережья Северной Америки показывают плотное цветение фитопланктона, подпитываемое холодной глубинной водой, на фоне тёмно-синих, бедных питательными веществами вод открытого Тихого океана.",
      "limits": "Спутниковые снимки цвета океана отражают биологический отклик у поверхности, а не напрямую вертикальную скорость подъёма воды, причём плотные прибрежные туманы и низкая облачность нередко скрывают шлейфы апвеллинга. Климатические расчёты высокого разрешения, опубликованные в 2024 году, показывают более раннее сезонное начало и увеличение продолжительности апвеллинга в главных системах, тогда как его суммарная интенсивность ослабевает ближе к экватору и сохраняется или усиливается в более высоких широтах.",
      "caption": "Спутниковый снимок Калифорнийского прибрежного течения от 8 февраля 2016 года; зелёные вихри показывают цветение фитопланктона в зоне холодного прибрежного апвеллинга.",
      "credit": "Визуализация: Обсерватория Земли Национального управления по аэронавтике и исследованию космического пространства США, Общественное достояние",
      "sources": [
          {
              "label": "Обсерватория Земли Национального управления по аэронавтике и исследованию космического пространства США (2016): Калифорнийское прибрежное течение",
              "url": "https://science.nasa.gov/earth/earth-observatory/california-coastal-current-87575/"
          },
          {
              "label": "Ду и соавторы, Nature Communications (2024): будущие изменения прибрежного апвеллинга и биологической продукции в восточных системах апвеллинга",
              "url": "https://www.nature.com/articles/s41467-024-50570-z"
          },
          {
              "label": "Национальная океаническая служба США: что такое апвеллинг",
              "url": "https://oceanservice.noaa.gov/facts/upwelling.html"
          },
          {
              "label": "Национальная океаническая служба США: учебный раздел о течениях, апвеллинг",
              "url": "https://oceanservice.noaa.gov/education/tutorial_currents/03coastal4.html"
          },
          {
              "label": "Обсерватория Земли Национального управления по аэронавтике и исследованию космического пространства США (2014): планктон и сера в Бенгельском течении",
              "url": "https://science.nasa.gov/earth/earth-observatory/plankton-and-sulfur-in-the-benguela-current-83571/"
          },
          {
              "label": "Обсерватория Земли Национального управления по аэронавтике и исследованию космического пространства США (2004): светлые воды у берегов Перу",
              "url": "https://science.nasa.gov/earth/earth-observatory/bright-waters-off-peru-4268/"
          }
      ]
  },
  "ocean-eddies": {
    "title": "Океанские вихри",
    "meta": "Спутниковая альтиметрия и океанография",
    "blurb": "Океанские вихри представляют собой круговые течения воды, отделяющиеся от более крупных потоков. Они перемешивают тепло, соль и питательные вещества в море, и более половины кинетической энергии океанической циркуляции сосредоточено в поле мезомасштабных вихрей.",
    "what": "Вихрь представляет собой круговое течение воды. Общий поток океана иногда отсекает участки течения и образует такие вращающиеся круги. Мезомасштабные вихри часто называют погодой океана: их типичный горизонтальный размер составляет менее 100 км, а время жизни порядка месяца. Помимо обособленных вихрей, мезомасштабное поле включает множество нитей, струй и спиралей.",
    "why": "Вращательное движение вихрей поднимает к поверхности питательные вещества, которые обычно находятся в более холодных глубинных водах, после чего может начаться цветение планктона, что связывает эту карточку с разделами «Фитопланктон и цвет океана» и «Прибрежный апвеллинг». Вихри также переносят воду с её температурой и содержанием солей на большие расстояния, а в Южном океане на них приходится большая часть океанического переноса тепла к полюсу через Антарктическое циркумполярное течение, что связывает эту карточку с разделами «Океанические течения и меридиональная циркуляция», «Запас тепла океана» и «Солёность поверхности океана».",
    "howToRead": "На карте показан один кадр плоской визуализации аномалий высоты поверхности моря, опубликованной Студией научной визуализации Национального управления по аэронавтике и исследованию космического пространства США 16 мая 2025 года. Она основана на измерениях высоты поверхности моря спутниковыми альтиметрами этого управления и его партнёров. Тёмно-синий цвет показывает, где поверхность моря ниже среднего уровня, а красный показывает, где она выше среднего. Многочисленные небольшие круглые пятна синего и красного цвета, рассеянные по океанам, представляют собой поверхностный след вихрей, наиболее отчётливый вдоль сильных течений, таких как Гольфстрим в Северной Атлантике и Куросио к востоку от Японии.",
    "limits": "Высота поверхности моря показывает след, который вихри оставляют на поверхности, а не движение воды на глубине. Один кадр запечатлевает один момент, поэтому отдельные вихри перемещаются, растут и исчезают от недели к неделе. Цветовая шкала исходной визуализации охватывает значения от 0,3 м ниже до 0,3 м выше средней высоты. Серым цветом показаны суша и морской лёд.",
    "caption": "Глобальная карта аномалий высоты поверхности моря по данным спутниковой альтиметрии; небольшие круглые красные и синие пятна отмечают вихри, где поверхность моря выше или ниже среднего уровня.",
    "credit": "Визуализация: Студия научной визуализации Национального управления по аэронавтике и исследованию космического пространства США (SVS 5504), Общественное достояние",
    "sources": [
      {
        "label": "Студия научной визуализации Национального управления по аэронавтике и исследованию космического пространства США (2025): аномалии высоты поверхности моря (SVS 5504)",
        "url": "https://svs.gsfc.nasa.gov/5504/"
      },
      {
        "label": "Национальная океаническая служба США: что такое вихрь",
        "url": "https://oceanservice.noaa.gov/facts/eddy.html"
      },
      {
        "label": "Лаборатория геофизической гидродинамики Национального управления океанических и атмосферных исследований США: мезомасштабные вихри океана",
        "url": "https://www.gfdl.noaa.gov/ocean-mesoscale-eddies/"
      }
    ]
  },
  ...oceanBlueCopy.ru,
};

const pl: Record<OceanAtlasSlug, OceanAtlasCopy> = {
  'ocean-acidification': {
    title: 'Zakwaszenie oceanu',
    meta: 'OceanSODA-ETHZ · zmiana pH powierzchni · 1985-1989 do 2020-2024',
    blurb:
      'O ile zmieniło się pH powierzchni oceanu od końca lat 80. do początku lat 20. Trend chemii węglanowej, nie temperatura i nie mapa zanieczyszczeń.',
    detailShort:
      'Mapa to zmiana powierzchniowego pH OceanSODA-ETHZ v2025 od średniej z lat 1985-1989 do średniej z lat 2020-2024. Wartość ujemna oznacza zakwaszenie. Szacunek około 0,1 jednostki pH od około 1750 roku nadal pochodzi z IPCC AR6 i NOAA PMEL. Sieć obserwacji opisuje NOAA Ocean Acidification Program.',
  },
  'dissolved-oxygen': {
    title: 'Tlen rozpuszczony',
    meta: 'NOAA WOA23 · minimum tlenu rozpuszczonego · 100-1000 m',
    blurb:
      'Najniższy tlen rozpuszczony między 100 a 1000 metrów w klimatologii World Ocean Atlas 2023. Otwarty ocean, nie przybrzeżne martwe strefy.',
    detailShort:
      'Mapa to minimum tlenu rozpuszczonego World Ocean Atlas 2023 między 100 a 1000 m, w mikromolach na kilogram, klimatologia 1965-2022. IPCC SROCC opisuje ubytek tlenu w górnych 1000 m i ekspansję stref minimum. Hipoksja przybrzeżna zostaje na stronie zanieczyszczeń.',
  },
  'sea-ice-extent': {
    title: 'Zasięg lodu morskiego',
    meta: 'NSIDC G02135 · koncentracja · Arktyka, marzec 2026 · Antarktyka, wrzesień 2025',
    blurb:
      'Koncentracja lodu morskiego: niedawny marzec w Arktyce i wrzesień na Antarktyce, obok siebie. Pokrywa lodowa oceanu, nie temperatura powierzchni i nie lód lądowy.',
    detailShort:
      'Mapa to miesięczna koncentracja NSIDC Sea Ice Index (G02135 v4). Po lewej Arktyka w marcu 2026, po prawej Antarktyka we wrześniu 2025. Liczba to procenty. Zasięg powyżej 15 procent i porównanie z medianą 1981-2010 zostają w omówieniach Sea Ice Today.',
  },
  'sea-level': {
    title: 'Poziom morza',
    meta: 'NOAA LSA · trend regionalny · milimetry na rok',
    blurb:
      'Gdzie powierzchnia oceanu podnosi się szybciej albo wolniej, w milimetrach na rok. Średnia dla całego oceanu, którą podaje ta strona, pochodzi z portalu NASA Sea Level Change.',
    detailShort:
      'Mapa to regionalny trend NOAA Laboratory for Satellite Altimetry z lat 1992,96-2025,10, w milimetrach na rok. Globalne tempo około 3,7 mm/rok za 2006-2018 to ocena IPCC AR6; szereg tej średniej publikuje portal NASA Sea Level Change. To nie jeden dzień mareografu i nie temperatura powierzchni.',
  },
  'marine-heatwaves': {
    title: 'Morskie fale upałów',
    meta: 'NOAA CRW · anomalia temperatury powierzchni · 5 km',
    blurb:
      'Gdzie powierzchnia morza 25 września 2026 była cieplejsza albo chłodniejsza niż zwykle. Anomalia NOAA Coral Reef Watch, nie mapa kategorii fal upałów.',
    detailShort:
      'Mapa to dobowa anomalia temperatury powierzchni morza NOAA Coral Reef Watch, 5 km, 25 września 2026, w stopniach Celsjusza. Fala upałów to dłuższe zdarzenie, gdy region pozostaje znacznie cieplejszy od normy sezonowej. Kategorie takich zdarzeń wyjaśnia NOAA Physical Sciences Laboratory; tej płyty one nie dotyczą. Osobny tracker prowadzi marineheatwaves.org.',
  },
  'ocean-heat-content': {
    title: 'Zawartość ciepła oceanu',
    meta: 'NOAA NCEI · anomalia 0-700 m · 2025',
    blurb: 'Ciepło w górnych 700 metrach w 2025 roku: anomalia w każdej komórce 1°, według NOAA NCEI.',
    detailShort:
      'Mapa to roczna anomalia zawartości ciepła NOAA NCEI w warstwie 0-700 m za 2025 rok. Liczba to 10¹⁸ dżuli w komórce 1°. NCEI publikuje też serię 0-2000 m. NASA i Climate.gov pokazują sumę globalną w czasie. Około 90 procent nadmiaru ciepła w systemie klimatycznym magazynuje ocean (IPCC AR6).',
  },
  'coral-reefs': {
    title: 'Rafy koralowe',
    meta: 'GCRMN 2020 · NOAA Coral Reef Watch · status twardych korali',
    blurb:
      'Jakie jest dziś pokrycie raf twardymi koralami i jak stres cieplny powoduje ich bielenie: na podstawie globalnego monitoringu i obserwacji satelitarnych.',
    detailShort:
      'Raport Globalnej Sieci Monitorowania Raf Koralowych (GCRMN) Status of Coral Reefs of the World: 2020 to główne ilościowe podsumowanie stanu raf na świecie. Około 14 procent światowego twardego korala ubyło z raf w 2009-2018 (GCRMN, Status of Coral Reefs of the World: 2020). Stres cieplny, który może poprzedzać bielenie, śledzi z satelitów program NOAA Coral Reef Watch w rozdzielczości 5 km. Odbudowa korali to działanie z zakresu zarządzania, a raport pokazuje stan samych raf.',
  },
  'marine-fisheries': {
    title: 'Rybołówstwo morskie',
    meta: 'FAO SOFIA · status stad morskich · połowy',
    blurb: 'Jak radzą sobie oceniane stada ryb morskich: według globalnych danych FAO o stanie stad.',
    detailShort:
      'Raport FAO The State of World Fisheries and Aquaculture (SOFIA) to najważniejsza globalna ocena rybołówstwa i akwakultury. 35,5 procent ocenionych stad rybołówstwa morskiego sklasyfikowano jako przełowione (przegląd FAO 2025; stan 2021). Raporty są dostępne na stronie FAO i w repozytorium Open Knowledge, a baza FishStat uzupełnia je statystykami połowów. Selektywne narzędzia połowowe i morskie obszary chronione to sposoby rozwiązywania problemu, a dane FAO pokazują stan samych stad.',
  },
  'marine-protected-areas': {
    "title": "Morskie obszary chronione",
    "meta": "Udział oceanu pod ochroną, aktualizacja z grudnia 2026 roku",
    "blurb": "Jaka część Oceanu Światowego leży w morskich obszarach chronionych i innych obszarowych środkach ochrony. Według grudniowej aktualizacji Protected Planet z 2026 roku pod ochroną jest 10,01 procent oceanu, przy celu 30 procent do 2030 roku.",
    "what": "Protected Planet to światowe źródło statystyk o obszarach chronionych i innych skutecznych obszarowych środkach ochrony; serwis jest aktualizowany co miesiąc na podstawie zgłoszeń rządów, organizacji pozarządowych, właścicieli ziemi i społeczności. Wskaźniki pokrycia oblicza na podstawie Światowej Bazy Danych o Obszarach Chronionych i Objętych Ochroną Światowe Centrum Monitorowania Ochrony Przyrody Programu Narodów Zjednoczonych do spraw Środowiska. W grudniowej aktualizacji z 2026 roku Protected Planet wymienia 17 439 morskich obszarów chronionych, które obejmują 9,73 procent oceanu, oraz 268 obszarów morskich objętych innymi skutecznymi obszarowymi środkami ochrony, które obejmują dodatkowe 0,28 procent. Razem obejmują 10,01 procent oceanu, czyli 36 332 684 km².",
    "why": "W grudniu 2022 roku strony Konwencji o różnorodności biologicznej przyjęły cel 3 Kunmingsko-Montrealskich Globalnych Ram Różnorodności Biologicznej: do 2030 roku co najmniej 30 procent obszarów przybrzeżnych i morskich ma być skutecznie chronione i zarządzane przez obszary chronione oraz inne skuteczne obszarowe środki ochrony. Wcześniejszy cel dla mórz wynosił 10 procent. Raport Protected Planet Report 2024, przygotowany przez Światowe Centrum Monitorowania Ochrony Przyrody Programu Narodów Zjednoczonych do spraw Środowiska i Międzynarodową Unię Ochrony Przyrody, wykazał pokrycie 8,44 procent obszarów morskich i przybrzeżnych i obliczył, że do osiągnięcia 30 procent potrzeba jeszcze 21,56 procent, czyli 78,26 miliona km². Raport wymienia też 31 państw i terytoriów, w których pokrycie na morzu przekracza 30 procent. Program Narodów Zjednoczonych do spraw Środowiska pisze, że obszary chronione i zachowywane odgrywają kluczową rolę w powstrzymaniu i odwróceniu utraty różnorodności biologicznej.",
    "howToRead": "Fotografia ilustruje środowisko morskie i nie zawiera danych, dlatego liczby podano w tekście. Każdy procent oznacza udział w powierzchni oceanu. Protected Planet liczy osobno obszary chronione i inne skuteczne obszarowe środki ochrony oraz usuwa nakładanie się, aby obszar o kilku statusach był liczony raz. Ocean jest pokazany w dwóch częściach. Wody krajowe sięgają granicy wyłącznej strefy ekonomicznej, 200 mil morskich od linii podstawowej wybrzeża, i stanowią 39 procent oceanu; 22,85 procent z nich leży w obszarach chronionych lub objętych innymi skutecznymi obszarowymi środkami ochrony. Obszary poza jurysdykcją krajową, czyli morze otwarte i dno morskie poza wodami krajowymi, stanowią 61 procent oceanu, a objęte jest 1,45 procent z nich. Porozumienie Organizacji Narodów Zjednoczonych o morskiej różnorodności biologicznej poza jurysdykcją krajową weszło w życie 17 stycznia 2026 roku i pozwala jego stronom proponować tam morskie obszary chronione.",
    "limits": "Pokrycie mierzy powierzchnię i niewiele mówi o tym, co dzieje się wewnątrz. Protected Planet wskazuje, że takie obszary przynoszą korzyść różnorodności biologicznej tylko wtedy, gdy są dobrze zarządzane. Według metodyki Przewodnika po morskich obszarach chronionych raport Protected Planet Report 2024 ustalił, że 5,7 procent oceanu leży w morskich obszarach chronionych, w których zarządzanie jest wdrożone lub aktywnie prowadzone, a 2,8 procent w obszarach w pełni lub w wysokim stopniu chronionych, gdzie eksploatacja zasobów jest zakazana albo dozwolona tylko lekka, o małym łącznym oddziaływaniu. Skuteczność zarządzania oceniono dla 1,26 procent strefy morskiej. Liczby zależą też od metody. Protected Planet pomija obszary proponowane, tworzy bufor wokół obszarów zgłoszonych tylko jako punkty i liczy na jednej globalnej mapie bazowej, więc wyniki mogą się nieznacznie różnić od statystyk krajowych. Pokrycie zmienia się z miesiąca na miesiąc, a raport zauważa, że rośnie zarówno przez nowe ustanowienia, jak i przez uznanie środków ochrony istniejących wcześniej. Wartość 8,44 procent z 2024 roku i wartość 10,01 procent z grudnia 2026 roku pochodzą z różnych publikacji i dat, więc są dwoma osobnymi odczytami.",
    "caption": "Ryby rafowe na głębokości 90 metrów u atolu Kure, w obrębie narodowego pomnika morskiego Papahānaumokuākea na Północno-Zachodnich Wyspach Hawajskich, 17 września 2015 roku. Kadr z filmu.",
    "credit": "Zdjęcie: Richard L. Pyle, kadr z filmu nakręconego 17 września 2015 roku, za pośrednictwem Wikimedia Commons (https://commons.wikimedia.org/wiki/File:100%25_reef-fish_Endemism_at_90_m_off_Kure_Atoll.jpg). Licencja: Domena publiczna, Creative Commons Zero 1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Obraz przeskalowano do 1200 na 675 pikseli.",
    "sources": [
      {
        "label": "Protected Planet: morskie obszary chronione i zachowywane",
        "url": "https://www.protectedplanet.net/en/thematic-areas/marine-protected-areas"
      },
      {
        "label": "Protected Planet: światowe statystyki obszarów chronionych i innych skutecznych obszarowych środków ochrony, aktualizacja z grudnia 2026 roku",
        "url": "https://www.protectedplanet.net/en"
      },
      {
        "label": "Protected Planet: jak oblicza się pokrycie obszarami chronionymi i innymi skutecznymi obszarowymi środkami ochrony",
        "url": "https://www.protectedplanet.net/en/resources/calculating-protected-area-coverage"
      },
      {
        "label": "Światowe Centrum Monitorowania Ochrony Przyrody Programu Narodów Zjednoczonych do spraw Środowiska i Międzynarodowa Unia Ochrony Przyrody: raport Protected Planet Report 2024",
        "url": "https://digitalreport.protectedplanet.net/"
      },
      {
        "label": "Program Narodów Zjednoczonych do spraw Środowiska: świat musi działać szybciej, by chronić 30 procent planety do 2030 roku (komunikat prasowy)",
        "url": "https://www.unep.org/en/news-and-stories/press-release/world-must-act-faster-protect-30-planet-2030"
      },
      {
        "label": "Sekretariat Konwencji o różnorodności biologicznej: Kunmingsko-Montrealskie Globalne Ramy Różnorodności Biologicznej, cel 3",
        "url": "https://www.cbd.int/gbf/targets/3"
      },
      {
        "label": "Organizacja Narodów Zjednoczonych: Porozumienie o morskiej różnorodności biologicznej poza jurysdykcją krajową",
        "url": "https://www.un.org/bbnjagreement/en"
      }
    ]
  },
  'ocean-plastic': {
    "title": "Plastik w oceanie",
    "meta": "Badania i szacunki z lat od 2021 do 2026",
    "blurb": "Ile plastiku jest w oceanie i skąd się bierze. Według badania z 2023 roku na powierzchni oceanów w 2019 roku unosiło się 171 bilionów cząstek plastiku o łącznej masie 2,3 miliona ton, a inwentaryzacja z 2024 roku wskazuje, że w 2020 roku do środowiska trafiło 52,1 miliona ton odpadów plastikowych.",
    "what": "Plastik w oceanie opisuje kilka odrębnych pomiarów i każdy liczy coś innego. Eriksen i współautorzy (PLOS ONE, 2023) zamienili połowy sieciami powierzchniowymi i obserwacje wizualne w szereg czasowy i oszacowali, że w 2019 roku w oceanach świata unosiło się około 171 bilionów cząstek plastiku o masie 2,3 miliona ton, głównie mikroplastiku. Cottom, Cook i Velis (Nature, 2024) opracowali inwentaryzację źródeł lądowych i oszacowali, że w 2020 roku do środowiska trafiło 52,1 miliona ton odpadów plastikowych, z czego 57 procent spalono na otwartym powietrzu. Organizacja Współpracy Gospodarczej i Rozwoju oszacowała, że w 2019 roku do środowiska wodnego przedostało się 6,1 miliona ton odpadów plastikowych, a do oceanu trafiło 1,7 miliona ton. Ilość odpadów plastikowych leżących obecnie w morzach i oceanach oceniła na 30 milionów ton, a nagromadzonych w rzekach na 109 milionów ton. Tylko dla mikroplastiku badanie z 2026 roku w czasopiśmie Science oszacowało, że rzeki dostarczyły do oceanu około 263 000 ton w 2022 roku.",
    "why": "Plastik w morzu utrzymuje się długo i rozpada się na coraz mniejsze kawałki, więc to, co trafia tam teraz, powiększa zasób, który zostaje na dziesięciolecia. Organizacja Współpracy Gospodarczej i Rozwoju zauważa, że plastik już nagromadzony w rzekach oznacza, że wycieki do oceanu będą trwać jeszcze przez dziesięciolecia, nawet jeśli odpady niewłaściwie zagospodarowane uda się znacznie ograniczyć. Rzeki są jedną z głównych dróg. Meijer i współautorzy (Science Advances, 2021) oszacowali, że ponad 1000 rzek odpowiada za 80 procent światowych rocznych emisji plastiku z rzek do oceanu, które wynoszą od 0,8 do 2,7 miliona ton rocznie, a małe rzeki miejskie należą do najbardziej zanieczyszczających. Według badania w Science z 2026 roku 96 procent rzecznego wynosu mikroplastiku do oceanu pochodziło z krajów rozwijających się. Od 2022 roku rządy negocjują prawnie wiążący traktat o zanieczyszczeniu plastikiem, w tym w środowisku morskim. Sesja w Genewie zakończyła się 15 sierpnia 2025 roku bez konsensusu co do tekstu. Jednodniowa sesja 7 lutego 2026 roku zajmowała się wyłącznie sprawami organizacyjnymi, bez negocjacji merytorycznych, a kolejna sesja negocjacyjna jest zaplanowana na okres od 14 do 23 marca 2027 roku w Nairobi.",
    "howToRead": "Mapa pochodzi z pracy Eriksen i współautorów (PLOS ONE, 2014). Pokazuje modelowaną gęstość pływających kawałków plastiku na kilometr kwadratowy w czterech klasach wielkości, na podstawie 24 wypraw z lat od 2007 do 2013; pięć subtropikalnych wirów wyróżnia się strefami zwiększonej gęstości. Mapa jest starsza niż liczby w tekście: to badanie oszacowało co najmniej 5,25 biliona kawałków o masie 268 940 ton, a badanie z 2023 roku jest odrębnym, późniejszym szacunkiem, więc obie sumy nie pokazują zmierzonej zmiany. Każdą liczbę trzeba czytać według tego, co liczy. Plastik unoszący się na powierzchni oraz plastik leżący w morzach i rzekach to zasoby. Odpady emitowane z lądu i wycieki do rzek i oceanu to przepływy roczne. Liczb cząstek i mas, zasobów i przepływów oraz mikroplastiku i makroplastiku nie wolno dodawać do siebie. Inne karty na tej stronie obejmują części tego obrazu: „Niekontrolowane odpady plastikowe”, „Rzeczne bariery przechwytujące”, „The Ocean Cleanup”, „Zbiór porzuconych narzędzi połowowych”, „Śmieci morskie z kosmosu” i „Traktat ONZ o plastiku”.",
    "limits": "Szacunki bardzo się różnią. Przegląd z 2026 roku w Environmental Research Letters zebrał 22 światowe szacunki zasobów plastiku w morskich zbiornikach z 14 badań. Dla powierzchni oceanu 12 szacunków rozciąga się na trzy rzędy wielkości, jedyny szacunek dla słupa wody wynosi od 40 do 90 milionów ton, a jedyny szacunek dla dna oceanu od 3 do 11 milionów ton. Autorzy wnioskują, że pełny bilans masy przy obecnej wiedzy wiąże się ze znaczną niepewnością. Ważna jest też wielkość cząstek. Badanie z 2025 roku w Nature zmierzyło nanoplastik, czyli cząstki mniejsze niż jeden mikrometr, na przekroju przez północny Atlantyk i oszacowało, że warstwa mieszana umiarkowanej i subtropikalnej części północnego Atlantyku może zawierać 27 milionów ton, czyli tyle samo co wcześniejsze szacunki większego plastiku dla całego Atlantyku lub całego oceanu, albo więcej. Liczby 171 bilionów cząstek i 2,3 miliona ton dotyczą drobnego plastiku w warstwie powierzchniowej w 2019 roku, z przedziałem od 82 do 358 bilionów cząstek i od 1,1 do 4,9 miliona ton. Liczba 52,1 miliona ton, z przedziałem od 48,3 do 56,3, obejmuje pięć źródeł lądowych, więc nie uwzględnia narzędzi połowowych utraconych na morzu, i liczy emisje do środowiska jako całości, na lądzie i w wodzie. Satelity potrafią mapować ogniska pływających śmieci: badanie z 2024 roku w Nature Communications śledziło metrowe skupiska pływających odpadów na 300 000 zdjęć Morza Śródziemnego i wykazało, że ulewne deszcze w dużej mierze decydują o dopływie śmieci z lądu. Niepewne jest także usuwanie plastiku. Badanie modelowe z 2026 roku w Communications Earth & Environment wykazało, że zatrzymanie nowych wpływów do morza do 2050 roku i usunięcie już pływających makroplastików może nie zapobiec znacznemu gromadzeniu się mikroplastiku; roczne koszty sprzątania oszacowało na od 0,1 do 5,6 miliarda euro. Jeden z jego autorów pracuje w The Ocean Cleanup.",
    "caption": "Modelowana gęstość pływających kawałków plastiku na kilometr kwadratowy w czterech klasach wielkości, na podstawie 24 wypraw z lat od 2007 do 2013. Pięć subtropikalnych wirów wyróżnia się strefami zwiększonej gęstości.",
    "credit": "Mapa: Marcus Eriksen i współautorzy, rycina 2 artykułu opublikowanego w PLOS ONE w 2014 roku (https://doi.org/10.1371/journal.pone.0111913). Licencja: domena publiczna, Creative Commons Zero 1.0 (https://creativecommons.org/publicdomain/zero/1.0/).",
    "sources": [
      {
        "label": "Eriksen i współautorzy, PLOS ONE (2023): rosnący plastikowy smog, według szacunków ponad 170 bilionów cząstek plastiku unoszących się w oceanach świata. Potrzebne pilne rozwiązania",
        "url": "https://doi.org/10.1371/journal.pone.0281596"
      },
      {
        "label": "Eriksen i współautorzy, PLOS ONE (2014): zanieczyszczenie plastikiem oceanów świata, ponad 5 bilionów kawałków plastiku o masie ponad 250 000 ton unoszących się na morzu",
        "url": "https://doi.org/10.1371/journal.pone.0111913"
      },
      {
        "label": "Cottom, Cook i Velis, Nature (2024): inwentaryzacja emisji zanieczyszczeń makroplastikiem od poziomu lokalnego do globalnego",
        "url": "https://www.nature.com/articles/s41586-024-07758-6"
      },
      {
        "label": "Meijer i współautorzy, Science Advances (2021): ponad 1000 rzek odpowiada za 80 procent światowych emisji plastiku z rzek do oceanu",
        "url": "https://www.science.org/doi/10.1126/sciadv.aaz5803"
      },
      {
        "label": "Qin i współautorzy, Science (2026): impulsowe wzbogacenie napędzane hydroklimatem nasila rzeczny eksport mikroplastiku w krajach rozwijających się",
        "url": "https://www.science.org/doi/10.1126/science.aeb4487"
      },
      {
        "label": "Organizacja Współpracy Gospodarczej i Rozwoju (2022): zanieczyszczenie plastikiem nieustannie rośnie, a gospodarka odpadami i recykling nie nadążają (komunikat prasowy do raportu „Globalne perspektywy dla plastiku”)",
        "url": "https://www.oecd.org/en/about/news/press-releases/2022/02/plastic-pollution-is-growing-relentlessly-as-waste-management-and-recycling-fall-short.html"
      },
      {
        "label": "ten Hietbrink i współautorzy, Nature (2025): stężenia nanoplastiku w północnym Atlantyku",
        "url": "https://www.nature.com/articles/s41586-025-09218-1"
      },
      {
        "label": "Zhu, Law i Hoffman, Environmental Research Letters (2026): porównanie szacunków zasobów plastiku w różnych światowych zbiornikach morskich",
        "url": "https://doi.org/10.1088/1748-9326/ae74e5"
      },
      {
        "label": "Cózar i współautorzy, Nature Communications (2024): dowód koncepcji nowego czujnika do monitorowania śmieci morskich z kosmosu",
        "url": "https://www.nature.com/articles/s41467-024-48674-7"
      },
      {
        "label": "Uehara, Cordier i Lebreton, Communications Earth & Environment (2026): powstrzymanie wpływu plastiku do morza do 2050 roku jest konieczne, ale niewystarczające, by uniknąć gromadzenia się mikroplastiku",
        "url": "https://www.nature.com/articles/s43247-026-04054-1"
      },
      {
        "label": "Program Narodów Zjednoczonych do spraw Środowiska (15 sierpnia 2025): rozmowy o światowym traktacie w sprawie zanieczyszczenia plastikiem zakończone bez konsensusu",
        "url": "https://www.unep.org/en/news-and-stories/press-release/talks-global-plastic-pollution-treaty-adjourn-without-consensus"
      },
      {
        "label": "Program Narodów Zjednoczonych do spraw Środowiska: trzecia część piątej sesji Międzyrządowego Komitetu Negocjacyjnego w sprawie zanieczyszczenia plastikiem (7 lutego 2026 roku)",
        "url": "https://www.unep.org/en/inc-plastic-pollution/sessions/third-part-fifth-session"
      },
      {
        "label": "Program Narodów Zjednoczonych do spraw Środowiska: czwarta część piątej sesji Międzyrządowego Komitetu Negocjacyjnego w sprawie zanieczyszczenia plastikiem (od 14 do 23 marca 2027 roku)",
        "url": "https://www.unep.org/en/inc-plastic-pollution/sessions/fourth-part-fifth-session"
      }
    ]
  },
  'phytoplankton': {
    "title": "Fitoplankton i barwa oceanu",
    "meta": "Dane satelitarne i badania z lat od 2023 do 2026",
    "blurb": "Gdzie ocean zielenieje od mikroskopijnych glonów i jak to się zmienia. Fitoplankton wytwarza około połowy produkcji pierwotnej planety, a badanie z 2025 roku oparte na danych satelitarnych z lat od 2003 do 2022 wykazało, że oceany polarne zielenieją, a wody subtropikalne tracą chlorofil.",
    "what": "Fitoplankton to mikroskopijne glony i bakterie, które dryfują w oświetlonej warstwie powierzchniowej morza i prowadzą fotosyntezę. Field i współautorzy (Science, 1998) oszacowali światową produkcję pierwotną netto na 104,9 miliarda ton węgla rocznie, przy mniej więcej równym udziale lądu i oceanu. Narodowa Administracja Oceaniczna i Atmosferyczna Stanów Zjednoczonych zauważa, że mniej więcej połowa produkcji tlenu na Ziemi pochodzi z oceanu, głównie z planktonu, a jedna maleńka bakteria, Prochlorococcus, wytwarza do 20 procent tlenu w biosferze. Mniej więcej tyle samo tlenu zużywają z powrotem organizmy morskie. Fitoplankton zawiera chlorofil, barwnik, który pochłania światło niebieskie i odbija zielone, dlatego tam, gdzie jest go dużo, woda z kosmosu wygląda na bardziej zieloną. Satelity mierzą tę barwę oceanu, a obliczone z niej stężenie chlorofilu zastępuje pomiar biomasy fitoplanktonu.",
    "why": "Fitoplankton stoi u podstawy morskiej sieci pokarmowej, więc zmiana miejsc, w których rośnie, może przenosić się na ryby, a przez nie na rybołówstwo i gospodarki od niego zależne. Zhao i współautorzy (Science, 2025) przeanalizowali satelitarne dane o chlorofilu nad otwartym oceanem z lat od 2003 do 2022 i stwierdzili zielenienie w kierunku biegunów: ku biegunom chlorofilu przybywało, a subtropikalne obszary półkuli północnej go traciły. Za pomocą współczynnika Giniego, miary nierówności zapożyczonej z ekonomii, wykazali, że różnica między wodami bardziej zielonymi i bardziej niebieskimi wzrosła, zwłaszcza na półkuli północnej, i jako najbardziej prawdopodobną główną przyczynę wskazują wzrost temperatury wody. Hong i współautorzy (Science Advances, 2025) zbudowali serię danych o chlorofilu z lat od 2001 do 2023 dla pasa między 45 stopniem szerokości północnej a 45 stopniem szerokości południowej i stwierdzili powszechny spadek, wyraźniejszy w wodach przybrzeżnych, gdzie częstość epizodów wysokiego stężenia chlorofilu malała o 1,78 procent rocznie. Wiążą ten trend z ocieplaniem się wody powierzchniowej, które wzmacnia uwarstwienie oceanu i ogranicza dopływ składników odżywczych z głębi.",
    "howToRead": "Mapa pokazuje stężenie chlorofilu uśrednione z 30 dni, od 3 marca do 1 kwietnia 2025 roku, zmierzone przez instrument do obserwacji barwy oceanu na satelicie PACE Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej, wystrzelonym 8 lutego 2024 roku. Kolor czerwony i żółty oznacza wysokie stężenie, zielony średnie, a niebieski i fioletowy niskie, w skali od 0,01 do 20 miligramów na metr sześcienny. Ląd jest ciemnoszary. Duże niebieskie i fioletowe obszary leżą w strefie subtropikalnej, gdzie chlorofilu jest najmniej, a wybrzeża i wyższe szerokości geograficzne wyróżniają się zielenią, żółcią i czerwienią. Jedna mapa to jedna pora roku: chlorofil ma silny cykl sezonowy, a trendy opisane w tekście pochodzą z serii obejmujących 20 lat lub więcej, a nie z jednego obrazu. Inne karty na tej stronie opisują powiązane części obrazu: Tlen rozpuszczony, Morskie fale upałów, Zawartość ciepła oceanu, Zakwaszenie oceanu i Rybołówstwo morskie.",
    "limits": "Chlorofil widziany z kosmosu jest tylko wskaźnikiem zastępczym. Obejmuje wyłącznie warstwę powierzchniową, chmury i lód morski zasłaniają widok, a w wodach przybrzeżnych barwę zmieniają zawieszone osady, dlatego Zhao i współautorzy pominęli wody przybrzeżne. Trendy trudno oddzielić od naturalnej zmienności. Cael i współautorzy (Nature, 2023) zauważają, że do wykrycia trendu klimatycznego u fitoplanktonu uważano za potrzebne ponad 30 lat danych, ale wykorzystując pełne widmo barw z 20 lat pomiarów instrumentu MODIS na satelicie Aqua, znaleźli istotne trendy barwy oceanu na 40 procentach światowej powierzchni oceanu, a w sumie oceany niskich szerokości stały się bardziej zielone. Zmiana barwy to nie to samo co zmiana chlorofilu, a ten wynik różni się od późniejszych badań chlorofilu. Liczy się też metoda. W 2026 roku Cael i współautorzy (Geophysical Research Letters) sprawdzili tezę, że zielone wody stają się bardziej zielone, a niebieskie bardziej niebieskie, i nie znaleźli na nią mocnych dowodów. Trendy chlorofilu były natomiast znacznie silniej powiązane z ocieplaniem się powierzchni morza, a ocieplenie oceanu prawie wszędzie szło w parze ze spadkiem chlorofilu przy powierzchni. Seria z 2025 roku zbudowana metodą uczenia głębokiego obejmuje tylko pas od 45 stopnia szerokości północnej do 45 stopnia szerokości południowej. PACE mierzy całe widmo odbitego światła słonecznego, ale jego seria zaczęła się dopiero w 2024 roku, więc nie może jeszcze pokazać trendów długoterminowych.",
    "caption": "Stężenie chlorofilu w powierzchniowej warstwie oceanu, średnia z 30 dni od 3 marca do 1 kwietnia 2025 roku, według instrumentu do obserwacji barwy oceanu na satelicie PACE. Czerwień i żółć to wysokie stężenie, zieleń średnie, błękit i fiolet niskie.",
    "credit": "Mapa: Studio Wizualizacji Naukowej Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej, dane grupy przetwarzania danych z biologii oceanu tej samej agencji, jedna klatka wizualizacji „Rok chlorofilu z satelity PACE”, opublikowanej 11 czerwca 2025 roku, za pośrednictwem Wikimedia Commons (https://commons.wikimedia.org/wiki/File:One_Year_of_PACE_OCI_Chlorophyll_%28SVS31345%29.png). Licencja: domena publiczna. Obraz przycięto od dołu i po bokach, aby usunąć tytuł, pasek dat i skalę barw, oraz zmniejszono do 1100 na 550 pikseli.",
    "sources": [
      {
        "label": "Studio Wizualizacji Naukowej Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej: rok chlorofilu z satelity PACE, opublikowano 11 czerwca 2025 roku",
        "url": "https://svs.gsfc.nasa.gov/31345/"
      },
      {
        "label": "Field i współautorzy, Science (1998): produkcja pierwotna biosfery, połączenie składowej lądowej i oceanicznej",
        "url": "https://doi.org/10.1126/science.281.5374.237"
      },
      {
        "label": "Narodowa Służba Oceaniczna Narodowej Administracji Oceanicznej i Atmosferycznej Stanów Zjednoczonych: ile tlenu pochodzi z oceanu?",
        "url": "https://oceanservice.noaa.gov/facts/ocean-oxygen.html"
      },
      {
        "label": "Cael i współautorzy, Nature (2023): globalne trendy zmiany klimatu wykryte we wskaźnikach ekologii oceanu",
        "url": "https://doi.org/10.1038/s41586-023-06321-z"
      },
      {
        "label": "Zhao i współautorzy, Science (2025): zielone bardziej zielone, niebieskie bardziej niebieskie, zielenienie oceanu w kierunku biegunów w ostatnich dwóch dekadach",
        "url": "https://doi.org/10.1126/science.adr9715"
      },
      {
        "label": "Kudela, Science (2025): zielenienie oceanów świata w kierunku biegunów (komentarz)",
        "url": "https://doi.org/10.1126/science.ady6102"
      },
      {
        "label": "Uniwersytet Duke’a za pośrednictwem EurekAlert! (19 czerwca 2025): zielenienie oceanu przy biegunach może zmienić rybołówstwo",
        "url": "https://www.eurekalert.org/news-releases/1087565"
      },
      {
        "label": "Hong i współautorzy, Science Advances (2025): malejąca zieleń oceanu i zakwity fitoplanktonu w niskich i średnich szerokościach w ocieplającym się klimacie",
        "url": "https://doi.org/10.1126/sciadv.adx4857"
      },
      {
        "label": "Cael i współautorzy, Geophysical Research Letters (2026): chlorofil na powierzchni oceanu, czy zielone staje się bardziej zielone, a niebieskie bardziej niebieskie?",
        "url": "https://doi.org/10.1029/2025GL120527"
      }
    ]
  },
  'el-nino': {
    "title": "El Niño i La Niña",
    "meta": "Dane Narodowej Administracji Oceanicznej i Atmosferycznej Stanów Zjednoczonych z lat od 1950 do 2026 i badania",
    "blurb": "Jak tropikalny Pacyfik waha się między ciepłymi latami El Niño a chłodnymi latami La Niña. Od września do listopada 2026 roku oceaniczny indeks El Niño osiągnął 2,73 °C, najwyższą trzymiesięczną wartość od początku pomiarów w 1950 roku, a prognostycy oczekują, że silne lub bardzo silne El Niño potrwa od stycznia do marca 2027 roku.",
    "what": "El Niño to niezwykłe ocieplenie wód powierzchniowych środkowego i wschodniego równikowego Pacyfiku, a La Niña to zjawisko odwrotne, niezwykłe ochłodzenie tych samych wód. Razem z wahaniami ciśnienia powietrza, wiatrów i opadów nad nimi tworzą El Niño i Oscylację Południową. W zwykłych latach pasaty wieją wzdłuż równika na zachód, od Ameryki Południowej ku Azji, i spiętrzają ciepłą wodę powierzchniową u wybrzeży Azji, więc powierzchnia morza jest przy Indonezji o około pół metra wyżej niż przy Ekwadorze i o około 8 °C cieplejsza niż na wschodnim Pacyfiku, gdzie z głębin wypływa zimna, bogata w składniki odżywcze woda. W czasie El Niño pasaty słabną, ciepła woda rozlewa się na wschód, warstwa zimnej wody na wschodzie opada głębiej, a wypływ głębinowy wynosi jej mniej, więc powierzchnia nagrzewa się jeszcze bardziej. Narodowa Administracja Oceaniczna i Atmosferyczna Stanów Zjednoczonych śledzi te zjawiska za pomocą oceanicznego indeksu El Niño, czyli anomalii temperatury powierzchni morza w regionie Niño 3.4 na środkowym równikowym Pacyfiku, uśrednionej z trzech miesięcy.",
    "why": "Skutki El Niño i La Niña sięgają daleko poza Pacyfik. W czasie El Niño opady przesuwają się na wschód za ciepłą wodą, z powodziami w Peru i suszą w Indonezji i Australii, a przesunięcie głównego źródła ciepła tropikalnej atmosfery zmienia pogodę w regionach odległych od Pacyfiku. Słabszy wypływ głębinowy ogranicza dopływ składników odżywczych do oświetlonej warstwy, produkcja pierwotna spada, a straty przechodzą w górę łańcucha pokarmowego aż do rybołówstwa przemysłowego na wschodnim Pacyfiku, co łączy tę kartę z kartami «Fitoplankton i barwa oceanu» i «Rybołówstwo morskie» w tym atlasie. Ocean oddaje też ciepło atmosferze. Światowa Organizacja Meteorologiczna potwierdziła, że rok 2024 był najcieplejszy w historii pomiarów, o około 1,55 °C powyżej poziomu przedprzemysłowego, i zauważyła, że krótkotrwałe skoki na tle długotrwałego ocieplenia mogą wywoływać zjawiska naturalne, takie jak El Niño, które trwało od połowy 2023 roku do maja 2024 roku.",
    "howToRead": "Mapa pokazuje średnią anomalię temperatury powierzchni morza od 1 do 30 listopada 2026 roku. Fix Planet narysował ją na podstawie dziennej analizy optymalnej interpolacji temperatury powierzchni morza, wersja 2.1, Narodowych Centrów Informacji o Środowisku Stanów Zjednoczonych, na siatce co ćwierć stopnia, z Pacyfikiem w środku. Czerwień oznacza wodę cieplejszą od średniej z lat od 1971 do 2000 dla tych samych dni, błękit chłodniejszą; im ciemniejszy kolor, tym większa różnica. Ląd jest szary. Długi ciemnoczerwony jęzor wzdłuż równika, od linii zmiany daty do wybrzeży Ameryki Południowej, to właśnie El Niño. W dyskusji z 10 grudnia 2026 roku Centrum Prognoz Klimatycznych Stanów Zjednoczonych podało listopadowe wartości +2,3 °C dla indeksu Niño 3.4, +3,6 °C dla regionu Niño 3 dalej na wschód i +5,0 °C dla regionu Niño 1+2 u wybrzeży Ameryki Południowej, i stwierdziło, że zjawisko już dorównuje najsilniejszym w historii pomiarów.",
    "limits": "Anomalia zależy od okresu odniesienia. Analiza, z której powstała mapa, porównuje każdy dzień ze średnią z lat od 1971 do 2000, a ponieważ oceany od tego czasu się ociepliły, duża część mapy wygląda na ciepłą nawet daleko od Pacyfiku. Stały okres odniesienia utrudnia też odróżnienie El Niño od tego ogólnego ocieplenia, dlatego w lutym 2026 roku Centrum Prognoz Klimatycznych przeszło na względny oceaniczny indeks El Niño, który porównuje środkowy Pacyfik z całymi tropikami. Według tego indeksu szansa, że zjawisko osiągnie +2,5 °C w listopadzie, grudniu i styczniu, spadła do grudnia 2026 roku do 1 na 4. Tradycyjny indeks zaczyna się w 1950 roku, więc w zapisie jest niewiele bardzo silnych zjawisk: przed 2026 rokiem najwyższe wartości przypadły na koniec 2015 roku (2,59 °C) i koniec 1997 roku (2,37 °C). Jak El Niño zmieni się wraz z ocieplaniem klimatu, wciąż się bada. Cai i współautorzy (Nature Climate Change, 2014) stwierdzili w modelach klimatu podwojenie częstości ekstremalnych El Niño w odpowiedzi na ocieplenie cieplarniane.",
    "caption": "Średnia anomalia temperatury powierzchni morza od 1 do 30 listopada 2026 roku względem średniej z lat od 1971 do 2000. Czerwień jest cieplejsza, błękit chłodniejszy, ląd szary. Ciepły jęzor wzdłuż równikowego Pacyfiku to El Niño.",
    "credit": "Mapa: Fix Planet, na podstawie dziennych danych optymalnej interpolacji temperatury powierzchni morza, wersja 2.1, Narodowych Centrów Informacji o Środowisku Narodowej Administracji Oceanicznej i Atmosferycznej Stanów Zjednoczonych (https://www.ncei.noaa.gov/products/optimum-interpolation-sst). Licencja: domena publiczna.",
    "sources": [
      {
        "label": "Centrum Prognoz Klimatycznych Narodowej Administracji Oceanicznej i Atmosferycznej Stanów Zjednoczonych: dyskusja diagnostyczna El Niño i Oscylacji Południowej, 10 grudnia 2026",
        "url": "https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_disc_dec2026/ensodisc.shtml"
      },
      {
        "label": "Centrum Prognoz Klimatycznych Narodowej Administracji Oceanicznej i Atmosferycznej Stanów Zjednoczonych: oceaniczny indeks El Niño, dane od 1950 roku",
        "url": "https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt"
      },
      {
        "label": "Centrum Prognoz Klimatycznych Narodowej Administracji Oceanicznej i Atmosferycznej Stanów Zjednoczonych: przejście na względny oceaniczny indeks El Niño (luty 2026)",
        "url": "https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/announcement.php"
      },
      {
        "label": "Pacyficzne Laboratorium Środowiska Morskiego Narodowej Administracji Oceanicznej i Atmosferycznej Stanów Zjednoczonych: czym jest El Niño?",
        "url": "https://www.pmel.noaa.gov/elnino/what-is-el-nino"
      },
      {
        "label": "Narodowe Centra Informacji o Środowisku Stanów Zjednoczonych: optymalna interpolacja temperatury powierzchni morza, wersja 2.1",
        "url": "https://www.ncei.noaa.gov/products/optimum-interpolation-sst"
      },
      {
        "label": "Światowa Organizacja Meteorologiczna (10 stycznia 2025): potwierdzenie, że rok 2024 był najcieplejszy w historii pomiarów, o około 1,55 °C powyżej poziomu przedprzemysłowego",
        "url": "https://wmo.int/media/press-release/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level"
      },
      {
        "label": "Cai i współautorzy, Nature Climate Change (2014): coraz częstsze ekstremalne El Niño z powodu ocieplenia cieplarnianego",
        "url": "https://doi.org/10.1038/nclimate2100"
      }
    ]
  },
  'ocean-currents': {
    "title": "Prądy oceaniczne i cyrkulacja południkowa",
    "meta": "Model ECCO-2, przekrój na 26° N i szósty raport IPCC",
    "blurb": "Jak wiatrowe prądy powierzchniowe i głęboka cyrkulacja gęstościowa przenoszą ciepło, sól i substancje odżywcze wokół Ziemi. Dwadzieścia lat bezpośrednich pomiarów w poprzek Atlantyku na 26° szerokości północnej wskazuje na słabnięcie cyrkulacji o około 0,7 swerdrupa na dekadę.",
    "what": "Wody oceanów poruszają się nieustannie w dwóch powiązanych układach. Przy powierzchni przeważające wiatry i ruch obrotowy Ziemi napędzają szybkie prądy brzegowe, takie jak Prąd Zatokowy na północnym Atlantyku i Prąd Kuro Siwo na północnym Pacyfiku, a także wielkie wiry oceaniczne i Antarktyczny Prąd Okołobiegunowy. Głębiej, od powierzchni aż po dno, działają wolniejsze prądy wywołane różnicami temperatury i zasolenia, nazywane cyrkulacją termohalinową. Na północnym Atlantyku ciepła, słona woda powierzchniowa płynie na północ, oddaje ciepło atmosferze, staje się na tyle gęsta, że opada w głąb i wraca na południe na dużych głębokościach. Ta Atlantycka Południkowa Cyrkulacja Wymienna przenosi na północ około 1,2 petawata ciepła, czyli mniej więcej jedną czwartą całego transportu ciepła ku biegunom w atmosferze i oceanach.",
    "why": "Globalna cyrkulacja kształtuje klimat regionów, poziom morza przy wybrzeżach i ekosystemy morskie. Ciepło przenoszone na północ przez cyrkulację atlantycką łagodzi zimy w północno-zachodniej Europie, a jej wielodekadowe wahania wiążą się z opadami w Sahelu, aktywnością huraganów na Atlantyku i poziomem morza u wschodnich wybrzeży Stanów Zjednoczonych, co łączy tę kartę z kartami «Zawartość ciepła w oceanie», «Zasięg lodu morskiego» i «Poziom morza» w tym atlasie. Głębokie mieszanie dostarcza także tlen do głębin i przywraca substancje odżywcze do wód oświetlonych, gdzie rośnie fitoplankton, łącząc prądy z kartami «Tlen rozpuszczony» oraz «Fitoplankton i barwa oceanu».",
    "howToRead": "Mapa przedstawia kadr z wizualizacji «Wieczny ocean 2», przygotowanej przez Naukowe Studio Wizualizacji Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych na podstawie modelu oceny cyrkulacji i klimatu oceanu w wersji 2 za lata od 2021 do 2023. Model łączy pomiary satelitarne z danymi z boi i pomiarów bezpośrednich w wodzie. Białe pasma oznaczają prądy płytsze niż 600 m: jasne wstęgi uwydatniają Prąd Zatokowy u wschodnich wybrzeży Ameryki Północnej, Prąd Kuro Siwo u wybrzeży Japonii, wiry odrywające się na południe od Afryki oraz ciągły pierścień prądów wokół Antarktydy. Ciemnoniebieskie pasma pokazują głębsze przepływy poniżej 600 m.",
    "limits": "Bezpośrednie, ciągłe pomiary cyrkulacji w całej głębokości oceanu są wciąż stosunkowo krótkie. Najdłuższa linia boi zakotwiczonych wzdłuż 26° szerokości północnej na Atlantyku działa od kwietnia 2004 roku, a jej aktualizacja z października 2026 roku wykazuje trend słabnięcia o 0,7 plus minus 0,6 swerdrupa na dekadę w ciągu dwudziestu lat. Badacze Narodowego Centrum Oceanograficznego Wielkiej Brytanii podkreślają, że obserwacje trzeba prowadzić co najmniej do 2034 roku, aby odróżnić spadek spowodowany przez człowieka od naturalnej zmienności wielodekadowej. W subpolarnym północnym Atlantyku program pomiarów bezpośrednich wykazał, że większość opadania wód zachodzi we wschodnich basenach, a nie w Morzu Labradorskim. Międzyrządowy Zespół do spraw Zmian Klimatu ocenia, że cyrkulacja atlantycka bardzo prawdopodobnie osłabnie w XXI wieku, przy średniej pewności, że nie załamie się gwałtownie przed 2100 rokiem.",
    "caption": "Globalne prądy oceaniczne na wszystkich głębokościach według modelu cyrkulacji i klimatu oceanu za lata od 2021 do 2023; prądy powyżej 600 m są białe, a głębsze poniżej 600 m ciemnoniebieskie.",
    "credit": "Wizualizacja: Naukowe Studio Wizualizacji Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych, domena publiczna",
    "sources": [
      {
        "label": "Naukowe Studio Wizualizacji Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych (2024): Wieczny ocean 2, odwzorowanie równoodległościowe",
        "url": "https://svs.gsfc.nasa.gov/5505/"
      },
      {
        "label": "Laboratorium Napędu Odrzutowego i Instytut Technologiczny w Massachusetts: ocena cyrkulacji i klimatu oceanu",
        "url": "https://ecco-group.org/"
      },
      {
        "label": "Narodowe Centrum Oceanograficzne Wielkiej Brytanii (20 października 2026 roku): najnowsze dane o cyrkulacji atlantyckiej nadal pokazują trend słabnięcia",
        "url": "https://www.noc.ac.uk/news/latest-amoc-data-continues-show-weakening-trend"
      },
      {
        "label": "Przekrój pomiarowy na 26° szerokości północnej: obserwacje Atlantyckiej Południkowej Cyrkulacji Wymiennej",
        "url": "https://rapid.ac.uk/rapid-26degn-array"
      },
      {
        "label": "Szósty raport oceniający Międzyrządowego Zespołu do spraw Zmian Klimatu, grupa robocza I, rozdział 9: ocean, kriosfera i zmiana poziomu morza",
        "url": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9"
      },
      {
        "label": "Lozier i współautorzy, Science (2019): nowe spojrzenie na cyrkulację południkową w subpolarnym północnym Atlantyku",
        "url": "https://nora.nerc.ac.uk/id/eprint/522282/"
      },
      {
        "label": "Narodowa Służba Oceaniczna Stanów Zjednoczonych: czym jest Atlantycka Południkowa Cyrkulacja Wymienna?",
        "url": "https://oceanservice.noaa.gov/facts/amoc.html"
      }
    ]
  },
  'sea-surface-salinity': {
    "title": "Zasolenie powierzchni oceanu",
    "meta": "Satelity Aquarius i SMAP, sieć Argo i szósty raport IPCC",
    "blurb": "Jak parowanie, opady, rzeki i lód polarny kształtują zasolenie wód powierzchniowych oceanu. Przy średniej około 35 gramów rozpuszczonych soli na kilogram wody zasolenie działa jak globalny deszczomierz i współsteruje głęboką cyrkulacją.",
    "what": "Woda morska zawiera średnio około 35 gramów rozpuszczonych soli na kilogram, czyli około 3,5% masy; jony chlorkowe i sodowe stanowią około 85% wszystkich rozpuszczonych jonów, a magnez i siarczany kolejne 10%. Ponieważ podczas parowania sól pozostaje w oceanie, a opady deszczu, dopływ rzek i topnienie lodu ją rozcieńczają, zasolenie powierzchniowe odwzorowuje bilans parowania i dopływu wody słodkiej na planecie. Najbardziej słone wody otwartego oceanu występują w ciepłych wirach podzwrotnikowych północnego i południowego Atlantyku, natomiast najmniej zasolone pod deszczowym pasem równikowym Pacyfiku, u ujść Amazonki i Konga, w Zatoce Bengalskiej oraz w strefach polarnych.",
    "why": "Zasolenie obok temperatury decyduje o gęstości wody morskiej, więc zmiany zasolenia powierzchniowego bezpośrednio wpływają na opadanie gęstych wód i tempo głębokiej cyrkulacji, łącząc tę kartę z kartami o prądach oceanicznych oraz zasięgu lodu morskiego w tym atlasie. Zasolenie powierzchniowe rejestruje też zmiany obiegu wody nad oceanem, gdzie brakuje bezpośrednich deszczomierzy. Wielodekadowe pomiary statkowe i bojowe od 1950 do 2000 roku oraz obserwacje satelitarne od 2011 roku pokazują, że słone obszary podzwrotnikowe z przewagą parowania stają się na ogół jeszcze bardziej słone, a wysłodzone strefy deszczowe w tropikach i szerokościach subpolarnych stają się słodsze, co łączy tę warstwę z zasobem ciepła oceanów oraz zjawiskiem El Niño.",
    "howToRead": "Mapa przedstawia globalny kadr w odwzorowaniu równoodległościowym z wizualizacji przygotowanej przez Studio Wizualizacji Naukowej Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych na podstawie satelitarnych pomiarów mikrofalowych od 2011 do 2021 roku. Ciepłe odcienie żółci i pomarańczu zaznaczają bardziej słone wody podzwrotnikowego Atlantyku, rejonu wypływu z Morza Śródziemnego oraz Morza Arabskiego. Chłodniejsze odcienie fioletu i błękitu wskazują wody słodsze pod tropikalnymi pasami deszczów, w smugach wielkich rzek takich jak Amazonka oraz Ganges z Brahmaputrą i w sąsiedztwie topniejącego lodu morskiego w wysokich szerokościach geograficznych.",
    "limits": "Satelitarne radiometry pasma L na pokładzie misji Aquarius (od 2011 do 2015 roku) oraz satelity badającego wilgotność gleby i zasolenie SMAP (od 2015 roku) mierzą jedynie górny centymetr oceanu i tracą dokładność przy wybrzeżach, w pobliżu lodu morskiego, przy silnych zakłóceniach radiowych oraz w bardzo zimnych wodach polarnych. Aby badać głębsze warstwy, naukowcy łączą mapy satelitarne z danymi międzynarodowej sieci autonomicznych pływaków Argo, które mierzą temperaturę i zasolenie do głębokości 2000 m. Regionalne zmiany zasolenia wpływają na lokalną gęstość i poziom morza, choć udział zasolenia w średnim globalnym poziomie oceanu jest niewielki, jak wskazuje szósty raport Międzyrządowego Zespołu do spraw Zmian Klimatu.",
    "caption": "Globalne zasolenie powierzchni oceanu z obserwacji satelitarnych Aquarius i SMAP od 2011 do 2021 roku; odcienie żółte i pomarańczowe pokazują wody bardziej słone, a fioletowe i niebieskie słodsze.",
    "credit": "Wizualizacja: Studio Wizualizacji Naukowej Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych (SVS 5017), Domena publiczna",
    "sources": [
      {
        "label": "Studio Wizualizacji Naukowej NASA (2022): dekada zasolenia powierzchni oceanu (SVS 5017)",
        "url": "https://svs.gsfc.nasa.gov/5017/"
      },
      {
        "label": "Portal zasolenia NASA: czym jest zasolenie oceanu",
        "url": "https://salinity.oceansciences.org/science-salinity.htm"
      },
      {
        "label": "Portal zasolenia NASA: zbiór danych zasolenia powierzchni oceanu SMAP w wersji 6",
        "url": "https://salinity.oceansciences.org/data-smap-v6.htm"
      },
      {
        "label": "Narodowa Służba Oceaniczna Stanów Zjednoczonych: dlaczego ocean jest słony",
        "url": "https://oceanservice.noaa.gov/facts/whysalty.html"
      },
      {
        "label": "Międzynarodowy program Argo: o sieci pływaków profilujących",
        "url": "https://argo.ucsd.edu/about/"
      },
      {
        "label": "Durack, Wijffels i Matear, czasopismo Science (2012): zasolenie oceanów ujawnia silne nasilenie globalnego obiegu wody od 1950 do 2000 roku",
        "url": "https://www.science.org/doi/10.1126/science.1212222"
      },
      {
        "label": "Międzyrządowy Zespół do spraw Zmian Klimatu, Szósty Raport Oceniający, Grupa Robocza I, rozdział 9",
        "url": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9"
      }
    ]
  },
  'seafloor-topography': {
    "title": "Topografia dna morskiego",
    "meta": "Batymetria, projekt Seabed 2030, model ETOPO i satelita SWOT",
    "blurb": "Ukryta pod falami rzeźba Ziemi: płytkie szelfy kontynentalne, grzbiety śródoceaniczne, rozległe równiny abisalne i rowy sięgające niemal 11 km głębokości. Do kwietnia 2026 roku bezpośrednimi sondowaniami zmapowano 28,7% dna oceanicznego.",
    "what": "Pod powierzchnią oceanu rozciąga się urozmaicony krajobraz ukształtowany przez tektonikę płyt, wulkanizm i sedymentację. Średnia głębokość oceanu wynosi około 3 682 m i rozciąga się od szerokich, płytkich szelfów kontynentalnych wokół lądów po płaskie równiny abisalne i wąskie rowy subdukcyjne, osiągające około 10 935 m w Głębi Challengera w Rowie Mariańskim, zmierzonej po raz pierwszy w 1875 roku. Przez baseny Atlantyku, Oceanu Indyjskiego i Pacyfiku ciągną się kręte grzbiety śródoceaniczne, gdzie powstaje nowa skorupa oceaniczna.",
    "why": "Ukształtowanie dna kieruje głębinowymi masami wodnymi, napędza wewnętrzne mieszanie pływowe i wyznacza strefy wynoszenia żyznych wód głębinowych ku oświetlonej powierzchni, łącząc tę kartę z kartami Prądy oceaniczne i cyrkulacja oraz Fitoplankton i barwa oceanu w tym atlasie. Podwodne góry, grzbiety i szelfy stanowią też siedliska ekosystemów morskich, wiążąc batymetrię bezpośrednio z kartami Rafy koralowe i Morskie obszary chronione oraz z modelowaniem tsunami i oceną poziomu morza.",
    "howToRead": "Mapa przedstawia globalną kompozycję w odwzorowaniu walcowym równoodległościowym z serii Blue Marble: Next Generation, opracowaną przez Obserwatorium Ziemi Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych na podstawie danych batymetrycznych Generalnej Mapy Batymetrycznej Oceanów. Jasnoniebieskie i turkusowe obrzeża ukazują płytkie szelfy kontynentalne wokół Azji Południowo-Wschodniej, Europy, Patagonii i Arktyki. Jaśniejsze kręte pasma biegnące środkiem basenów wyznaczają grzbiety śródoceaniczne, a najciemniejsze odcienie granatu oznaczają równiny abisalne i głębokie rowy wokół Pacyfiku.",
    "limits": "Ponieważ światło nie dociera do głębokich warstw wody, dokładne pomiary wymagają statkowych echosond wielowiązkowych lub autonomicznych pojazdów podwodnych. Według Międzynarodowej Organizacji Hydrograficznej i projektu Seabed 2030 do kwietnia 2026 roku bezpośrednimi danymi pokryto 28,7% dna oceanicznego po dodaniu niemal 5 milionów kilometrów kwadratowych w ciągu jednego roku. Na pozostałym obszarze globalne siatki, takie jak model ETOPO 2022, opierają się na satelitarnej altimetrii radarowej, w tym misji badania wód powierzchniowych i topografii oceanu wystrzelonej w grudniu 2022 roku, której pierwszy rok pomiarów grawimetrycznych ujawnił wzgórza abisalne o szerokości od 200 do 300 km i tysiące dotąd nieznanych gór podwodnych w rozdzielczości około 8 km.",
    "caption": "Globalna topografia lądów i batymetria oceanów z serii Blue Marble: Next Generation; jasnoniebieskie pasy przy brzegach oznaczają płytkie szelfy, jaśniejsze pasma w środku basenów grzbiety śródoceaniczne, a ciemny granat równiny abisalne i rowy.",
    "credit": "Wizualizacja: Obserwatorium Ziemi Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych (Blue Marble: Next Generation, GEBCO), Domena publiczna",
    "sources": [
      {
        "label": "Obserwatorium Ziemi Stanów Zjednoczonych: mapa topografii i batymetrii Blue Marble Next Generation",
        "url": "https://visibleearth.nasa.gov/images/73801/september-blue-marble-next-generation-w-topography-and-bathymetry"
      },
      {
        "label": "Międzynarodowa Organizacja Hydrograficzna (2026): zmapowano 28,7% dna oceanicznego (Seabed 2030)",
        "url": "https://iho.int/en/global-seabed-mapping-reaches-new-milestone-as-five-million-square-kilometres-added-in-a-year"
      },
      {
        "label": "Generalna Mapa Batymetryczna Oceanów (GEBCO): projekty kartowania dna",
        "url": "https://www.gebco.net/about/committees-and-groups/scrum/mapping-projects"
      },
      {
        "label": "Narodowe Centra Informacji Środowiskowej Stanów Zjednoczonych: globalny model rzeźby ETOPO 2022",
        "url": "https://www.ncei.noaa.gov/products/etopo-global-relief-model"
      },
      {
        "label": "Narodowa Służba Oceaniczna Stanów Zjednoczonych: czym jest batymetria",
        "url": "https://oceanservice.noaa.gov/facts/bathymetry.html"
      },
      {
        "label": "Narodowa Służba Oceaniczna Stanów Zjednoczonych: jak głęboki jest ocean",
        "url": "https://oceanservice.noaa.gov/facts/oceandepth.html"
      },
      {
        "label": "Studio Wizualizacji Naukowej Stanów Zjednoczonych (2025): pionowy gradient grawitacji misji SWOT (SVS 5519)",
        "url": "https://svs.gsfc.nasa.gov/5519/"
      },
      {
        "label": "Yu, Sandwell i in., Science (2024): tektonika dna abisalnego na podstawie misji SWOT",
        "url": "https://www.science.org/doi/10.1126/science.ads4472"
      }
    ]
  },
  'ocean-tides': {
    "title": "Pływy oceaniczne",
    "meta": "Model pływów, altimetria satelitarna, atlas FES2014 i obserwacje",
    "blurb": "Fale w skali planetarnej wywołane grawitacją Księżyca i Słońca, kształtowane przez kontynenty oraz grzbiety podmorskie. Około 1 terawata energii pływów rozprasza się w głębokim oceanie, napędzając mieszanie wód głębinowych.",
    "what": "Wyjaśnione po raz pierwszy przez Izaaka Newtona w 1687 roku jako skutek przyciągania grawitacyjnego Księżyca i Słońca, pływy oceaniczne nie tworzą dwóch prostych wybrzuszeń, lecz globalny układ fal wirujących i uwięzionych wzdłuż wybrzeży. Kontynenty odchylają te fale w wielkoskalowe układy obrotowe ze spokojnymi węzłami na otwartym oceanie i silnie wzmocnioną amplitudą na szelfach oraz w lejkowatych zatokach. Najwyższe pływy na Ziemi występują w kanadyjskiej zatoce Fundy przy Burntcoat Head, gdzie rozpiętość przekracza 15 m, a w zatoce Cooka koło Anchorage na Alasce średni skok sięga około 9 m.",
    "why": "Pływy mieszają ekosystemy przybrzeżne, napędzają silne prądy szelfowe i dostarczają istotnej części energii potrzebnej do mieszania wód głębinowych. Altimetria satelitarna z misji TOPEX/Poseidon, wystrzelonej w 1992 roku, wykazała, że około 1 terawata, czyli od 25% do 30% całego rozpraszania energii pływów, zachodzi w głębokim oceanie nad grzbietami śródoceanicznymi i górami podwodnymi, co łączy tę kartę z kartami Ukształtowanie dna morskiego oraz Prądy oceaniczne i cyrkulacja. Mieszanie pionowe napędzane pływami wynosi również substancje odżywcze ku nasłonecznionym warstwom powierzchniowym i wpływa na wezbrania przybrzeżne, wiążąc temat z kartami Fitoplankton i barwa oceanu, Rafy koralowe oraz Poziom morza.",
    "howToRead": "Mapa jest globalnym ujęciem symulacji barotropowych pływów oceanicznych opracowanej przez Studio Wizualizacji Naukowej Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych. Uniesione jasnoniebieskie obszary ukazują grzbiety fal pływowych w basenach oceanicznych, a jasne wysokie krawędzie wzdłuż wybrzeży północno-zachodniej Europy, Patagonii i Azji Wschodniej wskazują miejsca, gdzie płytkie szelfy i zatoki wzmacniają wysokość pływu. Ciemniejsze, płaskie baseny oznaczają mniejsze amplitudy wokół węzłów obrotowych.",
    "limits": "Choć astronomiczne wymuszanie ze strony Księżyca i Słońca można przewidywać z dużą dokładnością, rzeczywisty poziom wody przy brzegu zależy także od głębokości dna, kształtu linii brzegowej, wiatru oraz sztormowych spiętrzeń. Współczesne globalne atlasy pływów, takie jak model z 2014 roku, łączą dekady altimetrii satelitarnej i zapisów mareografów, lecz płytkie estuaria, lodowce szelfowe i pływy wewnętrzne nad urozmaiconym dnem głębinowym pozostają trudnym obszarem pomiarów.",
    "caption": "Globalna symulacja barotropowych pływów oceanicznych Centrum Lotów Kosmicznych imienia Goddarda; jasne uniesione pasma pokazują wysokie amplitudy na szelfach i wirujące grzbiety fal na otwartym oceanie.",
    "credit": "Wizualizacja: Studio Wizualizacji Naukowej Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych (SVS 4821), Domena publiczna",
    "sources": [
      {
        "label": "Studio Wizualizacji Naukowej Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych (2020): Barotropowe globalne pływy oceaniczne (SVS 4821)",
        "url": "https://svs.gsfc.nasa.gov/4821/"
      },
      {
        "label": "Obserwatorium Ziemi Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych (2000): Rozpraszanie energii pływów",
        "url": "https://science.nasa.gov/earth/earth-observatory/dissipation-of-tidal-energy-654/"
      },
      {
        "label": "Egbert i Ray, Nature (2000): Znaczące rozpraszanie energii pływów w głębokim oceanie na podstawie altimetrii satelitarnej",
        "url": "https://www.nature.com/articles/35015531"
      },
      {
        "label": "Lyard i wsp., Ocean Science (2021): Globalny atlas pływów oceanicznych FES2014",
        "url": "https://os.copernicus.org/articles/17/615/2021/"
      },
      {
        "label": "Narodowa Służba Oceaniczna Stanów Zjednoczonych: Co wywołuje pływy",
        "url": "https://oceanservice.noaa.gov/education/tutorial_tides/tides02_cause.html"
      },
      {
        "label": "Narodowa Służba Oceaniczna Stanów Zjednoczonych: Prądy pływowe",
        "url": "https://oceanservice.noaa.gov/education/tutorial_currents/02tidal2.html"
      },
      {
        "label": "Narodowa Służba Oceaniczna Stanów Zjednoczonych: Gdzie występują najwyższe pływy",
        "url": "https://oceanservice.noaa.gov/facts/highesttide.html"
      }
    ]
  },
  'coastal-upwelling': {
      "title": "Upwelling przybrzeżny",
      "meta": "Obserwacje satelitarne, modele klimatyczne i oceanografia",
      "blurb": "Wiatry wiejące wzdłuż wybrzeży odpychają ciepłą wodę powierzchniową w głąb oceanu i unoszą zimną, bogatą w składniki odżywcze wodę z głębin. Mniej niż 1% powierzchni oceanu daje do 7% produkcji pierwotnej i 20% światowych połowów ryb.",
      "what": "Upwelling przybrzeżny zachodzi tam, gdzie stałe wiatry wieją równolegle do wybrzeża kontynentu w stronę równika, a ruch obrotowy Ziemi odchyla warstwę powierzchniową w kierunku otwartego morza. Na jej miejsce z głębszych warstw unosi się zimna, gęsta woda, użyźniająca nasłonecznione wody szelfowe azotanami, fosforanami i żelazem. Cztery główne wschodnie systemy upwellingu leżą wzdłuż Prądów Kalifornijskiego, Kanaryjskiego, Peruwiańskiego i Benguelskiego.",
      "why": "Choć cztery główne wschodnie systemy upwellingu zajmują mniej niż 1% powierzchni światowego oceanu, dostarczają do 7% morskiej produkcji pierwotnej i około 20% globalnych połowów dzikich ryb, łącząc tę kartę bezpośrednio z opracowaniami Fitoplankton i barwa oceanu, Rybołówstwo morskie oraz Prądy oceaniczne i cyrkulacja. Ponieważ woda głębinowa jest naturalnie uboższa w tlen i bogatsza w rozpuszczony dwutlenek węgla, silny upwelling oddziałuje także na Tlen rozpuszczony i strefy martwe, Zakwaszenie oceanów oraz El Niño i La Niña.",
      "howToRead": "Obraz satelitarny opublikowany przez Obserwatorium Ziemi Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych ukazuje Prąd Kalifornijski 8 lutego 2016 roku. Jasne szmaragdowozielone wiry i pasma przy pacyficznym wybrzeżu Ameryki Północnej wskazują gęste zakwity fitoplanktonu zasilane przez zimną wodę z głębin, wyraźnie odcinając się od ciemnoniebieskich, ubogich w składniki odżywcze wód otwartego Pacyfiku.",
      "limits": "Satelitarny pomiar barwy oceanu ukazuje reakcję biologiczną przy powierzchni, a nie bezpośrednio pionową prędkość unoszenia wody, przy czym gęste mgły przybrzeżne i niskie chmury często przesłaniają strefy upwellingu. Symulacje klimatyczne wysokiej rozdzielczości z 2024 roku wskazują wcześniejszy początek sezonu i wydłużenie czasu trwania upwellingu w głównych systemach, przy jednoczesnym osłabieniu jego łącznej intensywności bliżej równika oraz utrzymaniu lub wzmocnieniu w wyższych szerokościach geograficznych.",
      "caption": "Obraz satelitarny Prądu Kalifornijskiego z 8 lutego 2016 roku; zielone pasma wskazują zakwity fitoplanktonu zasilane przez zimny upwelling przybrzeżny.",
      "credit": "Wizualizacja: Obserwatorium Ziemi Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych, Domena publiczna",
      "sources": [
          {
              "label": "Obserwatorium Ziemi Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych (2016): Prąd Kalifornijski",
              "url": "https://science.nasa.gov/earth/earth-observatory/california-coastal-current-87575/"
          },
          {
              "label": "Du i współpracownicy, Nature Communications (2024): przyszłe zmiany upwellingu przybrzeżnego i produkcji biologicznej we wschodnich systemach upwellingu",
              "url": "https://www.nature.com/articles/s41467-024-50570-z"
          },
          {
              "label": "Narodowa Służba Oceaniczna Stanów Zjednoczonych: czym jest upwelling",
              "url": "https://oceanservice.noaa.gov/facts/upwelling.html"
          },
          {
              "label": "Narodowa Służba Oceaniczna Stanów Zjednoczonych: poradnik o prądach, upwelling",
              "url": "https://oceanservice.noaa.gov/education/tutorial_currents/03coastal4.html"
          },
          {
              "label": "Obserwatorium Ziemi Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych (2014): plankton i siarka w Prądzie Benguelskim",
              "url": "https://science.nasa.gov/earth/earth-observatory/plankton-and-sulfur-in-the-benguela-current-83571/"
          },
          {
              "label": "Obserwatorium Ziemi Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych (2004): jasne wody u wybrzeży Peru",
              "url": "https://science.nasa.gov/earth/earth-observatory/bright-waters-off-peru-4268/"
          }
      ]
  },
  "ocean-eddies": {
    "title": "Wiry oceaniczne",
    "meta": "Altimetria satelitarna i oceanografia",
    "blurb": "Wiry oceaniczne to koliste prądy wody, które odrywają się od większych przepływów. Mieszają one ciepło, sól i składniki odżywcze w morzu, a ponad połowa energii kinetycznej cyrkulacji oceanicznej przypada na pole wirów mezoskalowych.",
    "what": "Wir to kolisty prąd wody. Ogólny przepływ oceanu czasem odcina fragmenty prądu i tworzy takie wirujące kręgi. Wiry mezoskalowe często nazywa się pogodą oceanu: ich typowa skala pozioma wynosi mniej niż 100 km, a czas życia jest rzędu miesiąca. Oprócz zwartych wirów pole mezoskalowe obejmuje liczne włókna, strugi i spirale.",
    "why": "Wirowy ruch wody wynosi ku powierzchni składniki odżywcze, które zwykle znajdują się w chłodniejszych wodach głębinowych, po czym mogą pojawić się zakwity planktonu, co łączy tę kartę z opracowaniami Fitoplankton i barwa oceanu oraz Upwelling przybrzeżny. Wiry przenoszą też na duże odległości wodę wraz z jej temperaturą i zawartością soli, a na Oceanie Południowym odpowiadają za większość oceanicznego transportu ciepła ku biegunowi przez Antarktyczny Prąd Okołobiegunowy, co łączy tę kartę z opracowaniami Prądy oceaniczne i cyrkulacja południkowa, Zawartość ciepła oceanu oraz Zasolenie powierzchni oceanu.",
    "howToRead": "Mapa przedstawia jedną klatkę płaskiej wizualizacji anomalii wysokości powierzchni morza, opublikowanej przez Studio Wizualizacji Naukowej Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych 16 maja 2025 roku. Opiera się ona na pomiarach wysokości powierzchni morza wykonanych przez satelitarne wysokościomierze tej agencji i jej partnerów. Ciemnoniebieski kolor pokazuje, gdzie powierzchnia morza jest niższa od średniej, a czerwony pokazuje, gdzie jest wyższa od średniej. Liczne małe, okrągłe plamy niebieskiego i czerwonego koloru rozsiane po oceanach są powierzchniowym śladem wirów, najwyraźniejszym wzdłuż silnych prądów, takich jak Golfsztrom na północnym Atlantyku i Kuro Siwo na wschód od Japonii.",
    "limits": "Wysokość powierzchni morza pokazuje ślad, jaki wiry zostawiają na powierzchni, a nie ruch wody na głębokości. Jedna klatka utrwala jedną chwilę, więc poszczególne wiry przemieszczają się, rosną i zanikają z tygodnia na tydzień. Skala barw oryginalnej wizualizacji obejmuje wartości od 0,3 m poniżej do 0,3 m powyżej średniej wysokości. Na szaro zaznaczono lądy i lód morski.",
    "caption": "Globalna mapa anomalii wysokości powierzchni morza z altimetrii satelitarnej; małe okrągłe czerwone i niebieskie plamy oznaczają wiry, w których powierzchnia morza jest wyższa lub niższa od średniej.",
    "credit": "Wizualizacja: Studio Wizualizacji Naukowej Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych (SVS 5504), Domena publiczna",
    "sources": [
      {
        "label": "Studio Wizualizacji Naukowej Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej Stanów Zjednoczonych (2025): anomalie wysokości powierzchni morza (SVS 5504)",
        "url": "https://svs.gsfc.nasa.gov/5504/"
      },
      {
        "label": "Narodowa Służba Oceaniczna Stanów Zjednoczonych: czym jest wir",
        "url": "https://oceanservice.noaa.gov/facts/eddy.html"
      },
      {
        "label": "Laboratorium Geofizycznej Dynamiki Płynów Narodowej Agencji Oceanów i Atmosfery Stanów Zjednoczonych: mezoskalowe wiry oceaniczne",
        "url": "https://www.gfdl.noaa.gov/ocean-mesoscale-eddies/"
      }
    ]
  },
  ...oceanBlueCopy.pl,
};

const lv: Record<OceanAtlasSlug, OceanAtlasCopy> = {
  'ocean-acidification': {
    title: 'Okeāna paskābināšanās',
    meta: 'OceanSODA-ETHZ · virsmas pH izmaiņa · 1985-1989 līdz 2020-2024',
    blurb:
      'Cik daudz mainījies virsmas okeāna pH no 20. gadsimta 80. gadu beigām līdz 21. gadsimta 20. gadu sākumam. Karbonātu ķīmijas trends, ne temperatūra un ne piesārņojuma karte.',
    detailShort:
      'Karte ir OceanSODA-ETHZ v2025 virsmas pH izmaiņa no 1985.-1989. gada vidējā uz 2020.-2024. gada vidējo. Negatīva vērtība ir paskābināšanās. Aptuveni 0,1 pH vienības kopš aptuveni 1750. gada joprojām nāk no IPCC AR6 un NOAA PMEL. Novērojumu tīklu apraksta NOAA Ocean Acidification Program.',
  },
  'dissolved-oxygen': {
    title: 'Izšķīdušais skābeklis',
    meta: 'NOAA WOA23 · izšķīdušā skābekļa minimums · 100-1000 m',
    blurb:
      'Zemākais izšķīdušais skābeklis starp 100 un 1000 metriem World Ocean Atlas 2023 klimatoloģijā. Atklātais okeāns, ne piekrastes mirušās zonas.',
    detailShort:
      'Karte ir World Ocean Atlas 2023 izšķīdušā skābekļa minimums starp 100 un 1000 m, mikromolos uz kilogramu, 1965.-2022. gada klimatoloģija. IPCC SROCC apraksta skābekļa zudumu augšējos 1000 m un minimuma zonu paplašināšanos. Piekrastes hipoksija paliek piesārņojuma lapā.',
  },
  'sea-ice-extent': {
    title: 'Jūras ledus platība',
    meta: 'NSIDC G02135 · koncentrācija · Arktika, 2026. gada marts · Antarktika, 2025. gada septembris',
    blurb:
      'Jūras ledus koncentrācija: nesenais marts Arktikā un septembris Antarktikā, blakus. Okeāna ledus sega, ne virsmas temperatūra un ne sauszemes ledus.',
    detailShort:
      'Karte ir NSIDC Sea Ice Index (G02135 v4) mēneša koncentrācija. Pa kreisi Arktika 2026. gada martā, pa labi Antarktika 2025. gada septembrī. Skaitlis ir procenti. Platība virs 15 procentiem un salīdzinājums ar 1981.-2010. gada mediānu paliek Sea Ice Today aprakstos.',
  },
  'sea-level': {
    title: 'Jūras līmenis',
    meta: 'NOAA LSA · reģionālais trends · milimetri gadā',
    blurb:
      'Kur okeāna virsma ceļas ātrāk vai lēnāk, milimetros gadā. Vidējais visam okeānam, ko min šī vietne, nāk no NASA Sea Level Change portāla.',
    detailShort:
      'Karte ir NOAA Laboratory for Satellite Altimetry reģionālais trends 1992,96-2025,10, milimetros gadā. Globālais temps aptuveni 3,7 mm gadā 2006.-2018. gadā ir IPCC AR6 novērtējums; šī vidējā rindu publicē NASA Sea Level Change portāls. Tā nav viena mareogrāfa diena un ne virsmas temperatūra.',
  },
  'marine-heatwaves': {
    title: 'Jūras siltuma viļņi',
    meta: 'NOAA CRW · virsmas temperatūras anomālija · 5 km',
    blurb:
      'Kur jūras virsma 2026. gada 25. septembrī bija siltāka vai vēsāka nekā parasti. NOAA Coral Reef Watch anomālija, ne siltuma viļņu kategoriju karte.',
    detailShort:
      'Karte ir NOAA Coral Reef Watch dienas jūras virsmas temperatūras anomālija, 5 km, 2026. gada 25. septembris, Celsija grādos. Siltuma vilnis ir ilgāks notikums, kad reģions paliek krietni siltāks par sezonas normu. Šo notikumu kategorijas skaidro NOAA Physical Sciences Laboratory; šajā platē to nav. Atsevišķu izsekotāju uztur marineheatwaves.org.',
  },
  'ocean-heat-content': {
    title: 'Okeāna siltuma saturs',
    meta: 'NOAA NCEI · 0-700 m anomālija · 2025',
    blurb: 'Siltums augšējos 700 metros 2025. gadā: anomālija katrā 1° šūnā, pēc NOAA NCEI.',
    detailShort:
      'Karte ir NOAA NCEI gada siltuma satura anomālija 0-700 m slānī 2025. gadā. Skaitlis ir 10¹⁸ džouli katrā 1° šūnā. NCEI publicē arī 0-2000 m sēriju. NASA un Climate.gov rāda globālo summu laikā. Ap 90 procentiem klimata sistēmas liekā siltuma glabājas okeānā (IPCC AR6).',
  },
  'coral-reefs': {
    title: 'Koraļļu rifi',
    meta: 'GCRMN 2020 · NOAA Coral Reef Watch · cieto koraļļu statuss',
    blurb:
      'Kāds šobrīd ir cieto koraļļu segums un kā siltuma stress izraisa rifu balēšanu: pēc globālā monitoringa un satelītu novērojumu datiem.',
    detailShort:
      'Globālā koraļļu rifu monitoringa tīkla (GCRMN) ziņojums Status of Coral Reefs of the World: 2020 ir galvenais kvantitatīvais pārskats par rifu stāvokli pasaulē. Ap 14 procentiem pasaules cieto koraļļu zuduši no rifiem 2009.-2018. (GCRMN, Status of Coral Reefs of the World: 2020). Siltuma stresu, kas var būt balēšanas priekšvēstnesis, ar satelītiem uzrauga programma NOAA Coral Reef Watch ar 5 km izšķirtspēju. Koraļļu atjaunošana ir apsaimniekošanas pasākums, bet ziņojums parāda pašu rifu stāvokli.',
  },
  'marine-fisheries': {
    title: 'Jūras zvejniecība',
    meta: 'FAO SOFIA · jūras krājumu statuss · zvejas nozveja',
    blurb:
      'Kā klājas novērtētajiem jūras zivju krājumiem: pēc FAO globālajiem datiem par krājumu stāvokli.',
    detailShort:
      'FAO ziņojums The State of World Fisheries and Aquaculture (SOFIA) ir galvenais globālais zvejniecības un akvakultūras novērtējums. 35,5 procenti vērtēto jūras zvejas krājumu klasificēti kā pārzvejoti (FAO 2025. gada pārskats; stāvoklis 2021). Ziņojumi pieejami FAO tīmekļvietnē un krātuvē Open Knowledge, bet datubāze FishStat tos papildina ar nozvejas statistiku. Selektīvi zvejas rīki un jūras aizsargājamās teritorijas ir problēmas risināšanas veidi, bet FAO dati parāda pašu krājumu stāvokli.',
  },
  'marine-protected-areas': {
    "title": "Jūras aizsargājamās teritorijas",
    "meta": "Okeāna aizsargātā daļa, 2026. gada decembra atjauninājums",
    "blurb": "Cik liela Pasaules okeāna daļa atrodas jūras aizsargājamās teritorijās un citos teritoriālos saglabāšanas pasākumos. Pēc Protected Planet 2026. gada decembra atjauninājuma aizsargāti ir 10,01 procents okeāna, ar mērķi 30 procenti līdz 2030. gadam.",
    "what": "Protected Planet ir pasaules avots statistikai par aizsargājamām teritorijām un citiem efektīviem teritoriāliem saglabāšanas pasākumiem; vietne tiek atjaunināta katru mēnesi, pamatojoties uz valdību, nevalstisko organizāciju, zemes īpašnieku un kopienu iesniegtajiem datiem. Seguma rādītājus pēc Pasaules aizsargāto un saglabāto teritoriju datubāzes aprēķina Apvienoto Nāciju Organizācijas Vides programmas Pasaules dabas aizsardzības monitoringa centrs. 2026. gada decembra atjauninājumā Protected Planet uzskaita 17 439 jūras aizsargājamās teritorijas, kas aizņem 9,73 procentus okeāna, un 268 jūras teritorijas ar citiem efektīviem teritoriāliem saglabāšanas pasākumiem, kas aizņem vēl 0,28 procentus. Kopā tās aizņem 10,01 procentu okeāna, tas ir 36 332 684 km².",
    "why": "2022. gada decembrī Konvencijas par bioloģisko daudzveidību puses pieņēma Kunmina-Monreālas globālā bioloģiskās daudzveidības ietvara 3. mērķi: līdz 2030. gadam vismaz 30 procentiem piekrastes un jūras teritoriju jābūt efektīvi saglabātām un pārvaldītām ar aizsargājamu teritoriju un citu efektīvu teritoriālu saglabāšanas pasākumu palīdzību. Iepriekšējais mērķis jūrai bija 10 procenti. 2024. gada ziņojums Protected Planet Report, ko sagatavoja Apvienoto Nāciju Organizācijas Vides programmas Pasaules dabas aizsardzības monitoringa centrs un Starptautiskā dabas aizsardzības savienība, konstatēja, ka 8,44 procenti jūras un piekrastes teritoriju ir aptverti, un aprēķināja, ka 30 procentu sasniegšanai vajadzīgi vēl 21,56 procenti, tas ir 78,26 miljoni km². Ziņojumā minētas arī 31 valsts un teritorija, kurās segums jūrā pārsniedz 30 procentus. Apvienoto Nāciju Organizācijas Vides programma raksta, ka aizsargājamām un saglabātajām teritorijām ir izšķiroša loma bioloģiskās daudzveidības zudumu apturēšanā un pagriešanā pretējā virzienā.",
    "howToRead": "Fotogrāfija ilustrē jūras dzīvotni un nesatur datus, tāpēc skaitļi ir tekstā. Katrs procents ir daļa no okeāna platības. Protected Planet aizsargājamās teritorijas un citus efektīvus teritoriālus saglabāšanas pasākumus skaita atsevišķi un novērš pārklāšanos, lai teritorija ar vairākiem statusiem tiktu skaitīta vienreiz. Okeāns ir parādīts divās daļās. Nacionālie ūdeņi sniedzas līdz ekskluzīvās ekonomiskās zonas robežai, 200 jūras jūdžu attālumā no krasta bāzes līnijas, un veido 39 procentus okeāna; 22,85 procenti no tiem atrodas aizsargājamās teritorijās vai citos efektīvos teritoriālos saglabāšanas pasākumos. Teritorijas ārpus nacionālās jurisdikcijas, tas ir, atklātā jūra un jūras dibens ārpus nacionālajiem ūdeņiem, veido 61 procentu okeāna, un no tām aptverti 1,45 procenti. Apvienoto Nāciju Organizācijas nolīgums par jūras bioloģisko daudzveidību ārpus nacionālās jurisdikcijas stājās spēkā 2026. gada 17. janvārī, un tas ļauj tā pusēm tur ierosināt jūras aizsargājamās teritorijas.",
    "limits": "Segums mēra platību un maz stāsta par to, kas notiek iekšpusē. Protected Planet norāda, ka šādas teritorijas dod labumu bioloģiskajai daudzveidībai tikai tad, ja tās ir labi pārvaldītas. Pēc Jūras aizsargājamo teritoriju rokasgrāmatas metodikas ziņojums Protected Planet Report 2024 konstatēja, ka 5,7 procenti okeāna atrodas jūras aizsargājamās teritorijās, kur pārvaldība ir ieviesta vai aktīvi tiek īstenota, un 2,8 procenti pilnībā vai augsti aizsargātās teritorijās, kur resursu ieguve ir aizliegta vai atļauta tikai viegla, ar nelielu kopējo ietekmi. Pārvaldības efektivitāte novērtēta 1,26 procentiem jūras zonas. Skaitļi ir atkarīgi arī no metodes. Protected Planet neņem vērā ierosinātās teritorijas, ap teritorijām, kas ziņotas tikai kā punkti, veido buferi un rēķina pēc vienotas pasaules pamatkartes, tāpēc rezultāti var nedaudz atšķirties no nacionālās statistikas. Segums mainās no mēneša uz mēnesi, un ziņojumā norādīts, ka tas aug gan jaunu teritoriju izveides, gan agrāk pastāvējušu saglabāšanas pasākumu atzīšanas dēļ. 2024. gada rādītājs 8,44 procenti un 2026. gada decembra rādītājs 10,01 procents ir no dažādām publikācijām un datumiem, tāpēc tie ir divi atsevišķi nolasījumi.",
    "caption": "Rifu zivis 90 metru dziļumā pie Kure atola, Papahānaumokuākea jūras nacionālā pieminekļa robežās Ziemeļrietumu Havaju salās, 2015. gada 17. septembrī. Kadrs no video.",
    "credit": "Foto: Richard L. Pyle, kadrs no video, kas uzņemts 2015. gada 17. septembrī, ar Wikimedia Commons starpniecību (https://commons.wikimedia.org/wiki/File:100%25_reef-fish_Endemism_at_90_m_off_Kure_Atoll.jpg). Licence: publiskais domēns, Creative Commons Zero 1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Attēls samazināts līdz 1200 reiz 675 pikseļiem.",
    "sources": [
      {
        "label": "Protected Planet: jūras aizsargājamās un saglabātās teritorijas",
        "url": "https://www.protectedplanet.net/en/thematic-areas/marine-protected-areas"
      },
      {
        "label": "Protected Planet: pasaules statistika par aizsargājamām teritorijām un citiem efektīviem teritoriāliem saglabāšanas pasākumiem, 2026. gada decembra atjauninājums",
        "url": "https://www.protectedplanet.net/en"
      },
      {
        "label": "Protected Planet: kā aprēķina aizsargājamo teritoriju un citu efektīvu teritoriālu saglabāšanas pasākumu segumu",
        "url": "https://www.protectedplanet.net/en/resources/calculating-protected-area-coverage"
      },
      {
        "label": "Apvienoto Nāciju Organizācijas Vides programmas Pasaules dabas aizsardzības monitoringa centrs un Starptautiskā dabas aizsardzības savienība: ziņojums Protected Planet Report 2024",
        "url": "https://digitalreport.protectedplanet.net/"
      },
      {
        "label": "Apvienoto Nāciju Organizācijas Vides programma: pasaulei jārīkojas ātrāk, lai līdz 2030. gadam aizsargātu 30 procentus planētas (preses relīze)",
        "url": "https://www.unep.org/en/news-and-stories/press-release/world-must-act-faster-protect-30-planet-2030"
      },
      {
        "label": "Konvencijas par bioloģisko daudzveidību sekretariāts: Kunmina-Monreālas globālais bioloģiskās daudzveidības ietvars, 3. mērķis",
        "url": "https://www.cbd.int/gbf/targets/3"
      },
      {
        "label": "Apvienoto Nāciju Organizācija: nolīgums par jūras bioloģisko daudzveidību ārpus nacionālās jurisdikcijas",
        "url": "https://www.un.org/bbnjagreement/en"
      }
    ]
  },
  'ocean-plastic': {
    "title": "Plastmasa okeānā",
    "meta": "Pētījumi un aplēses no 2021. līdz 2026. gadam",
    "blurb": "Cik daudz plastmasas ir okeānā un no kurienes tā nāk. Pēc 2023. gada pētījuma 2019. gadā okeāna virsmā peldēja 171 triljons plastmasas daļiņu ar kopējo masu 2,3 miljoni tonnu, bet 2024. gada inventarizācija rāda, ka 2020. gadā vidē nonāca 52,1 miljons tonnu plastmasas atkritumu.",
    "what": "Plastmasu okeānā raksturo vairāki atsevišķi mērījumi, un katrs skaita ko citu. Eriksen un līdzautori (PLOS ONE, 2023) no virsmas tīklu zvejas un vizuālo uzskaišu datiem izveidoja laikrindu un novērtēja, ka 2019. gadā pasaules okeānos peldēja aptuveni 171 triljons plastmasas daļiņu ar masu 2,3 miljoni tonnu, galvenokārt mikroplastmasas. Cottom, Cook un Velis (Nature, 2024) izveidoja sauszemes avotu inventarizāciju un novērtēja, ka 2020. gadā vidē nonāca 52,1 miljons tonnu plastmasas atkritumu, no kuriem 57 procenti tika sadedzināti brīvā dabā. Ekonomiskās sadarbības un attīstības organizācija novērtēja, ka 2019. gadā ūdens vidē noplūda 6,1 miljons tonnu plastmasas atkritumu, bet okeānā nonāca 1,7 miljoni tonnu. Jūrās un okeānos tagad esošo plastmasas atkritumu daudzumu tā lēš 30 miljonu tonnu apmērā, bet upēs uzkrāto 109 miljonu tonnu apmērā. Tikai mikroplastmasai 2026. gada pētījums žurnālā Science novērtēja, ka upes 2022. gadā okeānā ienesa aptuveni 263 000 tonnu.",
    "why": "Plastmasa jūrā saglabājas ilgi un sadrumstalojas arvien sīkākos gabalos, tāpēc tas, kas nonāk jūrā tagad, papildina krājumu, kas paliek uz gadu desmitiem. Ekonomiskās sadarbības un attīstības organizācija norāda, ka upēs jau uzkrātā plastmasa nozīmē, ka noplūde okeānā turpināsies vēl gadu desmitiem, pat ja nepareizi apsaimniekotos atkritumus izdotos ievērojami samazināt. Upes ir viens no galvenajiem ceļiem. Meijer un līdzautori (Science Advances, 2021) novērtēja, ka vairāk nekā 1000 upju rada 80 procentus pasaules gada plastmasas emisiju no upēm okeānā, kas ir no 0,8 līdz 2,7 miljoniem tonnu gadā, un mazās pilsētu upes ir starp visvairāk piesārņojošajām. Pēc 2026. gada pētījuma žurnālā Science 96 procenti upju mikroplastmasas iznesuma okeānā nāca no jaunattīstības valstīm. Kopš 2022. gada valdības sarunā par juridiski saistošu līgumu par plastmasas piesārņojumu, ieskaitot jūras vidi. Sesija Ženēvā beidzās 2025. gada 15. augustā bez vienprātības par tekstu. Vienas dienas sesija 2026. gada 7. februārī risināja tikai organizatoriskus jautājumus, būtiskas sarunas nenotika, un nākamā sarunu sesija ir plānota no 2027. gada 14. līdz 23. martam Nairobi.",
    "howToRead": "Karte ņemta no Eriksen un līdzautoru darba (PLOS ONE, 2014). Tā rāda modelēto peldošo plastmasas gabalu blīvumu uz kvadrātkilometru četrās izmēru klasēs pēc 24 ekspedīcijām no 2007. līdz 2013. gadam; pieci subtropu virpuļi izceļas ar paaugstināta blīvuma zonām. Karte ir vecāka par skaitļiem tekstā: tas pētījums novērtēja vismaz 5,25 triljonus gabalu ar masu 268 940 tonnu, bet 2023. gada pētījums ir atsevišķa, vēlāka aplēse, tāpēc abas kopsummas neparāda izmērītu izmaiņu. Katrs skaitlis jālasa pēc tā, ko tas skaita. Virspusē peldošā plastmasa un jūrās un upēs esošā plastmasa ir krājumi. No sauszemes nonākošie atkritumi un noplūde upēs un okeānā ir gada plūsmas. Daļiņu skaitu un masu, krājumus un plūsmas, mikroplastmasu un makroplastmasu nedrīkst saskaitīt kopā. Citas šīs vietnes kartītes aptver šīs ainas daļas: «Nekontrolēti plastmasas atkritumi», «Upes uztvērējbarjeras», «The Ocean Cleanup», «Pamesto zvejas rīku savākšana», «Jūras atkritumi no kosmosa» un «ANO plastmasas līgums».",
    "limits": "Aplēses ļoti atšķiras. 2026. gada pārskats žurnālā Environmental Research Letters apkopoja 22 pasaules aplēses par plastmasas krājumiem jūras rezervuāros no 14 pētījumiem. Okeāna virsmai 12 aplēses aptver trīs kārtu lielumus, vienīgā aplēse ūdens kolonnai ir no 40 līdz 90 miljoniem tonnu, bet vienīgā aplēse okeāna dibenam no 3 līdz 11 miljoniem tonnu. Autori secina, ka pilnīga masas bilance pie pašreizējām zināšanām ir saistīta ar būtisku nenoteiktību. Svarīgs ir arī daļiņu izmērs. 2025. gada pētījums žurnālā Nature izmērīja nanoplastmasu, tas ir, daļiņas, kas mazākas par vienu mikrometru, griezumā cauri Atlantijas okeāna ziemeļdaļai un novērtēja, ka mērenās un subtropu Atlantijas ziemeļdaļas jauktajā slānī var būt 27 miljoni tonnu, tas ir, tikpat, cik agrākajās lielākas plastmasas aplēsēs visam Atlantijas okeānam vai pasaules okeānam, vai vairāk. Skaitļi 171 triljons daļiņu un 2,3 miljoni tonnu attiecas uz sīko plastmasu virsmas slānī 2019. gadā, ar diapazonu no 82 līdz 358 triljoniem daļiņu un no 1,1 līdz 4,9 miljoniem tonnu. Skaitlis 52,1 miljons tonnu, ar diapazonu no 48,3 līdz 56,3, aptver piecus sauszemes avotus, tāpēc jūrā pazaudētie zvejas rīki tajā neietilpst, un skaita emisijas vidē kopumā, uz sauszemes un ūdenī. Pavadoņi var kartēt peldošu atkritumu karstos punktus: 2024. gada pētījums žurnālā Nature Communications sekoja metru lieliem peldošu atkritumu uzkrājumiem 300 000 Vidusjūras attēlu un atklāja, ka stipras lietusgāzes lielā mērā nosaka atkritumu ieplūdi no sauszemes. Neskaidra ir arī plastmasas izņemšana. 2026. gada modelēšanas pētījums žurnālā Communications Earth & Environment atklāja, ka jaunas ieplūdes jūrā apturēšana līdz 2050. gadam un jau peldošās makroplastmasas izņemšana var nepasargāt no būtiskas mikroplastmasas uzkrāšanās; gada tīrīšanas izmaksas tas novērtēja no 0,1 līdz 5,6 miljardiem eiro. Viens no tā autoriem strādā organizācijā The Ocean Cleanup.",
    "caption": "Modelētais peldošo plastmasas gabalu blīvums uz kvadrātkilometru četrās izmēru klasēs pēc 24 ekspedīcijām no 2007. līdz 2013. gadam. Pieci subtropu virpuļi izceļas ar paaugstināta blīvuma zonām.",
    "credit": "Karte: Marcus Eriksen un līdzautori, 2014. gadā žurnālā PLOS ONE publicētā raksta 2. attēls (https://doi.org/10.1371/journal.pone.0111913). Licence: publiskais domēns, Creative Commons Zero 1.0 (https://creativecommons.org/publicdomain/zero/1.0/).",
    "sources": [
      {
        "label": "Eriksen un līdzautori, PLOS ONE (2023): augošs plastmasas smogs, pēc aplēsēm vairāk nekā 170 triljonu plastmasas daļiņu pasaules okeānu virsmā. Nepieciešami steidzami risinājumi",
        "url": "https://doi.org/10.1371/journal.pone.0281596"
      },
      {
        "label": "Eriksen un līdzautori, PLOS ONE (2014): plastmasas piesārņojums pasaules okeānos, vairāk nekā 5 triljoni plastmasas gabalu ar masu virs 250 000 tonnu jūras virsmā",
        "url": "https://doi.org/10.1371/journal.pone.0111913"
      },
      {
        "label": "Cottom, Cook un Velis, Nature (2024): makroplastmasas piesārņojuma emisiju inventarizācija no vietējā līdz pasaules līmenim",
        "url": "https://www.nature.com/articles/s41586-024-07758-6"
      },
      {
        "label": "Meijer un līdzautori, Science Advances (2021): vairāk nekā 1000 upju rada 80 procentus pasaules plastmasas emisiju no upēm okeānā",
        "url": "https://www.science.org/doi/10.1126/sciadv.aaz5803"
      },
      {
        "label": "Qin un līdzautori, Science (2026): hidroklimata izraisīta impulsveida bagātināšanās pastiprina upju mikroplastmasas eksportu jaunattīstības valstīs",
        "url": "https://www.science.org/doi/10.1126/science.aeb4487"
      },
      {
        "label": "Ekonomiskās sadarbības un attīstības organizācija (2022): plastmasas piesārņojums nepielūdzami pieaug, kamēr atkritumu apsaimniekošana un pārstrāde atpaliek (preses relīze par ziņojumu «Pasaules plastmasas izredzes»)",
        "url": "https://www.oecd.org/en/about/news/press-releases/2022/02/plastic-pollution-is-growing-relentlessly-as-waste-management-and-recycling-fall-short.html"
      },
      {
        "label": "ten Hietbrink un līdzautori, Nature (2025): nanoplastmasas koncentrācijas Atlantijas okeāna ziemeļdaļā",
        "url": "https://www.nature.com/articles/s41586-025-09218-1"
      },
      {
        "label": "Zhu, Law un Hoffman, Environmental Research Letters (2026): plastmasas krājumu aplēšu salīdzinājums dažādos pasaules jūras rezervuāros",
        "url": "https://doi.org/10.1088/1748-9326/ae74e5"
      },
      {
        "label": "Cózar un līdzautori, Nature Communications (2024): jauna sensora koncepcijas pierādījums jūras atkritumu novērošanai no kosmosa",
        "url": "https://www.nature.com/articles/s41467-024-48674-7"
      },
      {
        "label": "Uehara, Cordier un Lebreton, Communications Earth & Environment (2026): plastmasas ieplūdes jūrā apturēšana līdz 2050. gadam ir nepieciešama, bet nepietiekama, lai izvairītos no mikroplastmasas uzkrāšanās",
        "url": "https://www.nature.com/articles/s43247-026-04054-1"
      },
      {
        "label": "Apvienoto Nāciju Organizācijas Vides programma (2025. gada 15. augusts): sarunas par pasaules līgumu par plastmasas piesārņojumu beidzas bez vienprātības",
        "url": "https://www.unep.org/en/news-and-stories/press-release/talks-global-plastic-pollution-treaty-adjourn-without-consensus"
      },
      {
        "label": "Apvienoto Nāciju Organizācijas Vides programma: Starpvaldību sarunu komitejas par plastmasas piesārņojumu piektās sesijas trešā daļa (2026. gada 7. februāris)",
        "url": "https://www.unep.org/en/inc-plastic-pollution/sessions/third-part-fifth-session"
      },
      {
        "label": "Apvienoto Nāciju Organizācijas Vides programma: Starpvaldību sarunu komitejas par plastmasas piesārņojumu piektās sesijas ceturtā daļa (no 2027. gada 14. līdz 23. martam)",
        "url": "https://www.unep.org/en/inc-plastic-pollution/sessions/fourth-part-fifth-session"
      }
    ]
  },
  'phytoplankton': {
    "title": "Fitoplanktons un okeāna krāsa",
    "meta": "Satelītu dati un pētījumi no 2023. līdz 2026. gadam",
    "blurb": "Kur okeāns ir zaļš no mikroskopiskām aļģēm un kā tas mainās. Fitoplanktons rada apmēram pusi no planētas primārās produkcijas, un 2025. gada pētījums, kura pamatā ir satelītu dati no 2003. līdz 2022. gadam, atklāja, ka polārie okeāni kļūst zaļāki, bet subtropu ūdeņos hlorofila kļūst mazāk.",
    "what": "Fitoplanktons ir mikroskopiskas aļģes un baktērijas, kas dreifē jūras saules apgaismotajā virsējā slānī un fotosintezē. Field un līdzautori (Science, 1998) aplēsa, ka pasaules neto primārā produkcija ir 104,9 miljardi tonnu oglekļa gadā un ka sauszemes un okeāna devums ir aptuveni vienāds. ASV Nacionālā okeānu un atmosfēras pārvalde norāda, ka aptuveni puse no skābekļa, kas rodas uz Zemes, nāk no okeāna, galvenokārt no planktona, un ka viena sīka baktērija, Prochlorococcus, rada līdz 20 procentiem skābekļa biosfērā. Aptuveni tikpat daudz skābekļa atkal patērē jūras organismi. Fitoplanktons satur hlorofilu, pigmentu, kas absorbē zilo gaismu un atstaro zaļo, tāpēc tur, kur tā ir daudz, ūdens no kosmosa izskatās zaļāks. Satelīti mēra šo okeāna krāsu, un no tās aprēķinātā hlorofila koncentrācija aizstāj fitoplanktona biomasu.",
    "why": "Fitoplanktons ir jūras barības tīkla pamatā, tāpēc pārmaiņas tajā, kur tas aug, var nonākt līdz zivīm un caur tām līdz zvejniecībai un ekonomikām, kas no tās ir atkarīgas. Zhao un līdzautori (Science, 2025) analizēja satelītu datus par hlorofilu atklātajā okeānā no 2003. līdz 2022. gadam un atklāja zaļošanu polu virzienā: polu virzienā hlorofila kļuva vairāk, bet ziemeļu puslodes subtropu apgabalos to kļuva mazāk. Izmantojot Džini koeficientu, nevienlīdzības mēru, kas aizgūts no ekonomikas, viņi parādīja, ka atšķirība starp zaļākiem un zilākiem ūdeņiem ir pieaugusi, īpaši ziemeļu puslodē, un kā visticamāko galveno cēloni min ūdens temperatūras paaugstināšanos. Hong un līdzautori (Science Advances, 2025) izveidoja hlorofila datu rindu no 2001. līdz 2023. gadam joslai starp 45 grādiem ziemeļu un 45 grādiem dienvidu platuma un atklāja plašu samazināšanos, kas bija straujāka piekrastes ūdeņos, kur augstas hlorofila koncentrācijas gadījumu biežums samazinājās par 1,78 procentiem gadā. Viņi saista šo tendenci ar virszemes ūdens sasilšanu, kas pastiprina okeāna noslāņošanos un samazina barības vielu pieplūdi no dziļuma.",
    "howToRead": "Karte rāda hlorofila koncentrāciju, kas vidējota 30 dienās no 2025. gada 3. marta līdz 1. aprīlim, pēc ASV Nacionālās aeronautikas un kosmosa pārvaldes satelīta PACE okeāna krāsas instrumenta mērījumiem; satelīts palaists 2024. gada 8. februārī. Sarkanā un dzeltenā krāsa nozīmē augstu koncentrāciju, zaļā vidēju, bet zilā un violetā zemu, skalā no 0,01 līdz 20 miligramiem kubikmetrā. Sauszeme ir tumši pelēka. Lielie zilie un violetie apgabali atrodas subtropos, kur hlorofila ir vismazāk, bet piekrastes un augstākie platuma grādi izceļas zaļā, dzeltenā un sarkanā krāsā. Viena karte rāda vienu sezonu: hlorofilam ir spēcīgs sezonālais cikls, un tekstā minētās tendences iegūtas no 20 gadu un garākām datu rindām, nevis no viena attēla. Citas kartītes šajā vietnē aplūko saistītas lietas: Izšķīdušais skābeklis, Jūras siltuma viļņi, Okeāna siltuma saturs, Okeāna paskābināšanās un Jūras zvejniecība.",
    "limits": "No kosmosa redzamais hlorofils ir tikai aizstājējs. Tas aptver tikai virsējo slāni, mākoņi un jūras ledus aizsedz skatu, bet piekrastes ūdeņos krāsu maina suspendētās nogulsnes, tāpēc Zhao un līdzautori piekrastes ūdeņus neiekļāva. Tendences ir grūti atdalīt no dabiskām svārstībām. Cael un līdzautori (Nature, 2023) norāda, ka klimata tendences noteikšanai fitoplanktonā uzskatīja par vajadzīgiem vairāk nekā 30 gadu datus, bet, izmantojot pilnu krāsu spektru no 20 gadu ilgiem satelīta Aqua instrumenta MODIS datiem, viņi atrada būtiskas okeāna krāsas tendences 40 procentos pasaules okeāna virsmas, un kopumā zemo platuma grādu okeāni bija kļuvuši zaļāki. Krāsas pārmaiņas nav tas pats, kas hlorofila pārmaiņas, un šis rezultāts atšķiras no vēlākajiem hlorofila pētījumiem. Svarīga ir arī metode. 2026. gadā Cael un līdzautori (Geophysical Research Letters) pārbaudīja ideju, ka zaļie ūdeņi kļūst zaļāki un zilie zilāki, un neatrada tai spēcīgus pierādījumus. Hlorofila tendences daudz ciešāk bija saistītas ar jūras virsmas sasilšanu, un okeāna sasilšana gandrīz visur bija saistīta ar virszemes hlorofila samazināšanos. 2025. gada datu rinda, kas veidota ar dziļās mācīšanās metodi, aptver tikai joslu no 45 grādiem ziemeļu līdz 45 grādiem dienvidu platuma. PACE mēra visu atstarotās saules gaismas spektru, taču tā datu rinda sākās tikai 2024. gadā, tāpēc ilgtermiņa tendences tā vēl nevar parādīt.",
    "caption": "Hlorofila koncentrācija okeāna virsējā slānī, 30 dienu vidējais no 2025. gada 3. marta līdz 1. aprīlim, pēc satelīta PACE okeāna krāsas instrumenta datiem. Sarkanā un dzeltenā ir augsta koncentrācija, zaļā vidēja, zilā un violetā zema.",
    "credit": "Karte: ASV Nacionālās aeronautikas un kosmosa pārvaldes Zinātniskās vizualizācijas studija, tās pašas pārvaldes okeāna bioloģijas datu apstrādes grupas dati, viens kadrs no vizualizācijas «Gads ar PACE hlorofila datiem», kas publicēta 2025. gada 11. jūnijā, caur Vikikrātuvi (https://commons.wikimedia.org/wiki/File:One_Year_of_PACE_OCI_Chlorophyll_%28SVS31345%29.png). Licence: publiskais domēns. Attēls apgriezts apakšā un sānos, lai noņemtu virsrakstu, datumu joslu un krāsu skalu, un samazināts līdz 1100 reiz 550 pikseļiem.",
    "sources": [
      {
        "label": "ASV Nacionālās aeronautikas un kosmosa pārvaldes Zinātniskās vizualizācijas studija: gads ar PACE hlorofila datiem, publicēts 2025. gada 11. jūnijā",
        "url": "https://svs.gsfc.nasa.gov/31345/"
      },
      {
        "label": "Field un līdzautori, Science (1998): biosfēras primārā produkcija, sauszemes un okeāna daļas apvienojums",
        "url": "https://doi.org/10.1126/science.281.5374.237"
      },
      {
        "label": "ASV Nacionālās okeānu un atmosfēras pārvaldes Nacionālais okeāna dienests: cik daudz skābekļa nāk no okeāna?",
        "url": "https://oceanservice.noaa.gov/facts/ocean-oxygen.html"
      },
      {
        "label": "Cael un līdzautori, Nature (2023): globālas klimata pārmaiņu tendences okeāna ekoloģijas rādītājos",
        "url": "https://doi.org/10.1038/s41586-023-06321-z"
      },
      {
        "label": "Zhao un līdzautori, Science (2025): zaļais zaļāks un zilais zilāks, okeāna zaļošana polu virzienā pēdējās divās desmitgadēs",
        "url": "https://doi.org/10.1126/science.adr9715"
      },
      {
        "label": "Kudela, Science (2025): pasaules okeānu zaļošana polu virzienā (komentārs)",
        "url": "https://doi.org/10.1126/science.ady6102"
      },
      {
        "label": "Djūka universitāte ar EurekAlert! starpniecību (2025. gada 19. jūnijs): okeāna zaļošana pie poliem var mainīt zvejniecību",
        "url": "https://www.eurekalert.org/news-releases/1087565"
      },
      {
        "label": "Hong un līdzautori, Science Advances (2025): okeāna zaļuma un fitoplanktona ziedēšanas samazināšanās zemajos un vidējos platuma grādos klimatam sasilstot",
        "url": "https://doi.org/10.1126/sciadv.adx4857"
      },
      {
        "label": "Cael un līdzautori, Geophysical Research Letters (2026): okeāna virsmas hlorofils, vai zaļais kļūst zaļāks un zilais zilāks?",
        "url": "https://doi.org/10.1029/2025GL120527"
      }
    ]
  },
  'el-nino': {
    "title": "El Ninjo un La Ninja",
    "meta": "ASV Nacionālās okeānu un atmosfēras pārvaldes dati no 1950. līdz 2026. gadam un pētījumi",
    "blurb": "Kā Klusā okeāna tropiskā daļa svārstās starp siltajiem El Ninjo un vēsajiem La Ninja gadiem. No 2026. gada septembra līdz novembrim okeāna El Ninjo indekss sasniedza 2,73 °C, augstāko trīs mēnešu vērtību kopš datu rindas sākuma 1950. gadā, un prognozētāji sagaida, ka spēcīgs vai ļoti spēcīgs El Ninjo turpināsies no 2027. gada janvāra līdz martam.",
    "what": "El Ninjo ir neparasta virszemes ūdeņu sasilšana Klusā okeāna ekvatoriālās daļas centrā un austrumos, bet La Ninja ir pretēja parādība, to pašu ūdeņu neparasta atdzišana. Kopā ar gaisa spiediena, vēju un nokrišņu svārstībām virs tiem tie veido El Ninjo un Dienvidu oscilāciju. Parastos gados pasāti pūš gar ekvatoru uz rietumiem, no Dienvidamerikas uz Āziju, un sadzen silto virszemes ūdeni pie Āzijas krastiem, tāpēc jūras virsma pie Indonēzijas ir apmēram par pusmetru augstāka nekā pie Ekvadoras un apmēram par 8 °C siltāka nekā Klusā okeāna austrumos, kur no dziļuma paceļas auksts, barības vielām bagāts ūdens. El Ninjo laikā pasāti pavājinās, siltais ūdens izplūst uz austrumiem, aukstā ūdens slānis austrumos nolaižas dziļāk un dziļūdens pacelšanās to atnes mazāk, tāpēc virsma sasilst vēl vairāk. ASV Nacionālā okeānu un atmosfēras pārvalde šos notikumus seko ar okeāna El Ninjo indeksu, kas ir jūras virsmas temperatūras anomālija Ninjo 3.4 apgabalā Klusā okeāna ekvatoriālās daļas centrā, vidējota trīs mēnešos.",
    "why": "El Ninjo un La Ninja ietekme sniedzas tālu ārpus Klusā okeāna. El Ninjo laikā nokrišņi seko siltajam ūdenim uz austrumiem, ar plūdiem Peru un sausumu Indonēzijā un Austrālijā, un tropiskās atmosfēras galvenā siltuma avota nobīde maina laikapstākļus apgabalos tālu no Klusā okeāna. Vājāka dziļūdens pacelšanās samazina barības vielu pieplūdi apgaismotajam slānim, primārā produkcija krītas, un zaudējumi pāriet augšup pa barības ķēdi līdz pat rūpnieciskajai zvejai Klusā okeāna austrumos, kas saista šo karti ar šī atlanta kartēm «Fitoplanktons un okeāna krāsa» un «Jūras zvejniecība». Okeāns arī atdod siltumu atmosfērai. Pasaules Meteoroloģijas organizācija apstiprināja, ka 2024. gads bija siltākais novērojumu vēsturē, apmēram par 1,55 °C virs pirmsindustriālā līmeņa, un norādīja, ka īslaicīgus lēcienus ilgtermiņa sasilšanas fonā var izraisīt dabas parādības, piemēram, El Ninjo, kas ilga no 2023. gada vidus līdz 2024. gada maijam.",
    "howToRead": "Karte rāda vidējo jūras virsmas temperatūras anomāliju no 2026. gada 1. līdz 30. novembrim. Fix Planet to uzzīmēja pēc ASV Nacionālo vides informācijas centru ikdienas jūras virsmas temperatūras optimālās interpolācijas analīzes, 2.1. versija, ceturtdaļgrāda režģī, ar Kluso okeānu centrā. Sarkanā krāsa ir siltāka par laikposma no 1971. līdz 2000. gadam vidējo tajās pašās dienās, zilā vēsāka; jo tumšāka krāsa, jo lielāka atšķirība. Sauszeme ir pelēka. Garā tumšsarkanā mēle gar ekvatoru, no datumu maiņas līnijas līdz Dienvidamerikas krastam, ir El Ninjo. 2026. gada 10. decembra diskusijā ASV Klimata prognožu centrs norādīja novembra vērtības: +2,3 °C Ninjo 3.4 indeksam, +3,6 °C Ninjo 3 apgabalam tālāk uz austrumiem un +5,0 °C Ninjo 1+2 apgabalam pie Dienvidamerikas, un minēja, ka notikums jau līdzinās spēcīgākajiem novērojumu vēsturē.",
    "limits": "Anomālija ir atkarīga no bāzes perioda. Analīze, pēc kuras veidota karte, salīdzina katru dienu ar laikposma no 1971. līdz 2000. gadam vidējo, un, tā kā okeāni kopš tā laika ir sasiluši, liela daļa kartes izskatās silta pat tālu no Klusā okeāna. Nemainīgs bāzes periods arī apgrūtina El Ninjo atšķiršanu no šīs vispārējās sasilšanas, tāpēc 2026. gada februārī Klimata prognožu centrs pārgāja uz relatīvo okeāna El Ninjo indeksu, kas Klusā okeāna centrālo daļu salīdzina ar visiem tropiem. Pēc šī indeksa līdz 2026. gada decembrim iespēja, ka notikums sasniegs +2,5 °C novembrī, decembrī un janvārī, bija sarukusi līdz 1 no 4. Tradicionālais indekss sākas 1950. gadā, tāpēc datu rindā ir maz ļoti spēcīgu notikumu: pirms 2026. gada augstākās vērtības bija 2015. gada beigās (2,59 °C) un 1997. gada beigās (2,37 °C). Kā El Ninjo mainīsies, klimatam sasilstot, vēl tiek pētīts. Cai un līdzautori (Nature Climate Change, 2014) klimata modeļos konstatēja ekstrēmu El Ninjo notikumu biežuma divkāršošanos kā atbildi uz siltumnīcefekta sasilšanu.",
    "caption": "Vidējā jūras virsmas temperatūras anomālija no 2026. gada 1. līdz 30. novembrim attiecībā pret laikposma no 1971. līdz 2000. gadam vidējo. Sarkanā ir siltāka, zilā vēsāka, sauszeme pelēka. Siltā mēle gar Klusā okeāna ekvatoriālo daļu ir El Ninjo.",
    "credit": "Karte: Fix Planet, pēc ASV Nacionālās okeānu un atmosfēras pārvaldes Nacionālo vides informācijas centru ikdienas jūras virsmas temperatūras optimālās interpolācijas datiem, 2.1. versija (https://www.ncei.noaa.gov/products/optimum-interpolation-sst). Licence: publiskais domēns.",
    "sources": [
      {
        "label": "ASV Nacionālās okeānu un atmosfēras pārvaldes Klimata prognožu centrs: El Ninjo un Dienvidu oscilācijas diagnostiskā diskusija, 2026. gada 10. decembris",
        "url": "https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_disc_dec2026/ensodisc.shtml"
      },
      {
        "label": "ASV Nacionālās okeānu un atmosfēras pārvaldes Klimata prognožu centrs: okeāna El Ninjo indekss, dati kopš 1950. gada",
        "url": "https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt"
      },
      {
        "label": "ASV Nacionālās okeānu un atmosfēras pārvaldes Klimata prognožu centrs: pāreja uz relatīvo okeāna El Ninjo indeksu (2026. gada februāris)",
        "url": "https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/roni/announcement.php"
      },
      {
        "label": "ASV Nacionālās okeānu un atmosfēras pārvaldes Klusā okeāna jūras vides laboratorija: kas ir El Ninjo?",
        "url": "https://www.pmel.noaa.gov/elnino/what-is-el-nino"
      },
      {
        "label": "ASV Nacionālie vides informācijas centri: jūras virsmas temperatūras optimālā interpolācija, 2.1. versija",
        "url": "https://www.ncei.noaa.gov/products/optimum-interpolation-sst"
      },
      {
        "label": "Pasaules Meteoroloģijas organizācija (2025. gada 10. janvāris): apstiprināts, ka 2024. gads bijis siltākais novērojumu vēsturē, apmēram par 1,55 °C virs pirmsindustriālā līmeņa",
        "url": "https://wmo.int/media/press-release/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level"
      },
      {
        "label": "Cai un līdzautori, Nature Climate Change (2014): ekstrēmu El Ninjo notikumu biežuma pieaugums siltumnīcefekta sasilšanas dēļ",
        "url": "https://doi.org/10.1038/nclimate2100"
      }
    ]
  },
  'ocean-currents': {
    "title": "Okeāna straumes un meridiānā cirkulācija",
    "meta": "ECCO-2 modelis, 26° Z mērījumi un klimata ziņojums",
    "blurb": "Kā vēja virzītās virsmas straumes un dziļūdens blīvuma cirkulācija pārnēsā siltumu, sāli un barības vielas ap Zemi. Divdesmit gadu tiešie mērījumi pāri Atlantijas okeānam pie 26° ziemeļu platuma rāda cirkulācijas vājināšanos par aptuveni 0,7 sverdrupiem desmitgadē.",
    "what": "Okeāna ūdens nepārtraukti pārvietojas divās savstarpēji saistītās sistēmās. Pie virsmas valdošie vēji un Zemes griešanās virza ātras piekrastes straumes, piemēram, Golfa straumi Ziemeļatlantijā un Kurosio straumi Klusā okeāna ziemeļdaļā, kā arī milzīgus virpuļus un Antarktīdas cirkumpolāro straumi. Dziļāk, no virsmas līdz dibenam, lēnākas straumes izraisa temperatūras un sāļuma atšķirības, ko sauc par termohalīno cirkulāciju. Ziemeļatlantijā silts, sāļš virsmas ūdens plūst uz ziemeļiem, atdod siltumu atmosfērai, kļūst pietiekami blīvs, lai nogrimtu, un dziļumā atgriežas uz dienvidiem. Šī Atlantijas meridiānā apmaiņas cirkulācija uz ziemeļiem pārnes aptuveni 1,2 petavatus siltuma, kas ir apmēram ceturtā daļa no kopējās atmosfēras un okeāna siltuma pārneses polu virzienā.",
    "why": "Globālā cirkulācija veido reģionu klimatu, piekrastes jūras līmeni un jūras ekosistēmas. Siltums, ko uz ziemeļiem pārnes Atlantijas cirkulācija, mīkstina ziemas Ziemeļrietumeiropā, bet tās vairāku desmitgažu svārstības ir saistītas ar nokrišņiem Sāhelā, Atlantijas viesuļvētru aktivitāti un jūras līmeni pie Amerikas Savienoto Valstu austrumu krasta, saistot šo kartīti ar šī atlanta kartītēm «Okeāna siltuma saturs», «Jūras ledus platība» un «Jūras līmenis». Dziļā apmaiņa arī piegādā skābekli dziļūdenim un atgriež barības vielas apgaismotajā slānī, kur aug fitoplanktons, saistot straumes ar kartītēm «Izšķīdušais skābeklis» un «Fitoplanktons un okeāna krāsa».",
    "howToRead": "Kartē redzams kadrs no vizualizācijas «Mūžīgais okeāns 2», ko izveidojusi Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zinātniskās vizualizācijas studija pēc okeāna cirkulācijas un klimata novērtēšanas modeļa otrās versijas datiem par laikposmu no 2021. līdz 2023. gadam. Modelis apvieno satelītu mērījumus ar boju un citiem tiešajiem ūdens novērojumiem. Baltās šķiedras rāda straumes seklāk par 600 m: spilgtas lentes iezīmē Golfa straumi pie Ziemeļamerikas austrumu krasta, Kurosio pie Japānas, virpuļus uz dienvidiem no Āfrikas un nepārtrauktu straumju gredzenu ap Antarktīdu. Tumšāk zilas joslas attēlo dziļākās plūsmas zem 600 m.",
    "limits": "Tiešie nepārtrauktie cirkulācijas mērījumi visā okeāna dziļumā joprojām ir salīdzinoši jauni. Garākā noenkuroto boju līnija pāri Atlantijas okeānam pie 26° ziemeļu platuma darbojas kopš 2004. gada aprīļa, un tās 2026. gada oktobra atjauninājums rāda vājināšanās tendenci par 0,7 plus mīnus 0,6 sverdrupiem desmitgadē divdesmit gadu laikā. Lielbritānijas Nacionālā okeanogrāfijas centra zinātnieki norāda, ka novērojumi jāturpina vismaz līdz 2034. gadam, lai atdalītu cilvēka izraisītu pavājināšanos no dabiskām vairāku desmitgažu svārstībām. Subpolārajā Ziemeļatlantijā tiešo mērījumu programma parādīja, ka lielākā daļa ūdens nogrimšanas notiek austrumu baseinos, nevis Labradoras jūrā. Starpvaldību klimata pārmaiņu padome vērtē, ka Atlantijas cirkulācija 21. gadsimtā ļoti ticami pavājināsies, ar vidēju pārliecību, ka tā pēkšņi nesabruks pirms 2100. gada.",
    "caption": "Pasaules okeāna straumes visos dziļumos pēc okeāna cirkulācijas un klimata modeļa par laikposmu no 2021. līdz 2023. gadam; straumes virs 600 m ir baltas, bet dziļākās zem 600 m tumši zilas.",
    "credit": "Vizualizācija: Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zinātniskās vizualizācijas studija, publiskais domēns",
    "sources": [
      {
        "label": "Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zinātniskās vizualizācijas studija (2024): Mūžīgais okeāns 2, taisnleņķa projekcija",
        "url": "https://svs.gsfc.nasa.gov/5505/"
      },
      {
        "label": "Reaktīvās kustības laboratorija un Masačūsetsas Tehnoloģiju institūts: okeāna cirkulācijas un klimata novērtēšana",
        "url": "https://ecco-group.org/"
      },
      {
        "label": "Lielbritānijas Nacionālais okeanogrāfijas centrs (2026. gada 20. oktobris): jaunākie Atlantijas cirkulācijas dati turpina rādīt vājināšanās tendenci",
        "url": "https://www.noc.ac.uk/news/latest-amoc-data-continues-show-weakening-trend"
      },
      {
        "label": "26° ziemeļu platuma mērījumu līnija: Atlantijas meridiānās apmaiņas cirkulācijas novērojumi",
        "url": "https://rapid.ac.uk/rapid-26degn-array"
      },
      {
        "label": "Starpvaldību klimata pārmaiņu padomes Sestais novērtējuma ziņojums, I darba grupa, 9. nodaļa: okeāns, kriosfēra un jūras līmeņa izmaiņas",
        "url": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9"
      },
      {
        "label": "Lozier un līdzautori, Science (2019): jauns skatījums uz meridiāno cirkulāciju subpolārajā Ziemeļatlantijā",
        "url": "https://nora.nerc.ac.uk/id/eprint/522282/"
      },
      {
        "label": "Amerikas Savienoto Valstu Nacionālais okeāna dienests: kas ir Atlantijas meridiānā apmaiņas cirkulācija?",
        "url": "https://oceanservice.noaa.gov/facts/amoc.html"
      }
    ]
  },
  'sea-surface-salinity': {
    "title": "Okeāna virsmas sāļums",
    "meta": "Aquarius un SMAP satelīti, Argo tīkls un klimata ziņojums",
    "blurb": "Kā iztvaikošana, nokrišņi, upju notece un polārais ledus veido okeāna virsmas sāļumu. Ar vidēji aptuveni 35 gramiem izšķīdušu sāļu uz kilogramu ūdens sāļums darbojas kā globāls lietus mērītājs un palīdz virzīt dziļūdens cirkulāciju.",
    "what": "Jūras ūdens vidēji satur ap 35 gramiem izšķīdušu sāļu uz kilogramu jeb aptuveni 3,5% no masas; hlora un nātrija joni veido ap 85% no visiem izšķīdušajiem joniem, bet magnijs un sulfāti vēl 10%. Tā kā iztvaikošanas laikā sāls paliek okeānā, bet lietus, upju notece un ledus kušana ūdeni atšķaida, virsmas sāļums atspoguļo iztvaikošanas un saldūdens pieplūdes bilanci uz Zemes. Sāļākie atklātā okeāna ūdeņi atrodas siltajos subtropu virpuļos Ziemeļatlantijā un Dienvidatlantijā, savukārt saldākie zem lietainās Klusā okeāna ekvatoriālās joslas, pie Amazones un Kongo grīvām, Bengālijas līcī un polārajās malās.",
    "why": "Līdzās temperatūrai sāļums nosaka jūras ūdens blīvumu, tāpēc virsmas sāļuma pārmaiņas tieši ietekmē blīvo ūdeņu grimšanu un dziļūdens cirkulāciju, savienojot šo karti ar okeāna straumju un jūras ledus platības kartēm šajā atlantā. Virsmas sāļums arī parāda Zemes ūdens cikla pārmaiņas virs okeāna, kur tiešu lietus mērījumu ir maz. Vairāku desmitgažu kuģu un boju mērījumi no 1950. līdz 2000. gadam un satelītnovērojumi kopš 2011. gada liecina, ka sāļie subtropu reģioni ar spēcīgu iztvaikošanu kopumā kļuvuši vēl sāļāki, bet lietainie tropu un subpolārie ūdeņi saldāki, sasaistot šo slāni ar okeāna siltumsaturu un El Ninjo.",
    "howToRead": "Kartē redzams globāls kadrs vienādatāluma projekcijā no Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zinātniskās vizualizācijas studijas sagatavotās sērijas pēc satelītu mikroviļņu mērījumiem no 2011. līdz 2021. gadam. Siltie dzeltenie un oranžie toņi izceļ sāļākos ūdeņus subtropu Atlantijā, Vidusjūras izplūdes apgabalā un Arābijas jūrā. Vēsākie violetie un zilie toņi parāda saldākus virsmas ūdeņus tropu lietus joslās, lielo upju, piemēram, Amazones un Gangas ar Brahmaputru, ieplūdēs un pie kūstoša jūras ledus augstajos platuma grādos.",
    "limits": "Satelītu L joslas radiometri uz aparāta Aquarius (no 2011. līdz 2015. gadam) un augsnes mitruma un sāļuma misijas SMAP (kopš 2015. gada) uztver tikai augšējo ūdens centimetru un zaudē precizitāti piekrastē, jūras ledus tuvumā, spēcīgu radiotraucējumu apstākļos un ļoti aukstos polārajos ūdeņos. Lai pētītu okeāna dziļumu, zinātnieki apvieno satelītkartes ar starptautiskā autonomo boju tīkla Argo datiem, kas mēra temperatūru un sāļumu līdz 2000 m dziļumam. Reģionālas sāļuma svārstības maina vietējo ūdens blīvumu un jūras līmeni, lai gan sāļuma tiešā ietekme uz vidējo globālo jūras līmeni ir neliela, kā norādīts Klimata pārmaiņu starpvaldību padomes Sestajā novērtējuma ziņojumā.",
    "caption": "Globālais okeāna virsmas sāļums pēc Aquarius un SMAP satelītnovērojumiem no 2011. līdz 2021. gadam; dzeltenie un oranžie toņi rāda sāļākus, bet violetie un zilie saldākus ūdeņus.",
    "credit": "Vizualizācija: Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zinātniskās vizualizācijas studija (SVS 5017), publiskais domēns",
    "sources": [
      {
        "label": "ASV Nacionālās aeronautikas un kosmosa pārvaldes Zinātniskās vizualizācijas studija (2022): okeāna virsmas sāļuma desmitgade (SVS 5017)",
        "url": "https://svs.gsfc.nasa.gov/5017/"
      },
      {
        "label": "ASV kosmosa pārvaldes sāļuma portāls: okeāna sāļuma skaidrojums",
        "url": "https://salinity.oceansciences.org/science-salinity.htm"
      },
      {
        "label": "ASV kosmosa pārvaldes sāļuma portāls: SMAP sestās versijas virsmas sāļuma dati",
        "url": "https://salinity.oceansciences.org/data-smap-v6.htm"
      },
      {
        "label": "ASV Nacionālais okeānu dienests: kāpēc okeāns ir sāļš",
        "url": "https://oceanservice.noaa.gov/facts/whysalty.html"
      },
      {
        "label": "Starptautiskā programma Argo: par profilējošo boju tīklu",
        "url": "https://argo.ucsd.edu/about/"
      },
      {
        "label": "Djuraks, Veifelss un Matīrs, žurnāls Science (2012): okeāna sāļums parāda globālā ūdens cikla pastiprināšanos no 1950. līdz 2000. gadam",
        "url": "https://www.science.org/doi/10.1126/science.1212222"
      },
      {
        "label": "Klimata pārmaiņu starpvaldību padome, Sestais novērtējuma ziņojums, Pirmā darba grupa, 9. nodaļa",
        "url": "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9"
      }
    ]
  },
  'seafloor-topography': {
    "title": "Jūras dibena reljefs",
    "meta": "Batimetrija, Seabed 2030, ETOPO modelis un SWOT satelīts",
    "blurb": "Zem viļņiem paslēptais Zemes reljefs: sekli kontinentālie šelfi, vidusokeāna grēdas, plaši abisālie līdzenumi un dziļvagas gandrīz 11 km dziļumā. Līdz 2026. gada aprīlim ar tiešiem mērījumiem bija kartēti 28,7% pasaules okeāna dibena.",
    "what": "Zem okeāna virsmas plešas daudzveidīga ainava, ko veido plātņu tektonika, vulkānisms un nogulumu uzkrāšanās. Okeāna vidējais dziļums ir apmēram 3 682 m, mainoties no plašiem, sekliem kontinentālajiem šelfiem ap kontinentiem līdz līdzeniem abisālajiem līdzenumiem un šaurām subdukcijas dziļvagām, kas sasniedz aptuveni 10 935 m dziļumu Čelendžera dzelmē Marianas dziļvagā, pirmo reizi izmērītā 1875. gadā. Cauri Atlantijas, Indijas un Klusā okeāna baseiniem vijas vidusokeāna grēdas, kur veidojas jauna okeāniskā Zemes garoza.",
    "why": "Jūras dibena reljefs virza dziļūdens masas, veicina iekšējo plūdmaiņu sajaukšanos un nosaka vietas, kur barības vielām bagāti dziļūdeņi ceļas pretī apgaismotajam virsējam slānim, saistot šo kartīti ar šī atlanta kartītēm Okeāna straumes un cirkulācija un Fitoplanktons un okeāna krāsa. Zemūdens kalni, grēdas un šelfi balsta arī jūras ekosistēmas, sasaistot dibena kartēšanu ar kartītēm Koraļļu rifi un Jūras aizsargājamās teritorijas, kā arī ar cunami modelēšanu un jūras līmeņa plānošanu.",
    "howToRead": "Kartē parādīts globāls ekvirektangulārs attēls no sērijas Blue Marble: Next Generation, ko izveidojusi Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zemes observatorija, izmantojot Vispārējās okeānu batimetriskās kartes dziļuma datus. Gaiši zilas un tirkīzzilas malas iezīmē seklos kontinentālos šelfus ap Dienvidaustrumāziju, Eiropu, Patagoniju un Arktiku. Gaišākas līkumotas joslas okeāna baseinu vidū atklāj vidusokeāna grēdas, bet tumšākie zilie toņi rāda abisālos līdzenumus un dziļvagas ap Kluso okeānu.",
    "limits": "Tā kā gaisma nespēj iekļūt dziļajos ūdens slāņos, augstas izšķirtspējas kartēšanai nepieciešami kuģu daudzstaru eholoti vai autonomi zemūdens aparāti. Pēc Starptautiskās hidrogrāfijas organizācijas un projekta Seabed 2030 datiem līdz 2026. gada aprīlim ar tiešiem datiem bija kartēti 28,7% pasaules okeāna dibena pēc tam, kad viena gada laikā tika pievienoti gandrīz 5 miljoni kvadrātkilometru. Pārējā platībā globālie režģi, piemēram, ETOPO 2022 modelis, balstās uz satelītu radara altimetriju, tostarp 2022. gada decembrī palaisto virszemes ūdeņu un okeāna topogrāfijas misiju, kuras pirmais gravitācijas mērījumu gads atklāja abisālos paugurus no 200 līdz 300 km platumā un tūkstošiem iepriekš nezināmu zemūdens kalnu aptuveni 8 km izšķirtspējā.",
    "caption": "Globālais sauszemes reljefs un okeāna batimetrija no sērijas Blue Marble: Next Generation; gaiši zilas joslas gar krastiem iezīmē seklos šelfus, gaišākas līnijas baseinu vidū vidusokeāna grēdas, bet tumši zilie laukumi abisālos līdzenumus un dziļvagas.",
    "credit": "Vizualizācija: Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zemes observatorija (Blue Marble: Next Generation, GEBCO), publiskais domēns",
    "sources": [
      {
        "label": "Amerikas Savienoto Valstu Zemes observatorija: Blue Marble Next Generation topogrāfijas un batimetrijas karte",
        "url": "https://visibleearth.nasa.gov/images/73801/september-blue-marble-next-generation-w-topography-and-bathymetry"
      },
      {
        "label": "Starptautiskā hidrogrāfijas organizācija (2026): kartēti 28,7% pasaules okeāna dibena (Seabed 2030)",
        "url": "https://iho.int/en/global-seabed-mapping-reaches-new-milestone-as-five-million-square-kilometres-added-in-a-year"
      },
      {
        "label": "Vispārējā okeānu batimetriskā karte (GEBCO): jūras dibena kartēšanas projekti",
        "url": "https://www.gebco.net/about/committees-and-groups/scrum/mapping-projects"
      },
      {
        "label": "Amerikas Savienoto Valstu Nacionālie vides informācijas centri: globālais reljefa modelis ETOPO 2022",
        "url": "https://www.ncei.noaa.gov/products/etopo-global-relief-model"
      },
      {
        "label": "Amerikas Savienoto Valstu Nacionālais okeānu dienests: kas ir batimetrija",
        "url": "https://oceanservice.noaa.gov/facts/bathymetry.html"
      },
      {
        "label": "Amerikas Savienoto Valstu Nacionālais okeānu dienests: cik dziļš ir okeāns",
        "url": "https://oceanservice.noaa.gov/facts/oceandepth.html"
      },
      {
        "label": "Amerikas Savienoto Valstu Zinātniskās vizualizācijas studija (2025): SWOT vertikālais gravitācijas gradients (SVS 5519)",
        "url": "https://svs.gsfc.nasa.gov/5519/"
      },
      {
        "label": "Yu, Sandwell u.c., Science (2024): abisālā jūras dibena tektonika no SWOT misijas",
        "url": "https://www.science.org/doi/10.1126/science.ads4472"
      }
    ]
  },
  'ocean-tides': {
    "title": "Okeāna plūdmaiņas",
    "meta": "Plūdmaiņu modelis, satelītu altimetrija, FES2014 atlants un novērojumi",
    "blurb": "Planētas mēroga viļņi, ko rada Mēness un Saules gravitācija un veido kontinenti un zemūdens grēdas. Aptuveni 1 teravats plūdmaiņu enerģijas izkliedējas dziļajā okeānā, uzturot dziļūdens sajaukšanos.",
    "what": "Pirmo reizi 1687. gadā Īzaka Ņūtona izskaidrotas kā Mēness un Saules gravitācijas iedarbība uz Zemes okeāniem, plūdmaiņas uzvedas nevis kā divi vienkārši ūdens pacēlumi, bet gan kā globāla rotējošu un piekrastē noturētu viļņu sistēma. Kontinenti novirza šos viļņus baseinu mēroga rotācijas rakstos ar mierīgiem mezgliem atklātā okeānā un pastiprinātu svārstību diapazonu uz šelfiem un piltuvveida līčos. Augstākās plūdmaiņas pasaulē ir Kanādas Fandi līcī pie Bērntkoutas raga, kur līmeņa starpība pārsniedz 15 m, bet Kuka līcī pie Ankoridžas Aļaskā vidējā amplitūda sasniedz aptuveni 9 m.",
    "why": "Plūdmaiņas sajauc piekrastes ekosistēmas, rada spēcīgas šelfa straumes un nodrošina būtisku daļu enerģijas, kas sajauc dziļā okeāna ūdeņus. Satelītu altimetrija no 1992. gadā palaistās misijas TOPEX/Poseidon parādīja, ka aptuveni 1 teravats jeb no 25% līdz 30% visas plūdmaiņu enerģijas izkliedes notiek dziļajā okeānā virs vidusokeāniskajām grēdām un zemūdens kalniem, tieši sasaistot šo kartīti ar kartītēm Jūras dibena reljefs un Okeāna straumes un cirkulācija. Plūdmaiņu vertikālā sajaukšanās arī paceļ barības vielas uz saules apspīdētajiem virsējiem slāņiem un ietekmē piekrastes plūdus, sasaistot tēmu ar kartītēm Fitoplanktons un okeāna krāsa, Koraļļu rifi un Jūras līmenis.",
    "howToRead": "Karte ir globāls kadrs no barotropo globālo okeāna plūdmaiņu simulācijas, ko sagatavojusi Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zinātniskās vizualizācijas studija. Paceltās gaiši zilās virsmas iezīmē plūdmaiņu viļņu galotnes okeāna baseinos, bet spilgtās augstās malas pie Ziemeļrietumeiropas, Patagonijas un Austrumāzijas krastiem rāda vietas, kur sekli šelfi un līči pastiprina plūdmaiņu augstumu. Tumšākie līdzenie baseini atbilst mazākām amplitūdām ap rotācijas mezgliem.",
    "limits": "Lai gan Mēness un Saules astronomisko iedarbību var prognozēt ar augstu precizitāti, reālo vietējo ūdens līmeni ietekmē arī jūras dibena dziļums, krasta līnijas forma, vēja uzplūdi un vētras. Mūsdienu globālie plūdmaiņu atlanti, piemēram, 2014. gada modelis, apvieno vairāku gadu desmitu satelītu altimetriju un piekrastes līmeņa mērījumus, tomēr sekli estuāri, polārie šelfa ledāji un iekšējās plūdmaiņas virs nelīdzena dziļjūras dibena joprojām ir sarežģīta mērījumu joma.",
    "caption": "Godārda Kosmosa lidojumu centra globālo barotropo okeāna plūdmaiņu simulācija; gaišās paceltās joslas iezīmē lielas amplitūdas uz šelfiem un rotējošas viļņu galotnes atklātā okeānā.",
    "credit": "Vizualizācija: Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zinātniskās vizualizācijas studija (SVS 4821), publiskais domēns",
    "sources": [
      {
        "label": "Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zinātniskās vizualizācijas studija (2020): Barotropās globālās okeāna plūdmaiņas (SVS 4821)",
        "url": "https://svs.gsfc.nasa.gov/4821/"
      },
      {
        "label": "Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zemes observatorija (2000): Plūdmaiņu enerģijas izkliede",
        "url": "https://science.nasa.gov/earth/earth-observatory/dissipation-of-tidal-energy-654/"
      },
      {
        "label": "Egberts un Rejs, Nature (2000): Būtiska plūdmaiņu enerģijas izkliede dziļajā okeānā pēc satelītu altimetrijas datiem",
        "url": "https://www.nature.com/articles/35015531"
      },
      {
        "label": "Liārs u. c., Ocean Science (2021): Globālais okeāna plūdmaiņu atlants FES2014",
        "url": "https://os.copernicus.org/articles/17/615/2021/"
      },
      {
        "label": "Amerikas Savienoto Valstu Nacionālais okeāna dienests: Kas izraisa plūdmaiņas",
        "url": "https://oceanservice.noaa.gov/education/tutorial_tides/tides02_cause.html"
      },
      {
        "label": "Amerikas Savienoto Valstu Nacionālais okeāna dienests: Plūdmaiņu straumes",
        "url": "https://oceanservice.noaa.gov/education/tutorial_currents/02tidal2.html"
      },
      {
        "label": "Amerikas Savienoto Valstu Nacionālais okeāna dienests: Kur ir augstākās plūdmaiņas",
        "url": "https://oceanservice.noaa.gov/facts/highesttide.html"
      }
    ]
  },
  'coastal-upwelling': {
      "title": "Piekrastes apvelings",
      "meta": "Satelītu novērojumi, klimata modeļi un okeanogrāfija",
      "blurb": "Gar krastiem pūšošie vēji aizdzen silto virszemes ūdeni atklātā okeānā un paceļ aukstu, barības vielām bagātu dziļūdeni. Mazāk nekā 1% okeāna virsmas nodrošina līdz 7% jūras primārās produkcijas un 20% pasaules zivju nozvejas.",
      "what": "Piekrastes apvelings rodas tur, kur noturīgi vēji pūš paralēli kontinenta krastam ekvatora virzienā, bet Zemes rotācija novirza virszemes ūdens slāni prom no krasta. Tā vietā no dziļākiem slāņiem paceļas auksts, blīvs ūdens, bagātinot saules apspīdētos šelfa ūdeņus ar nitrātiem, fosfātiem un dzelzi. Četras lielākās austrumu piekrastes apvelinga sistēmas atrodas gar Kalifornijas, Kanāriju, Humbolta un Bengelas straumēm.",
      "why": "Lai gan četras galvenās austrumu piekrastes apvelinga sistēmas aizņem mazāk nekā 1% pasaules okeāna virsmas, tās rada līdz 7% jūras primārās produkcijas un ap 20% pasaules savvaļas zivju nozvejas, tieši sasaistot šo kartīti ar sadaļām Fitoplanktons un okeāna krāsa, Jūras zvejniecība un Okeāna straumes un cirkulācija. Tā kā dziļūdenī dabiski ir mazāk skābekļa un vairāk izšķīdušās ogļskābās gāzes, spēcīgs apvelings mijiedarbojas arī ar sadaļām Izšķīdušais skābeklis un mirušās zonas, Okeāna paskābināšanās un El Ninjo un La Ninja.",
      "howToRead": "Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zemes observatorijas publicētais satelītattēls parāda Kalifornijas piekrastes straumi 2016. gada 8. februārī. Koši smaragdzaļi virpuļi un joslas gar Ziemeļamerikas Klusā okeāna krastu iezīmē blīvu fitoplanktona ziedēšanu aukstajā paceltajā ūdenī, asi kontrastējot ar tumši zilajiem, barības vielām nabagajiem atklātā Klusā okeāna ūdeņiem.",
      "limits": "Okeāna krāsas satelītmērījumi parāda bioloģisko reakciju pie virsmas, nevis tiešu ūdens vertikālās celšanās ātrumu, turklāt bieza piekrastes migla un zemi mākoņi nereti aizsedz apvelinga joslas. Augstas izšķirtspējas klimata simulācijas, kas publicētas 2024. gadā, paredz agrāku sezonas sākumu un ilgāku apvelinga ilgumu galvenajās sistēmās, vienlaikus samazinot kopējo intensitāti tuvāk ekvatoram un saglabājot vai pastiprinot to augstākos platuma grādos.",
      "caption": "Kalifornijas piekrastes straumes satelītattēls 2016. gada 8. februārī; zaļās joslas rāda fitoplanktona ziedēšanu aukstā piekrastes apvelinga zonā.",
      "credit": "Vizualizācija: Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zemes observatorija, publiskais domēns",
      "sources": [
          {
              "label": "Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zemes observatorija (2016): Kalifornijas piekrastes straume",
              "url": "https://science.nasa.gov/earth/earth-observatory/california-coastal-current-87575/"
          },
          {
              "label": "Du un līdzautori, Nature Communications (2024): piekrastes apvelinga un bioloģiskās produkcijas nākotnes pārmaiņas austrumu piekrastes sistēmās",
              "url": "https://www.nature.com/articles/s41467-024-50570-z"
          },
          {
              "label": "Amerikas Savienoto Valstu Nacionālais okeāna dienests: kas ir apvelings",
              "url": "https://oceanservice.noaa.gov/facts/upwelling.html"
          },
          {
              "label": "Amerikas Savienoto Valstu Nacionālais okeāna dienests: mācību sadaļa par straumēm, apvelings",
              "url": "https://oceanservice.noaa.gov/education/tutorial_currents/03coastal4.html"
          },
          {
              "label": "Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zemes observatorija (2014): planktons un sērs Bengelas straumē",
              "url": "https://science.nasa.gov/earth/earth-observatory/plankton-and-sulfur-in-the-benguela-current-83571/"
          },
          {
              "label": "Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zemes observatorija (2004): gaišie ūdeņi pie Peru krastiem",
              "url": "https://science.nasa.gov/earth/earth-observatory/bright-waters-off-peru-4268/"
          }
      ]
  },
  "ocean-eddies": {
    "title": "Okeāna virpuļi",
    "meta": "Satelītu altimetrija un okeanogrāfija",
    "blurb": "Okeāna virpuļi ir riņķveida ūdens straumes, kas atdalās no lielākām plūsmām. Tie sajauc siltumu, sāli un barības vielas jūrā, un vairāk nekā puse okeāna cirkulācijas kinētiskās enerģijas ir mezomēroga virpuļu laukā.",
    "what": "Virpulis ir riņķveida ūdens straume. Okeāna vispārējā plūsma reizēm atdala straumes daļas un rada šādus rotējošus lokus. Mezomēroga virpuļus bieži dēvē par okeāna laikapstākļiem: to tipiskais horizontālais izmērs ir mazāks par 100 km, bet dzīves ilgums ir aptuveni viens mēnesis. Līdzās noslēgtiem virpuļiem mezomēroga laukā ir daudz pavedienu, strūklu un spirāļu.",
    "why": "Virpuļu rotējošā kustība paceļ uz virsmu barības vielas, kas parasti atrodas vēsākos dziļūdeņos, un pēc tam var sākties planktona ziedēšana, kas šo kartīti sasaista ar sadaļām Fitoplanktons un okeāna krāsa un Piekrastes apvelings. Virpuļi arī pārnes ūdeni ar tā temperatūru un sāls saturu lielos attālumos, un Dienvidu okeānā tie nodrošina lielāko daļu okeāna siltuma pārneses pola virzienā pāri Antarktikas cirkumpolārajai straumei, kas šo kartīti sasaista ar sadaļām Okeāna straumes un meridiānā cirkulācija, Okeāna siltuma saturs un Okeāna virsmas sāļums.",
    "howToRead": "Kartē redzams viens kadrs no plakanās jūras virsmas augstuma anomāliju vizualizācijas, ko 2025. gada 16. maijā publicēja Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zinātniskās vizualizācijas studija. Tā balstās uz jūras virsmas augstuma mērījumiem, ko veikuši šīs pārvaldes un tās partneru satelītu altimetri. Tumši zilā krāsa rāda, kur jūras virsma ir zemāka par vidējo, bet sarkanā rāda, kur tā ir augstāka par vidējo. Daudzie nelielie apaļie zilie un sarkanie plankumi, kas izkaisīti pa okeāniem, ir virpuļu pēdas virsmā, visskaidrāk redzamas gar spēcīgām straumēm, piemēram, Golfa straumi Ziemeļatlantijā un Kurosio uz austrumiem no Japānas.",
    "limits": "Jūras virsmas augstums parāda pēdas, ko virpuļi atstāj virsmā, nevis ūdens kustību dziļumā. Viens kadrs fiksē vienu mirkli, tāpēc atsevišķi virpuļi no nedēļas uz nedēļu pārvietojas, aug un izzūd. Sākotnējās vizualizācijas krāsu skala aptver vērtības no 0,3 m zem vidējā augstuma līdz 0,3 m virs tā. Pelēkā krāsā attēlota sauszeme un jūras ledus.",
    "caption": "Globāla jūras virsmas augstuma anomāliju karte no satelītu altimetrijas; nelieli apaļi sarkani un zili plankumi iezīmē virpuļus, kuros jūras virsma ir augstāka vai zemāka par vidējo.",
    "credit": "Vizualizācija: Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zinātniskās vizualizācijas studija (SVS 5504), publiskais domēns",
    "sources": [
      {
        "label": "Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Zinātniskās vizualizācijas studija (2025): jūras virsmas augstuma anomālijas (SVS 5504)",
        "url": "https://svs.gsfc.nasa.gov/5504/"
      },
      {
        "label": "Amerikas Savienoto Valstu Nacionālais okeāna dienests: kas ir virpulis",
        "url": "https://oceanservice.noaa.gov/facts/eddy.html"
      },
      {
        "label": "Amerikas Savienoto Valstu Nacionālās okeānu un atmosfēras pārvaldes Ģeofizikālās šķidrumu dinamikas laboratorija: okeāna mezomēroga virpuļi",
        "url": "https://www.gfdl.noaa.gov/ocean-mesoscale-eddies/"
      }
    ]
  },
  ...oceanBlueCopy.lv,
};

const copy: Record<Locale, Record<OceanAtlasSlug, OceanAtlasCopy>> = { en, ru, pl, lv };

export function getOceanAtlas(locale: Locale): OceanAtlasEntry[] {
  const fields = copy[locale] ?? copy.en;
  return oceanAtlasMeta.map((meta) => ({ ...meta, ...fields[meta.slug] }));
}

export function getOceanAtlasBySlug(
  locale: Locale,
  slug: string,
): OceanAtlasEntry | undefined {
  const meta = oceanAtlasMeta.find((item) => item.slug === slug);
  if (!meta) return undefined;
  const fields = (copy[locale] ?? copy.en)[meta.slug];
  return { ...meta, ...fields };
}
