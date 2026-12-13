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
