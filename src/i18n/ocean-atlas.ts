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
    "meta": "Badania i szacunki z lat 2021 do 2026",
    "blurb": "Ile plastiku jest w oceanie i skąd się bierze. Według badania z 2023 roku na powierzchni oceanów w 2019 roku unosiło się 171 bilionów cząstek plastiku o łącznej masie 2,3 miliona ton, a inwentaryzacja z 2024 roku wskazuje, że w 2020 roku do środowiska trafiło 52,1 miliona ton odpadów plastikowych.",
    "what": "Plastik w oceanie opisuje kilka odrębnych pomiarów i każdy liczy coś innego. Eriksen i współautorzy (PLOS ONE, 2023) zamienili połowy sieciami powierzchniowymi i obserwacje wizualne w szereg czasowy i oszacowali, że w 2019 roku w oceanach świata unosiło się około 171 bilionów cząstek plastiku o masie 2,3 miliona ton, głównie mikroplastiku. Cottom, Cook i Velis (Nature, 2024) opracowali inwentaryzację źródeł lądowych i oszacowali, że w 2020 roku do środowiska trafiło 52,1 miliona ton odpadów plastikowych, z czego 57 procent spalono na otwartym powietrzu. Organizacja Współpracy Gospodarczej i Rozwoju oszacowała, że w 2019 roku do środowiska wodnego przedostało się 6,1 miliona ton odpadów plastikowych, a do oceanu trafiło 1,7 miliona ton. Ilość odpadów plastikowych leżących obecnie w morzach i oceanach oceniła na 30 milionów ton, a nagromadzonych w rzekach na 109 milionów ton. Tylko dla mikroplastiku badanie z 2026 roku w czasopiśmie Science oszacowało, że rzeki dostarczyły do oceanu około 263 000 ton w 2022 roku.",
    "why": "Plastik w morzu utrzymuje się długo i rozpada się na coraz mniejsze kawałki, więc to, co trafia tam teraz, powiększa zasób, który zostaje na dziesięciolecia. Organizacja Współpracy Gospodarczej i Rozwoju zauważa, że plastik już nagromadzony w rzekach oznacza, że wycieki do oceanu będą trwać jeszcze przez dziesięciolecia, nawet jeśli odpady niewłaściwie zagospodarowane uda się znacznie ograniczyć. Rzeki są jedną z głównych dróg. Meijer i współautorzy (Science Advances, 2021) oszacowali, że ponad 1000 rzek odpowiada za 80 procent światowych rocznych emisji plastiku z rzek do oceanu, które wynoszą od 0,8 do 2,7 miliona ton rocznie, a małe rzeki miejskie należą do najbardziej zanieczyszczających. Według badania w Science z 2026 roku 96 procent rzecznego wynosu mikroplastiku do oceanu pochodziło z krajów rozwijających się. Od 2022 roku rządy negocjują prawnie wiążący traktat o zanieczyszczeniu plastikiem, w tym w środowisku morskim. Sesja w Genewie zakończyła się 15 sierpnia 2025 roku bez konsensusu co do tekstu. Jednodniowa sesja 7 lutego 2026 roku zajmowała się wyłącznie sprawami organizacyjnymi, bez negocjacji merytorycznych, a kolejna sesja negocjacyjna jest zaplanowana na okres od 14 do 23 marca 2027 roku w Nairobi.",
    "howToRead": "Mapa pochodzi z pracy Eriksen i współautorów (PLOS ONE, 2014). Pokazuje modelowaną gęstość pływających kawałków plastiku na kilometr kwadratowy w czterech klasach wielkości, na podstawie 24 wypraw z lat 2007 do 2013; pięć subtropikalnych wirów wyróżnia się strefami zwiększonej gęstości. Mapa jest starsza niż liczby w tekście: to badanie oszacowało co najmniej 5,25 biliona kawałków o masie 268 940 ton, a badanie z 2023 roku jest odrębnym, późniejszym szacunkiem, więc obie sumy nie pokazują zmierzonej zmiany. Każdą liczbę trzeba czytać według tego, co liczy. Plastik unoszący się na powierzchni oraz plastik leżący w morzach i rzekach to zasoby. Odpady emitowane z lądu i wycieki do rzek i oceanu to przepływy roczne. Liczb cząstek i mas, zasobów i przepływów oraz mikroplastiku i makroplastiku nie wolno dodawać do siebie. Inne karty na tej stronie obejmują części tego obrazu: „Niekontrolowane odpady plastikowe”, „Rzeczne bariery przechwytujące”, „The Ocean Cleanup”, „Zbiór porzuconych narzędzi połowowych”, „Śmieci morskie z kosmosu” i „Traktat ONZ o plastiku”.",
    "limits": "Szacunki bardzo się różnią. Przegląd z 2026 roku w Environmental Research Letters zebrał 22 światowe szacunki zasobów plastiku w morskich zbiornikach z 14 badań. Dla powierzchni oceanu 12 szacunków rozciąga się na trzy rzędy wielkości, jedyny szacunek dla słupa wody wynosi od 40 do 90 milionów ton, a jedyny szacunek dla dna oceanu od 3 do 11 milionów ton. Autorzy wnioskują, że pełny bilans masy przy obecnej wiedzy wiąże się ze znaczną niepewnością. Ważna jest też wielkość cząstek. Badanie z 2025 roku w Nature zmierzyło nanoplastik, czyli cząstki mniejsze niż jeden mikrometr, na przekroju przez północny Atlantyk i oszacowało, że warstwa mieszana umiarkowanej i subtropikalnej części północnego Atlantyku może zawierać 27 milionów ton, czyli tyle samo co wcześniejsze szacunki większego plastiku dla całego Atlantyku lub całego oceanu, albo więcej. Liczby 171 bilionów cząstek i 2,3 miliona ton dotyczą drobnego plastiku w warstwie powierzchniowej w 2019 roku, z przedziałem od 82 do 358 bilionów cząstek i od 1,1 do 4,9 miliona ton. Liczba 52,1 miliona ton, z przedziałem od 48,3 do 56,3, obejmuje pięć źródeł lądowych, więc nie uwzględnia narzędzi połowowych utraconych na morzu, i liczy emisje do środowiska jako całości, na lądzie i w wodzie. Satelity potrafią mapować ogniska pływających śmieci: badanie z 2024 roku w Nature Communications śledziło metrowe skupiska pływających odpadów na 300 000 zdjęć Morza Śródziemnego i wykazało, że ulewne deszcze w dużej mierze decydują o dopływie śmieci z lądu. Niepewne jest także usuwanie plastiku. Badanie modelowe z 2026 roku w Communications Earth & Environment wykazało, że zatrzymanie nowych wpływów do morza do 2050 roku i usunięcie już pływających makroplastików może nie zapobiec znacznemu gromadzeniu się mikroplastiku; roczne koszty sprzątania oszacowało na od 0,1 do 5,6 miliarda euro. Jeden z jego autorów pracuje w The Ocean Cleanup.",
    "caption": "Modelowana gęstość pływających kawałków plastiku na kilometr kwadratowy w czterech klasach wielkości, na podstawie 24 wypraw z lat 2007 do 2013. Pięć subtropikalnych wirów wyróżnia się strefami zwiększonej gęstości.",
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
