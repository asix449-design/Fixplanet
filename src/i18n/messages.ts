import type { Locale } from './config';
import type { TagKey } from '../data/solutions';

/** Intl.PluralRules categories. `other` is the fallback for a missing category. */
type SearchCountForms = {
  zero?: string;
  one?: string;
  two?: string;
  few?: string;
  many?: string;
  other: string;
};

/**
 * All user-facing UI strings.
 *
 * To add a future string:
 * 1. Add the key to `en` below (this object is the source of truth).
 * 2. Add the same key to `ru`, `pl`, and `lv`.
 * 3. Read it with `getUi(locale).…` in the page or component.
 *
 * New pages: add `src/pages/your-page.astro` (English URL) and a thin
 * `src/pages/[locale]/your-page.astro` wrapper that reuses the same view.
 * The language switcher follows the current path automatically.
 */
const en = {
  skip: 'Skip to content',
  menu: 'Menu',
  primaryNav: 'Primary',
  homeAria: 'Fix Planet home',
  language: 'Language',
  // Reviewed search UI copy. Keep this block together.
  search: {
    placeholder: 'Search the site',
    submit: 'Search',
    open: 'Open search',
    close: 'Close search',
    clear: 'Clear',
    loading: 'Searching…',
    empty: 'Nothing found for “{query}”',
    count: {
      one: '{count} result',
      other: '{count} results',
    } as SearchCountForms,
    hint: 'Try a common or Latin name',
  },
  location: 'England, UK',
  basedIn: 'Based in {location}',
  meta: {
    defaultTitle: 'Fix Planet: Problems. Fixes. Proof.',
    defaultDescription:
      'An atlas of Earth systems and of technologies that can still repair them: forests, oceans, wildlife, law, and sourced maps.',
  },
  nav: {
    solutions: 'Solutions',
    innovations: 'Innovations',
    terraforming: 'Terraforming',
    maps: 'Maps',
    law: 'Law',
    wildlife: 'Wildlife',
    migration: 'Migration',
    forests: 'Forests',
    oceans: 'Oceans',
    economy: "Economy",
    about: 'About',
    donate: 'Donate',
  },
  home: {
    heroAria: 'Site sections',
    choosePath: 'Choose a direction',
    tagline: 'Analysis. Action. Result.',
    globeLabel: 'Interactive Earth: drag to rotate',
    globeCredit: 'Earth texture: NASA Visible Earth / Blue Marble (public domain).',
    heroAlt: 'A dense star-field photograph used as the Home backdrop',
    latest: 'Latest solutions',
    latestHeading: 'Problem-fix cards already in use.',
    viewAll: 'View all solutions →',
    featuresAria: 'What Fix Planet covers',
    tiles: {
      solutions: 'Technologies already in use: water, forests, waste, cities, materials, oceans, energy.',
      innovations: 'Laboratories and pilots: carbon, energy, AI, and why perpetual motion fails.',
      terraforming: 'Landscape megaprojects, and a separate shelf of climate interventions.',
      maps: 'Public maps of Earth systems and the political world.',
      law: 'Statutes, bills, and labeled ideas: ecology, AI, animals.',
      wildlife: 'Species, habitats, and how they changed after people spread.',
      migration: 'Human dispersal, historic mass movements, bird flyways, and mammal migrations: with the drivers on each card.',
      forests: 'What a forest is, how the canopy is mapped, and sourced numbers.',
      oceans: 'Currents, salinity, temperature, and pollution: sourced maps of the living ocean.',
      economy: "Energy and climate in money: fuel and power prices, the price of carbon, weather disaster damage, and the markets that move with them.",
      about: 'The project and the curator behind Fix Planet.',
    },
  },
  features: {
    solutions: {
      title: 'Solutions that work',
      text: 'Technologies already in use, paired with a planetary problem.',
    },
    innovations: {
      title: 'Labs, with limits',
      text: 'Carbon, energy, and AI, plus the myths that do not belong.',
    },
    maps: {
      title: 'A sourced atlas',
      text: 'Conflict, Earth systems, and the political world, each with a named map.',
    },
    law: {
      title: 'Law, labeled',
      text: 'Texts in force, bills under consideration, and ideas that are not law yet.',
    },
    wildlife: {
      title: 'Wildlife',
      text: 'Species and habitats, and how they changed after people spread.',
    },
  },
  solutionsPage: {
    metaTitle: 'Solutions: Fix Planet',
    metaDescription:
      'Each card pairs a planetary problem with a technology already in use: water, forests, waste, cities, materials, oceans, energy.',
    eyebrow: 'From problem to fix',
    title: 'Solutions',
    lead: 'Each card pairs a planetary problem with a technology already in use. Filter by topic, then follow the sources.',
    filterAria: 'Filter solutions by topic',
    chooseTopic: 'Choose a topic',
    all: 'All',
    allKey: 'all',
    heroAlt:
      'Five glowing laboratory flasks on a dark bench at night: yellow, cyan, green, gold, and blue reagents, with vapor rising into network diagrams and a green city',
    photoCredit: 'Photo: founder-supplied laboratory reagent bottles.',
    problem: 'Problem',
    fix: 'Fix',
    explore: 'Explore solution →',
    read: 'Read →',
    readPlain: 'Read',
    what: 'What it is',
    how: 'How it works',
    whereRuns: 'Where it already runs',
    limits: 'Limits: what it does not fix',
    sourcesLabel: 'Sources',
    sourcesVerify: 'Links are for verification. The article stays on Fix Planet.',
    imageCredit: 'Image',
    primarySource: 'Source',
    back: '← Solutions',
    backPlain: 'Solutions',
    tags: {
      water: 'Water',
      forests: 'Forests',
      waste: 'Waste',
      cities: 'Cities',
      materials: 'Materials',
      oceans: 'Oceans',
      energy: 'Energy',
    } satisfies Record<TagKey, string>,
    tileLeads: {
      all: 'Every problem-fix card on one shelf.',
      water:
        'Harvesting, reuse, desalination, leak control, disinfection, recharge, and living filters already in use.',
      forests:
        'Regeneration, agroforestry, careful logging, and fire-smart practice that keep forests working. Also here: forest certification, payments for reduced deforestation and forest degradation, closer-to-nature forestry, enrichment planting in logged forest, and mass timber for buildings.',
      waste:
        'Sorting, recycling, organics, and energy recovery already running at municipal scale. Five ways to reduce waste and recover materials: deposit-return systems for drinks containers, extended producer responsibility for packaging, collection and recycling of electronic waste and lithium-ion batteries, and ways to stop edible food from being thrown away.',
      cities:
        'Cooler roofs, permeable streets, trees, and shared heat networks. Also here: how people move and the air they breathe, from bus rapid transit, walking and cycling networks and congestion charging to low-emission zones and electric buses.',
      materials: 'Cement, metals, timber, and recycled building materials already cutting embodied carbon.',
      oceans:
        'Catching plastic, restoring shores, fishing with less bycatch, plus protected areas, ship rules, and water-column farms.',
      energy: 'Wind, solar, hydro, nuclear, storage, and heat already running on real grids.',
    } satisfies Record<TagKey | 'all', string>,
  },
  wildlifePage: {
    metaTitle: 'Wildlife: Fix Planet',
    metaDescription:
      'An encyclopedia of animal populations: species still here, species under threat, species already gone, insects, domesticates, birds, and animals of deserts and drylands, plus a page on our own species.',
    eyebrow: 'Encyclopedia',
    title: 'Wildlife',
    lead: 'Living and lost animals: species still here, species under threat, species already gone, insects, the animals people keep, birds, and animals of deserts and drylands, plus a page on our own species.',
    heroEyebrow: 'Our species',
    appearedLabel: 'Appeared',
    appeared:
      'About 300,000 years ago in Africa. Fossils from Jebel Irhoud, Morocco, date to around 315,000 years; genetic and fossil work places the origin of Homo sapiens on that continent at about 300,000 years. Africa later lost a relatively small share of its large-mammal genera (about 18-21 percent in the usual compilations), the usual reading being that many of those animals had already lived alongside hominins.',
    populationLabel: 'Population today',
    population:
      'About 8.2 billion people in 2025 (United Nations, World Population Prospects 2024, medium variant). The same revision put the mid-2024 world total at 8.2 billion. It is an official estimate, not a census of every person.',
    framing:
      'Where people arrived as a new predator, most of the largest animals disappeared within a few thousand years. The wave is not one date: it follows us: Australia about 50,000-40,000 years ago, the Americas about 15,000-10,000, islands in the last few thousand, and it has not stopped. On continents entered for the first time, about 70-90 percent of large-animal genera vanished (animals typically 44 kg and up). That is not 90 percent of all animals on Earth. About 20,000-15,000 years is when people reached the Americas: not when our species began, and not when people reached Australia.',
    imageAlt:
      'A modern adult human standing in a meadow, a respectful naturalistic figure representing Homo sapiens: not a portrait of a named person',
    scientificName: 'Homo sapiens',
    tabsAria: 'Wildlife shelves',
    chooseStatus: 'Choose a shelf',
    hubHeroAlt:
      'A deer drinking from a dark mountain river at sunset, with conifers behind and yellow wildflowers in the foreground',
    photoCredit: 'Photo: founder-supplied deer drinking from a river at sunset.',
    surviving: 'Surviving',
    endangered: 'Endangered',
    extinct: 'Extinct',
    'homo-sapiens': 'Homo sapiens',
    insects: 'Insects',
    domesticates: 'Domesticates',
    birds: 'Birds',
    deserts: 'Deserts and drylands',
    journeyCta: 'Migration · Humans →',
    journeyNote:
      'The journey: routes, dates, and drivers: is told under Migration. This shelf keeps the species frame: origin, numbers, and what vanished after first arrival.',
    tiles: {
      surviving: 'Still here, with ranges or numbers that shifted after people spread.',
      endangered: 'Species whose numbers are now low enough that they may disappear.',
      extinct: 'Species with no living animals left.',
      'homo-sapiens':
        'Origin in Africa, numbers today, and the large mammals that vanished after people first arrived.',
      insects: 'The six-legged majority: bees, beetles, and the rest of insect life.',
      domesticates: 'Animals people keep: livestock, companions, and working species.',
      birds:
        'Living birds of coasts, skies and recovery programmes, from condors and cranes to penguins, puffins and albatrosses.',
      deserts:
        'Animals of deserts and drylands, from the Sahara and Arabia to the Kalahari, the Asian steppes and inland Australia.',
    },
    survivingLead:
      'Still here, with ranges or numbers that shifted after people spread: hunting, farms, later recovery, or a boom. The dates differ by continent.',
    endangeredLead:
      'Threatened now, mainly because of people: habitat loss, hunting, bycatch, and a climate we have changed.',
    extinctLead:
      'Gone. Most entries are clearly human-caused. A few Late Pleistocene megafauna include climate as a second, honestly stated cause.',
    insectsLead:
      'Insects are most of animal life. This shelf presents named cases: a stick insect once written off, the world’s largest butterfly, a migrant whose listing changed with a model, bumble bees, a carrion beetle, European deadwood beetles, a fen dragonfly, a saline-wetland tiger beetle, a giant wētā on predator-free islands, a clouded apollo, a large diving beetle of clean lakes, a green river dragonfly, a wetland copper butterfly, a woodland scarce fritillary, a greater capricorn beetle of veteran oaks, a grassland large blue butterfly, a Schneider’s bark beetle of old pine forests, an Apollo butterfly of sunny mountain slopes, a European mantis of warm grasslands and gardens, a Rosalia longicorn of old beech forests, and a willowherb hawkmoth of streamside tall herbs, damp fallows and gardens.',
    domesticatesLead:
      'Animals people keep: livestock, companions, and working species. The Food and Agriculture Organization of the United Nations tracks breeds worldwide in its Domestic Animal Diversity Information System. Also here: the goat, kept for meat, milk, hides and hair; the cat, kept as a companion and to control pests; the donkey, which carries loads and people; the duck, raised for meat, eggs and feathers; and the rabbit, raised for meat, fur and wool.',
    birdsLead:
      'Living birds and what has happened to their numbers: the California condor and the whooping crane of North America, the Atlantic puffin of the cold North Atlantic, the African penguin of the coasts of southern Africa, the wandering albatross of the Southern Ocean, Spix’s macaw of Brazil, the greater flamingo of Africa, the Mediterranean and South West and South Asia, the European roller of southern and eastern Europe, western and central Asia and North Africa, the snowy owl of the Arctic tundra, the white stork of Europe, North Africa and western and central Asia, and the black stork of old forests across Europe and Asia and in southern Africa.',
    desertsLead:
      'Animals of deserts and the dry lands around them: the Arabian oryx of the Arabian Peninsula, the fennec fox of the Sahara, the saiga of the steppes and semi-deserts of Central Asia, the meerkat of southern Africa, the red kangaroo of inland Australia, Pallas’s sandgrouse of the dry steppes from Kazakhstan to China, the caracal of the drylands of Africa and western and central Asia, the Gila monster of the deserts of southwestern North America, the Dorcas gazelle of the Sahara and Sahel, the desert monitor of North Africa and arid Asia, the thorny devil of the Australian deserts, the kulan of the steppes and deserts of Central Asia, Pallas’s cat of the mountain steppes of Central Asia, the kiang of the Tibetan Plateau, the Barbary sheep of the mountains and deserts of North Africa, the sand cat of the deserts of North Africa and South West and Central Asia, and the goitered gazelle of the semi-deserts and deserts of Central Asia and the Middle East. The United Nations Convention to Combat Desertification reports that drylands have grown in recent decades and now cover a large share of all land on Earth outside Antarctica.',
    birdsHeadings: {
      what: 'What it is',
      range: 'Range',
      story: 'What happened',
      when: 'Status today',
      humanRole: 'Human role',
    },
    dadisSource:
      'Food and Agriculture Organization of the United Nations: Domestic Animal Diversity Information System',
    desertsSource:
      'United Nations Convention to Combat Desertification: three-quarters of Earth’s land became permanently drier in the last three decades (2024)',
    mapTitle: 'Where we went, and when',
    mapAria: 'World map of Homo sapiens dispersal with dated arrival steps',
    mapLead:
      'Large-animal loss follows this path. Percentages below are genera of large mammals, not of all animal species.',
    mapAfrica: 'Africa · origin ~300,000 years ago',
    mapOut: 'Out of Africa · ~70,000-50,000',
    mapAustralia: 'Australia / Sahul · ~65,000-50,000',
    mapEurasia: 'Eurasia · ~45,000-40,000',
    mapAmericas: 'Americas · ~20,000-15,000',
    mapIslands: 'Later islands · last few thousand years (New Zealand ~700)',
    mapLegend: 'Numbered arrival steps',
    mapPinAfrica: '~300,000 years',
    mapPinOut: '~70-50 thousand',
    mapPinAustralia: '~65-50 thousand',
    mapPinEurasia: '~45-40 thousand',
    mapPinAmericas: '~20-15 thousand',
    mapPinIslands: 'islands · NZ ~700 years',
    mapLossAfrica: '~18-21% of large-mammal genera lost',
    mapLossAustralia: '~88%',
    mapLossEurasia: '~35%',
    mapLossNorth: '~72%',
    mapLossSouth: '~83%',
    mapSources:
      'Arrival ranges, not exact years. Africa’s lower loss is the usual reading: animals there co-evolved with hominins. Continent percentages after Barnosky 2008 (and summaries such as Our World in Data; see also Andermann et al. 2020); Australia’s early site Madjedbebe, Clarkson et al. 2017. Human arrival fits the Late Quaternary pattern better than climate alone (Sandom et al. 2014); some species, including woolly mammoth, still need both.',
    mapBaseCredit:
      'Base land: NASA Blue Marble Next Generation (December 2004, public domain): cloud-free physical Earth, not a political map.',
    cardCta: 'Read entry',
    back: 'Wildlife',
    what: 'What it is',
    range: 'Range',
    story: 'What happened',
    when: 'When / status',
    humanRole: 'Human role',
    iucnLabel: 'IUCN',
    sourcesLabel: 'Sources',
    primarySource: 'Source',
    imageCredit: 'Image',
    functionallyExtinct: 'Functionally extinct',
    iucn: {
      EX: 'Extinct',
      EW: 'Extinct in the Wild',
      CR: 'Critically Endangered',
      CR_PE: 'Critically Endangered (Possibly Extinct)',
      EN: 'Endangered',
      VU: 'Vulnerable',
      NT: 'Near Threatened',
      LC: 'Least Concern',
    },
    status: {
      surviving: 'Surviving',
      endangered: 'Endangered',
      extinct: 'Extinct',
      insects: 'Insects',
      domesticates: 'Domesticates',
      birds: 'Birds',
      deserts: 'Deserts and drylands',
    },
  },
  about: {
    metaTitle: 'About: Fix Planet',
    metaDescription:
      'Fix Planet is curated by Aigars Abramovics: practical ways to heal water, forests, energy, waste, wildlife, and the rules that protect them.',
    eyebrow: 'The project',
    title: 'About Fix Planet',
    lead: 'A curated atlas of Earth systems and of what can still be repaired: water, forests, energy, waste, wildlife, and the rules that protect them.',
    p1: 'Fix Planet collects how those systems work and which technologies, laws, and habits already change them. Each card points to a named source.',
    p2Before: 'We pair each problem with a technology or approach that already works: then point to proof. The project is curated by ',
    p2After: ', an investor and writer focused on green technology and a livable future.',
    p3Before: 'Day-to-day ideas also appear on X as ',
    p3After: '.',
    curator: 'Curator',
    curatorBlurb: 'Investor and writer focused on green technology and a livable future.',
    follow: 'Follow {handle} →',
    supportCta: 'Support Fix Planet →',
    supportNote:
      'Opens a Stripe checkout in a new tab. Support for the atlas: not a tax-deductible charity donation.',
  },
  stubs: {
    maps: {
      title: 'Maps',
      metaTitle: 'Maps: Fix Planet',
      metaDescription: 'Maps of solutions and projects around the world: coming soon.',
      summary:
        'A map of solutions and projects will appear here. Nothing has been published in this section yet.',
    },
    law: {
      title: 'Law',
      metaTitle: 'Law: Fix Planet',
      metaDescription: 'Legal frameworks to protect people and planet: coming soon.',
      summary:
        'Legal frameworks that protect people and planet will be collected here. This section is not published yet.',
    },
  },
  comingSoon: {
    badge: 'Coming soon',
    beforeLinks: 'This section is not live yet. Explore ',
    betweenLinks: ' or ',
    afterLinks: ' in the meantime.',
    solutionsLink: 'solutions',
    aboutLink: 'about Fix Planet',
  },
  donate: {
    metaTitle: 'Support Fix Planet',
    metaDescription:
      'Support Fix Planet through Stripe. This is support for the atlas, not a tax-deductible charity donation.',
    title: 'Support Fix Planet',
    lead: 'Fix Planet is a living atlas. Support keeps the encyclopedia public and independent.',
    useHeading: 'Where support goes',
    use: 'Research time, hosting, openly licensed maps, translations, and keeping the encyclopedia free to read.',
    statusHeading: 'How to support',
    status:
      'The button opens a Stripe checkout in a new tab. This is support for Fix Planet, not a tax-deductible charitable donation.',
    cta: 'Support Fix Planet',
    thanks: 'Thank you. Sharing the atlas also helps.',
  },
  footer: {
    blurb:
      'An atlas of the living planet, and of technologies and rules that can still repair it.',
    explore: 'Explore',
    comingSoon: 'Coming soon',
    privacy: 'Privacy',
  },
  notFound: {
    metaTitle: 'Page not found: Fix Planet',
    metaDescription: 'That page does not exist on Fix Planet.',
    title: 'This page is missing',
    beforeLinks: 'The link may be out of date. Try the ',
    betweenLinks: ' or ',
    afterLinks: '.',
    homeLink: 'homepage',
    solutionsLink: 'solutions',
  },
};

const ru: typeof en = {
  skip: 'Перейти к содержанию',
  menu: 'Меню',
  primaryNav: 'Основная навигация',
  homeAria: 'На главную Fix Planet',
  language: 'Язык',
  search: {
    placeholder: 'Поиск по сайту',
    submit: 'Найти',
    open: 'Открыть поиск',
    close: 'Закрыть поиск',
    clear: 'Очистить',
    loading: 'Ищем…',
    empty: 'По запросу «{query}» ничего не найдено',
    count: {
      one: '{count} результат',
      few: '{count} результата',
      many: '{count} результатов',
      other: '{count} результата',
    },
    hint: 'Попробуйте обычное или латинское название',
  },
  location: 'Англия, Великобритания',
  basedIn: 'База: {location}',
  meta: {
    defaultTitle: 'Fix Planet: Проблемы. Решения. Доказательства.',
    defaultDescription:
      'Атлас систем Земли и технологий, которые ещё могут их чинить, леса, океаны, дикая природа, право и карты с источниками.',
  },
  nav: {
    solutions: 'Решения',
    innovations: 'Инновации',
    terraforming: 'Терраформинг',
    maps: 'Карты',
    law: 'Право',
    wildlife: 'Природа',
    migration: 'Миграция',
    forests: 'Леса',
    oceans: 'Океаны',
    economy: "Экономика",
    about: 'О проекте',
    donate: 'Поддержать',
  },
  home: {
    heroAria: 'Разделы сайта',
    choosePath: 'Выберите направление',
    tagline: 'Анализ. Действия. Результат.',
    globeLabel: 'Интерактивная Земля: перетащите, чтобы вращать',
    globeCredit: 'Текстура Земли: снимки «Голубой мрамор» НАСА (общественное достояние).',
    heroAlt: 'Фотография звёздного неба: фон главной страницы',
    latest: 'Новые решения',
    latestHeading: 'Карточки «проблема: решение», уже в работе.',
    viewAll: 'Все решения',
    featuresAria: 'О чём Fix Planet',
    tiles: {
      solutions: 'Технологии, которые уже используют: вода, леса, отходы, города, материалы, океаны, энергия.',
      innovations: 'Лаборатории и пилоты: углерод, энергия, ИИ, и почему вечный двигатель не работает.',
      terraforming: 'Ландшафтные мегапроекты и отдельная полка климатических вмешательств.',
      maps: 'Открытые карты систем Земли и политического мира.',
      law: 'Законы, законопроекты и помеченные идеи: экология, ИИ, животные.',
      wildlife: 'Виды, места обитания и то, как они изменились после расселения людей.',
      migration: 'Расселение человека, исторические массовые движения, пролётные пути птиц и миграции млекопитающих: с факторами на каждой карточке.',
      forests: 'Что такое лес, как видят крону спутники, цифры с источниками.',
      oceans: 'Течения, солёность, температура и загрязнение: карты живого океана с источниками.',
      economy: "Энергия и климат в деньгах: цены на топливо и электричество, цена углерода, ущерб от стихии и реакция рынков.",
      about: 'Проект и куратор Fix Planet.',
    },
  },
  features: {
    solutions: {
      title: 'Решения, которые работают',
      text: 'Технологии, которые уже используют, рядом с планетарной проблемой.',
    },
    innovations: {
      title: 'Лаборатории, с пределами',
      text: 'Углерод, энергия и ИИ, и мифы, которым там не место.',
    },
    maps: {
      title: 'Атлас с источниками',
      text: 'Конфликты, системы Земли и политический мир: у каждой карты названный источник.',
    },
    law: {
      title: 'Право, с пометками',
      text: 'Действующие тексты, рассматриваемые проекты и идеи, которые ещё не закон.',
    },
    wildlife: {
      title: 'Дикая природа',
      text: 'Виды и места обитания и то, как они изменились после расселения людей.',
    },
  },
  solutionsPage: {
    metaTitle: 'Решения: Fix Planet',
    metaDescription:
      'Карточки «от проблемы к технологии»: вода, леса, отходы, города, материалы, океаны и энергия.',
    eyebrow: 'От проблемы к решению',
    title: 'Решения',
    lead: 'На каждой карточке: планетарная проблема и технология, которую уже используют. Отфильтруйте по теме и перейдите к источникам.',
    filterAria: 'Фильтр решений по теме',
    chooseTopic: 'Выберите тему',
    all: 'Все',
    allKey: 'all',
    heroAlt:
      'Пять светящихся лабораторных колб на тёмном столе ночью: жёлтый, голубой, зелёный, золотой и синий реактивы, пар поднимается в сети и зелёный город',
    photoCredit: 'Фото: снимок основателя: лабораторные колбы с реактивами.',
    problem: 'Проблема',
    fix: 'Решение',
    explore: 'Подробнее',
    read: 'Читать',
    readPlain: 'Читать',
    what: 'Что это',
    how: 'Как это работает',
    whereRuns: 'Где уже работает',
    limits: 'Ограничения: чего это не чинит',
    sourcesLabel: 'Источники',
    sourcesVerify: 'Ссылки для проверки. Статья остаётся на Fix Planet.',
    imageCredit: 'Изображение',
    primarySource: 'Источник',
    back: 'Назад к решениям',
    backPlain: 'Решения',
    tags: {
      water: 'Вода',
      forests: 'Леса',
      waste: 'Отходы',
      cities: 'Города',
      materials: 'Материалы',
      oceans: 'Океаны',
      energy: 'Энергия',
    },
    tileLeads: {
      all: 'Все карточки «от проблемы к решению» на одной полке.',
      water:
        'Сбор, повторное использование, опреснение, борьба с утечками, обеззараживание, подпитка и живые фильтры: уже в деле.',
      forests:
        'Восстановление, агролесоводство, аккуратная рубка и огнестойкое хозяйство. Здесь также: сертификация лесов, платежи за сокращение обезлесения и деградации лесов, приближенное к природе лесопользование, обогащающие посадки в вырубленном лесу и массивная древесина для строительства.',
      waste:
        'Сортировка, переработка, органика и энергия из остаточных отходов. Пять способов сократить отходы и вернуть материалы: системы залога за тару из-под напитков, расширенная ответственность производителей за упаковку, сбор и переработка электронных отходов и литий-ионных аккумуляторов, а также способы сократить выброс съедобной еды.',
      cities:
        'Холодные крыши, проницаемые улицы, деревья и общие теплосети. Здесь же рассказано, как люди передвигаются по городу и каким воздухом дышат: скоростной автобусный транспорт, сети для пешеходов и велосипедистов, плата за въезд в перегруженные зоны, зоны низких выбросов и электробусы.',
      materials: 'Цемент, металлы, древесина и вторичные стройматериалы: уже снижают встроенный углерод.',
      oceans:
        'Перехват пластика, восстановление берегов и лов с меньшим приловом: плюс охраняемые районы, правила для судов и фермы в толще воды.',
      energy: 'Ветер, солнце, гидро, атом, накопление и тепло: уже на реальных сетях.',
    },
  },
  wildlifePage: {
    metaTitle: 'Природа: Fix Planet',
    metaDescription:
      'Энциклопедия популяций животных: виды, которые ещё здесь, виды под угрозой, виды, которых уже нет, насекомые, доместикаты, птицы и животные пустынь и засушливых земель, а также страница о нашем собственном виде.',
    eyebrow: 'Энциклопедия',
    title: 'Природа',
    lead: 'Живые и исчезнувшие животные: виды, которые ещё здесь, виды под угрозой, виды, которых уже нет, насекомые, животные, которых держат люди, птицы и животные пустынь и засушливых земель, а также страница о нашем собственном виде.',
    heroEyebrow: 'Наш вид',
    appearedLabel: 'Появился',
    appeared:
      'Около 300 000 лет назад в Африке. Находки из Джебель-Ирхуда в Марокко датируют примерно 315 000 лет; генетика и палеонтология помещают происхождение Homo sapiens на этот континент около 300 000 лет. Позже Африка потеряла сравнительно малую долю родов крупных млекопитающих (обычно приводят около 18-21 процента): многие из этих животных уже жили рядом с гомининами.',
    populationLabel: 'Численность сегодня',
    population:
      'Около 8,2 миллиарда человек в 2025 году (ООН, «Мировые демографические перспективы 2024», средний вариант). Та же ревизия давала 8,2 миллиарда на середину 2024-го. Это официальная оценка, а не перепись каждого человека.',
    framing:
      'Там, где люди пришли как новый хищник, большая часть самых крупных животных исчезла за несколько тысяч лет. Волна: не одна дата: она идёт за нами. Австралия около 50-40 тысяч лет назад, Америка около 15-10 тысяч, острова за последние несколько тысяч, и она не остановилась. На континентах, куда люди вошли впервые, исчезло около 70-90 процентов родов крупных животных (обычно от 44 кг). Это не 90 процентов всех животных Земли. Около 20 000-15 000 лет: когда люди дошли до Америки, а не когда возник наш вид и не когда люди дошли до Австралии.',
    imageAlt:
      'Современный взрослый человек на лугу: спокойная натуралистичная фигура Homo sapiens, не портрет конкретного человека',
    scientificName: 'Homo sapiens',
    tabsAria: 'Разделы Природы',
    chooseStatus: 'Выберите раздел',
    hubHeroAlt:
      'Олень пьёт из тёмной горной реки на закате: хвойный лес позади и жёлтые цветы на переднем плане',
    photoCredit: 'Фото: снимок основателя: олень пьёт из реки на закате.',
    surviving: 'Выжившие',
    endangered: 'Под угрозой',
    extinct: 'Вымершие',
    'homo-sapiens': 'Homo sapiens',
    insects: 'Насекомые',
    domesticates: 'Доместикаты',
    birds: 'Птицы',
    deserts: 'Пустыни и засушливые земли',
    journeyCta: 'Миграция людей',
    journeyNote:
      'Путь: маршруты, даты и причины: рассказан в разделе «Миграция». Эта полка остаётся рамкой вида: происхождение, численность и то, что исчезло после первого прихода.',
    tiles: {
      surviving: 'Всё ещё здесь: ареал или численность сдвинулись после расселения людей.',
      endangered: 'Виды, чья численность сейчас так мала, что они могут исчезнуть.',
      extinct: 'Виды, у которых не осталось живых животных.',
      'homo-sapiens':
        'Происхождение в Африке, численность сегодня и крупные млекопитающие, исчезнувшие после первого прихода людей.',
      insects: 'Шестиногие: пчёлы, жуки и остальная насекомая жизнь.',
      domesticates: 'Животные, которых держат люди: скот, компаньоны и рабочие виды.',
      birds:
        'Живые птицы побережий, неба и программ восстановления: от кондоров и журавлей до пингвинов, тупиков и альбатросов.',
      deserts:
        'Животные пустынь и засушливых земель: от Сахары и Аравии до Калахари, азиатских степей и внутренних районов Австралии.',
    },
    survivingLead:
      'Всё ещё здесь, с ареалом или численностью, которые сдвинулись после расселения людей: охота, пашня, позднее восстановление или вспышка. Даты на континентах разные.',
    endangeredLead:
      'Под угрозой сейчас, главным образом из-за людей: потеря мест, охота, прилов и климат, который мы изменили.',
    extinctLead:
      'Исчезли. Большинство карточек: явно по вине людей. У нескольких представителей мегафауны позднего плейстоцена климат назван вторым, честно оговорённым фактором.',
    insectsLead:
      'Насекомые: большая часть животной жизни. На этой полке представлены отдельные виды: палочник, которого уже считали вымершим, самая крупная бабочка мира, мигрант, чей статус сменился из‑за модели, шмели, жук-падальщик, европейские жуки гниющей древесины, стрекоза известковых болот, соляной жук-скакун, ветапунга на островах без хищников, мнемозина, плавунец широчайший, зелёная речная стрекоза, червонец непарный влажных лугов, лесная шашечница большая, большой дубовый усач старых дубрав, луговая голубянка арион, борос Шнейдера старых сосновых лесов, обыкновенный аполлон солнечных горных склонов, обыкновенный богомол тёплых лугов и садов, альпийский усач старых буковых лесов и бражник Прозерпина высокотравья у ручьёв, сырых залежей и садов.',
    domesticatesLead:
      'Животные, которых держат люди: скот, компаньоны и рабочие виды. Продовольственная и сельскохозяйственная организация ООН ведёт учёт пород по всему миру в информационной системе по разнообразию домашних животных. Здесь также: коза, которую держат ради мяса, молока, шкур и шерсти; кошка, домашний компаньон и защита от вредителей; осёл, который перевозит грузы и людей; утка, которую разводят ради мяса, яиц и пера; и кролик, которого разводят ради мяса, меха и шерсти.',
    birdsLead:
      'Живые птицы и то, что происходит с их численностью: калифорнийский кондор и американский журавль Северной Америки, атлантический тупик холодной северной Атлантики, африканский пингвин побережий юга Африки, странствующий альбатрос Южного океана, голубой ара Спикса из Бразилии, розовый фламинго Африки, Средиземноморья, Юго-Западной и Южной Азии, сизоворонка Южной и Восточной Европы, Западной и Центральной Азии и Северной Африки, белая сова арктической тундры, белый аист Европы, Северной Африки и Западной и Центральной Азии и черный аист старых лесов Европы и Азии и юга Африки.',
    desertsLead:
      'Животные пустынь и окружающих их засушливых земель: аравийский орикс Аравийского полуострова, фенек Сахары, сайга степей и полупустынь Центральной Азии, сурикат юга Африки, большой рыжий кенгуру внутренних районов Австралии, саджа сухих степей от Казахстана до Китая, каракал засушливых земель Африки, Западной и Центральной Азии, аризонский ядозуб пустынь юго-запада Северной Америки, газель-доркас Сахары и Сахеля, серый варан Северной Африки и засушливой Азии, молох пустынь Австралии, кулан степей и пустынь Центральной Азии, манул горных степей Центральной Азии, кианг Тибетского нагорья, североафриканский гривистый баран гор и пустынь Северной Африки барханный кот пустынь Северной Африки, Юго-Западной и Центральной Азии и джейран полупустынь и пустынь Центральной Азии и Ближнего Востока. Конвенция Организации Объединённых Наций по борьбе с опустыниванием сообщает, что за последние десятилетия засушливые земли расширились и теперь занимают значительную долю всей суши Земли за пределами Антарктиды.',
    birdsHeadings: {
      what: 'Что это',
      range: 'Ареал',
      story: 'Что произошло',
      when: 'Статус сегодня',
      humanRole: 'Роль человека',
    },
    dadisSource:
      'Продовольственная и сельскохозяйственная организация ООН: информационная система по разнообразию домашних животных',
    desertsSource:
      'Конвенция Организации Объединённых Наций по борьбе с опустыниванием: за последние три десятилетия три четверти суши Земли стали постоянно суше (2024)',
    mapTitle: 'Куда мы ушли и когда',
    mapAria: 'Карта расселения Homo sapiens с датированными шагами',
    mapLead:
      'Исчезновение крупных животных идёт по этому пути. Доли ниже: роды крупных млекопитающих, а не все виды животных.',
    mapAfrica: 'Африка: происхождение около 300 000 лет назад',
    mapOut: 'Из Африки: около 70 000-50 000',
    mapAustralia: 'Австралия и Сахул: около 65 000-50 000',
    mapEurasia: 'Евразия: около 45 000-40 000',
    mapAmericas: 'Америка: около 20 000-15 000',
    mapIslands: 'Позднее острова: последние несколько тысяч лет (Новая Зеландия около 700)',
    mapLegend: 'Нумерованные шаги расселения',
    mapPinAfrica: '~300 000 лет',
    mapPinOut: '~70-50 тысяч',
    mapPinAustralia: '~65-50 тысяч',
    mapPinEurasia: '~45-40 тысяч',
    mapPinAmericas: '~20-15 тысяч',
    mapPinIslands: 'острова: Новая Зеландия, около 700 лет',
    mapLossAfrica: 'потеряно ~18-21% родов крупных млекопитающих',
    mapLossAustralia: '~88%',
    mapLossEurasia: '~35%',
    mapLossNorth: '~72%',
    mapLossSouth: '~83%',
    mapSources:
      'Диапазоны прихода, не точные годы. Более низкая африканская потеря: обычное чтение: животные там эволюционировали рядом с гомининами. Доли по континентам: по Barnosky 2008 (и сводкам вроде Our World in Data; см. также Andermann и др. 2020); ранняя стоянка Маджедбебе, Clarkson и др. 2017. Приход людей лучше объясняет позднечетвертичный рисунок, чем один климат (Sandom и др. 2014); некоторым видам, включая шерстистого мамонта, нужны оба фактора.',
    mapBaseCredit:
      'Основа суши: снимок НАСА «Голубой мрамор: новое поколение» (декабрь 2004, общественное достояние): безоблачная физическая Земля, не политическая карта.',
    cardCta: 'Читать карточку',
    back: 'Природа',
    what: 'Что это',
    range: 'Ареал',
    story: 'Что произошло',
    when: 'Когда / статус',
    humanRole: 'Роль человека',
    iucnLabel: 'МСОП',
    sourcesLabel: 'Источники',
    primarySource: 'Источник',
    imageCredit: 'Изображение',
    functionallyExtinct: 'Функционально вымерший',
    iucn: {
      EX: 'Исчезнувший',
      EW: 'Исчез в дикой природе',
      CR: 'На грани исчезновения',
      CR_PE: 'На грани исчезновения (возможно, исчез)',
      EN: 'Исчезающий',
      VU: 'Уязвимый',
      NT: 'Близкий к уязвимому',
      LC: 'Вызывающий наименьшие опасения',
    },
    status: {
      surviving: 'Выживший',
      endangered: 'Под угрозой',
      extinct: 'Вымерший',
      insects: 'Насекомые',
      domesticates: 'Доместикаты',
      birds: 'Птицы',
      deserts: 'Пустыни и засушливые земли',
    },
  },
  about: {
    metaTitle: 'О проекте: Fix Planet',
    metaDescription:
      'Fix Planet ведёт Aigars Abramovics: практические способы восстановить воду, леса, энергию, отходы, дикую природу и правила, которые их защищают.',
    eyebrow: 'Проект',
    title: 'О Fix Planet',
    lead: 'Курируемый атлас систем Земли и того, что ещё можно починить: вода, леса, энергия, отходы, дикая природа и правила, которые их защищают.',
    p1: 'Fix Planet собирает, как эти системы устроены и какие технологии, законы и привычки уже их меняют. На каждой карточке: названный источник.',
    p2Before:
      'Каждую проблему мы связываем с технологией или подходом, которые уже работают, и указываем на доказательства. Проект ведёт ',
    p2After:
      ', инвестор и автор, который занимается зелёными технологиями и будущим, в котором можно жить.',
    p3Before: 'Повседневные идеи также появляются в X как ',
    p3After: '.',
    curator: 'Куратор',
    curatorBlurb:
      'Инвестор и автор, который занимается зелёными технологиями и будущим, в котором можно жить.',
    follow: 'Подписаться на {handle}',
    supportCta: 'Поддержать Fix Planet',
    supportNote:
      'Открывает оплату Stripe в новой вкладке. Поддержка атласа: не благотворительный взнос с налоговым вычетом.',
  },
  stubs: {
    maps: {
      title: 'Карты',
      metaTitle: 'Карты: Fix Planet',
      metaDescription: 'Карты решений и проектов по всему миру: скоро.',
      summary:
        'Карта решений и проектов появится здесь. В этом разделе пока ничего не опубликовано.',
    },
    law: {
      title: 'Право',
      metaTitle: 'Право: Fix Planet',
      metaDescription: 'Правовые рамки для защиты людей и планеты: скоро.',
      summary:
        'Здесь будут собраны правовые рамки, которые защищают людей и планету. Раздел ещё не опубликован.',
    },
  },
  comingSoon: {
    badge: 'Скоро',
    beforeLinks: 'Этот раздел ещё не открыт. Пока можно посмотреть ',
    betweenLinks: ' или ',
    afterLinks: '.',
    solutionsLink: 'решения',
    aboutLink: 'о проекте Fix Planet',
  },
  donate: {
    metaTitle: 'Поддержать Fix Planet',
    metaDescription:
      'Поддержите Fix Planet через Stripe. Это поддержка атласа, не благотворительный взнос с налоговым вычетом.',
    title: 'Поддержать Fix Planet',
    lead: 'Fix Planet: живой атлас. Поддержка держит энциклопедию открытой и независимой.',
    useHeading: 'Куда идут средства',
    use: 'Время на исследования, хостинг, карты с открытой лицензией, переводы и бесплатный доступ к энциклопедии.',
    statusHeading: 'Как поддержать',
    status:
      'Кнопка открывает оплату Stripe в новой вкладке. Это поддержка Fix Planet, не благотворительный взнос с налоговым вычетом.',
    cta: 'Поддержать Fix Planet',
    thanks: 'Спасибо. Помогает и то, что вы делитесь атласом.',
  },
  footer: {
    blurb:
      'Атлас живой планеты и технологий и правил, которые ещё могут её чинить.',
    explore: 'Разделы',
    comingSoon: 'Скоро',
    privacy: 'Конфиденциальность',
  },
  notFound: {
    metaTitle: 'Страница не найдена: Fix Planet',
    metaDescription: 'Такой страницы на Fix Planet нет.',
    title: 'Этой страницы нет',
    beforeLinks: 'Ссылка могла устареть. Попробуйте ',
    betweenLinks: ' или ',
    afterLinks: '.',
    homeLink: 'главную',
    solutionsLink: 'решения',
  },
};

const pl: typeof en = {
  skip: 'Przejdź do treści',
  menu: 'Menu',
  primaryNav: 'Menu główne',
  homeAria: 'Strona główna Fix Planet',
  language: 'Język',
  search: {
    placeholder: 'Szukaj w witrynie',
    submit: 'Szukaj',
    open: 'Otwórz wyszukiwanie',
    close: 'Zamknij wyszukiwanie',
    clear: 'Wyczyść',
    loading: 'Szukam…',
    empty: 'Nic nie znaleziono dla „{query}”',
    count: {
      one: '{count} wynik',
      few: '{count} wyniki',
      many: '{count} wyników',
      other: '{count} wyniku',
    },
    hint: 'Spróbuj nazwy zwyczajowej lub łacińskiej',
  },
  location: 'Anglia, Wielka Brytania',
  basedIn: 'Siedziba: {location}',
  meta: {
    defaultTitle: 'Fix Planet: Problemy. Rozwiązania. Dowody.',
    defaultDescription:
      'Atlas systemów Ziemi i technologii, które jeszcze mogą je naprawić: lasy, oceany, przyroda, prawo i mapy ze źródłami.',
  },
  nav: {
    solutions: 'Rozwiązania',
    innovations: 'Innowacje',
    terraforming: 'Terraformowanie',
    maps: 'Mapy',
    law: 'Prawo',
    wildlife: 'Przyroda',
    migration: 'Migracja',
    forests: 'Lasy',
    oceans: 'Oceany',
    economy: "Ekonomia",
    about: 'O projekcie',
    donate: 'Wesprzyj',
  },
  home: {
    heroAria: 'Działy serwisu',
    choosePath: 'Wybierz kierunek',
    tagline: 'Analiza. Działanie. Wynik.',
    globeLabel: 'Interaktywna Ziemia: przeciągnij, aby obrócić',
    globeCredit: 'Tekstura Ziemi: zdjęcia „Błękitna kulka” amerykańskiej agencji kosmicznej (domena publiczna).',
    heroAlt: 'Zdjęcie gęstego nieba gwiazd jako tło strony głównej',
    latest: 'Najnowsze rozwiązania',
    latestHeading: 'Karty problem-rozwiązanie, już w użyciu.',
    viewAll: 'Wszystkie rozwiązania',
    featuresAria: 'Co obejmuje Fix Planet',
    tiles: {
      solutions: 'Technologie już w użyciu: woda, lasy, odpady, miasta, materiały, oceany, energia.',
      innovations: 'Laboratoria i pilotaże: węgiel, energia, SI, i dlaczego perpetuum mobile nie działa.',
      terraforming: 'Megaprojekty krajobrazowe i osobna półka interwencji klimatycznych.',
      maps: 'Publiczne mapy systemów Ziemi i świata politycznego.',
      law: 'Ustawy, projekty i oznaczone idee: ekologia, SI, zwierzęta.',
      wildlife: 'Gatunki, siedliska i to, jak zmieniły się po rozprzestrzenieniu ludzi.',
      migration: 'Rozprzestrzenianie ludzi, historyczne ruchy masowe, szlaki ptaków i migracje ssaków: z czynnikami na każdej karcie.',
      forests: 'Czym jest las, jak satelita widzi korony, liczby ze źródłami.',
      oceans: 'Prądy, zasolenie, temperatura i zanieczyszczenie: mapy żywego oceanu ze źródłami.',
      economy: "Energia i klimat w pieniądzach: ceny paliw i prądu, cena emisji dwutlenku węgla, szkody po żywiołach i rynki, które za nimi podążają.",
      about: 'Projekt i kurator Fix Planet.',
    },
  },
  features: {
    solutions: {
      title: 'Rozwiązania, które działają',
      text: 'Technologie już w użyciu, zestawione z planetarnym problemem.',
    },
    innovations: {
      title: 'Laboratoria, z granicami',
      text: 'Węgiel, energia i SI, oraz mity, które tam nie należą.',
    },
    maps: {
      title: 'Atlas ze źródłami',
      text: 'Konflikty, systemy Ziemi i świat polityczny: każda mapa z nazwanym źródłem.',
    },
    law: {
      title: 'Prawo, z etykietą',
      text: 'Teksty obowiązujące, projekty rozpatrywane i idee, które jeszcze nie są prawem.',
    },
    wildlife: {
      title: 'Przyroda',
      text: 'Gatunki i siedliska i to, jak zmieniły się po rozprzestrzenieniu ludzi.',
    },
  },
  solutionsPage: {
    metaTitle: 'Rozwiązania: Fix Planet',
    metaDescription:
      'Karty od problemu do technologii: woda, lasy, odpady, miasta, materiały, oceany i energia.',
    eyebrow: 'Od problemu do rozwiązania',
    title: 'Rozwiązania',
    lead: 'Każda karta łączy planetarny problem z technologią, która już jest w użyciu. Filtruj według tematu, potem sprawdź źródła.',
    filterAria: 'Filtruj rozwiązania według tematu',
    chooseTopic: 'Wybierz temat',
    all: 'Wszystkie',
    allKey: 'all',
    heroAlt:
      'Pięć świecących kolb laboratoryjnych na ciemnym stole nocą: żółty, cyjan, zielony, złoty i niebieski odczynnik, para unosi się w sieci i zielone miasto',
    photoCredit: 'Zdjęcie: zdjęcie założyciela: laboratoryjne kolby z odczynnikami.',
    problem: 'Problem',
    fix: 'Rozwiązanie',
    explore: 'Zobacz rozwiązanie',
    read: 'Czytaj',
    readPlain: 'Czytaj',
    what: 'Czym jest',
    how: 'Jak to działa',
    whereRuns: 'Gdzie już działa',
    limits: 'Granice: czego to nie naprawia',
    sourcesLabel: 'Źródła',
    sourcesVerify: 'Linki służą weryfikacji. Artykuł zostaje na Fix Planet.',
    imageCredit: 'Zdjęcie',
    primarySource: 'Źródło',
    back: 'Powrót do rozwiązań',
    backPlain: 'Rozwiązania',
    tags: {
      water: 'Woda',
      forests: 'Lasy',
      waste: 'Odpady',
      cities: 'Miasta',
      materials: 'Materiały',
      oceans: 'Oceany',
      energy: 'Energia',
    },
    tileLeads: {
      all: 'Wszystkie karty od problemu do rozwiązania na jednej półce.',
      water:
        'Zbieranie, ponowne użycie, odsalanie, walka z przeciekami, dezynfekcja, zasilanie i żywe filtry: już w użyciu.',
      forests:
        'Regeneracja, agroleśnictwo, ostrożna wycinka i gospodarka ognioodporna. Znajdziesz tu także: certyfikację lasów, płatności za ograniczanie wylesiania i degradacji lasów, leśnictwo bliższe naturze, nasadzenia wzbogacające w wyciętym lesie oraz drewno konstrukcyjne wielkowymiarowe w budownictwie.',
      waste:
        'Sortowanie, recykling, organika i odzysk energii w skali miasta. Pięć sposobów na ograniczenie odpadów i odzysk materiałów: systemy kaucyjne dla opakowań po napojach, rozszerzona odpowiedzialność producenta za opakowania, zbiórka i recykling elektroodpadów oraz akumulatorów litowo-jonowych, a także sposoby ograniczenia marnowania jadalnej żywności.',
      cities:
        'Chłodne dachy, przepuszczalne ulice, drzewa i wspólne sieci ciepła. Znajdziesz tu też to, jak ludzie poruszają się po mieście i czym oddychają: szybki transport autobusowy, sieci piesze i rowerowe, opłaty kongestyjne, strefy niskiej emisji i autobusy elektryczne.',
      materials: 'Cement, metale, drewno i wtórne materiały budowlane: już tną wbudowany węgiel.',
      oceans:
        'Przechwytywanie plastiku, odtwarzanie brzegów i połów z mniejszym przyłowem, oraz obszary chronione, reguły dla statków i hodowle w toni.',
      energy: 'Wiatr, słońce, hydro, atom, magazyny i ciepło: już na prawdziwych sieciach.',
    },
  },
  wildlifePage: {
    metaTitle: 'Przyroda: Fix Planet',
    metaDescription:
      'Encyklopedia populacji zwierząt: gatunki, które wciąż tu są, gatunki zagrożone, gatunki, których już nie ma, owady, zwierzęta udomowione, ptaki i zwierzęta pustyń i obszarów suchych, a także strona o naszym własnym gatunku.',
    eyebrow: 'Encyklopedia',
    title: 'Przyroda',
    lead: 'Żywe i utracone zwierzęta: gatunki, które wciąż tu są, gatunki zagrożone, gatunki, których już nie ma, owady, zwierzęta trzymane przez ludzi, ptaki i zwierzęta pustyń i obszarów suchych, a także strona o naszym własnym gatunku.',
    heroEyebrow: 'Nasz gatunek',
    appearedLabel: 'Pojawił się',
    appeared:
      'Około 300 000 lat temu w Afryce. Skamieniałości z Dżabal Irhud w Maroku datuje się na około 315 000 lat; genetyka i paleontologia umieszczają pochodzenie Homo sapiens na tym kontynencie około 300 000 lat. Afryka później straciła stosunkowo małą część rodzajów dużych ssaków (zwykle ok. 18-21 procent): wiele z tych zwierząt żyło już obok homininów.',
    populationLabel: 'Populacja dziś',
    population:
      'Około 8,2 miliarda ludzi w 2025 roku (ONZ, „Perspektywy ludności świata 2024”, wariant średni). Ta sama rewizja podała 8,2 miliarda w połowie 2024. To oficjalny szacunek, nie spis każdej osoby.',
    framing:
      'Gdzie ludzie przyszli jako nowy drapieżnik, większość największych zwierząt zniknęła w ciągu kilku tysięcy lat. Fala nie ma jednej daty: idzie za nami: Australia ok. 50-40 tysięcy lat temu, Ameryki ok. 15-10 tysięcy, wyspy w ostatnich kilku tysiącach, i nie ustała. Na kontynentach, na które ludzie weszli po raz pierwszy, zniknęło ok. 70-90 procent rodzajów dużych zwierząt (zazwyczaj od 44 kg). To nie 90 procent wszystkich zwierząt na Ziemi. Ok. 20 000-15 000 lat to moment, gdy ludzie dotarli do Ameryk: nie początek naszego gatunku i nie przybycie do Australii.',
    imageAlt:
      'Współczesny dorosły człowiek na łące: spokojna, naturalistyczna figura Homo sapiens, nie portret konkretnej osoby',
    scientificName: 'Homo sapiens',
    tabsAria: 'Działy Przyrody',
    chooseStatus: 'Wybierz dział',
    hubHeroAlt:
      'Jeleń pijący z ciemnej górskiej rzeki o zmierzchu, z iglastym lasem w tle i żółtymi kwiatami na pierwszym planie',
    photoCredit: 'Zdjęcie: zdjęcie założyciela: jeleń pijący z rzeki o zmierzchu.',
    surviving: 'Przetrwałe',
    endangered: 'Zagrożone',
    extinct: 'Wymarłe',
    'homo-sapiens': 'Homo sapiens',
    insects: 'Owady',
    domesticates: 'Udomowione',
    birds: 'Ptaki',
    deserts: 'Pustynie i obszary suche',
    journeyCta: 'Migracja ludzi',
    journeyNote:
      'Droga: trasy, daty i przyczyny: jest w dziale Migracja. Ta półka zostaje ramą gatunku: pochodzenie, liczebność i to, co zniknęło po pierwszym przybyciu.',
    tiles: {
      surviving: 'Wciąż tu są: zasięg lub liczebność przesunęły się po rozprzestrzenieniu ludzi.',
      endangered: 'Gatunki, których liczebność jest dziś tak niska, że mogą zniknąć.',
      extinct: 'Gatunki, po których nie zostało żadnych żywych zwierząt.',
      'homo-sapiens':
        'Pochodzenie w Afryce, liczebność dziś i duże ssaki, które zniknęły po pierwszym przybyciu ludzi.',
      insects: 'Sześcionogie: pszczoły, chrząszcze i reszta owadziego życia.',
      domesticates: 'Zwierzęta, które trzymają ludzie: inwentarz, towarzysze i gatunki użytkowe.',
      birds:
        'Żywe ptaki wybrzeży, nieba i programów odbudowy: od kondorów i żurawi po pingwiny, maskonury i albatrosy.',
      deserts:
        'Zwierzęta pustyń i obszarów suchych: od Sahary i Arabii po Kalahari, azjatyckie stepy i wnętrze Australii.',
    },
    survivingLead:
      'Wciąż tu są, z zasięgiem lub liczebnością, które przesunęły się po rozprzestrzenieniu ludzi: polowania, uprawa, późniejsza odbudowa albo wzrost. Daty różnią się kontynentami.',
    endangeredLead:
      'Zagrożone teraz, głównie przez ludzi: utrata siedlisk, polowania, przyłów i klimat, który zmieniliśmy.',
    extinctLead:
      'Zniknęły. Większość kart ma jasną przyczynę ludzką. Przy kilku przedstawicielach megafauny późnego plejstocenu klimat jest drugim, uczciwie nazwanym czynnikiem.',
    insectsLead:
      'Owady to większość życia zwierzęcego. Na tej półce przedstawiono wybrane gatunki: straszyk uznany kiedyś za wymarły, największy motyl świata, wędrowiec, którego status zmienił model, trzmiele, grabarz, europejskie chrząszcze martwego drewna, ważka wapiennych mokradeł, trzyszcz słonych mokradeł, wetapunga na wyspach bez drapieżników, niepylak mnemozyna, pływak szerokobrzeżek, zielona ważka rzeczna, czerwończyk nieparek wilgotnych łąk, leśna przeplatka maturna, kozioróg dębosz wiekowych dębów, modraszek arion suchych muraw, ponurek Schneidera starych borów sosnowych, niepylak apollo słonecznych górskich zboczy, modliszka zwyczajna ciepłych muraw i ogrodów, nadobnica alpejska starych lasów bukowych i postojak wiesiołkowiec ziołorośli nad strumieniami, wilgotnych ugorów i ogrodów.',
    domesticatesLead:
      'Zwierzęta, które trzymają ludzie: inwentarz, towarzysze i gatunki użytkowe. Organizacja Narodów Zjednoczonych do spraw Wyżywienia i Rolnictwa śledzi rasy na świecie w Systemie Informacji o Różnorodności Zwierząt Domowych. Znajdziesz tu także kozę, hodowaną dla mięsa, mleka, skór i włosia; kota, domowego towarzysza i obrońcę przed szkodnikami; osła, który nosi ładunki i ludzi; kaczkę, hodowaną dla mięsa, jaj i pierza; oraz królika, hodowanego dla mięsa, futra i wełny.',
    birdsLead:
      'Żywe ptaki i to, co dzieje się z ich liczebnością: kondor kalifornijski i żuraw krzykliwy z Ameryki Północnej, maskonur zwyczajny z zimnego północnego Atlantyku, pingwin przylądkowy z wybrzeży południa Afryki, albatros wędrowny z Oceanu Południowego, ara Spixa z Brazylii, flaming różowy z Afryki, basenu Morza Śródziemnego oraz Azji Południowo-Zachodniej i Południowej, kraska z południowej i wschodniej Europy, Azji Zachodniej i Środkowej oraz Afryki Północnej, sowa śnieżna z arktycznej tundry, bocian biały z Europy, Afryki Północnej oraz Azji Zachodniej i Środkowej i bocian czarny ze starych lasów Europy i Azji oraz południa Afryki.',
    desertsLead:
      'Zwierzęta pustyń i otaczających je obszarów suchych: oryks arabski z Półwyspu Arabskiego, fenek z Sahary, suhak stepowy ze stepów i półpustyń Azji Środkowej, surykatka z południa Afryki, kangur rudy z wnętrza Australii, pustynnik z suchych stepów od Kazachstanu po Chiny, karakal z obszarów suchych Afryki oraz Azji Zachodniej i Środkowej, heloderma arizońska z pustyń południowo-zachodniej Ameryki Północnej, gazela dorkas z Sahary i Sahelu, waran szary z Afryki Północnej oraz suchej Azji, moloch straszliwy z pustyń Australii, dziki osioł azjatycki ze stepów i pustyń Azji Środkowej, manul stepowy z górskich stepów Azji Środkowej, kiang z Wyżyny Tybetańskiej, owca grzywiasta z gór i pustyń Afryki Północnej kot pustynny z pustyń Afryki Północnej oraz Azji Południowo-Zachodniej i Środkowej i dżejran z półpustyń i pustyń Azji Środkowej i Bliskiego Wschodu. Konwencja Narodów Zjednoczonych w sprawie zwalczania pustynnienia podaje, że obszary suche w ostatnich dziesięcioleciach się powiększyły i zajmują dziś znaczną część lądów Ziemi poza Antarktydą.',
    birdsHeadings: {
      what: 'Czym to jest',
      range: 'Zasięg',
      story: 'Co się stało',
      when: 'Stan obecny',
      humanRole: 'Rola człowieka',
    },
    dadisSource:
      'Organizacja Narodów Zjednoczonych do spraw Wyżywienia i Rolnictwa: System Informacji o Różnorodności Zwierząt Domowych',
    desertsSource:
      'Konwencja Narodów Zjednoczonych w sprawie zwalczania pustynnienia: trzy czwarte lądów Ziemi w ciągu ostatnich trzech dekad stało się trwale suchsze (2024)',
    mapTitle: 'Dokąd poszliśmy i kiedy',
    mapAria: 'Mapa świata rozprzestrzeniania Homo sapiens z datowanymi krokami',
    mapLead:
      'Ubytek wielkich zwierząt idzie tą drogą. Odsetki poniżej to rodzaje dużych ssaków, nie wszystkie gatunki zwierząt.',
    mapAfrica: 'Afryka: pochodzenie około 300 000 lat temu',
    mapOut: 'Z Afryki: około 70 000-50 000',
    mapAustralia: 'Australia i Sahul: około 65 000-50 000',
    mapEurasia: 'Eurazja: około 45 000-40 000',
    mapAmericas: 'Ameryki: około 20 000-15 000',
    mapIslands: 'Później wyspy: ostatnie kilka tysięcy lat (Nowa Zelandia około 700)',
    mapLegend: 'Ponumerowane etapy przybycia',
    mapPinAfrica: '~300 000 lat',
    mapPinOut: '~70-50 tysięcy',
    mapPinAustralia: '~65-50 tysięcy',
    mapPinEurasia: '~45-40 tysięcy',
    mapPinAmericas: '~20-15 tysięcy',
    mapPinIslands: 'wyspy: Nowa Zelandia, około 700 lat',
    mapLossAfrica: '~18-21% rodzajów dużych ssaków utraconych',
    mapLossAustralia: '~88%',
    mapLossEurasia: '~35%',
    mapLossNorth: '~72%',
    mapLossSouth: '~83%',
    mapSources:
      'Zakresy przybycia, nie dokładne lata. Niższa strata Afryki to zwykły odczyt: zwierzęta ewoluowały tam obok homininów. Odsetki kontynentów za Barnosky 2008 (i streszczenia jak Our World in Data; zob. też Andermann i in. 2020); wczesne stanowisko Madjedbebe, Clarkson i in. 2017. Przybycie ludzi lepiej tłumaczy późnoczwartorzędowy wzór niż sam klimat (Sandom i in. 2014); niektóre gatunki, w tym mamut włochaty, wciąż wymagają obu.',
    mapBaseCredit:
      'Podstawa lądu: zdjęcie „Błękitna kulka: nowa generacja” amerykańskiej agencji kosmicznej (grudzień 2004, domena publiczna): bezchmurna fizyczna Ziemia, nie mapa polityczna.',
    cardCta: 'Czytaj hasło',
    back: 'Przyroda',
    what: 'Czym jest',
    range: 'Zasięg',
    story: 'Co się stało',
    when: 'Kiedy / status',
    humanRole: 'Rola człowieka',
    iucnLabel: 'Czerwona lista',
    sourcesLabel: 'Źródła',
    primarySource: 'Źródło',
    imageCredit: 'Zdjęcie',
    functionallyExtinct: 'Funkcjonalnie wymarły',
    iucn: {
      EX: 'Wymarły',
      EW: 'Wymarły na wolności',
      CR: 'Krytycznie zagrożony',
      CR_PE: 'Krytycznie zagrożony (prawdopodobnie wymarły)',
      EN: 'Zagrożony',
      VU: 'Narażony',
      NT: 'Bliski zagrożenia',
      LC: 'Najmniejszej troski',
    },
    status: {
      surviving: 'Przetrwały',
      endangered: 'Zagrożony',
      extinct: 'Wymarły',
      insects: 'Owady',
      domesticates: 'Udomowione',
      birds: 'Ptaki',
      deserts: 'Pustynie i obszary suche',
    },
  },
  about: {
    metaTitle: 'O projekcie: Fix Planet',
    metaDescription:
      'Fix Planet prowadzi Aigars Abramovics: praktyczne sposoby naprawy wody, lasów, energii, odpadów, przyrody i reguł, które je chronią.',
    eyebrow: 'Projekt',
    title: 'O Fix Planet',
    lead: 'Kuratorowany atlas systemów Ziemi i tego, co jeszcze da się naprawić: woda, lasy, energia, odpady, przyroda i reguły, które je chronią.',
    p1: 'Fix Planet zbiera, jak te systemy działają i które technologie, prawa i nawyki już je zmieniają. Każda karta wskazuje nazwane źródło.',
    p2Before:
      'Każdy problem łączymy z technologią lub podejściem, które już działa, i wskazujemy dowody. Projekt prowadzi ',
    p2After:
      ', inwestor i autor skupiony na zielonych technologiach i przyszłości, w której da się żyć.',
    p3Before: 'Codzienne idee pojawiają się też na X jako ',
    p3After: '.',
    curator: 'Kurator',
    curatorBlurb:
      'Inwestor i autor skupiony na zielonych technologiach i przyszłości, w której da się żyć.',
    follow: 'Obserwuj {handle}',
    supportCta: 'Wesprzyj Fix Planet',
    supportNote:
      'Otwiera kasę Stripe w nowej karcie. Wsparcie atlasu: nie darowizna charytatywna z odliczeniem podatkowym.',
  },
  stubs: {
    maps: {
      title: 'Mapy',
      metaTitle: 'Mapy: Fix Planet',
      metaDescription: 'Mapy rozwiązań i projektów na całym świecie: wkrótce.',
      summary:
        'Tutaj pojawi się mapa rozwiązań i projektów. W tej części nie opublikowano jeszcze nic.',
    },
    law: {
      title: 'Prawo',
      metaTitle: 'Prawo: Fix Planet',
      metaDescription: 'Ramy prawne chroniące ludzi i planetę: wkrótce.',
      summary:
        'Tutaj zbierzemy ramy prawne chroniące ludzi i planetę. Ta część nie jest jeszcze opublikowana.',
    },
  },
  comingSoon: {
    badge: 'Wkrótce',
    beforeLinks: 'Ta część nie jest jeszcze dostępna. W międzyczasie zobacz ',
    betweenLinks: ' albo ',
    afterLinks: '.',
    solutionsLink: 'rozwiązania',
    aboutLink: 'o Fix Planet',
  },
  donate: {
    metaTitle: 'Wesprzyj Fix Planet',
    metaDescription:
      'Wesprzyj Fix Planet przez Stripe. To wsparcie atlasu, nie darowizna charytatywna z odliczeniem podatkowym.',
    title: 'Wesprzyj Fix Planet',
    lead: 'Fix Planet to żywy atlas. Wsparcie utrzymuje encyklopedię publiczną i niezależną.',
    useHeading: 'Na co idzie wsparcie',
    use: 'Czas na badania, hosting, mapy na otwartej licencji, tłumaczenia i darmowy dostęp do encyklopedii.',
    statusHeading: 'Jak wesprzeć',
    status:
      'Przycisk otwiera kasę Stripe w nowej karcie. To wsparcie Fix Planet, nie darowizna charytatywna z odliczeniem podatkowym.',
    cta: 'Wesprzyj Fix Planet',
    thanks: 'Dziękujemy. Udostępnianie atlasu też pomaga.',
  },
  footer: {
    blurb:
      'Atlas żywej planety oraz technologii i reguł, które jeszcze mogą ją naprawić.',
    explore: 'Przeglądaj',
    comingSoon: 'Wkrótce',
    privacy: 'Prywatność',
  },
  notFound: {
    metaTitle: 'Nie znaleziono strony: Fix Planet',
    metaDescription: 'Tej strony nie ma na Fix Planet.',
    title: 'Brakuje tej strony',
    beforeLinks: 'Link mógł być nieaktualny. Spróbuj ',
    betweenLinks: ' albo ',
    afterLinks: '.',
    homeLink: 'strony głównej',
    solutionsLink: 'rozwiązań',
  },
};

const lv: typeof en = {
  skip: 'Pāriet uz saturu',
  menu: 'Izvēlne',
  primaryNav: 'Galvenā navigācija',
  homeAria: 'Fix Planet sākums',
  language: 'Valoda',
  search: {
    placeholder: 'Meklēt vietnē',
    submit: 'Meklēt',
    open: 'Atvērt meklēšanu',
    close: 'Aizvērt meklēšanu',
    clear: 'Notīrīt',
    loading: 'Meklē…',
    empty: 'Pēc vaicājuma „{query}” nekas netika atrasts',
    count: {
      zero: '{count} rezultātu',
      one: '{count} rezultāts',
      other: '{count} rezultāti',
    },
    hint: 'Mēģiniet ierasto vai latīnisko nosaukumu',
  },
  location: 'Anglija, Apvienotā Karaliste',
  basedIn: 'Bāze: {location}',
  meta: {
    defaultTitle: 'Fix Planet: Problēmas. Risinājumi. Pierādījumi.',
    defaultDescription:
      'Atlants Zemes sistēmām un tehnoloģijām, kas tās vēl var labot, meži, okeāni, savvaļa, tiesības un kartes ar avotiem.',
  },
  nav: {
    solutions: 'Risinājumi',
    innovations: 'Inovācijas',
    terraforming: 'Terraformēšana',
    maps: 'Kartes',
    law: 'Tiesības',
    wildlife: 'Savvaļa',
    migration: 'Migrācija',
    forests: 'Meži',
    oceans: 'Okeāni',
    economy: "Ekonomika",
    about: 'Par projektu',
    donate: 'Atbalstīt',
  },
  home: {
    heroAria: 'Vietnes sadaļas',
    choosePath: 'Izvēlies virzienu',
    tagline: 'Analīze. Rīcība. Rezultāts.',
    globeLabel: 'Interaktīva Zeme: velc, lai pagrieztu',
    globeCredit: 'Zemes tekstūra: ASV kosmosa aģentūras attēli „Zilā bumbiņa” (publiskais domēns).',
    heroAlt: 'Zvaigžņu lauka fotogrāfija kā sākumlapas fons',
    latest: 'Jaunākie risinājumi',
    latestHeading: 'Kartītes «problēma: risinājums», jau lietošanā.',
    viewAll: 'Visi risinājumi',
    featuresAria: 'Ko aptver Fix Planet',
    tiles: {
      solutions: 'Tehnoloģijas, ko jau lieto: ūdens, meži, atkritumi, pilsētas, materiāli, okeāni, enerģija.',
      innovations: 'Laboratorijas un izmēģinājumi: ogleklis, enerģija, MI, un kāpēc mūžīgais dzinējs neizdodas.',
      terraforming: 'Ainavu megaprojekti un atsevišķs plaukts klimata iejaukšanās.',
      maps: 'Publiskas kartes par Zemes sistēmām un politisko pasauli.',
      law: 'Likumi, projekti un marķētas idejas: ekoloģija, MI, dzīvnieki.',
      wildlife: 'Sugas, dzīvotnes un tas, kā tās mainījās pēc cilvēku izplatīšanās.',
      migration: 'Cilvēku izplatība, vēsturiskas masu kustības, putnu lidojumu ceļi un zīdītāju migrācijas: ar dzinējspēkiem katrā kartītē.',
      forests: 'Kas ir mežs, kā satelīts redz vainagu, skaitļi ar avotiem.',
      oceans: 'Straumes, sāļums, temperatūra un piesārņojums: dzīvā okeāna kartes ar avotiem.',
      economy: "Enerģija un klimats naudā: degvielas un elektrības cenas, oglekļa cena, laikapstākļu katastrofu postījumi un tirgi, kas tiem seko.",
      about: 'Projekts un Fix Planet kurators.',
    },
  },
  features: {
    solutions: {
      title: 'Risinājumi, kas darbojas',
      text: 'Tehnoloģijas, ko jau lieto, līdzās planētas problēmai.',
    },
    innovations: {
      title: 'Laboratorijas ar robežām',
      text: 'Ogleklis, enerģija un MI, un mīti, kas tur neder.',
    },
    maps: {
      title: 'Atlants ar avotiem',
      text: 'Konflikti, Zemes sistēmas un politiskā pasaule: katrai kartei nosaukts avots.',
    },
    law: {
      title: 'Tiesības ar etiķeti',
      text: 'Spēkā esoši teksti, izskatīšanā esoši projekti un idejas, kas vēl nav likums.',
    },
    wildlife: {
      title: 'Savvaļa',
      text: 'Sugas un dzīvotnes un tas, kā tās mainījās pēc cilvēku izplatīšanās.',
    },
  },
  solutionsPage: {
    metaTitle: 'Risinājumi: Fix Planet',
    metaDescription:
      'Kartītes «no problēmas līdz tehnoloģijai»: ūdens, meži, atkritumi, pilsētas, materiāli, okeāni un enerģija.',
    eyebrow: 'No problēmas līdz risinājumam',
    title: 'Risinājumi',
    lead: 'Katra karte savieno planētas problēmu ar tehnoloģiju, ko jau lieto. Filtrē pēc tēmas un dodies pie avotiem.',
    filterAria: 'Filtrēt risinājumus pēc tēmas',
    chooseTopic: 'Izvēlies tēmu',
    all: 'Visi',
    allKey: 'all',
    heroAlt:
      'Piecas spīdošas laboratorijas kolbas uz tumša galda naktī: dzeltens, ciāna, zaļš, zelta un zils reaģents, tvaiks ceļas tīklos un zaļā pilsētā',
    photoCredit: 'Foto: dibinātāja piegādātas laboratorijas reaģentu kolbas.',
    problem: 'Problēma',
    fix: 'Risinājums',
    explore: 'Skatīt risinājumu',
    read: 'Lasīt',
    readPlain: 'Lasīt',
    what: 'Kas tas ir',
    how: 'Kā tas darbojas',
    whereRuns: 'Kur tas jau darbojas',
    limits: 'Ierobežojumi: ko tas nelabo',
    sourcesLabel: 'Avoti',
    sourcesVerify: 'Saites ir pārbaudei. Raksts paliek Fix Planet.',
    imageCredit: 'Attēls',
    primarySource: 'Avots',
    back: 'Atpakaļ uz risinājumiem',
    backPlain: 'Risinājumi',
    tags: {
      water: 'Ūdens',
      forests: 'Meži',
      waste: 'Atkritumi',
      cities: 'Pilsētas',
      materials: 'Materiāli',
      oceans: 'Okeāni',
      energy: 'Enerģija',
    },
    tileLeads: {
      all: 'Visas kartītes «no problēmas līdz risinājumam» vienā plauktā.',
      water:
        'Savākšana, atkārtota izmantošana, atsāļošana, noplūžu kontrole, dezinfekcija, uzpilde un dzīvie filtri: jau lietošanā.',
      forests:
        'Atjaunošana, agromežsaimniecība, rūpīga ciršana un ugunsdroša prakse. Šeit arī: mežu sertifikācija, maksājumi par mazāku atmežošanu un mežu degradāciju, dabai tuvāka mežsaimniecība, bagātināšanas stādījumi izcirstā mežā un masīvkoks būvniecībai.',
      waste:
        'Šķirošana, pārstrāde, organika un enerģijas atgūšana pilsētas mērogā. Pieci veidi, kā samazināt atkritumus un atgūt materiālus: depozīta sistēmas dzērienu iepakojumam, ražotāju paplašinātā atbildība par iepakojumu, elektronisko atkritumu un litija jonu akumulatoru savākšana un pārstrāde, kā arī veidi, kā samazināt ēdamas pārtikas izmešanu.',
      cities:
        'Vēsie jumti, caurlaidīgas ielas, koki un kopīgi siltumtīkli. Šeit arī par to, kā cilvēki pārvietojas pa pilsētu un kādu gaisu elpo: ātrais autobusu transports, gājēju un riteņbraucēju tīkli, maksa par iebraukšanu sastrēgumu zonās, zemas emisijas zonas un elektroautobusi.',
      materials: 'Cements, metāli, koksne un otrreizējie būvmateriāli: jau samazina ietverto oglekli.',
      oceans:
        'Plastmasas uztveršana, krastu atjaunošana un zveja ar mazāku piezveju, plus aizsargājamās teritorijas, kuģu noteikumi un audzes ūdens stabā.',
      energy: 'Vējš, saule, hidro, kodols, uzkrāšana un siltums: jau reālos tīklos.',
    },
  },
  wildlifePage: {
    metaTitle: 'Savvaļa: Fix Planet',
    metaDescription:
      'Enciklopēdija par dzīvnieku populācijām: sugas, kas joprojām ir šeit, apdraudētas sugas, sugas, kuru vairs nav, kukaiņi, pieradinātie dzīvnieki, putni un tuksnešu un sauso apgabalu dzīvnieki, kā arī lapa par mūsu pašu sugu.',
    eyebrow: 'Enciklopēdija',
    title: 'Savvaļa',
    lead: 'Dzīvie un zudušie dzīvnieki: sugas, kas joprojām ir šeit, apdraudētas sugas, sugas, kuru vairs nav, kukaiņi, dzīvnieki, ko tur cilvēki, putni un tuksnešu un sauso apgabalu dzīvnieki, kā arī lapa par mūsu pašu sugu.',
    heroEyebrow: 'Mūsu suga',
    appearedLabel: 'Parādījās',
    appeared:
      'Ap 300 000 gadiem Āfrikā. Fosīlijas no Džebel Irhūdas Marokā datē ap 315 000 gadiem; ģenētika un paleontoloģija Homo sapiens izcelsmi liek šajā kontinentā ap 300 000 gadiem. Āfrika vēlāk zaudēja samērā mazu daļu lielo zīdītāju ģinšu (parasti ap 18-21 procentu): daudzi no šiem dzīvniekiem jau dzīvoja līdzās hominīniem.',
    populationLabel: 'Skaits šodien',
    population:
      'Ap 8,2 miljardiem cilvēku 2025. gadā (ANO, „Pasaules iedzīvotāju perspektīvas 2024”, vidējais variants). Tā pati revīzija 2024. gada vidum deva 8,2 miljardus. Tas ir oficiāls vērtējums, ne katra cilvēka skaitīšana.',
    framing:
      'Tur, kur cilvēki ienāca kā jauns plēsējs, lielākā daļa lielāko dzīvnieku izzuda dažu tūkstošu gadu laikā. Vilnis nav viens datums: tas iet mums līdzi: Austrālija ap 50-40 tūkstošiem gadu, Amerika ap 15-10 tūkstošiem, salas pēdējos dažos tūkstošos, un tas nav apstājies. Kontinentos, kuros cilvēki ienāca pirmo reizi, izzuda ap 70-90 procentiem lielo dzīvnieku ģinšu (parasti no 44 kg). Tas nav 90 procenti visu dzīvnieku uz Zemes. Ap 20 000-15 000 gadu ir brīdis, kad cilvēki sasniedza Ameriku: ne mūsu sugas sākums un ne ierašanās Austrālijā.',
    imageAlt:
      'Mūsdienu pieaugušais cilvēks pļavā: mierīga, naturālistiska Homo sapiens figūra, ne konkrētas personas portrets',
    scientificName: 'Homo sapiens',
    tabsAria: 'Savvaļas sadaļas',
    chooseStatus: 'Izvēlies sadaļu',
    hubHeroAlt:
      'Briedis dzer no tumšas kalnu upes saulrietā, aiz muguras skujkoku mežs un priekšplānā dzelteni ziedi',
    photoCredit: 'Foto: dibinātāja piegādāts briedis, kas dzer no upes saulrietā.',
    surviving: 'Izdzīvojušie',
    endangered: 'Apdraudētie',
    extinct: 'Izmirušie',
    'homo-sapiens': 'Homo sapiens',
    insects: 'Kukaiņi',
    domesticates: 'Pieradinātie',
    birds: 'Putni',
    deserts: 'Tuksneši un sausie apgabali',
    journeyCta: 'Cilvēku migrācija',
    journeyNote:
      'Ceļš: maršruti, datumi un iemesli: ir sadaļā Migrācija. Šis plaukts paliek sugas rāmis: izcelsme, skaits un tas, kas izzuda pēc pirmās ierašanās.',
    tiles: {
      surviving: 'Joprojām šeit: areāls vai skaits pārbīdījās pēc cilvēku izplatīšanās.',
      endangered: 'Sugas, kuru skaits tagad ir tik mazs, ka tās var izzust.',
      extinct: 'Sugas, kurām vairs nav neviena dzīva dzīvnieka.',
      'homo-sapiens':
        'Izcelsme Āfrikā, skaits šodien un lielie zīdītāji, kas izzuda pēc cilvēku pirmās ierašanās.',
      insects: 'Seškāji: bites, vaboles un pārējā kukaiņu dzīve.',
      domesticates: 'Dzīvnieki, ko tur cilvēki: mājlopi, pavadoņi un darba sugas.',
      birds:
        'Dzīvie piekrastes, debesu un atjaunošanas programmu putni: no kondoriem un dzērvēm līdz pingvīniem, luņiem un albatrosiem.',
      deserts:
        'Tuksnešu un sauso apgabalu dzīvnieki: no Sahāras un Arābijas līdz Kalahari, Āzijas stepēm un Austrālijas iekšzemei.',
    },
    survivingLead:
      'Joprojām šeit, ar areālu vai skaitu, kas pārbīdījās pēc cilvēku izplatīšanās: medības, tīrumi, vēlāka atjaunošanās vai uzplaukums. Datumi pa kontinentiem atšķiras.',
    endangeredLead:
      'Apdraudēti tagad, galvenokārt cilvēku dēļ: dzīvotņu zudums, medības, piezveja un klimats, ko esam mainījuši.',
    extinctLead:
      'Izzuduši. Lielākā daļa karšu ir skaidri cilvēku izraisītas. Dažiem vēlā pleistocēna megafaunas pārstāvjiem klimats ir otrs, godīgi nosaukts cēlonis.',
    insectsLead:
      'Kukaiņi ir lielākā daļa dzīvnieku dzīves. Šajā plauktā aplūkotas atsevišķas sugas: kociņš, ko jau uzskatīja par izmirstu, pasaulē lielākais tauriņš, migrents, kura statusu mainīja modelis, kamenes, maitas vabole, Eiropas mirušās koksnes vaboles, kaļķaino avoksnāju spāre, sāļo mitrāju smilšvabole, vetapunga plēsēju brīvās salās, cīrulīšu dižtauriņš, platā airvabole, zaļā upju spāre, mitrāju zirgskābeņu zilenītis, meža ošu pļavraibenis, vecu ozolu lielais ozolu koksngrauzis, sauso pļavu lielais mārsilu zilenītis, vecu priežu mežu Šneidera mizmīlis, saulainu kalnu nogāžu laimiņu dižtauriņš, dievlūdzējs siltās pļavās un dārzos, Rosalia alpina vecos dižskābaržu mežos un zobspārnu sfings strautmalu augsto lakstaugu audzēs, mitrās atmatās un dārzos.',
    domesticatesLead:
      'Dzīvnieki, ko tur cilvēki: mājlopi, pavadoņi un darba sugas. Apvienoto Nāciju Organizācijas Pārtikas un lauksaimniecības organizācija uzskaita šķirnes pasaulē Mājas dzīvnieku daudzveidības informācijas sistēmā. Šeit arī kaza, ko tur gaļai, pienam, ādām un vilnai; kaķis, mājas pavadonis un kaitēkļu apkarotājs; ēzelis, kas nes kravas un cilvēkus; pīle, ko audzē gaļai, olām un spalvām; un trusis, ko audzē gaļai, kažokādām un vilnai.',
    birdsLead:
      'Dzīvi putni un tas, kas notiek ar to skaitu: Kalifornijas kondors un amerikāņu dzērve Ziemeļamerikā, Atlantijas lunis aukstajā Atlantijas okeāna ziemeļu daļā, Āfrikas pingvīns Āfrikas dienvidu piekrastē, klejojošais albatross Dienvidu okeānā, Spiksa ara Brazīlijā, sārtais flamings Āfrikā, Vidusjūras reģionā, Dienvidrietumāzijā un Dienvidāzijā, zaļvārna Eiropas dienvidos un austrumos, Rietumāzijā, Centrālāzijā un Ziemeļāfrikā, baltā pūce arktiskajā tundrā, baltais stārķis Eiropā, Ziemeļāfrikā, Rietumāzijā un Centrālāzijā un melnais stārķis Eiropas un Āzijas vecajos mežos un Āfrikas dienvidos.',
    desertsLead:
      'Tuksnešu un tiem apkārt esošo sauso apgabalu dzīvnieki: Arābijas orikss Arābijas pussalā, feneklapsa Sahārā, saiga Centrālāzijas stepēs un pustuksnešos, surikats Āfrikas dienvidos, rudais ķengurs Austrālijas iekšzemē, stepes smilšvistiņa sausajās stepēs no Kazahstānas līdz Ķīnai, karakals Āfrikas, Rietumāzijas un Centrālāzijas sausajos apgabalos, Hilas briesmonis Ziemeļamerikas dienvidrietumu tuksnešos, dorkas gazele Sahārā un Sāhelā, pelēkais varāns Ziemeļāfrikā un sausajā Āzijā, briesmīgais molohs Austrālijas tuksnešos, kulans Centrālāzijas stepēs un tuksnešos, manuls Centrālāzijas kalnu stepēs, kiangs Tibetas augstienē, krēpjaita Ziemeļāfrikas kalnos un tuksnešos Felis margarita Ziemeļāfrikas, Dienvidrietumāzijas un Centrālāzijas tuksnešos un džeirāns Centrālāzijas un Tuvo Austrumu pustuksnešos un tuksnešos. Apvienoto Nāciju Organizācijas Konvencija par cīņu pret pārtuksnešošanos ziņo, ka pēdējās desmitgadēs sausie apgabali ir paplašinājušies un tagad aizņem ievērojamu daļu no visas Zemes sauszemes ārpus Antarktīdas.',
    birdsHeadings: {
      what: 'Kas tas ir',
      range: 'Izplatība',
      story: 'Kas notika',
      when: 'Pašreizējais stāvoklis',
      humanRole: 'Cilvēka loma',
    },
    dadisSource:
      'Apvienoto Nāciju Organizācijas Pārtikas un lauksaimniecības organizācija: Mājas dzīvnieku daudzveidības informācijas sistēma',
    desertsSource:
      'Apvienoto Nāciju Organizācijas Konvencija par cīņu pret pārtuksnešošanos: pēdējās trīs desmitgadēs trīs ceturtdaļas Zemes sauszemes kļuvušas pastāvīgi sausākas (2024)',
    mapTitle: 'Kur gājām un kad',
    mapAria: 'Homo sapiens izplatības pasaules karte ar datētiem soļiem',
    mapLead:
      'Lielo dzīvnieku zudums iet pa šo ceļu. Procenti zemāk ir lielo zīdītāju ģintis, ne visas dzīvnieku sugas.',
    mapAfrica: 'Āfrika: izcelsme ap 300 000 gadu',
    mapOut: 'No Āfrikas: ap 70 000-50 000',
    mapAustralia: 'Austrālija un Sahula: ap 65 000-50 000',
    mapEurasia: 'Eirāzija: ap 45 000-40 000',
    mapAmericas: 'Amerika: ap 20 000-15 000',
    mapIslands: 'Vēlāk salas: pēdējie daži tūkstoši gadu (Jaunzēlande ap 700)',
    mapLegend: 'Numurēti ierašanās soļi',
    mapPinAfrica: '~300 000 gadu',
    mapPinOut: '~70-50 tūkstoši',
    mapPinAustralia: '~65-50 tūkstoši',
    mapPinEurasia: '~45-40 tūkstoši',
    mapPinAmericas: '~20-15 tūkstoši',
    mapPinIslands: 'salas: Jaunzēlande, ap 700 gadu',
    mapLossAfrica: 'zaudētas ~18-21% lielo zīdītāju ģinšu',
    mapLossAustralia: '~88%',
    mapLossEurasia: '~35%',
    mapLossNorth: '~72%',
    mapLossSouth: '~83%',
    mapSources:
      'Ierašanās diapazoni, ne precīzi gadi. Āfrikas mazāko zudumu parasti skaidro ar to, ka dzīvnieki tur evolūcijā jau bija līdzās hominīniem. Kontinentu procenti pēc Barnosky 2008 (un kopsavilkumiem kā Our World in Data; skat. arī Andermann u.c. 2020); Austrālijas agrā vieta Madjedbebe, Clarkson u.c. 2017. Cilvēku ierašanās vēlo kvartāru labāk izskaidro nekā klimats viens (Sandom u.c. 2014); dažām sugām, tostarp vilnainajam mamutam, joprojām vajag abus.',
    mapBaseCredit:
      'Sauszemes pamats: ASV kosmosa aģentūras attēls „Zilā bumbiņa: nākamā paaudze” (2004. gada decembris, publiskais domēns): bez mākoņiem fiziskā Zeme, ne politiskā karte.',
    cardCta: 'Lasīt šķirkli',
    back: 'Savvaļa',
    what: 'Kas tas ir',
    range: 'Areāls',
    story: 'Kas notika',
    when: 'Kad / statuss',
    humanRole: 'Cilvēka loma',
    iucnLabel: 'Sarkanais saraksts',
    sourcesLabel: 'Avoti',
    primarySource: 'Avots',
    imageCredit: 'Attēls',
    functionallyExtinct: 'Funkcionāli izmiris',
    iucn: {
      EX: 'Izmiris',
      EW: 'Izmiris savvaļā',
      CR: 'Kritiski apdraudēts',
      CR_PE: 'Kritiski apdraudēts (iespējams, izmiris)',
      EN: 'Apdraudēts',
      VU: 'Ievainojams',
      NT: 'Tuvu apdraudējumam',
      LC: 'Vismazāk apdraudēts',
    },
    status: {
      surviving: 'Izdzīvojis',
      endangered: 'Apdraudēts',
      extinct: 'Izmiris',
      insects: 'Kukaiņi',
      domesticates: 'Pieradinātie',
      birds: 'Putni',
      deserts: 'Tuksneši un sausie apgabali',
    },
  },
  about: {
    metaTitle: 'Par projektu: Fix Planet',
    metaDescription:
      'Fix Planet vada Aigars Abramovics: praktiski veidi, kā dziedēt ūdeni, mežus, enerģiju, atkritumus, savvaļas dabu un noteikumus, kas tos sargā.',
    eyebrow: 'Projekts',
    title: 'Par Fix Planet',
    lead: 'Kurēts atlants Zemes sistēmām un tam, ko vēl var salabot: ūdens, meži, enerģija, atkritumi, savvaļas daba un noteikumi, kas tos sargā.',
    p1: 'Fix Planet vāc, kā šīs sistēmas darbojas un kuras tehnoloģijas, likumi un ieradumi tās jau maina. Katrai kartītei ir nosaukts avots.',
    p2Before:
      'Katrai problēmai mēs pievienojam tehnoloģiju vai pieeju, kas jau darbojas, un norādām uz pierādījumiem. Projektu vada ',
    p2After:
      ', investors un autors, kura uzmanības centrā ir zaļās tehnoloģijas un nākotne, kurā var dzīvot.',
    p3Before: 'Ikdienas idejas parādās arī X kā ',
    p3After: '.',
    curator: 'Kurators',
    curatorBlurb:
      'Investors un autors, kura uzmanības centrā ir zaļās tehnoloģijas un nākotne, kurā var dzīvot.',
    follow: 'Sekot {handle}',
    supportCta: 'Atbalstīt Fix Planet',
    supportNote:
      'Atver Stripe kasi jaunā cilnē. Atbalsts atlantam: ne labdarības ziedojums ar nodokļu atvieglojumu.',
  },
  stubs: {
    maps: {
      title: 'Kartes',
      metaTitle: 'Kartes: Fix Planet',
      metaDescription: 'Risinājumu un projektu kartes visā pasaulē: drīzumā.',
      summary:
        'Šeit parādīsies risinājumu un projektu karte. Šajā sadaļā vēl nekas nav publicēts.',
    },
    law: {
      title: 'Tiesības',
      metaTitle: 'Tiesības: Fix Planet',
      metaDescription: 'Tiesiskais ietvars cilvēku un planētas aizsardzībai: drīzumā.',
      summary:
        'Šeit tiks savākti tiesiskie ietvari, kas sargā cilvēkus un planētu. Šī sadaļa vēl nav publicēta.',
    },
  },
  comingSoon: {
    badge: 'Drīzumā',
    beforeLinks: 'Šī sadaļa vēl nav atvērta. Pa to laiku apskati ',
    betweenLinks: ' vai uzzini ',
    afterLinks: '.',
    solutionsLink: 'risinājumus',
    aboutLink: 'par Fix Planet',
  },
  donate: {
    metaTitle: 'Atbalstīt Fix Planet',
    metaDescription:
      'Atbalsti Fix Planet caur Stripe. Tas ir atbalsts atlantam, ne labdarības ziedojums ar nodokļu atvieglojumu.',
    title: 'Atbalsti Fix Planet',
    lead: 'Fix Planet ir dzīvais atlants. Atbalsts tur enciklopēdiju atklātu un neatkarīgu.',
    useHeading: 'Kur iet atbalsts',
    use: 'Pētījumu laiks, hostings, atklāti licencētas kartes, tulkojumi un bezmaksas enciklopēdija.',
    statusHeading: 'Kā atbalstīt',
    status:
      'Poga atver Stripe kasi jaunā cilnē. Tas ir atbalsts Fix Planet, ne labdarības ziedojums ar nodokļu atvieglojumu.',
    cta: 'Atbalstīt Fix Planet',
    thanks: 'Paldies. Palīdz arī dalīšanās ar atlantu.',
  },
  footer: {
    blurb:
      'Dzīvās planētas atlants un tehnoloģijas un noteikumi, kas to vēl var labot.',
    explore: 'Sadaļas',
    comingSoon: 'Drīzumā',
    privacy: 'Privātums',
  },
  notFound: {
    metaTitle: 'Lapa nav atrasta: Fix Planet',
    metaDescription: 'Šādas lapas Fix Planet nav.',
    title: 'Šīs lapas nav',
    beforeLinks: 'Saite varētu būt novecojusi. Mēģini ',
    betweenLinks: ' vai ',
    afterLinks: '.',
    homeLink: 'sākumlapu',
    solutionsLink: 'risinājumus',
  },
};

export const ui = { en, ru, pl, lv } as const;

export type Ui = typeof en;

export function getUi(locale: Locale): Ui {
  return ui[locale];
}

export function basedIn(locale: Locale): string {
  const copy = ui[locale];
  return copy.basedIn.replace('{location}', copy.location);
}
