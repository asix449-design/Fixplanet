import type { Locale } from '../i18n/config';

/**
 * Reader-facing copy cleanup applied to the rendered page body.
 * 1. Licence codes such as "CC BY 4.0" are written in words, in the page language.
 * 2. "(Site asset)" is removed from image credits.
 * 3. English image-credit descriptions are shown in Russian, Polish and Latvian.
 * Only text is changed; markup, links, styles and the size-scale scripts are left
 * as they are. Missing Migrants, remittances and black rhino pages are not changed.
 */

type Lang = Locale;

const NAMES: Record<Lang, { by: string; sa: string; zero: string; igo: string; countries: Record<string, string> }> = {
  en: {
    by: 'Creative Commons Attribution',
    sa: 'Creative Commons Attribution-ShareAlike',
    zero: 'Creative Commons Zero',
    igo: 'IGO',
    countries: { AU: 'Australia', BR: 'Brazil', CL: 'Chile', FR: 'France' },
  },
  ru: {
    by: 'Creative Commons «С указанием авторства»',
    sa: 'Creative Commons «С указанием авторства, на тех же условиях»',
    zero: 'Creative Commons Zero',
    igo: 'для межправительственных организаций',
    countries: { AU: 'Австралия', BR: 'Бразилия', CL: 'Чили', FR: 'Франция' },
  },
  pl: {
    by: 'Creative Commons Uznanie autorstwa',
    sa: 'Creative Commons Uznanie autorstwa na tych samych warunkach',
    zero: 'Creative Commons Zero',
    igo: 'dla organizacji międzyrządowych',
    countries: { AU: 'Australia', BR: 'Brazylia', CL: 'Chile', FR: 'Francja' },
  },
  lv: {
    by: 'Creative Commons Atsauce',
    sa: 'Creative Commons Atsauce, tādi paši noteikumi',
    zero: 'Creative Commons Zero',
    igo: 'starpvaldību organizācijām',
    countries: { AU: 'Austrālija', BR: 'Brazīlija', CL: 'Čīle', FR: 'Francija' },
  },
};

const CODE = String.raw`CC(?:0(?:\s+1\.0(?:\s+Universal(?:\s+public\s+domain\s+dedication)?)?)?|[\s-]BY(?:-SA|-IGO)?(?:\s+\d\.\d)?(?:\s+(?:IGO|AU|BR|CL|FR))?)`;

export function licenceWords(code: string, locale: Lang): string {
  const n = NAMES[locale] ?? NAMES.en;
  const text = code.replace(/\s+/g, ' ').trim();
  if (/^CC0/i.test(text)) {
    const version = /1\.0/.test(text) ? ' 1.0' : '';
    return `${n.zero}${version}`;
  }
  const m = text.match(/^CC[\s-]BY(-SA|-IGO)?(?:\s+(\d\.\d))?(?:\s+(IGO|AU|BR|CL|FR))?$/i);
  if (!m) return code;
  const shareAlike = (m[1] ?? '').toUpperCase() === '-SA';
  const igo = (m[1] ?? '').toUpperCase() === '-IGO' || (m[3] ?? '').toUpperCase() === 'IGO';
  // "CC BY-IGO" names the intergovernmental licence, which is version 3.0.
  const version = m[2] ?? (igo && !(m[1] ?? '').toUpperCase().includes('SA') ? '3.0' : undefined);
  const country = m[3] && m[3].toUpperCase() !== 'IGO' ? n.countries[m[3].toUpperCase()] : '';
  let out = shareAlike ? n.sa : n.by;
  if (version) out += ` ${version}`;
  if (igo) out += ` ${n.igo}`;
  if (country) out += ` ${country}`;
  return out;
}

function expandCodes(text: string, locale: Lang): string {
  const paren = new RegExp(String.raw`\s*\(\s*(${CODE})\s*\)`, 'g');
  text = text.replace(paren, (whole, code: string, offset: number, full: string) => {
    const before = full.slice(Math.max(0, offset - 90), offset);
    return /Creative Commons[^()]{0,80}$/.test(before) ? '' : whole;
  });
  text = text.replace(
    new RegExp(String.raw`(Creative Commons Attribution)\s+(CC[\s-]BY(?:-SA|-IGO)?(?:\s+\d\.\d)?(?:\s+IGO)?)`, 'g'),
    (_m, lead: string, code: string) => {
      const words = licenceWords(code, 'en').replace(/^Creative Commons Attribution/, '').trim();
      return words ? `${lead} ${words}` : lead;
    },
  );
  const code = new RegExp(String.raw`(?<![\w-])${CODE}(?![\w-])`, 'g');
  return text.replace(code, (c) => licenceWords(c, locale));
}

const SITE_ASSET = /\s*\(\s*Site asset\s*\)/g;

type Triple = { ru: string; pl: string; lv: string };

/** English credit text to localized credit text. Keys are matched exactly. */
const CREDITS: Record<string, Triple> = {
  'Generated naturalistic Arctic terns over a northern coast for Fix Planet: not a named colony': {
    ru: 'Сгенерированные натуралистичные полярные крачки над северным берегом для Fix Planet: не названная колония',
    pl: 'Wygenerowane naturalistyczne rybitwy popielate nad północnym brzegiem dla Fix Planet: nie nazwana kolonia',
    lv: 'Ģenerēti naturālistiski polārie zīriņi virs ziemeļu krasta Fix Planet vajadzībām: ne nosaukta kolonija',
  },
  'Generated naturalistic Beringian plain with distant horses for Fix Planet: not a dated crossing event': {
    ru: 'Сгенерированная натуралистичная берингийская равнина с далёкими лошадьми для Fix Planet: не датированная переправа',
    pl: 'Wygenerowana naturalistyczna równina beringijska z odległymi końmi dla Fix Planet: nie datowana przeprawa',
    lv: 'Ģenerēts naturālistisks Beringijas līdzenums ar tāliem zirgiem Fix Planet vajadzībām: ne datēta pāreja',
  },
  'Generated naturalistic painted lady on a wildflower for Fix Planet: not a named field site': {
    ru: 'Сгенерированная натуралистичная репейница на полевом цветке для Fix Planet: не названное полевое место',
    pl: 'Wygenerowana naturalistyczna rusałka osetnik na polnym kwiecie dla Fix Planet: nie nazwane stanowisko terenowe',
    lv: 'Ģenerēts naturālistisks dadžu raibenis uz savvaļas zieda Fix Planet vajadzībām: ne nosaukta lauka vieta',
  },
  'Generated medieval commoner for Fix Planet: simply dressed peasant, not a king and not a portrait of a named person': {
    ru: 'Сгенерированный средневековый простолюдин для Fix Planet: крестьянин в простой одежде, не король и не портрет конкретного человека',
    pl: 'Wygenerowany średniowieczny prosty człowiek dla Fix Planet: chłop w prostym stroju, nie król i nie portret konkretnej osoby',
    lv: 'Ģenerēts viduslaiku vienkāršais cilvēks Fix Planet vajadzībām: vienkārši ģērbies zemnieks, ne karalis un ne konkrētas personas portrets',
  },
  'Generated naturalistic mammoth-steppe dusk for Fix Planet: not a named bone bed': {
    ru: 'Сгенерированные натуралистичные сумерки мамонтовой степи для Fix Planet: не названное костеносное место',
    pl: 'Wygenerowany naturalistyczny zmierzch stepu mamutowego dla Fix Planet: nie nazwane stanowisko kości',
    lv: 'Ģenerēta naturālistiska mamutu stepes krēsla Fix Planet vajadzībām: ne nosaukta kaulu vieta',
  },
  'Generated naturalistic early-Holocene woodland edge with a red deer: not a named pollen core': {
    ru: 'Сгенерированная натуралистичная опушка раннеголоценового леса с благородным оленем: не названный пыльцевой разрез',
    pl: 'Wygenerowany naturalistyczny skraj wczesnoholoceńskiego lasu z jeleniem szlachetnym: nie nazwany profil pyłkowy',
    lv: 'Ģenerēta naturālistiska agrā holocēna meža mala ar staltbriedi: ne nosaukts putekšņu urbums',
  },
  'Fix Planet generated molecular ribbon: not a named AlphaFold prediction': {
    ru: 'Сгенерированная Fix Planet молекулярная ленточная модель: не предсказание AlphaFold для конкретного белка',
    pl: 'Wygenerowany przez Fix Planet model wstęgowy cząsteczki: nie przewidywanie AlphaFold dla konkretnego białka',
    lv: 'Fix Planet ģenerēts molekulārās lentes modelis: ne AlphaFold paredzējums konkrētam proteīnam',
  },
  'Fix Planet generated documentary still of a recycling robot on a conveyor: not an AMP Robotics press photo': {
    ru: 'Сгенерированный Fix Planet документальный кадр: робот-сортировщик на конвейере переработки, не пресс-фото AMP Robotics',
    pl: 'Wygenerowany przez Fix Planet kadr dokumentalny: robot sortujący na taśmie recyklingowej, nie zdjęcie prasowe AMP Robotics',
    lv: 'Fix Planet ģenerēts dokumentāls kadrs: šķirošanas robots uz pārstrādes konveijera, ne AMP Robotics preses foto',
  },
  'Fix Planet generated documentary still: branching reef, not a named restoration project': {
    ru: 'Сгенерированный Fix Planet документальный кадр: ветвистый риф, не названный проект восстановления',
    pl: 'Wygenerowany przez Fix Planet kadr dokumentalny: rozgałęziona rafa, nie nazwany projekt odbudowy',
    lv: 'Fix Planet ģenerēts dokumentāls kadrs: zarains rifs, ne nosaukts atjaunošanas projekts',
  },
  'Fix Planet generated documentary still of a plantation track and a log stack': {
    ru: 'Сгенерированный Fix Planet документальный кадр: дорога на плантации и штабель брёвен',
    pl: 'Wygenerowany przez Fix Planet kadr dokumentalny: droga na plantacji i stos kłód',
    lv: 'Fix Planet ģenerēts dokumentāls kadrs: plantācijas ceļš un baļķu kaudze',
  },
  'Fix Planet generated documentary still: reed wetland and boardwalk, not a named project': {
    ru: 'Сгенерированный Fix Planet документальный кадр: камышовое болото и деревянный настил, не названный проект',
    pl: 'Wygenerowany przez Fix Planet kadr dokumentalny: trzcinowe mokradło i drewniana kładka, nie nazwany projekt',
    lv: 'Fix Planet ģenerēts dokumentāls kadrs: niedru mitrājs un koka laipa, ne nosaukts projekts',
  },
  'Fix Planet generated documentary still: drip line on a young crop, not a named farm': {
    ru: 'Сгенерированный Fix Planet документальный кадр: капельная лента у молодого растения, не названная ферма',
    pl: 'Wygenerowany przez Fix Planet kadr dokumentalny: linia kroplująca przy młodej roślinie, nie nazwana farma',
    lv: 'Fix Planet ģenerēts dokumentāls kadrs: pilienu līnija pie jauna auga, ne nosaukta saimniecība',
  },
  'Savanna Institute, alley cropping beside the Wisconsin River, Savanna Institute farm, 2024': {
    ru: 'Savanna Institute, аллейное земледелие у реки Висконсин, ферма Savanna Institute, 2024',
    pl: 'Savanna Institute, uprawa alejowa nad rzeką Wisconsin, farma Savanna Institute, 2024',
    lv: 'Savanna Institute, aleju kultūraugi pie Viskonsinas upes, Savanna Institute ferma, 2024',
  },
  'Davidbena, winterthorn (Faidherbia albida) in the Elah valley': {
    ru: 'Davidbena, зимний тёрн (Faidherbia albida) в долине Эла',
    pl: 'Davidbena, cierń zimowy (Faidherbia albida) w dolinie Ela',
    lv: 'Davidbena, ziemas ērkšķis (Faidherbia albida) Ēlas ielejā',
  },
  'Forest Service Northern Region, prescribed fire at Lake Como, Bitterroot National Forest': {
    ru: 'Лесная служба США, Северный регион, контролируемый пал у озера Комо, национальный лес Биттеррут',
    pl: 'Służba Leśna USA, Region Północny, kontrolowane wypalanie nad jeziorem Como, las narodowy Bitterroot',
    lv: 'ASV Meža dienests, Ziemeļu reģions, kontrolēta dedzināšana pie Komo ezera, Bitterrūtas nacionālais mežs',
  },
  'CEphoto, Uwe Aranas, logging camp, Tawau District, Sabah': {
    ru: 'CEphoto, Uwe Aranas, лесозаготовительный лагерь, округ Тавау, Сабах',
    pl: 'CEphoto, Uwe Aranas, obóz pozyskania drewna, dystrykt Tawau, Sabah',
    lv: 'CEphoto, Uwe Aranas, kokmateriālu nometne, Tawau apgabals, Sabaha',
  },
  'U.S. Department of Agriculture, riparian buffer on Bear Creek, Story County, Iowa': {
    ru: 'Министерство сельского хозяйства США, прирусловый буфер на ручье Бир-Крик, округ Стори, Айова',
    pl: 'Departament Rolnictwa USA, bufor nadrzeczny nad ciekiem Bear Creek, hrabstwo Story, Iowa',
    lv: 'ASV Lauksaimniecības departaments, piekrastes buferis gar Bear Creek strautu, Storijas apgabals, Aiova',
  },
  'John Blake, canopy of a traditional shade coffee plantation in Guatemala': {
    ru: 'John Blake, полог традиционной теневой кофейной плантации в Гватемале',
    pl: 'John Blake, okap tradycyjnej plantacji kawy pod cieniem w Gwatemali',
    lv: 'John Blake, tradicionālas ēnas kafijas plantācijas vainags Gvatemalā',
  },
  'Savanna Institute, young three-row windbreak in an Illinois field': {
    ru: 'Savanna Institute, молодая трёхрядная ветрозащитная полоса на поле в Иллинойсе',
    pl: 'Savanna Institute, młody trzyrzędowy wiatrochron na polu w Illinois',
    lv: 'Savanna Institute, jauna trīsrindu vējlauzēja josla Illinoisa laukā',
  },
  'Shadow Ayush, Badikhel community forest, Lalitpur': {
    ru: 'Shadow Ayush, общинный лес Бадикхел, Лалитпур',
    pl: 'Shadow Ayush, las wspólnotowy Badikhel, Lalitpur',
    lv: 'Shadow Ayush, Badikhel kopienas mežs, Lalitpura',
  },
  'Nigos: Sengkang Floating Wetland from Anchorvale Bridge': {
    ru: 'Nigos: плавучее болото Сенканг с моста Анкорвейл',
    pl: 'Nigos: pływające mokradło Sengkang z mostu Anchorvale',
    lv: 'Nigos: Sengkang peldošais mitrājs no Anchorvale tilta',
  },
  'Pontificia Universidad Católica de Chile: fog collector at Alto Patache': {
    ru: 'Pontificia Universidad Católica de Chile: туманоуловитель в Альто-Патаче',
    pl: 'Pontificia Universidad Católica de Chile: kolektor mgły w Alto Patache',
    lv: 'Pontificia Universidad Católica de Chile: miglas kolektors Alto Patache',
  },
  'Bob Schuster, CSIRO: Bolivar recycled-water aquifer storage and recovery trial, 2002': {
    ru: 'Bob Schuster, CSIRO: опыт хранения и извлечения очищенной воды в водоносном горизонте в Боливаре, 2002',
    pl: 'Bob Schuster, CSIRO: próba magazynowania i odzysku wody oczyszczonej w warstwie wodonośnej w Bolivar, 2002',
    lv: 'Bob Schuster, CSIRO: attīrīta ūdens uzglabāšanas un atgūšanas izmēģinājums ūdens nesējslānī Bolivarā, 2002',
  },
  'Calistemon: Perth Seawater Desalination Plant, September 2020': {
    ru: 'Calistemon: станция опреснения морской воды в Перте, сентябрь 2020',
    pl: 'Calistemon: zakład odsalania wody morskiej w Perth, wrzesień 2020',
    lv: 'Calistemon: Pērtas jūras ūdens atsāļošanas stacija, 2020. gada septembris',
  },
  'Z22: microfiltration system at Bedok NEWater Factory': {
    ru: 'Z22: система микрофильтрации на заводе NEWater в Бедоке',
    pl: 'Z22: system mikrofiltracji w zakładzie NEWater w Bedok',
    lv: 'Z22: mikrofiltrācijas sistēma Bedok NEWater rūpnīcā',
  },
  'Benoît Prieur: acoustic leak search with a Hydreka MicroCorr, Saint-Maurice-de-Beynost, April 2019': {
    ru: 'Benoît Prieur: акустический поиск утечки прибором Hydreka MicroCorr, Сен-Морис-де-Бейност, апрель 2019',
    pl: 'Benoît Prieur: akustyczne poszukiwanie wycieku urządzeniem Hydreka MicroCorr, Saint-Maurice-de-Beynost, kwiecień 2019',
    lv: 'Benoît Prieur: akustiska noplūdes meklēšana ar Hydreka MicroCorr, Saint-Maurice-de-Beynost, 2019. gada aprīlis',
  },
  'SuSanA Secretariat: onsite greywater treatment: settling tanks, a planted bed, and storage tanks': {
    ru: 'SuSanA Secretariat: локальная очистка серых стоков: отстойники, засаженная грядка и накопительные баки',
    pl: 'SuSanA Secretariat: lokalne oczyszczanie ścieków szarych: osadniki, obsadzone złoże i zbiorniki magazynowe',
    lv: 'SuSanA Secretariat: pelēko notekūdeņu attīrīšana uz vietas: nostādināšanas tvertnes, apstādīta dobe un uzglabāšanas tvertnes',
  },
  'Iangrahamneal: diagram of a sand dam: a low wall, stored sand, and a hand pump': {
    ru: 'Iangrahamneal: схема песчаной плотины: низкая стена, накопленный песок и ручной насос',
    pl: 'Iangrahamneal: schemat tamy piaskowej: niski mur, zgromadzony piasek i pompa ręczna',
    lv: 'Iangrahamneal: smilšu dambja shēma: zema siena, uzkrātas smiltis un rokas sūknis',
  },
  'Z. S. Abdel-Rehim, A. Lashine: rooftop solar still, Cairo': {
    ru: 'Z. S. Abdel-Rehim, A. Lashine: солнечный дистиллятор на крыше, Каир',
    pl: 'Z. S. Abdel-Rehim, A. Lashine: dachowy destylator słoneczny, Kair',
    lv: 'Z. S. Abdel-Rehim, A. Lashine: jumta saules destilators, Kaira',
  },
  'Kiwibirdman: Sooke River Road ultraviolet disinfection plant, British Columbia': {
    ru: 'Kiwibirdman: станция ультрафиолетового обеззараживания на Sooke River Road, Британская Колумбия',
    pl: 'Kiwibirdman: zakład dezynfekcji ultrafioletem przy Sooke River Road, Kolumbia Brytyjska',
    lv: 'Kiwibirdman: ultravioletās dezinfekcijas stacija Sooke River Road, Britu Kolumbija',
  },
  '(historical engraving)': {
    ru: '(историческая гравюра)',
    pl: '(rycina historyczna)',
    lv: '(vēsturiska gravīra)',
  },
  '(historical photograph, Wikimedia Commons)': {
    ru: '(историческая фотография, Wikimedia Commons)',
    pl: '(fotografia historyczna, Wikimedia Commons)',
    lv: '(vēsturiska fotogrāfija, Wikimedia Commons)',
  },
  '(historical museum photograph, Wikimedia Commons)': {
    ru: '(историческая музейная фотография, Wikimedia Commons)',
    pl: '(historyczna fotografia muzealna, Wikimedia Commons)',
    lv: '(vēsturiska muzeja fotogrāfija, Wikimedia Commons)',
  },
  '/ MNHN holotype (Wikimedia Commons)': {
    ru: '/ голотип MNHN (Wikimedia Commons)',
    pl: '/ holotyp MNHN (Wikimedia Commons)',
    lv: '/ MNHN holotips (Wikimedia Commons)',
  },
  'Brenda Zaun of U.S. Fish and Wildlife Service Headquarters': {
    ru: 'Brenda Zaun, штаб-квартира Службы охраны рыбных ресурсов и диких животных США',
    pl: 'Brenda Zaun, siedziba główna amerykańskiej Służby Połowu i Dzikiej Przyrody',
    lv: 'Brenda Zaun, ASV Zivju un savvaļas dzīvnieku dienesta galvenā mītne',
  },
};

/**
 * English descriptive text in map and frame captions (source notes and vintage
 * labels), shown in Russian, Polish and Latvian. Author names, dataset names and
 * source titles stay as they are. Whole JSON values match exactly; text matches
 * only the listed phrases.
 */
const LABELS: Record<string, Triple> = {
  'Historical natural-history plate / Wikimedia Commons': {
    ru: 'Историческая естественно-научная иллюстрация / Wikimedia Commons',
    pl: 'Historyczna plansza przyrodnicza / Wikimedia Commons',
    lv: 'Vēsturiska dabas vēstures ilustrācija / Wikimedia Commons',
  },
  'Landsat (USGS) and MODIS': { ru: 'Landsat (USGS) и MODIS', pl: 'Landsat (USGS) i MODIS', lv: 'Landsat (USGS) un MODIS' },
  'CSU/CIRA and NOAA/NESDIS': { ru: 'CSU/CIRA и NOAA/NESDIS', pl: 'CSU/CIRA i NOAA/NESDIS', lv: 'CSU/CIRA un NOAA/NESDIS' },
  'Historical engraving / Wikimedia Commons': {
    ru: 'Историческая гравюра / Wikimedia Commons',
    pl: 'Rycina historyczna / Wikimedia Commons',
    lv: 'Vēsturiska gravīra / Wikimedia Commons',
  },
  'Ray & Adams 2001; map by Locoluis after their GIS shapefile': {
    ru: 'Ray & Adams 2001; карта Locoluis по их ГИС-шейпфайлу',
    pl: 'Ray & Adams 2001; mapa Locoluis na podstawie ich pliku shapefile GIS',
    lv: 'Ray & Adams 2001; Locoluis karte pēc viņu GIS shapefile datnes',
  },
  'Ville Koistinen, Wikimedia biome plate (hand-compiled from atlas sources)': {
    ru: 'Ville Koistinen, карта биомов Wikimedia (составлена вручную по атласным источникам)',
    pl: 'Ville Koistinen, plansza biomów Wikimedia (opracowana ręcznie na podstawie źródeł atlasowych)',
    lv: 'Ville Koistinen, Wikimedia biomu karte (ar roku apkopota no atlanta avotiem)',
  },
  'Recent-climate biome plate': {
    ru: 'Карта биомов современного климата',
    pl: 'Plansza biomów współczesnego klimatu',
    lv: 'Mūsdienu klimata biomu karte',
  },
  '1700 reconstruction': { ru: 'Реконструкция 1700 года', pl: 'Rekonstrukcja z 1700 roku', lv: '1700. gada rekonstrukcija' },
  '1900 reconstruction': { ru: 'Реконструкция 1900 года', pl: 'Rekonstrukcja z 1900 roku', lv: '1900. gada rekonstrukcija' },
  '2000 reconstruction': { ru: 'Реконструкция 2000 года', pl: 'Rekonstrukcja z 2000 roku', lv: '2000. gada rekonstrukcija' },
  '1943 schematic': { ru: 'Схема 1943 года', pl: 'Schemat z 1943 roku', lv: '1943. gada shēma' },
  'US Army 1943 schematic': { ru: 'Схема армии США 1943 года', pl: 'Schemat armii USA z 1943 roku', lv: 'ASV armijas 1943. gada shēma' },
  '25 Aug-11 Sep 2011': { ru: '25 августа по 11 сентября 2011', pl: '25 sierpnia do 11 września 2011', lv: '2011. gada 25. augusts līdz 11. septembris' },
  '2007-2013 surveys; 2014 model': {
    ru: 'исследования 2007-2013; модель 2014',
    pl: 'badania 2007-2013; model 2014',
    lv: '2007-2013 pētījumi; 2014 modelis',
  },
  'August 2015 model': { ru: 'модель, август 2015', pl: 'model, sierpień 2015', lv: 'modelis, 2015. gada augusts' },
  '24 May 2010': { ru: '24 мая 2010', pl: '24 maja 2010', lv: '2010. gada 24. maijs' },
  'October 2019': { ru: 'октябрь 2019', pl: 'październik 2019', lv: '2019. gada oktobris' },
  '2008 compilation': { ru: 'сводка 2008 года', pl: 'zestawienie z 2008 roku', lv: '2008. gada apkopojums' },
  'Aquarius-era 3-D view': { ru: 'Трёхмерный вид эпохи Aquarius', pl: 'Widok 3D z czasów misji Aquarius', lv: 'Aquarius laikmeta 3D skats' },
  '~70,000-50,000 years ago': { ru: '~70,000-50,000 лет назад', pl: '~70,000-50,000 lat temu', lv: 'pirms ~70,000-50,000 gadiem' },
  '~65,000-50,000 years ago': { ru: '~65,000-50,000 лет назад', pl: '~65,000-50,000 lat temu', lv: 'pirms ~65,000-50,000 gadiem' },
  '~16,000-11,000 years ago (working window)': {
    ru: '~16,000-11,000 лет назад (рабочий интервал)',
    pl: '~16,000-11,000 lat temu (roboczy przedział)',
    lv: 'pirms ~16,000-11,000 gadiem (darba intervāls)',
  },
  '~9600-4000 BCE (western Eurasia)': { ru: '~9600-4000 до нашей эры (западная Евразия)', pl: '~9600-4000 przed naszą erą (zachodnia Eurazja)', lv: '~9600-4000 pirms mūsu ēras (rietumu Eirāzija)' },
  'Split ~6000-4000 years ago; southward waves ~3500-3000 years ago into the 1st millennium CE': {
    ru: 'Разделение ~6000-4000 лет назад; волны на юг ~3500-3000 лет назад и до 1-го тысячелетия нашей эры',
    pl: 'Podział ~6000-4000 lat temu; fale na południe ~3500-3000 lat temu aż do 1. tysiąclecia naszej ery',
    lv: 'Sadalīšanās pirms ~6000-4000 gadiem; viļņi uz dienvidiem pirms ~3500-3000 gadiem līdz 1. gadu tūkstotim mūsu ērā',
  },
  '~3000 BCE to ~1200 CE': { ru: 'с ~3000 до нашей эры по ~1200 нашей эры', pl: 'od ~3000 przed naszą erą do ~1200 naszej ery', lv: 'no ~3000 pirms mūsu ēras līdz ~1200 mūsu ērā' },
  'Yamnaya horizon ~3300-2600 BCE; related movements into the 3rd-2nd millennium BCE': {
    ru: 'Ямный горизонт ~3300-2600 до нашей эры; связанные перемещения в 3-2-м тысячелетиях до нашей эры',
    pl: 'Horyzont jamowy ~3300-2600 przed naszą erą; powiązane przemieszczenia w 3. i 2. tysiącleciu przed naszą erą',
    lv: 'Jamnajas horizonts ~3300-2600 pirms mūsu ēras; saistītas pārvietošanās 3. un 2. gadu tūkstotī pirms mūsu ēras',
  },
  '100-500 CE (schematic)': { ru: '100-500 нашей эры (схема)', pl: '100-500 naszej ery (schemat)', lv: '100-500 mūsu ērā (shēma)' },
  '622-750 CE': { ru: '622-750 нашей эры', pl: '622-750 naszej ery', lv: '622-750 mūsu ērā' },
  'c. 1206-1294 CE': { ru: 'ок. 1206-1294 нашей эры', pl: 'ok. 1206-1294 naszej ery', lv: 'ap 1206-1294 mūsu ērā' },
  'c. 1500-1860s CE': { ru: 'ок. 1500-1860-е нашей эры', pl: 'ok. 1500 do lat 60. XIX wieku', lv: 'ap 1500-1860. gadiem mūsu ērā' },
  '1858 (one year); mass emigration ~1840-1914': {
    ru: '1858 (один год); массовая эмиграция ~1840-1914',
    pl: '1858 (jeden rok); masowa emigracja ~1840-1914',
    lv: '1858 (viens gads); masu emigrācija ~1840-1914',
  },
  'Bergström et al., Science, 2020: Late Pleistocene expansion': {
    ru: 'Bergström et al., Science, 2020: экспансия позднего плейстоцена',
    pl: 'Bergström et al., Science, 2020: ekspansja późnego plejstocenu',
    lv: 'Bergström et al., Science, 2020: vēlā pleistocēna ekspansija',
  },
  'Pedersen et al., PNAS, 2016: ice-free corridor timing': {
    ru: 'Pedersen et al., PNAS, 2016: время появления свободного ото льда коридора',
    pl: 'Pedersen et al., PNAS, 2016: czas otwarcia korytarza wolnego od lodu',
    lv: 'Pedersen et al., PNAS, 2016: no ledus brīvā koridora laiks',
  },
  'Gronenborn, Horejs, Börner & Ober: expansion of farming in western Eurasia, 9600-4000 BCE': {
    ru: 'Gronenborn, Horejs, Börner & Ober: распространение земледелия в западной Евразии, 9600-4000 до нашей эры',
    pl: 'Gronenborn, Horejs, Börner & Ober: ekspansja rolnictwa w zachodniej Eurazji, 9600-4000 przed naszą erą',
    lv: 'Gronenborn, Horejs, Börner & Ober: zemkopības izplatīšanās rietumu Eirāzijā, 9600-4000 pirms mūsu ēras',
  },
  'Grollemund et al., PNAS, 2015: Bantu expansion through the rainforest': {
    ru: 'Grollemund et al., PNAS, 2015: экспансия банту через тропический лес',
    pl: 'Grollemund et al., PNAS, 2015: ekspansja Bantu przez las deszczowy',
    lv: 'Grollemund et al., PNAS, 2015: bantu ekspansija caur lietus mežu',
  },
  'Pavljenko after Bellwood et al. 2011 / Benton et al. 2012: Austronesian dispersal': {
    ru: 'Pavljenko по Bellwood et al. 2011 / Benton et al. 2012: расселение австронезийцев',
    pl: 'Pavljenko według Bellwood et al. 2011 / Benton et al. 2012: rozprzestrzenienie Austronezyjczyków',
    lv: 'Pavljenko pēc Bellwood et al. 2011 / Benton et al. 2012: austronēziešu izplatīšanās',
  },
  'Haak et al., Nature, 2015: steppe migration into Europe; Yamnaya horizon plate by Krakkos': {
    ru: 'Haak et al., Nature, 2015: степная миграция в Европу; карта ямного горизонта, Krakkos',
    pl: 'Haak et al., Nature, 2015: migracja stepowa do Europy; plansza horyzontu jamowego, Krakkos',
    lv: 'Haak et al., Nature, 2015: stepes migrācija uz Eiropu; Jamnajas horizonta karte, Krakkos',
  },
  'MapMaster: invasions of the Roman Empire, 100-500 CE': {
    ru: 'MapMaster: вторжения в Римскую империю, 100-500 нашей эры',
    pl: 'MapMaster: najazdy na Cesarstwo Rzymskie, 100-500 naszej ery',
    lv: 'MapMaster: iebrukumi Romas impērijā, 100-500 mūsu ērā',
  },
  'DieBuche: expansion of the caliphate, 622-750 CE (Wikimedia Commons, public domain)': {
    ru: 'DieBuche: расширение халифата, 622-750 нашей эры (Wikimedia Commons, общественное достояние)',
    pl: 'DieBuche: ekspansja kalifatu, 622-750 naszej ery (Wikimedia Commons, domena publiczna)',
    lv: 'DieBuche: kalifāta paplašināšanās, 622-750 mūsu ērā (Wikimedia Commons, publiskais domēns)',
  },
  'Ali Zifan: Mongol Empire at greatest extent (Wikimedia Commons)': {
    ru: 'Ali Zifan: Монгольская империя в наибольших пределах (Wikimedia Commons)',
    pl: 'Ali Zifan: Imperium Mongolskie w największym zasięgu (Wikimedia Commons)',
    lv: 'Ali Zifan: Mongoļu impērija lielākajā izplatībā (Wikimedia Commons)',
  },
  'KuroNekoNiyah after Eltis & Richardson, Atlas of the Transatlantic Slave Trade (2010), Map 1': {
    ru: 'KuroNekoNiyah по Eltis & Richardson, Atlas of the Transatlantic Slave Trade (2010), карта 1',
    pl: 'KuroNekoNiyah według Eltis & Richardson, Atlas of the Transatlantic Slave Trade (2010), mapa 1',
    lv: 'KuroNekoNiyah pēc Eltis & Richardson, Atlas of the Transatlantic Slave Trade (2010), 1. karte',
  },
  'Charles Joseph Minard: worldwide emigrants in 1858 (published 1862). One-year flow, not a century census': {
    ru: 'Charles Joseph Minard: эмигранты мира в 1858 году (опубликовано в 1862). Поток за один год, не перепись за столетие',
    pl: 'Charles Joseph Minard: emigranci świata w 1858 roku (opublikowano w 1862). Przepływ z jednego roku, nie spis ze stulecia',
    lv: 'Charles Joseph Minard: pasaules emigranti 1858. gadā (publicēts 1862. gadā). Viena gada plūsma, ne gadsimta skaitīšana',
  },
};

const MONTHS: Record<string, Triple> = {
  July: { ru: 'июль', pl: 'lipiec', lv: 'jūlijs' },
};
const MONTHS_GEN: Record<string, Triple> = {
  July: { ru: 'июля', pl: 'lipca', lv: 'jūlijs' },
};

function dateWords(value: string, locale: 'ru' | 'pl' | 'lv'): string | null {
  let m = value.match(/^(July) (\d{4})$/);
  if (m) return locale === 'lv' ? m[2] + '. gada ' + MONTHS[m[1]].lv : MONTHS[m[1]][locale] + ' ' + m[2];
  m = value.match(/^1 (July) (\d{4})$/);
  if (m) return locale === 'lv' ? m[2] + '. gada 1. ' + MONTHS_GEN[m[1]].lv : '1 ' + MONTHS_GEN[m[1]][locale] + ' ' + m[2];
  return null;
}

function labelWords(value: string, locale: Lang): string | null {
  if (locale === 'en') return null;
  const hit = LABELS[value];
  if (hit) return hit[locale as 'ru' | 'pl' | 'lv'];
  return dateWords(value, locale as 'ru' | 'pl' | 'lv');
}

const EXACT_TEXT_LABELS = new Set(['2007-2013 surveys; 2014 model', 'August 2015 model', '24 May 2010', 'October 2019', '2008 compilation']);

const LABEL_KEYS = Object.keys(LABELS).sort((a, b) => b.length - a.length);

function translateLabels(text: string, locale: Lang): string {
  if (locale === 'en') return text;
  // Text nodes keep HTML entities, so keys with "&" are matched in both forms.
  const whole = text.trim();
  const wholeWords = labelWords(whole, locale);
  if (wholeWords && EXACT_TEXT_LABELS.has(whole)) return text.replace(whole, wholeWords);
  for (const key of LABEL_KEYS) {
    const value = LABELS[key][locale as 'ru' | 'pl' | 'lv'];
    for (const form of new Set([key, key.replace(/&/g, '&amp;')])) {
      if (text.includes(form)) text = text.split(form).join(value.replace(/&/g, form.includes('&amp;') ? '&amp;' : '&'));
    }
  }
  // Vintage dates are shown after a localized label such as "Gads:".
  text = text.replace(/(?<=(?:Gads|Datējums|Винтаж|Датировка|Rocznik|Zakres dat|Datowanie):\s?)(?:1 )?July \d{4}(?![\d])/g, (v) => dateWords(v, locale as 'ru' | 'pl' | 'lv') ?? v);
  return text;
}

function translateJsonValue(inner: string, locale: Lang): string {
  if (locale === 'en') return inner;
  return labelWords(inner, locale) ?? inner;
}

const CREDIT_KEYS = Object.keys(CREDITS).sort((a, b) => b.length - a.length);

function translateCredits(text: string, locale: Lang): string {
  if (locale === 'en') return text;
  for (const key of CREDIT_KEYS) {
    if (text.includes(key)) text = text.split(key).join(CREDITS[key][locale as 'ru' | 'pl' | 'lv']);
  }
  return text;
}

const EXCLUDED_PATH = /\/migration\/(missing-migrants|remittances)(\/|$|-)|\/wildlife\/black-rhino\/?$/;

function cleanText(text: string, locale: Lang): string {
  let out = text.replace(SITE_ASSET, '');
  out = translateCredits(out, locale);
  out = translateLabels(out, locale);
  out = expandCodes(out, locale);
  return out;
}

function maskProtected(html: string): { masked: string; blocks: string[] } {
  const blocks: string[] = [];
  const keep = (s: string) => {
    blocks.push(s);
    return `\u0000${blocks.length - 1}\u0000`;
  };
  let out = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, keep);
  let search = 0;
  for (;;) {
    const open = /<section\b[^>]*size-scale-section[^>]*>/i.exec(out.slice(search));
    if (!open) break;
    const start = search + open.index;
    const tag = /<section\b|<\/section>/gi;
    tag.lastIndex = start + open[0].length;
    let depth = 1;
    let end = out.length;
    let t: RegExpExecArray | null;
    while ((t = tag.exec(out))) {
      depth += t[0].startsWith('</') ? -1 : 1;
      if (depth === 0) {
        end = t.index + t[0].length;
        break;
      }
    }
    const block = out.slice(start, end);
    const marker = keep(block);
    out = out.slice(0, start) + marker + out.slice(end);
    search = start + marker.length;
  }
  return { masked: out, blocks };
}

function transformHtml(html: string, locale: Lang): string {
  const { masked, blocks } = maskProtected(html);
  const out = masked.replace(/<[^>]+>|[^<]+/g, (chunk) => {
    if (chunk.startsWith('<')) {
      if (/\sdata-copy="/.test(chunk)) {
        return chunk.replace(/(\sdata-copy=")([^"]*)(")/, (_m, a: string, v: string, b: string) => {
          const decoded = v.replace(/&#34;/g, '"').replace(/&quot;/g, '"');
          const cleaned = decoded.replace(/"(pillBy|pillIgo)":"([^"]*)"/g, (_x, k: string, val: string) => `"${k}":"${expandCodes(val, locale)}"`);
          return a + cleaned.replace(/"/g, '&#34;') + b;
        });
      }
      return chunk;
    }
    return cleanText(chunk, locale);
  });
  const restore = (block: string): string =>
    block.replace(/\u0000(\d+)\u0000/g, (_m, i: string) => restore(blocks[Number(i)]));
  return out.replace(/\u0000(\d+)\u0000/g, (_m, i: string) => {
    const block = restore(blocks[Number(i)]);
    if (/^<script\b/i.test(block) && !/data-size-config/.test(block)) return cleanScriptStrings(block, locale);
    return block;
  });
}

/** Licence codes and English caption labels inside JSON strings of a page script. */
function cleanScriptStrings(block: string, locale: Lang): string {
  return block.replace(/"((?:[^"\\]|\\.)*)"/g, (whole, inner: string) => {
    let out = inner;
    if (/\bCC[ -]?(BY|0)\b/.test(out)) out = expandCodes(out, locale);
    out = translateJsonValue(out, locale);
    return out === inner ? whole : `"${out}"`;
  });
}

export function cleanPublicCopy(html: string, locale: Lang, pathname: string): string {
  if (EXCLUDED_PATH.test(pathname)) return html;
  return transformHtml(html, locale);
}

function localeFromPath(pathname: string): Lang {
  const first = pathname.split('/').filter(Boolean)[0];
  return first === 'ru' || first === 'pl' || first === 'lv' ? first : 'en';
}

/**
 * Cleans one built HTML page: the <main> body, plus page scripts placed after
 * </main> that feed frame captions. Header and footer are not touched.
 */
export function cleanBuiltPage(html: string, pathname: string): string {
  if (EXCLUDED_PATH.test(pathname)) return html;
  const locale = localeFromPath(pathname);
  const start = html.search(/<main\b[^>]*>/i);
  const end = html.lastIndexOf('</main>');
  if (start < 0 || end < 0) return html;
  const openEnd = html.indexOf('>', start) + 1;
  const head = html.slice(0, openEnd);
  const main = transformHtml(html.slice(openEnd, end), locale);
  let tail = html.slice(end);
  tail = tail.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (block) => {
    if (/data-size-config/.test(block)) return block;
    return cleanScriptStrings(block, locale);
  });
  return head + main + tail;
}
