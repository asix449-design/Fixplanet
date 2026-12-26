import type {
  CitiesDetailCopy,
  CitiesEncyclopediaSlug,
  CitiesGridSlug,
} from '../data/solutions-cities';
import type { SolutionCopy } from '../data/solutions';

const brtPdf =
  'https://itdp.org/wp-content/uploads/2024/03/ITDP_BRTSTANDARD_APR2024_SINGLE-compressed.pdf';
const walkPdf =
  'https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/12/improving-the-quality-of-walking-and-cycling-in-cities_2fd6b6ec/cdeb3fe8-en.pdf';
const roadPdf =
  'https://documents1.worldbank.org/curated/en/099031724120560318/pdf/P1766281e0163d01218640121bea8238a86.pdf';

export const grid: Record<CitiesGridSlug, SolutionCopy> = {
  'bus-rapid-transit': {
    problemTitle: 'Autobusi stāv tajos pašos sastrēgumos kā auto',
    fixTitle: 'Ātrais autobusu transports',
    problem: 'Autobusi stāv tajos pašos sastrēgumos kā auto',
    fix: 'Ātrais autobusu transports dod autobusiem savas joslas, iekāpšanu platformas līmenī un biežus reisus. Parasts maršruts tad kursē gandrīz kā metro līnija, bet izmaksā daudz mazāk nekā sliežu transports. Starptautiskais vērtēšanas standarts katram koridoram piešķir pamata, bronzas, sudraba vai zelta līmeni.',
    imageAlt:
      'Posta stacija ātrā autobusu transporta līnijā Dāresalāmā: platformas pie joslām, kas atstātas autobusiem',
    sourceLabel: 'Transporta un attīstības politikas institūts',
  },
  'walking-and-cycling-networks': {
    problemTitle: 'Pilsētas, kur gājējiem un riteņbraucējiem paliek tikai no auto atlikusī vieta',
    fixTitle: 'Gājēju un riteņbraucēju tīkli',
    problem: 'Pilsētas, kur gājējiem un riteņbraucējiem paliek tikai no auto atlikusī vieta',
    fix: 'Nepārtraukti, droši maršruti gājējiem un riteņbraucējiem, savienoti katrā krustojumā, lai īsiem braucieniem nevajadzētu auto. Starptautiskā transporta foruma ieteikumi iešanas un braukšanas ar velosipēdu kvalitāti un drošību liek augstāk par vienkāršu braucienu skaitu.',
    imageAlt:
      'Riteņbraucēji šķērso krustojumu pie Holmens Kanal Kopenhāgenā pa zilu velosipēdu pārbrauktuves marķējumu',
    sourceLabel: 'Ekonomiskās sadarbības un attīstības organizācija un Starptautiskais transporta forums',
  },
  'congestion-charging': {
    problemTitle: 'Bezmaksas iebraukšana pārpildītās ielās palēnina katru braucienu',
    fixTitle: 'Maksa par iebraukšanu sastrēgumu zonās',
    problem: 'Bezmaksas iebraukšana pārpildītās ielās palēnina katru braucienu',
    fix: 'Autovadītāji maksā par braukšanu pa noslogotākajām ielām visnoslogotākajās stundās. Rindas saīsinās, un iekasētā nauda nonāk sabiedriskajā transportā. Londona, Stokholma un Singapūra šādu maksu izmanto jau gadiem. Pasaules Bankas pārskats to uzskata gan par veidu, kā pārvaldīt cilvēku pārvietošanos, gan par ienākumu avotu.',
    imageAlt:
      'Stabiņu diagramma par sešu piesārņotāju procentu izmaiņu Stokholmā maksas izmēģinājuma laikā, trīs teritorijas, Pasaules Bankas 4.7. tabula',
    sourceLabel: 'Pasaules Banka',
  },
  'low-emission-zones': {
    problemTitle: 'Visvairāk piesārņojošie transportlīdzekļi brīvi iebrauc blīvākajās ielās',
    fixTitle: 'Zemas emisijas zonas',
    problem: 'Visvairāk piesārņojošie transportlīdzekļi brīvi iebrauc blīvākajās ielās',
    fix: 'Kartē iezīmētas pilsētas zonas, kurās visvairāk piesārņojošajiem transportlīdzekļiem iebraukt aizliegts vai par to jāmaksā. Tā samazinās slāpekļa dioksīda un sīko daļiņu daudzums tur, kur cilvēki dzīvo un staigā. Eiropas pilsētās jau darbojas vairāk nekā 320 šādu zonu, un pilsētas citur pasaulē ievieš tos pašus noteikumus, lai veicinātu tīrākus transportlīdzekļus, sabiedrisko transportu, iešanu kājām un braukšanu ar velosipēdu.',
    imageAlt:
      'Novērojumu staciju karte Eiropā: slāpekļa dioksīda gada vidējā koncentrācija 2022. un 2023. gadā',
    sourceLabel: 'Starptautiskā tīrā transporta padome',
  },
  'electric-buses': {
    problemTitle: 'Dīzeļautobusi visu dienu kursē pa noslogotākajiem maršrutiem',
    fixTitle: 'Elektroautobusi',
    problem: 'Dīzeļautobusi visu dienu kursē pa noslogotākajiem maršrutiem',
    fix: 'Bateriju autobusi pilsētas līnijās novērš izplūdes gāzes pie pieturām un noslogotās ielās, un pilsētas tos jau iepērk lielā skaitā. Starptautiskā enerģētikas aģentūra saskaitīja gandrīz 70 tūkstošus pasaulē pārdotu elektroautobusu 2025. gadā, par 12% vairāk nekā gadu iepriekš, bet ANO Vides programma palīdz valstīm un pilsētām plānot tīrākus autobusu parkus.',
    imageAlt:
      'Sakrātie stabiņi elektroautobusu pārdošanai pa reģioniem, tūkstošos autobusu, katram gadam no 2020. līdz 2025.',
    sourceLabel: 'Starptautiskā enerģētikas aģentūra, „Pasaules elektrotransportlīdzekļu pārskats 2026”',
  },
  'district-heating': {
    problemTitle: 'Ēkas, ko silda katls pēc katla',
    fixTitle: 'Centralizētā siltumapgāde',
    problem:
      'Atsevišķi katli katrā ēkā sadedzina kurināmo, bet spēkstacijas, atkritumu sadedzinātavas un rūpniecība joprojām atdod siltumu, ar ko varētu apsildīt tuvējās ielas.',
    fix: 'Izolētas caurules nes karstu ūdeni no centrālās stacijas uz daudzām ēkām. Starptautiskā enerģētikas aģentūra norāda, ka centralizētā siltumapgāde apkalpo vairāk nekā 600 miljonus cilvēku un pasaules tīkli stiepjas vairāk nekā viena miljona kilometru garumā.',
    imageAlt:
      'Amager Bakke atkritumu pārstrādes stacija Kopenhāgenā ar slēpošanas nogāzi uz jumta un tvaiku no skursteņa',
    sourceLabel: 'IEA, Renewables in District Energy',
  },
  'district-cooling': {
    problemTitle: 'Katrs tornis ar savu dzesēšanas iekārtu',
    fixTitle: 'Centralizētā aukstumapgāde',
    problem:
      'Karstos, blīvos rajonos katra ēka bieži uztur savu dzesēšanas iekārtu, kas aizņem jumtu un palielina elektroenerģijas maksimālo pieprasījumu.',
    fix: 'Centrālā stacija sagatavo atdzesētu ūdeni un pa caurulēm piegādā to daudzām ēkām. SP Group Marina Bay Singapūrā sauc par pasaules lielāko pazemes centralizētās aukstumapgādes tīklu: tas apkalpo 28 ēkas un kopš 2006. gada darbojas bez piegādes pārtraukumiem.',
    imageAlt:
      'KLCC centralizētās aukstumapgādes stacija Kualalumpurā naktī ar baltu ēku Petronas torņu priekšā',
    sourceLabel: 'SP Group, District Cooling and Heating',
  },
  'sponge-cities': {
    problemTitle: 'Noblīvētas ielas, kas lietu pārvērš plūdos',
    fixTitle: 'Sūkļa pilsētas',
    problem:
      'Kad jumti, ceļi un stāvlaukumi ir noblīvēti, lietus skrien caurulēs, appludina ielas un nes netīrumus uz upēm.',
    fix: 'Sūkļa pilsēta uzsūc lietu tur, kur tas nolijis: caurlaidīgi segumi, bioievalkas, lietus dārzi, mitrāji un parki, un pēc tam lēni atdod ūdeni. Pasaules Banka Ķīnas sūkļa pilsētu programmu apraksta kā šo pasākumu savienojumu ar parastajām notekām un izvirza mērķi, lai līdz 2030. gadam tā darbotos 80 procenti pilsētu teritoriju.',
    imageAlt:
      'Apstādīta ielas bioievalka un apmales paplašinājums ar izgriezumiem, kas uztver noteci pie novietotām automašīnām',
    sourceLabel: 'World Bank, The Gray, Green, Blue Continuum',
  },
  'street-cooling': {
    problemTitle: 'Karstas ielas ar maz ēnas un tumšām virsmām',
    fixTitle: 'Ielu dzesēšana',
    problem:
      'Tumši jumti, asfalts un koku trūkums uzkrāj dienas siltumu un uztur pilsētas gaisu siltāku nekā laukos, īpaši naktī.',
    fix: 'Ielu dzesēšana savieno koku vainagu, ēnas konstrukcijas, atstarojošus jumtus un segumus un vēsuma koridorus no parkiem un ūdens. Pasaules Veselības organizācija norāda, ka iekšzemes pilsētas var būt no 3 līdz 5 °C karstākas par apkārtējiem laukiem lielu betona platību un zaļumu trūkuma dēļ.',
    imageAlt:
      'Dzīvojamā iela, ko pilnībā noēno blīvs, savijies pieaugušu koku vainags',
    sourceLabel: 'World Health Organization, Urban health',
  },
};

export const detail: Record<CitiesEncyclopediaSlug, CitiesDetailCopy> = {
  'bus-rapid-transit': {
    title: 'Ātrais autobusu transports',
    hook: grid['bus-rapid-transit'].fix,
    imageAlt: grid['bus-rapid-transit'].imageAlt,
    caption:
      'Posta stacija ātrā autobusu transporta līnijā Dāresalāmā, Tanzānijā. Pa tās autobusu joslām drīkst braukt tikai ātrie autobusi un operatīvie transportlīdzekļi.',
    credit: 'Foto: Grahamcole, Wikimedia Commons',
    what: [
      'Ātrais autobusu transports ir lielas ietilpības autobusu sistēma, kas veidota, lai kursētu ātri un precīzi pēc grafika. Transporta un attīstības politikas institūta vērtēšanas standarts nosauc piecus pamatus: josla tikai autobusiem, autobusu ceļš pēc iespējas ielas vidū, maksa par braucienu pirms iekāpšanas, prioritāte autobusiem krustojumos un platformas autobusa grīdas līmenī. Lai koridoru vispār uzskatītu par ātro autobusu transportu, tajā jābūt vismaz 3 kilometriem atsevišķu joslu.',
    ],
    why: [
      'Ātrais autobusu transports dod pilsētai masveida ātro transportu ātrāk un lētāk nekā sliežu sistēmas. Kuritiba Brazīlijā atklāja savu sistēmu 1974. gadā, bet TransMilenio Bogotā sāka darbu 2000. gadā. Saskaņā ar standarta 2024. gada izdevumu desmit gados pēc tā pirmās publicēšanas 2012. gadā atklāti vairāk nekā 153 koridori 91 pilsētā 24 valstīs.',
    ],
    read: [
      'Standarts vērtē koridoru līdz 100 punktiem. Zelta līmenis nozīmē 85 punktus vai vairāk, sudraba no 70 līdz 84,9, bronzas no 55 līdz 69,9. „Pamata” līmenis atbilst tikai minimālajām prasībām. Galīgo vērtējumu piešķir sešus mēnešus pēc atklāšanas, kad atskaitīti punkti par problēmām ikdienas darbā, piemēram, pārpildītiem autobusiem, ilgu gaidīšanu pie luksoforiem un autobusiem, kas brauc cits aiz cita barā.',
    ],
    limits: [
      'Tikai uzkrāsotas joslas bez kārtīgām pieturām, uzraudzības un biežiem reisiem dod maz. Autobuss ar ātrā autobusu transporta nosaukumu bez šiem pamatiem joprojām stāv sastrēgumā.',
    ],
    sources: [
      {
        label: 'Transporta un attīstības politikas institūts: ātrā autobusu transporta vērtēšanas standarts',
        url: 'https://itdp.org/publication/the-brt-standard/',
      },
      {
        label:
          'Transporta un attīstības politikas institūts: ātrā autobusu transporta vērtēšanas standarts, 2024. gada izdevums',
        url: brtPdf,
      },
    ],
  },
  'walking-and-cycling-networks': {
    title: 'Gājēju un riteņbraucēju tīkli',
    hook: grid['walking-and-cycling-networks'].fix,
    imageAlt: grid['walking-and-cycling-networks'].imageAlt,
    caption:
      'Riteņbraucēji šķērso krustojumu pie Holmens Kanal Kopenhāgenā pa zilu velosipēdu pārbrauktuves marķējumu, kas turpina veloceliņu cauri krustojumam.',
    credit: 'Foto: Tony Webster, Wikimedia Commons',
    what: [
      'Gājēju un riteņbraucēju tīkls ir savienotu ietvju, pāreju un velomaršrutu kopums, pa kuru cilvēki var droši un ar saviem spēkiem nokļūt ikdienas galamērķos. Apaļā galda ziņojumā, ko 2023. gada decembrī publicēja Starptautiskais transporta forums, ar Ekonomiskās sadarbības un attīstības organizāciju saistīta starpvaldību transporta organizācija, pilsētas aicinātas uzlabot šo braucienu kvalitāti: samazināt satiksmes ātrumu, veidot drošas pārejas un labus savienojumus ar autobusiem, tramvajiem un vilcieniem.',
    ],
    why: [
      'Iešana un braukšana ar velosipēdu palīdz sasniegt četrus ziņojumā nosauktos mērķus: efektīvu pārvietošanos, tīrāku vidi, lielāku prieku ikdienā un taisnīgāku ieguvumu sadalījumu. Daudzās pilsētās cilvēki ar saviem spēkiem pārvietojas galvenokārt kājām, īpaši globālajos Dienvidos un valstīs, kur ir maz automašīnu. Ziņojums arī brīdina, ka gadu desmitiem ilgā uz auto vērstā plānošana ir izstūmusi gājējus un riteņbraucējus ielas malā.',
    ],
    read: [
      'Ziņojums vērtē progresu pēc kvalitātes, ko liek augstāk par daudzumu. Tas jautā, vai tie, kas jau iet kājām un brauc ar velosipēdu, var to darīt cienīgi, droši un ērti, un vai viņi jūtas pasargāti no bīstamas satiksmes un uzmākšanās. Gājējiem un riteņbraucējiem ir dažādas vajadzības, tāpēc labs tīkls plāno katrai grupai atsevišķi.',
    ],
    limits: [
      'Ar infrastruktūru vien nepietiek, ja ielas šķiet nedrošas vai ir atrautas no bieža sabiedriskā transporta. Tīkliem vajag nepārtrauktību, zemāku satiksmes ātrumu un īstas pārejas.',
    ],
    sources: [
      {
        label:
          'Ekonomiskās sadarbības un attīstības organizācija un Starptautiskais transporta forums: „Gājēju un velosipēdu satiksmes kvalitātes uzlabošana pilsētās”, apaļā galda ziņojumu sērija, Nr. 193',
        url: 'https://www.oecd.org/en/publications/improving-the-quality-of-walking-and-cycling-in-cities_cdeb3fe8-en.html',
      },
      {
        label:
          'Ekonomiskās sadarbības un attīstības organizācija un Starptautiskais transporta forums: „Gājēju un velosipēdu satiksmes kvalitātes uzlabošana pilsētās”, kopsavilkums un secinājumi',
        url: walkPdf,
      },
    ],
  },
  'congestion-charging': {
    title: 'Maksa par iebraukšanu sastrēgumu zonās',
    hook: grid['congestion-charging'].fix,
    imageAlt: grid['congestion-charging'].imageAlt,
    caption:
      'Emisiju procentuālā izmaiņa Stokholmā maksas izmēģinājuma laikā, pēc 4.7. tabulas. Skaitļi zem nulles nozīmē samazinājumu. Katrā grupā stabiņi iet no tumšā uz gaišo: pilsētas centrs, Stokholmas pašvaldība un 35 kvadrātkilometru teritorija. 1. grupa ir slāpekļa oksīdi (−8,5, −2,7, −1,3), 2. oglekļa monoksīds (−14, −5,1, −2,9), 3. daļiņas līdz 10 mikrometriem (−13, −3,4, −1,5), 4. gaistošie organiskie savienojumi (−14, −5,2, −2,9), 5. benzols (−14, −5,3, −3,0), 6. oglekļa dioksīds (−13, −5,4, −2,7). Ziņojumā pie tabulas avots ir Hugošons un Šēbergs, 2006. gads.',
    credit:
      'Grafiks pārzīmēts no Pasaules Bankas ziņojuma „Ceļu maksas pilsētās un starp pilsētām: mobilitātes pārvaldība un infrastruktūras finansēšana mainīgos apstākļos” (2023. gada augusts) 4.7. tabulas. Šī ir oriģināla Pasaules Bankas darba adaptācija. Adaptācijā paustie viedokļi pieder tikai tās autoram, un Pasaules Banka tos neatbalsta. Šo tulkojumu nav veidojusi Pasaules Banka, un tas nav oficiāls Pasaules Bankas tulkojums. Pasaules Banka neatbild par šā tulkojuma saturu vai kļūdām.',
    legend: ['Pilsētas centrs', 'Stokholmas pašvaldība', '35 kvadrātkilometru teritorija'],
    categories: [
      'Slāpekļa oksīdi',
      'Oglekļa monoksīds',
      'Daļiņas līdz 10 mikrometriem',
      'Gaistošie organiskie savienojumi',
      'Benzols',
      'Oglekļa dioksīds',
    ],
    what: [
      'Maksa par iebraukšanu sastrēgumu zonā ir maksājums par iebraukšanu ar auto pārpildītā zonā vai par gredzena šķērsošanu ap to noteiktās stundās. Kameras nolasa numura zīmes, tāpēc autovadītājiem nav jāapstājas, lai samaksātu. Londona ieviesa maksu 2003. gada 17. februārī: 5 mārciņas dienā darbdienās. Stokholma no 2006. gada janvāra līdz jūlijam izmēģināja maksu, kas atkarīga no diennakts laika, un 2007. gada augustā padarīja to pastāvīgu.',
    ],
    why: [
      'Pasaules Bankas ceļu maksu pārskatā teikts, ka Londonā pirmajā gadā automašīnu skaits ielās samazinājās aptuveni par trešdaļu, bet sastrēgumu radītā kavēšanās par 30%. Stokholmas izmēģinājuma laikā satiksme uz pilsētas centru un no tā samazinājās par 20%, bet sabiedriskā transporta izmantošana pieauga par 7%; nākamajā referendumā maksu atbalstīja 53% balsotāju. Singapūras iebraukšanas atļauju sistēma, kas ieviesta 1975. gadā, samazināja satiksmi maksas zonā par 45%.',
    ],
    read: [
      'Rezultāts atkarīgs no tā, kam tiek tērēta nauda un kāda izvēle ir autovadītājiem. Londonas 2007./2008. finanšu gadā no 137 miljoniem mārciņu tīro ieņēmumu no šīs maksas 112 miljoni tika novirzīti autobusu satiksmes uzlabošanai. Sākotnējie panākumi var mazināties: vidējais ātrums Londonas centrā pēc maksas ieviešanas pieauga no 14,6 līdz 17,6 km/h, bet līdz 2006. gadam atkal nokritās līdz aptuveni 15 km/h. Pēc pārskata aplēsēm bez maksas tas būtu ap 11 km/h.',
    ],
    limits: [
      'Vajag skaidrus atbrīvojumus, strādājošu kontroli un redzamus ieguldījumus sabiedriskajā transportā. Maksa bez alternatīvām tikai pārceļ problēmu uz zonas robežu.',
    ],
    sources: [
      {
        label:
          'Pasaules Banka: „Ceļu maksas pilsētās un starp pilsētām: mobilitātes pārvaldība un infrastruktūras finansēšana mainīgos apstākļos”, 2023. gada augusts',
        url: roadPdf,
      },
      {
        label:
          'Pasaules Banka, katalogs „Dokumenti un ziņojumi”: ziņojuma „Ceļu maksas pilsētās un starp pilsētām” lapa',
        url: 'https://documents.worldbank.org/en/publication/documents-reports/documentdetail/099031724120560318',
      },
    ],
  },
  'low-emission-zones': {
    title: 'Zemas emisijas zonas',
    hook: grid['low-emission-zones'].fix,
    imageAlt: grid['low-emission-zones'].imageAlt,
    caption:
      'Slāpekļa dioksīda gada vidējā koncentrācija stacijās, kas iekļautas ziņojumā. Tie ir 4. kartes dati pārskatā „Gaisa kvalitātes stāvoklis Eiropā 2024”. Panelī ar atzīmi 2022 ir 3 597 stacijas: 833 ar koncentrāciju līdz 10 mikrogramiem uz kubikmetru, 2 659 virs 10 un līdz 40 ieskaitot, 105 virs 40. Panelī ar atzīmi 2023 ir 3 477 stacijas: 952, 2 440 un 85 tajās pašās klasēs. Rāmis ir no 25 grādiem rietumu garuma līdz 45 grādiem austrumu garuma un no 34 līdz 72 grādiem ziemeļu platuma, tāpēc stacijas ārpus šā rāmja nav uzzīmētas. Krasta līnija ir no Natural Earth.',
    credit:
      'Karte pārzīmēta no Eiropas Vides aģentūras gaisa kvalitātes ziņošanas gada statistikas: mērījumiem, kas ir pamatā 4. kartei pārskatā „Gaisa kvalitātes stāvoklis Eiropā 2024”. Krasta līnija: Natural Earth, publiskais domēns.',
    legend: [
      'Ne vairāk kā 10 mikrogrami uz kubikmetru',
      'Virs 10 un līdz 40 ieskaitot',
      'Virs 40',
    ],
    what: [
      'Zemas emisijas zonā ir ierobežojumi visvairāk piesārņojošajiem transportlīdzekļiem. Parasti transportlīdzekļiem ar lielākām emisijām iebraukt nedrīkst, bet dažās zonās tie par iebraukšanu maksā vairāk. Eiropā iebraukšana ir atkarīga no tā, kuram Euro izmešu standartam transportlīdzeklis atbilst. Lielākā daļa zonu attiecas uz pilsētas un tālsatiksmes autobusiem un smagajām kravas automašīnām, dažas arī uz furgoniem, vieglajiem auto un motocikliem, un lielākā daļa darbojas visu diennakti katru gada dienu.',
    ],
    why: [
      'Pēc Eiropas Vides aģentūras datiem galvenais slāpekļa dioksīda avots ir autotransports, kas to izdala tuvu zemei blīvi apdzīvotās vietās, un 96% Eiropas Savienības pilsētu iedzīvotāju ir pakļauti sīko daļiņu līdz 2,5 mikrometriem koncentrācijai virs Pasaules Veselības organizācijas ieteikumiem. Starptautiskā tīrā transporta padome Eiropas pilsētās saskaita vairāk nekā 320 zemas emisijas zonu un min pētījumus, pēc kuriem šādas zonas samazinājušas autosatiksmes slāpekļa dioksīda izmešus līdz pat 46%.',
    ],
    read: [
      'Zona darbojas tik labi, cik labi ir tās noteikumi un pārbaudes. Pilsētām vajag datus par to, kādi transportlīdzekļi patiešām brauc pa to ielām, un kameras, kas nolasa numura zīmes, lai uzraudzītu iebraukšanas noteikumus. Starptautiskā tīrā transporta padome arī uzsver, ka labs sabiedriskais transports, iešana kājām un braukšana ar velosipēdu palīdz cilvēkiem atteikties no piesārņojošiem transportlīdzekļiem. Arvien vairāk pilsētu stingrina noteikumus līdz nulles emisijas zonām, kurās drīkst iebraukt tikai bateriju elektromobiļi vai ūdeņraža degvielas šūnu transportlīdzekļi.',
    ],
    limits: [
      'Vajag datus par transportlīdzekļiem, taisnīgus atbrīvojumus un kameras vai pārbaudes. Zona, kas pastāv tikai uz papīra bez kontroles, maz dod gaisam ceļa malā.',
    ],
    sources: [
      {
        label:
          'Starptautiskā tīrā transporta padome: „Zemas emisijas zonas kā katalizators sabiedriskā transporta infrastruktūras uzlabošanai pilsētās”, emuārs, 2024. gada 10. jūlijs',
        url: 'https://theicct.org/lez-a-catalyst-for-improving-transit-infrastructure-in-cities-jul24/',
      },
      {
        label: 'Eiropas Vides aģentūra: „Gaisa kvalitātes stāvoklis Eiropā 2024”',
        url: 'https://www.eea.europa.eu/en/analysis/publications/europes-air-quality-status-2024',
      },
    ],
    findZone: {
      label: 'Atrast zonu',
      url: 'https://urbanaccessregulations.eu/low-emission-zones-main',
    },
  },
  'electric-buses': {
    title: 'Elektroautobusi',
    hook: grid['electric-buses'].fix,
    imageAlt: grid['electric-buses'].imageAlt,
    caption:
      'Elektroautobusu pārdošana pa reģioniem, 2020.-2025. gads. Ķīna joprojām pārdod visvairāk, bet tās daļa stabiņā sarūk, jo citi reģioni aug ātrāk. Segmenti no apakšas ir Ķīna, Eiropa, Amerikas Savienotās Valstis, Indija, Latīņamerika un pārējā pasaule. 2025. gadā tie ir 40,1, 12,5, 1,8, 4,3, 3,1 un 6,1 tūkstotis autobusu (kopā 67,9 tūkstoši). Ķīnas daļa stabiņā ir 86,3 procenti 2020. gadā un 59,1 procents 2025. gadā. Vertikālā skala ir tūkstoši autobusu.',
    credit:
      'Grafiks pārzīmēts no Starptautiskās enerģētikas aģentūras (2026) datiem „Elektroautobusu pārdošana pa reģioniem, 2020-2025”. Krāsu atslēga šajā lapā ir tā grafika adaptācija.',
    legend: [
      'Ķīna',
      'Eiropa',
      'Amerikas Savienotās Valstis',
      'Indija',
      'Latīņamerika',
      'Pārējā pasaule',
    ],
    what: [
      'Elektroautobusi brauc ar baterijām, ko uzlādē no elektrotīkla, galvenokārt autobusu parkos. Saskaņā ar Starptautiskās enerģētikas aģentūras ziņojumu „Pasaules elektrotransportlīdzekļu pārskats 2026” 2025. gadā 98% pasaulē pārdoto elektroautobusu bija bateriju modeļi. Bateriju modeļu vidējais nobraukums ar vienu uzlādi sasniedzis 360 km, un ar to pietiek pilsētas autobusiem, kas dienā parasti nobrauc 150-300 km.',
    ],
    why: [
      'Pilsētas autobusi visu dienu kursē pa tiem pašiem noslogotajiem maršrutiem, tāpēc dīzeļmotoru nomaiņa novērš izplūdes gāzes tieši tur, kur daudz cilvēku gaida un staigā. 2025. gadā pārdošana sasniedza gandrīz 70 tūkstošus, par 12% vairāk nekā 2024. gadā. Ķīnai no tiem bija aptuveni 60%, salīdzinot ar gandrīz 100% 2018. gadā, un gandrīz visi tur pārdotie jaunie pilsētas autobusi ir elektriski. Eiropā pārdoti vairāk nekā 12 tūkstoši elektroautobusu, bet Eiropas Savienībā bateriju modeļi veidoja vairāk nekā 55% jauno pilsētas autobusu pārdošanas. Santjago Čīlē tagad ir lielākais elektroautobusu parks starp pilsētām ārpus Ķīnas.',
    ],
    read: [
      'Pārdošanas skaitļi rāda, cik jaunu autobusu nopirkts gadā, ieskaitot pilsētas un starppilsētu autobusus ar 10 vai vairāk sēdvietām, tāpēc tie atšķiras no jau kursējošo elektroautobusu skaita. Starppilsētu autobusus elektrificēt ir grūtāk: Ķīnā nulles emisijas modeļi 2025. gadā veidoja tikai aptuveni 10% to pārdošanas. ANO Vides programma atbalsta 16 valstis un pilsētas Āfrikā, Āzijā, Latīņamerikā un Karību reģionā, kas gatavojas zemu emisiju sabiedriskajam transportam, tostarp elektroautobusiem.',
    ],
    limits: [
      'Vajag uzlādi autobusu parkos, uzticamus ikdienas grafikus un finansētu parka atjaunošanas plānu. Daži izmēģinājuma autobusi bez parku uzlādes stratēģijas iestrēgst, kad pilsēta mēģina paplašināt programmu.',
    ],
    sources: [
      {
        label:
          'Starptautiskā enerģētikas aģentūra: „Pasaules elektrotransportlīdzekļu pārskats 2026”, sadaļa „Tendences citos elektrotransporta veidos”',
        url: 'https://www.iea.org/reports/global-ev-outlook-2026/trends-in-other-ev-modes',
      },
      {
        label: 'ANO Vides programma: „Elektroautobusi”',
        url: 'https://www.unep.org/topics/transport/electric-mobility/electric-buses',
      },
      {
        label: 'Starptautiskā enerģētikas aģentūra: „Pasaules elektrotransportlīdzekļu pārskats 2026”',
        url: 'https://www.iea.org/reports/global-ev-outlook-2026',
      },
    ],
  },
  'cool-and-green-roofs': {
    title: 'Gaišie un zaļie jumti',
    hook: 'Jumtu var pārklāt ar gaišu pārklājumu, kas atstaro sauli, vai apstādīt ar augiem. Ņujorkā 2011. gada vasarā karstākajās stundās balts jumts bija vidēji par aptuveni 24 °C vēsāks nekā melns, bet Toronto pēc pilsētas noteikumiem no 2010. līdz 2025. gadam uzbūvēti vairāk nekā 1200 zaļo jumtu.',
    imageAlt: 'Apstādīts Toronto rātsnama podija jumts ar augstām stiebrzālēm, violetām ehinācijām un baltu celiņu blakus augstam betona tornim',
    caption: 'Apstādītais Toronto rātsnama podija jumts 2010. gada jūlijā. To pabeidza 2009. gadā ēkas pārbūves laikā, un tolaik tas bija lielākais visiem pieejamais zaļais jumts pilsētā.',
    credit: 'Foto: GreenRoofGardener, Wikimedia Commons, samazinājis Fix Planet',
    licenseLabel: 'Creative Commons „Autorības norāde, kopīgošana ar tādiem pašiem noteikumiem, 3.0 vispārīgā (valsts tiesībām nepielāgotā) versija”',
    what: [
      'Lielākā daļa pilsētu jumtu ir tumši. Darva, bitums un tumšas šindeļu plāksnes uzsūc saules gaismu, tāpēc vasaras pēcpusdienā pats jumts kļūst par vienu no karstākajām virsmām pilsētā. To var mainīt divos veidos. Gaišais jeb vēsais jumts atstaro vairāk saules atpakaļ debesīs ar baltu vai gaišu pārklājumu, atstarojošu membrānu, gaišiem dakstiņiem vai īpašām šindeļu plāksnēm. Zaļais jumts ir hidroizolācijas slānis, drenāžas slānis, augsne un augi uz ēkas, tāpēc jumts pats sevi noēno un atdziest, kad augi iztvaiko ūdeni.',
      'Gaišie jumti ir lēti un ātri: plakanu jumtu var pārklāt ar rulli vienā dienā. Zaļie jumti ir dārgāki un smagāki, bet tie aiztur lietu, dod mājvietu kukaiņiem un putniem un pasargā hidroizolāciju zem tiem no saules un sala. Vieglajiem zaļajiem jumtiem ir tikai daži centimetri augsnes un izturīgi zemi augi. Dziļākie var noturēt zālāju, krūmus un pat nelielus kokus, bet tiem vajag stiprāku konstrukciju un pastāvīgu kopšanu.',
    ],
    why: [
      'Ņujorka rāda, ko spēj pārklājums. 2011. gada 22. jūlijā, rekordlielā elektrības patēriņa dienā karstuma viļņa laikā, daži tumšie jumti pilsētā sakarsa līdz aptuveni 77 °C. Uz izmēģinājuma jumta lēts balts pārklājums, ko popularizē pilsēta, bija par aptuveni 23 °C vēsāks nekā parasts melns jumts, un visu vasaru tas samazināja jumta augstāko temperatūru vidēji par aptuveni 24 °C. To parādīja Kolumbijas Universitātes un Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Godarda Kosmosa pētījumu institūta zinātnieku pētījums. Pilsētas programma „Vēsie jumti” Ņujorkā, kas sākta 2009. gada septembrī, līdz 2019. gada aprīlim bija pārklājusi vairāk nekā 10 miljonus kvadrātpēdu jumtu, aptuveni 930 000 kvadrātmetru. Bezpeļņas organizācijām, pieejamiem mājokļiem un sabiedriskām ēkām tā ir bez maksas, un darbu veic vietējie darba meklētāji, kurus tam apmāca.',
      'Ahmadabāda Indijas rietumos sagatavoja savu pirmo rīcības plānu karstuma gadījumiem 2013. gadā pēc tam, kad 2010. gada karstuma vilnis prasīja 1344 papildu nāves gadījumus. 2017. un 2018. gadā pilsēta ar baltu kaļķu krāsu nokrāsoja 3000 trūcīgu ģimeņu māju jumtus, pa 500 katrā no sešām zonām, gandrīz 2% šādu mājsaimniecību pilsētā. Kaļķu krāsa maksāja aptuveni pusi rūpijas par kvadrātpēdu, aptuveni 5,4 rūpijas par kvadrātmetru. Plānā teikts, ka gaišie jumti var padarīt mājas vēsākas par lielumu no 2 līdz 5 °C atkarībā no apstākļiem. Neliels Gāndhinagaras Indijas Sabiedrības veselības institūta pētījums 2017. gada oktobrī izmērīja 16 mājas un atrada mazāku ieguvumu: zem skārda jumta ar atstarojošu baltu krāsu gaiss mājā bija vidēji par 1 °C vēsāks nekā zem kaila skārda.',
      'Zaļie jumti jumta virsmu atdzesē vēl vairāk. Čikāga sāka apstādīt sava rātsnama jumtu 2000. gada aprīlī: 20 000 augu no 156 veidiem un šķirnēm aptuveni 1860 kvadrātmetru platībā. Karstā augusta pēcpusdienā apstādītais jumts bija no 33 līdz 48 °C silts, bet kaimiņos esošās apgabala ēkas tumšais darvas jumts sakarsa līdz 76 °C, un gaiss tieši virs zaļā jumta bija par aptuveni 4 °C vēsāks. Tādus datus sniedz Amerikas Savienoto Valstu Vides aizsardzības aģentūra.',
      'Dažas pilsētas tagad prasa apstādītus jumtus. Toronto noteikumi par zaļajiem jumtiem prasīja jaunām dzīvojamām, biroju un sabiedriskām ēkām apstādīt no 20 līdz 60% pieejamās jumta platības, jo lielāku daļu, jo lielāka ēka, un pēc pilsētas datiem tādējādi no 2010. līdz 2025. gadam tapuši vairāk nekā 1200 zaļo jumtu. 2025. gadā Ontārio province šo prasību atcēla. Ar Izpildpadomes rīkojumu 1374/2025, kas apstiprināts 2025. gada 23. oktobrī, tā noteica 2025. gada 3. novembri par dienu, kad stājas spēkā 2006. gada Toronto pilsētas likuma 108. panta atcelšana, tas ir, panta, kas ļāva pilsētai prasīt zaļos jumtus. Pilsēta norāda, ka noteikumi par jumtiem tādēļ vairs nav spēkā. Kopš 2010. gada Kopenhāgena iekļauj zaļos jumtus lielākajā daļā jauno vietējo plānojumu jumtiem, kuru slīpums ir 30 grādi vai mazāks. Pēc pilsētas vadlīnijām šādam jumtam jāveic vismaz divi no vairākiem uzdevumiem, piemēram, jāuzsūc no 50 līdz 80% uz to nolijušā lietus, un līdz šim apstiprinātie plānojumi kopā paredz aptuveni 200 000 kvadrātmetru zaļo jumtu.',
      'Runa ir ne tikai par ērtībām, bet arī par veselību. Modelēšanas pētījums Lielbritānijā, uz ko atsaucas amerikāņu aģentūra, parādīja, ka gaiši jumti visā pilsētā varētu novērst 18% ar pilsētas siltuma salas efektu saistīto nāves gadījumu karstuma dēļ.',
    ],
    read: [
      'Skaitļi par jumtiem mēra trīs dažādas lietas, un tās viegli sajaukt. Visvairāk mainās jumta virsmas temperatūra: par lielumu no 23 līdz 24 °C Ņujorkā un par lielumu no 28 līdz 43 °C Čikāgā. Temperatūra telpās mainās daudz mazāk: par lielumu no 1,2 līdz 3,3 °C mājās bez gaisa kondicionētājiem pēc aģentūras pārskata un par 1 °C izmērītajās Ahmadabādas mājās. Vismazāk mainās gaiss ielā lejā. Aģentūra min modeli Ņujorkai, pēc kura, ja visi piemērotie jumti kļūtu zaļi, gaisa temperatūra pilsētā vidēji pazeminātos tikai par aptuveni 0,2 °C.',
      'Tātad gaišs vai zaļš jumts galvenokārt pasargā cilvēkus zem tā un samazina elektrības patēriņu kondicionēšanai: pēc aģentūras datiem atstarojošs jumts var samazināt dzesēšanas maksimālo pieprasījumu mājās ar kondicionētājiem par lielumu no 11 līdz 27%. Lai mainītu visas pilsētas gaisu, jumtiem būtu jāmainās ļoti lielā mērogā kopā ar kokiem un gaišākām ielām.',
    ],
    limits: [
      'Balts jumts darbojas tikai tik ilgi, kamēr paliek balts. Netīrumi un laikapstākļi to padara blāvāku, un Ņujorkas pētījums atklāja, ka profesionāli ieklātas membrānas vairāku gadu laikā labāk saglabāja atstarošanas spēju nekā lētākā krāsa. Aģentūra norāda arī uz nelielām papildu apkures izmaksām aukstā klimatā, jo atstarojošs jumts ziemā saņem mazāk saules. Pēc tās vārdiem vasaras ietaupījums tās parasti atsver.',
      'Zaļajam jumtam vajag ēku, kas iztur mitru augsni, pārbaudītu hidroizolāciju, kā arī laistīšanu un ravēšanu, īpaši pirmajos gados. Vieglu lietu tas aiztur gandrīz pilnībā, bet ilgu lietusgāzi daudz sliktāk, tāpēc vislabāk tas darbojas kopā ar citiem lietusūdens apsaimniekošanas veidiem. Kopenhāgena pieļauj izņēmumus, ja zaļais jumts ir tehniski neiespējams vai pārāk sadārdzina būvi, un 2010. gadā pilsēta lēsa, ka zaļais jumts izmaksā vismaz par 600 Dānijas kronām uz kvadrātmetru vairāk nekā parasts. Neviens no šiem jumtiem neaizstāj ēnu ielas līmenī, kur karstumu jūt lielākā daļa cilvēku.',
    ],
    sources: [
      {
        label: 'Amerikas Savienoto Valstu Nacionālās aeronautikas un kosmosa pārvaldes Godarda Kosmosa pētījumu institūts: „Gaišais melnā vietā”, Ņujorkas jumti kļūst vēsāki (2012. gada 7. marts, angļu valodā)',
        url: 'https://www.giss.nasa.gov/research/news/20120307/',
      },
      {
        label: 'Ņujorkas pilsēta, Mazā biznesa pakalpojumu departaments: pilsēta paziņo par vairāk nekā 10 miljoniem kvadrātpēdu energotaupīgu jumtu (2019. gada 22. aprīlis, angļu valodā)',
        url: 'https://www.nyc.gov/site/sbs/about/pr20190422_NYCCoolRoofs.page',
      },
      {
        label: 'Ahmadabādas pašvaldības korporācija: rīcības plāns karstuma gadījumiem, 2019. gada atjauninājums, vienkāršotā versija (angļu valodā)',
        url: 'https://www.nrdc.org/sites/default/files/ahmedabad-heat-action-plan-2019.pdf',
      },
      {
        label: 'Dabas resursu aizsardzības padome: „Saglabāt vēsumu”, pilsētu gaišo jumtu programmu modeļi (2018. gada 10. maijs, angļu valodā)',
        url: 'https://www.nrdc.org/bio/anjali-jaiswal/keeping-it-cool-models-city-cool-roof-programs',
      },
      {
        label: 'Vellingiri un līdzautori, Gāndhinagaras Indijas Sabiedrības veselības institūts: gaišo jumtu novērtējums un to ietekme uz temperatūru mājās Ahmadabādas graustos (Centrālais publikāciju arhīvs, angļu valodā)',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7227734/',
      },
      {
        label: 'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: „Kā mazināt pilsētu siltuma salas”, stratēģiju krājums, nodaļa par zaļajiem jumtiem (angļu valodā)',
        url: 'https://www.epa.gov/sites/default/files/2014-06/documents/greenroofscompendium.pdf',
      },
      {
        label: 'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: pilsētu siltuma salu izmēģinājuma projekts, Čikāgas profils (arhīvs, angļu valodā)',
        url: 'https://www.epa.gov/sites/default/files/2014-08/documents/chicago.pdf',
      },
      {
        label: 'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: gaišie jumti pret siltuma salām (angļu valodā)',
        url: 'https://www.epa.gov/heatislands/using-cool-roofs-reduce-heat-islands',
      },
      {
        label: 'Toronto pilsēta: noteikumi par zaļajiem jumtiem (angļu valodā)',
        url: 'https://www.toronto.ca/city-government/planning-development/official-plan-guidelines/green-roofs/green-roof-bylaw/',
      },
      {
        label: 'Ontārio valdība: Izpildpadomes rīkojums 1374/2025 (angļu valodā)',
        url: 'https://www.ontario.ca/orders-in-council/oc-13742025',
      },
      {
        label: 'Ontārio valdība: pielikums Izpildpadomes rīkojumam 1374/2025 (angļu valodā)',
        url: 'https://www.ontario.ca/page/schedule-order-council-13742025',
      },
      {
        label: 'Toronto pilsēta: zaļais jumts uz jaunas vai esošas ēkas (angļu valodā)',
        url: 'https://www.toronto.ca/services-payments/building-construction/building-permit/before-you-apply-for-a-building-permit/building-permit-application-guides/guides-for-structures/green-roof-on-a-new-or-existing-building/',
      },
      {
        label: 'Toronto pilsēta: kā mainījušies Ontārio plānošanas noteikumi (angļu valodā)',
        url: 'https://www.toronto.ca/wp-content/uploads/2026/07/96d1-how-ontarios-planning-rules-have-changed.pdf',
      },
      {
        label: 'Kopenhāgenas pašvaldība: vadlīnijas zaļajiem jumtiem, lieta 2010-5899 (dāņu valodā)',
        url: 'https://www.kk.dk/sites/default/files/agenda/24e52d13ccd7ce89a01ce15cf07ff6d2840fdc4e/13-bilag-1.PDF',
      },
      {
        label: 'Partnerība „Zaļā valsts”: Kopenhāgenas zaļie jumti (angļu valodā)',
        url: 'https://stateofgreen.com/en/news/green-roofing-copenhagen/',
      },
    ],
  },
  'cool-and-permeable-pavements': {
    title: 'Vēsie un ūdenscaurlaidīgie segumi',
    hook: 'Ielas un stāvvietas var izbūvēt tā, lai saulē tās paliktu vēsākas vai laistu lietu zemē. Fīniksā atstarojošs pārklājums padarīja dzīvojamo rajonu ielas pusdienlaikā vidēji par 6,7 °C vēsākas, bet poraina stāvvieta Ņūhempšīrā samazināja lietusgāžu maksimālo noteci par 90%.',
    imageAlt: 'Čikāgas šķērsiela, no jauna noklāta ar ūdenscaurlaidīgiem betona bruģakmeņiem, starp garāžām un atkritumu konteineriem',
    caption: 'Čikāgas šķērsiela, no jauna noklāta ar ūdenscaurlaidīgu bruģi, Amerikas Savienoto Valstu Vides aizsardzības aģentūras fotogrāfijā no 2008. gada decembra. Lietus iesūcas šuvēs un akmens pamatnē zem tām, nevis kanalizācijā.',
    credit: 'Foto: Amerikas Savienoto Valstu Vides aizsardzības aģentūra, Wikimedia Commons',
    licenseLabel: 'publiskais domēns (Amerikas Savienoto Valstu federālās valdības darbs)',
    what: [
      'Šajā lapā ir divi dažādi risinājumi, jo abi maina zemi zem mūsu kājām. Vēss segums sakarst mazāk nekā parasts tumšs asfalts, visbiežāk tāpēc, ka tas ir gaišāks un atstaro vairāk saules, dažreiz tāpēc, ka tas notur ūdeni, kas iztvaiko. Ūdenscaurlaidīgs segums laiž lietu cauri. Porains asfalts, porains betons un betona bruģis ar grants šuvēm guļ uz bieza šķembu pamata, kas glabā ūdeni, līdz tas iesūcas gruntī vai lēnām aizplūst.',
      'Klātas virsmas aizņem lielu daļu jebkuras pilsētas. Fīniksā ceļi, ietves un stāvvietas veido aptuveni 40% pilsētas zemes. Tumšs segums uzkrāj dienas siltumu un atdod to vakarā un naktī, bet noslēgta zeme novada katru lietusgāzi kanalizācijā, kas var pārplūst un aiznest netīrumus, eļļu un metālus upēs.',
    ],
    why: [
      '2020. gadā Fīniksa Arizonas tuksnesī uzklāja gaišu atstarojošu pārklājumu 36 jūdzēm dzīvojamo rajonu ielu, aptuveni 58 kilometriem, un vienai publiskai stāvvietai. Arizonas Štata universitātes pētnieki ļoti karstās 2020. gada augusta un septembra dienās izmērīja trīs apstrādātus rajonus. Ielas ar pārklājumu pusdienlaikā bija vidēji par 6,7 °C vēsākas nekā parasts asfalts, pēcpusdienā par 5,8 °C, bet vietām pat par 8,9 °C. Gaiss divus metrus virs ielas mainījās daudz mazāk: tūlīt pēc saulrieta tas bija vidēji par 0,3 °C vēsāks.',
      'Tas pats pētījums atklāja arī ēnas pusi. Dienas vidū cilvēks, kas gāja pa ielu ar pārklājumu, saņēma vairāk siltuma, jo gaišā virsma atstaroja sauli atpakaļ uz augšu, tieši uz viņu. Vidējā starojuma temperatūra, mērs siltumam, ko ķermenis saņem no saules un apkārtējām virsmām, pusdienlaikā un pēcpusdienā bija par aptuveni 3,1 °C augstāka. Saullēktā un saulrietā starpība izzuda.',
      'Ūdenscaurlaidīgi segumi darbojas arī aukstā klimatā. Ņūhempšīras Universitāte no 2004. līdz 2008. gadam novēroja poraina asfalta stāvvietu netālu no štata piekrastes, kur sals parasti ilgst apmēram sešus mēnešus gadā. Salīdzinājumā ar parastu segumu maksimālā ūdens notece no stāvvietas samazinājās par 90%. Sals iespiedās gruntī 71 centimetra dziļumā, bet nepasliktināja drenāžu un neizcēla segumu. Pēc Amerikas Savienoto Valstu Vides aizsardzības aģentūras datiem stāvvietai turklāt vajadzēja par 75% mazāk pretapledojuma materiālu nekā citām stāvvietām, jo ūdens aizplūst, pirms paspēj sasalt.',
      'Čikāgā ir aptuveni 1900 jūdžu publisku šķērsielu, aptuveni 3060 kilometru, un daudzas no tām nav pieslēgtas lietus kanalizācijai un pēc stipra lietus applūst. Kopš 2007. gada pilsētas transporta departaments vairāk nekā 400 no tām pārbūvējis par zaļajām šķērsielām: ar ūdenscaurlaidīgu segumu, pazemes tvertnēm lietusūdenim, gaišu betonu, kas atstaro sauli, un otrreizējiem materiāliem. Katrs pilsētas iecirknis tagad katru gadu izvēlas vienu zaļo šķērsielu.',
      'Pēc daudziem pētījumiem amerikāņu aģentūra secina, ka ūdenscaurlaidīgi segumi samazina lietusūdens noteci par lielumu no 25 līdz 100% atkarībā no konstrukcijas, šķembu pamata biezuma un tā, cik labi ūdeni novada grunts zem tā.',
    ],
    read: [
      'Skaitļi par segumiem parasti apraksta virsmu, nevis gaisu, ko elpojam, vai karstumu, ko jūtam. Par dažiem grādiem vēsākai virsmai ir nozīme siltumam, ko tā atdod naktī, un seguma kalpošanas laikam, bet gaiss virs tās mainās par grāda desmitdaļām, kā Fīniksā. Kad pilsēta ziņo par vēsa seguma rezultātu, der pajautāt, ko no trim tā izmērīja: virsmu, gaisu vai siltumu, kas tiek cilvēkam.',
      'Ūdenscaurlaidīgiem segumiem maksimālā notece un noteces apjoms ir dažādi rādītāji. Maksimālās noteces samazinājums par 90% nozīmē, ka ūdens aizplūst lēni, nevis straumē, un tas pasargā kanalizāciju un strautus lietusgāzes laikā. Turpretī tas, kāda lietus daļa vispār nepamet vietu, ir atkarīgs no grunts: smilts var uzņemt gandrīz visu ūdeni, māls daudz mazāk. Tāpēc rezultāti svārstās no 25 līdz 100%.',
    ],
    limits: [
      'Smalki netīrumi laika gaitā aizsprosto ūdenscaurlaidīgu segumu, tāpēc tas jātīra ar vakuuma slaucīšanas mašīnām, un to nevajag ieklāt vietās, kur var izlīt degviela vai ķīmiskas vielas, vai tur, kur smaga satiksme nodeldē virsmu. Uz tā nedrīkst atstāt sniega kaudzes, jo kušanas ūdens ienes smiltis šuvēs. Kā norāda aģentūra, aizsērēšana reti noslēdz segumu pilnībā, un vakuuma slaucīšana palīdz to atjaunot.',
      'Atstarojošs pārklājums var padarīt ielu pusdienlaikā mazāk patīkamu gājējiem, kā pārliecinājās Fīniksa, pat ja pats brauktuves segums paliek vēsāks. Tāpēc karstās pilsētās gaišākas ielas dabiskais partneris ir koku un ēku ēna, lai iela būtu vēsāka gan pie zemes, gan cilvēkiem, kas pa to iet.',
    ],
    sources: [
      {
        label: 'Arizonas Štata universitāte un Fīniksas pilsēta: vēso segumu izmēģinājuma programma, kopīgs pētījums (2021. gada septembris, angļu valodā)',
        url: 'https://globalfutures.asu.edu/sustainabilitysolutions/wp-content/uploads/sites/37/2025/03/COPE-Report_FULLFINAL.pdf',
      },
      {
        label: 'Rozīns un līdzautori, Ņūhempšīras Universitātes Lietusūdeņu centrs: poraina asfalta ūdens kvalitāte un hidroloģiskā darbība lietusūdens attīrīšanai aukstā klimatā (vides inženierijas žurnāls, 2012. gads, angļu valodā)',
        url: 'https://scholars.unh.edu/stormwater/6/',
      },
      {
        label: 'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: labākā prakse lietusūdeņiem, ūdenscaurlaidīgi segumi (2021. gada decembris, angļu valodā)',
        url: 'https://www.epa.gov/system/files/documents/2021-11/bmp-permeable-pavements.pdf',
      },
      {
        label: 'Čikāgas pilsēta, Transporta departaments: zaļās šķērsielas (angļu valodā)',
        url: 'https://www.chicago.gov/city/en/depts/cdot/provdrs/street/svcs/green_alleys.html',
      },
    ],
  },
  'street-trees': {
    title: 'Koki ielās',
    hook: 'Koki noēno ielas un atvēsina gaisu, iztvaicējot ūdeni. 93 Eiropas pilsētās koku daļas palielināšana līdz 30% 2015. gada vasarā pēc aplēsēm būtu novērsusi 2644 priekšlaicīgas nāves, bet Melburna līdz 2040. gadam gandrīz divkāršo savu koku vainagu segumu.',
    imageAlt: 'Lieli koki ar sakļautiem vainagiem virs Kolinsa ielas Melburnas centrā, zem tiem tramvajs, automašīnas un gājēji',
    caption: 'Kolinsa iela Melburnas centrā Austrālijā 2023. gada februārī. Pilsēta plāno savus ielu kokus kā vienu pilsētas mežu un seko, cik lielu zemes daļu sedz to vainagi.',
    credit: 'Foto: -wuppertaler, Wikimedia Commons, samazinājis Fix Planet',
    licenseLabel: 'Creative Commons „Autorības norāde 4.0 Starptautiskā”',
    what: [
      'Ielu koki aug gar ceļiem un laukumos, ietvēs, zālājos un stādījumu joslās. Kopā ar kokiem parkos un dārzos tie veido pilsētas vainagu segumu, tas ir, to zemes daļu, ko sedz koku vainagi, skatoties no augšas. Koki atvēsina ielu divos veidos. To ēna pasargā no saules cilvēkus, ietves un sienas, bet lapas iztvaiko ūdeni, kas, iztvaikojot, atņem gaisam siltumu.',
      'Koki arī aiztur lietu uz lapām un iesūc to augsnē pie saknēm, tāpēc kanalizācijā nonāk mazāk ūdens, kā rāda lietus skala augstāk. Kokam vajag gadus, lai izaugtu, un visvairāk ēnas tas dod liels un vesels, tāpēc tas, cik ilgi koki dzīvo, ir tikpat svarīgi kā tas, cik daudz to iestāda.',
    ],
    why: [
      'Pētījums par 93 Eiropas pilsētām, kas 2023. gadā publicēts medicīnas žurnālā Lancet, aplēsa, cik dzīvību maksā pilsētu papildu karstums. 2015. gada vasarā, no jūnija līdz augustam, pilsētas bija vidēji par 1,5 °C siltākas nekā apkārtējie lauki, rēķinot tur, kur dzīvo cilvēki, un aptuveni 6700 priekšlaicīgu nāves gadījumu varēja saistīt ar šo papildu karstumu, 4,3% no visiem vasaras nāves gadījumiem. Koku daļas palielināšana līdz 30% katrā katras pilsētas daļā būtu atvēsinājusi pilsētas vidēji par 0,4 °C, dažas pat par 1,3 °C, un pēc aplēsēm būtu novērsusi 2644 no šiem nāves gadījumiem, aptuveni divus no katriem pieciem.',
      'Mērījumi iela pēc ielas parāda, cik daudz nozīmē vainagi. Medisonā, Viskonsinas štatā, Amerikas Savienotajās Valstīs, pētnieki brauca ar velosipēdiem ar sensoriem pa desmit maršrutiem, katrs aptuveni septiņus kilometrus garš, un vasarā ik pēc pieciem metriem pierakstīja gaisa temperatūru. Viņu darbs iznāca 2019. gadā Amerikas Savienoto Valstu Nacionālās zinātņu akadēmijas žurnālā. Dienā gaiss viena maršruta garumā atšķīrās vidēji par 3,5 °C. Vēsākās bija vietas, kur vainagi sedza vairāk nekā 40% zemes apkārt, apmēram kvartāla lielā platībā. Piemēram, zālainā vietā pāreja no koku trūkuma uz 40% segumu atvēsināja gaisu par aptuveni 0,3 °C, bet pāreja no 40 uz 80% vēl par aptuveni 0,8 °C.',
      'Melburna Austrālijā bija viena no pirmajām pilsētām, kas sāka plānot savus kokus kā vienu pilsētas mežu. Tās 2012. gada stratēģija paredz palielināt vainagu segumu no 22 līdz 40% līdz 2040. gadam. Tā arī ierobežo jebkuru koku sugu līdz 5% no visiem kokiem, jebkuru ģinti līdz 10% un jebkuru dzimtu līdz 20%, lai viens kaitēklis vai viena slimība nevarētu atkailināt ielas. Līdz 2023. gada martam pilsēta desmit gados bija iestādījusi vairāk nekā 47 000 koku, kopa vairāk nekā 78 000 publisku koku un sasniegusi vainagu segumu 25,22%.',
      'Eiropas pilsētas sāk no ļoti dažādām pozīcijām. Eiropas Vides aģentūra noskaidroja, ka 2018. gadā koku vainagi sedza vidēji 30% pilsētu platības 38 valstīs, ko tā aptver, vairāk nekā pusi pilsētu platības Somijā un Norvēģijā un mazāk nekā 10% Kiprā, Islandē un Maltā. Galvaspilsētu vidū koku daļa svārstījās no 4% Nikosijā līdz 72% Oslo. Aģentūra piemin vienkāršu likumu „3-30-300”: ikvienam no mājām jāredz vismaz trīs koki, katrā apkaimē jābūt vismaz 30% koku seguma, un ikvienam jādzīvo ne tālāk kā 300 metru no zaļās zonas, kuras platība ir vismaz viens hektārs.',
    ],
    read: [
      'Koku daļa ir atkarīga no tā, kā to skaita. Eiropas Vides aģentūra skaita vainagus visā pilsētas platībā, ieskaitot mežus nomalēs. Pētījums žurnālā Lancet skatījās kokus tur, kur dzīvo cilvēki, 250 metru kvadrātos, un atrada savās 93 pilsētās vidēji tikai 14,9%. Abi skaitļi ir pareizi, tie vienkārši atbild uz dažādiem jautājumiem. Cilvēkiem karstā ielā svarīgi ir koki pie mājām.',
      'Arī ar atdzišanas skaitļiem jābūt uzmanīgiem. 1,6 °C uz atdzišanas skalas augstāk ir vidējais no 308 pētījumu pārskata, kas salīdzināja pilsētu mežus ar pilsētas daļām bez zaļumiem. Viena iela ar jauniem kokiem atdzisīs daudz mazāk, bet liels parks vairāk. Koki atvēsina visvairāk dienā. Naktī to ietekme ir neliela un svarīgāks ir klāto virsmu daudzums, kā parādīja Medisonas pētījums.',
    ],
    limits: [
      'Daudzi ielu koki iet bojā jauni. 2011. gadā publicēts 16 agrāku pētījumu pārskats aplēsa, ka katru gadu iet bojā no 3,5 līdz 5,1% iestādīto ielu koku, un tad iestādīta koka vidējais mūžs ielā ir tikai no 19 līdz 28 gadiem. Kokiem vajag pietiekami daudz augsnes saknēm, ūdeni sausās vasarās un aizsardzību pret automašīnām, ceļa sāli un rakšanu kabeļiem un caurulēm.',
      'Stādīšanas mērķus ir viegli izziņot un grūti sasniegt. Melburna aptuveni desmit gados ieguva nedaudz vairāk par trim procentpunktiem vainagu seguma, bet līdz 2040. gadam tai vajag vēl gandrīz piecpadsmit. Kokiem vajag arī vietu, ko ielas bieži atvēl stāvvietām vai satiksmei. Amerikas Savienoto Valstu Vides aizsardzības aģentūra norāda, ka pilsētu daļās ar mazāk zaļumiem ir karstāks un tur dzīvo vairāk cilvēku ar zemiem ienākumiem, tāpēc tas, kur stādīt kokus, ir ne tikai klimata, bet arī taisnīguma jautājums.',
    ],
    sources: [
      {
        label: 'Jungmane un līdzautori: pilsētu atvēsināšana ar zaļo infrastruktūru, ietekmes uz veselību novērtējums Eiropas pilsētās (žurnāls Lancet, 2023. gads), Londonas Higiēnas un tropiskās medicīnas skolas krātuve (angļu valodā)',
        url: 'https://researchonline.lshtm.ac.uk/id/eprint/4668939/',
      },
      {
        label: 'Zitere un līdzautori: koku vainagu un noslēgto virsmu mijiedarbība dažādos mērogos mazina pilsētas dienas karstumu vasarā (Amerikas Savienoto Valstu Nacionālās zinātņu akadēmijas žurnāls, 2019. gads, autoru kopija, angļu valodā)',
        url: 'https://www.carlyziter.com/uploads/5/3/4/6/53462323/ziter_etalpnas2019_urbanheat.pdf',
      },
      {
        label: 'Melburnas pilsēta: pilsētas meža stratēģija (angļu valodā)',
        url: 'https://www.melbourne.vic.gov.au/urban-forest-strategy',
      },
      {
        label: 'Melburnas pilsēta: „Mūsu lielā zaļā pilsēta” (2023. gada 24. marts, angļu valodā)',
        url: 'https://www.melbourne.vic.gov.au/news/our-big-green-city',
      },
      {
        label: 'Eiropas Vides aģentūra: kam pieder daba pilsētās? Sociālā nevienlīdzība piekļuvē zaļajām un zilajām teritorijām Eiropā (angļu valodā)',
        url: 'https://www.eea.europa.eu/en/analysis/publications/who-benefits-from-nature-in-cities-social-inequalities-in-access-to-urban-green-and-blue-spaces-across-europe',
      },
      {
        label: 'Romāns un Skatena: ielu koku izdzīvošana, agrāko pētījumu metaanalīze un lauka apsekojums Filadelfijā (pilsētu mežsaimniecības un apzaļumošanas žurnāls, 2011. gads), Pensilvānijas Universitāte (angļu valodā)',
        url: 'https://earth.sas.upenn.edu/content/street-tree-survival-rates-meta-analysis-previous-studies-and-application-field-survey',
      },
      {
        label: 'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: koku un augāja ieguvumi (angļu valodā)',
        url: 'https://www.epa.gov/heatislands/benefits-trees-and-vegetation',
      },
    ],
  },
  'rain-gardens': {
    title: 'Lietus dārzi',
    hook: 'Seklas apstādītas dobes pie ielām un jumtiem savāc lietu un ļauj tam iesūkties. Kādā Minesotas piepilsētā 17 lietus dārzi samazināja noteci no ielas par aptuveni 90%, bet pārbūvēta iela Sietlā gandrīz pilnībā pārstāja novadīt lietusūdeni kanalizācijā.',
    imageAlt: 'Neliels padziļināts lietus dārzs ar granti, zemiem augiem, jauniem kociņiem un kupolveida pārplūdes režģi akmens apmalē pie pilsētas ietves Šefīldā',
    caption: 'Neliels lietus dārzs pie ielas Šefīldā Anglijā 2024. gada martā. Kupolveida režģis vidū ir pārplūde ūdenim, ko dobe nevar noturēt.',
    credit: 'Foto: Gbgiinfras, Wikimedia Commons, apgriezis un samazinājis Fix Planet',
    licenseLabel: 'publiskais domēns (Creative Commons atteikšanās no tiesībām „Nulle 1.0 Universālā”)',
    what: [
      'Lietus dārzs ir sekla, apstādīta ieplaka, kas savāc lietusūdeni no jumtiem, ietvēm un ielām. Ūdens tajā stāv dažas stundas, tad iesūcas lejup caur augsni, smiltīm vai granti, kur saknes un augsnes dzīvība aiztur lielāko daļu netīrumu, eļļas, metālu un barības vielu, ko tas nes. Kur grunts zem dārza labi laiž cauri ūdeni, tas iesūcas tajā. Kur nelaiž, perforēta caurule apakšā novada attīrīto ūdeni uz notekcauruli vai upi. Garus, šaurus variantus gar ceļiem sauc par bioloģiskajām grāvjveida ieplakām.',
      'Pēc Amerikas Savienoto Valstu Vides aizsardzības aģentūras datiem lietus dārzam parasti vajag platību, kas ir no 5 līdz 10% no cietās virsmas, no kuras tajā notek ūdens. Katrs dārzs ir projektēts noteiktam lietus daudzumam. Merilendas štats, piemēram, projektē noteci no viena collas, aptuveni 25 milimetru, lietus. Stiprākas lietusgāzes ir retākas un veido nelielu daļu no gada nokrišņiem, norāda aģentūra, un, kad tās nāk, liekais ūdens pārplūst kanalizācijā.',
    ],
    why: [
      '2004. gadā Bērnsvilas pilsēta Minesotas štatā, Amerikas Savienotajās Valstīs, ierīkoja 17 lietus dārzus 25 māju kvartālā no 1980. gadiem aptuveni 2,1 hektāra platībā. Ūdens tajos nonāca caur izgriezumiem apmalē, un katrs bija aprēķināts, lai uzņemtu vismaz pirmos 23 milimetrus noteces no katras lietusgāzes. Pētnieki salīdzināja šo kvartālu ar līdzīgu kaimiņu kvartālu. Ar vairāk nekā 95% ticamību dārzi samazināja noteces apjomu par aptuveni 90%, un vairāk nekā trijās ceturtdaļās lietusgāžu notece vispār neradās. Vairāk nekā 80% māju īpašnieku ar dārzu palīdzēja to kopt.',
      'Sietla vienā ielā aizgāja tālāk. 2001. gada pavasarī pilsētas komunālais dienests pārbūvēja Ziemeļrietumu 2. avēniju starp Ziemeļrietumu 117. un 120. ielu: apmaļu un noteku vietā parādījās apstādīti grāvji, vairāk nekā 100 mūžzaļu koku un 1100 krūmu. Ielā bija par 11% mazāk cietās virsmas nekā parastā ielā. Pirmajos divos gados no ielas aizplūstošā lietusūdens apjoms samazinājās par 99%. Vašingtonas Universitātes novērojumi parādīja, ka notece bija tikai 11 no 162 lietusgāzēm, bet pēc 2002. gada 14. decembra tās nebija vispār līdz pat novērojumu beigām 2007. gada jūnijā. Tas ietver arī stiprāko diennakts lietu visā novērojumu vēsturē Sietlas lidostā 2003. gada oktobrī.',
      'Filadelfija visā pilsētā izmanto lietus dārzus, tranšejas ar kokiem, apstādītus jumtus un porainus segumus programmā „Zaļa pilsēta, tīri ūdeņi”, kas sākta 2011. gadā, lai samazinātu kanalizācijas pārplūdes. Aptuveni 60% pilsētas lietusūdens un notekūdeņi plūst pa tām pašām caurulēm, kas stiprā lietū pārplūst upēs un strautos. Ūdens departaments skaita panākumus „apzaļumotajos akros”: tas ir akrs cietās virsmas, no kura pirmo collu lietus, aptuveni 25 milimetrus, tagad uzņem zaļā infrastruktūra. Tā pārskatā par 2026. finanšu gadu norādīti 3903 apzaļumoti akri, aptuveni 1580 hektāru, no 1208 projektiem, vairāk nekā piecpadsmit gadu mērķis 3812. Kopā ar uzkrāšanas tvertnēm, kanalizācijas modernizāciju un citiem darbiem pārplūdes samazinājušās vidēji par vairāk nekā 3,08 miljardiem galonu gadā, aptuveni 11,7 miljoniem kubikmetru.',
      'Kārdifā, Velsā, projekts „Zaļāka Greindžtauna” pārbūvēja 12 Viktorijas laika ielas ar 550 mājām. Agrāk lietus no šīm ielām nonāca kopsistēmas kanalizācijā un tika sūknēts aptuveni 13 kilometrus līdz attīrīšanai. Tagad 108 lietus dārzi un 127 jauni koki uzņem ūdeni no aptuveni 4,4 hektāriem ielu, attīra to un novada Tafa upē pa četrām jaunām izplūdēm. Partneri, Kārdifas pilsētas padome, Velsas ūdensapgādes uzņēmums un vides iestāde „Velsas dabas resursi”, ziņo, ka tā no kanalizācijas gadā tiek novadīti aptuveni 40 000 kubikmetru lietusūdens.',
    ],
    read: [
      'Lietus dārzu rezultātus norāda dažādi. Procenti, piemēram, no 56 līdz 89% uz lietus skalas augstāk vai 90% Bērnsvilā, salīdzina noteci ar dārziem un bez tiem daudzu lietusgāžu laikā. Dārzi ar cauruli apakšā atdod notekās vairāk ūdens nekā tie, kas ļauj tam pilnībā iesūkties zemē: aģentūra min vidēju samazinājumu par 56% ar cauruli un par 89% bez tās. Pilsētas ar lielām programmām tā vietā skaita platību vai apjomu, piemēram, apzaļumotos akrus Filadelfijā vai kubikmetrus gadā Kārdifā.',
      'Ne katrs skaitlis ir tiešs mērījums tikai lietus dārziem. Bērnsvilā un Sietlā mērīja ūdeni, kas aizplūda no ielām. Filadelfijas pārplūžu skaitlis ir gada vidējais no pārskata uzraugošajai iestādei, un tas aptver lielus inženierbūvju darbus līdzās zaļajai infrastruktūrai, tāpēc to nevar pilnībā piedēvēt lietus dārziem. 40 000 kubikmetru Kārdifā ir gada vidējais, ko norāda projekts, nevis publicēta mērījumu sērija.',
    ],
    limits: [
      'Lietus dārzi ir atkarīgi no grunts. Bērnsvilā bija smilšaina augsne un lēzenas nogāzes, kas tiem labi derēja. Greindžtaunā grunts bija piesārņota un slikti laida cauri ūdeni, tāpēc katru dārzu nācās izolēt no apakšas un novadīt no tā ūdeni pa cauruli. Smagā mālā ūdens var stāvēt pārāk ilgi, bet stāvās vai šaurās ielās tiem var nepietikt vietas.',
      'Tiem vajag arī kopšanu. Aģentūra norāda, ka pirmajā gadā var aiziet bojā līdz 10% augu un ka ūdens ieplūdes jāpārbauda un jātīra no dūņām, īpaši lietus sezonā. Dārzs, kas piepildās ar nogulsnēm vai lapām, pārstāj darboties. Lietus dārzi tiek galā ar biežu, parastu lietu. Retām lietusgāzēm pilsētai joprojām vajag kanalizāciju, tvertnes un drošus ceļus plūdu ūdenim.',
    ],
    sources: [
      {
        label: 'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: labākā prakse lietusūdeņiem, bioaizture (lietus dārzi) (2021. gada decembris, angļu valodā)',
        url: 'https://www.epa.gov/system/files/documents/2021-11/bmp-bioretention-rain-gardens.pdf',
      },
      {
        label: 'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: lietusūdens noteces pārbūve Bērnsvilā, Minesotā (arhīvs, angļu valodā)',
        url: 'https://19january2021snapshot.epa.gov/sites/static/files/documents/Burnsville_MN.pdf',
      },
      {
        label: 'Sietlas komunālie dienesti: projekts „Ielas malas alternatīvas” (angļu valodā)',
        url: 'https://www.seattle.gov/utilities/neighborhood-projects/street-edge-alternatives',
      },
      {
        label: 'Horners un Čepmens, Vašingtonas Universitāte: dabiskās noteces sistēmas novērojumi 110. ielā ar Vjūlendsas un Ziemeļrietumu 2. avēnijas novērojumu kopsavilkumu (pārskats Sietlas komunālajiem dienestiem, 2007. gada septembris, angļu valodā)',
        url: 'https://waterboards.ca.gov/losangeles/water_issues/programs/stormwater/municipal/ventura_ms4/CommentLetters/AttachNRC/Chapman%20and%20Horner%20-%20110th%20monitoring%20report.pdf',
      },
      {
        label: 'Filadelfijas Ūdens departaments: gada pārskats par kopsistēmas kanalizāciju un lietusūdeņiem par 2026. finanšu gadu (angļu valodā)',
        url: 'https://water.phila.gov/wp-content/uploads/files/fy26-npdes-annual-report.pdf',
      },
      {
        label: 'Filadelfijas Ūdens departaments: 15 gadi programmai „Zaļa pilsēta, tīri ūdeņi” (angļu valodā)',
        url: 'https://water.phila.gov/drops/15-years-of-green-city-clean-waters/',
      },
      {
        label: 'Susdrain, Lielbritānijas ilgtspējīgas lietusūdens novadīšanas tīkls: „Zaļāka Greindžtauna”, Kārdifa, gadījuma izpēte (angļu valodā)',
        url: 'https://www.susdrain.org/case-studies/pdfs/greener_grangetown_case_study_lightv2.pdf',
      },
    ],
  },
  'district-heating': {
    title: 'Centralizētā siltumapgāde',
    hook: grid['district-heating'].fix,
    imageAlt: grid['district-heating'].imageAlt,
    caption:
      'Amager Bakke atkritumu pārstrādes stacija Kopenhāgenā. Centralizētās siltumapgādes tīkli var ņemt siltumu no šādām stacijām un pa izolētām caurulēm nogādāt to ēkās.',
    credit: 'Foto: Kritzolina, Vikikrātuve',
    licenseLabel: 'Creative Commons Atsauce, tādi paši noteikumi 4.0 Starptautiskā',
    what: [
      'Centralizētā siltumapgāde ražo siltumu vienā vai vairākās centrālajās stacijās un kā karstu ūdeni pa izolētām pievades un atgaitas caurulēm nogādā to daudzās ēkās. Siltummainis katrā ēkā nodod siltumu vietējiem radiatoriem vai grīdas apkurei. Pirmā šāda veida komerciālā sistēma tika ierīkota Ņujorkā 1877. gadā. Mūsdienu tīkli pie tām pašām caurulēm var pieslēgt arī uzkrāšanu, siltumsūkņus un vairākus siltuma avotus.',
      'Siltums var nākt no koģenerācijas stacijām, atkritumu pārstrādes stacijām, rūpniecības, datu centriem, ģeotermālajiem urbumiem, saules siltuma laukiem vai lieliem siltumsūkņiem. Klimata rezultāts ir atkarīgs no šī avota. Tīkls, ko baro atlikumsiltums vai tīra enerģija, samazina kurināmā patēriņu; tīkls, ko baro ogles, joprojām sadedzina ogles.',
    ],
    why: [
      'Starptautiskās enerģētikas aģentūras ziņojums Renewables in District Energy, kas publicēts 2026. gada 10. jūnijā, norāda, ka centralizētā energoapgāde sedz apmēram 10% no pasaules galapatēriņa enerģijas siltumam. Centralizētā siltumapgāde apkalpo vairāk nekā 600 miljonus cilvēku, un pasaules tīkli stiepjas vairāk nekā viena miljona kilometru garumā. Siltuma daudzums, kas piegādāts ar centralizēto siltumapgādi, kopš 2010. gada ir pieaudzis par apmēram 35%.',
      'Tas pats ziņojums norāda, ka centralizētā siltumapgāde joprojām lielā mērā balstās uz fosilo kurināmo. Ogles dod apmēram pusi no pasaules centralizētās siltumapgādes ražošanas, bet dabasgāze gandrīz vienu trešdaļu. Atjaunīgie avoti pašlaik dod tikai 7% no pasaules centralizētās siltumapgādes siltuma. Agrākā Starptautiskās enerģētikas aģentūras uzziņā norādīts, ka Dānijā centralizētā siltumapgāde sedz 65% no siltuma pieprasījuma ēkās.',
      'Starptautiskās enerģētikas aģentūras 2025. gada komentārs piebilst, ka atlikumsiltums no datu centriem, rūpniecības vai notekūdeņiem var sildīt mājokļus un birojus, ja tīkls iet pietiekami tuvu. Stokholmā vairāk nekā 20 datu centri jau dod 1,5% no centralizētās siltumapgādes vajadzības.',
    ],
    read: [
      'Skaitlis 10% ir daļa no pasaules siltuma patēriņa, nevis daļa katrā pilsētā. Daļas ir daudz lielākas Ziemeļeiropā un Austrumeiropā, Krievijā un Ķīnā. Viens miljons kilometru ir pasaules centralizētās siltumapgādes cauruļu garums, nevis vienas pilsētas tīkla garums.',
      'Siltuma piegāde kopš 2010. gada pieauga par apmēram 35%, un apkalpoto cilvēku skaits joprojām aug. Pie pašreizējās politikas Starptautiskā enerģētikas aģentūra līdz 2030. gadam gaida apmēram 650 miljonus centralizētās siltumapgādes patērētāju.',
    ],
    limits: [
      'Tīklus ir dārgi rakt, un tie vislabāk darbojas tur, kur siltuma pieprasījums ir blīvs. Augsta piegādes temperatūra un novecojošas caurules apgrūtina zemas temperatūras atjaunīgo avotu un atlikumsiltuma pieslēgšanu. Fosilās jaudas pārejas laikā, visticamāk, paliks maksimālajai un rezerves piegādei. Cauruļu tīkls neaizstāj to ēku siltināšanu, kuras tas apkalpo.',
    ],
    sources: [
      {
        label: 'International Energy Agency: Renewables in District Energy (2026)',
        url: 'https://www.iea.org/reports/renewables-in-district-energy',
      },
      {
        label: 'International Energy Agency: Renewables in District Energy, Executive summary',
        url: 'https://www.iea.org/reports/renewables-in-district-energy/executive-summary',
      },
      {
        label: 'International Energy Agency: Opportunities for district heating in the changing energy landscape (8 December 2025)',
        url: 'https://www.iea.org/commentaries/opportunities-for-district-heating-in-the-changing-energy-landscape',
      },
      {
        label: 'International Energy Agency: 350 million building units connected to district energy networks by 2030, provide about 20% of space heating needs (2022)',
        url: 'https://www.iea.org/reports/350-million-building-units-connected-to-district-energy-networks-by-2030-provide-about-20-of-space-heating-needs',
      },
      {
        label: 'UNEP Copenhagen Climate Centre: District Energy Systems',
        url: 'https://c2e2.unepccc.org/des/',
      },
    ],
  },
  'district-cooling': {
    title: 'Centralizētā aukstumapgāde',
    hook: grid['district-cooling'].fix,
    imageAlt: grid['district-cooling'].imageAlt,
    caption:
      'KLCC centralizētās aukstumapgādes stacija Kualalumpurā 2013. gadā. Šādas stacijas vienā vietā sagatavo atdzesētu ūdeni un pa izolētām caurulēm piegādā to tuvējām ēkām.',
    credit: 'Foto: naim fadil, Vikikrātuve',
    licenseLabel: 'Creative Commons Atsauce, tādi paši noteikumi 2.0 Vispārīgā',
    what: [
      'Centralizētā aukstumapgāde centrālajā stacijā sagatavo atdzesētu ūdeni un pa caurulēm piegādā to daudzām ēkām, kur tas dzesē iekštelpu gaisu. Ēku īpašniekiem tad nav vajadzīga pilna dzesēšanas iekārta uz katra jumta. Apvienoto Nāciju Organizācijas Vides programmas Kopenhāgenas energoefektivitātes centrs centralizēto energoapgādi raksturo kā kopīgu tīklu, kas vienā pilsētas rajonā var piegādāt siltumu, aukstumu vai karsto ūdeni vairākām ēkām.',
      'Starptautiskā enerģētikas aģentūra norāda, ka centralizētā aukstumapgāde ir mazāk attīstīta nekā centralizētā siltumapgāde, bet izplatās ārpus Tuvajiem Austrumiem. Tā ir visizdevīgākā tur, kur aukstuma pieprasījums ir blīvs, lielas ēkas stāv tuvu cita citai un pilsēta var plānot kopīgas caurules.',
    ],
    why: [
      'SP Group, Singapūras lielākais centralizētās aukstumapgādes operators, Marina Bay tīklu sauc par pasaules lielāko pazemes centralizētās aukstumapgādes tīklu. Uzņēmums norāda, ka kopš 2006. gada tīkls darbojas bez piegādes pārtraukumiem, pašlaik apkalpo 28 ēkas un līdz 2030. gadam paplašināsies līdz 50 ēkām. Tas arī norāda, ka tīkls samazina oglekļa dioksīda emisijas par gandrīz 22 000 tonnām gadā.',
      'Apvienoto Nāciju Organizācijas Vides programma ziņo, ka mūsdienu centralizētās energoapgādes sistēmas apkurei un dzesēšanai var dot līdz 50% mazāku primārās enerģijas patēriņu. Rādžkotā Indijā centralizētās aukstumapgādes projekts viedās pilsētas plānā ir novērtēts 49 miljonu Amerikas Savienoto Valstu dolāru apmērā, un paredzams, ka tas ietaupīs līdz 50% oglekļa dioksīda un elektroenerģijas un samazinās maksimālo pieprasījumu līdz 30 megavatiem.',
    ],
    read: [
      'Skaitļi 28 ēkas un paplašināšana līdz 50 ēkām līdz 2030. gadam ir SP Group dati par Marina Bay, nevis pasaules kopsumma. Skaitlis 22 000 tonnu ir operatora aplēse par oglekļa dioksīda emisijām, kas šajā tīklā tiek novērstas katru gadu.',
      'Skaitlis 50% primārās enerģijas ir augšējā vērtība mūsdienu centralizētās energoapgādes sistēmām kā klasei, nevis izmērīts rezultāts katrai stacijai. Ietaupījumi Rādžkotā ir projekta gaidas, nevis pabeigta pārbaude.',
    ],
    limits: [
      'Centralizētajai aukstumapgādei joprojām vajag elektroenerģiju dzesētāju darbināšanai, tāpēc klimata rezultāts ir atkarīgs no tā, kā šī elektroenerģija tiek ražota. Caurules jau uzbūvētā pilsētā ir dārgi ieguldīt. Atdzesēta ūdens tīkls nelabo neblīvu ēkas norobežojumu un ir mazāk noderīgs tur, kur dzesēšanas slodzes ir mazas un izkliedētas.',
    ],
    sources: [
      {
        label: 'SP Group: District Cooling and Heating',
        url: 'https://www.spgroup.com.sg/sustainable-energy-solutions/district-cooling-and-heating',
      },
      {
        label: 'International Energy Agency: Renewables in District Energy (2026)',
        url: 'https://www.iea.org/reports/renewables-in-district-energy',
      },
      {
        label: 'International Energy Agency: Renewables in District Energy, Executive summary',
        url: 'https://www.iea.org/reports/renewables-in-district-energy/executive-summary',
      },
      {
        label: 'UN Environment Programme: District energy: a secret weapon for climate action and human health (2019)',
        url: 'https://www.unep.org/en/news-and-stories/story/district-energy-secret-weapon-climate-action-and-human-health',
      },
      {
        label: 'UNEP Copenhagen Climate Centre: District Energy Systems',
        url: 'https://c2e2.unepccc.org/des/',
      },
    ],
  },
  'sponge-cities': {
    title: 'Sūkļa pilsētas',
    hook: grid['sponge-cities'].fix,
    imageAlt: grid['sponge-cities'].imageAlt,
    caption:
      'Apstādīta bioievalka un apmales izgriezumi pie pilsētas ielas. Lietus no brauktuves ieiet gultnē, palēninās un iesūcas augsnē un grantī, nevis uzreiz skrien uz noteku.',
    credit: 'Foto: Eric Fischer, Vikikrātuve',
    licenseLabel: 'Creative Commons Atsauce 2.0 Vispārīgā',
    what: [
      'Sūkļa pilsētu plāno tā, lai lietus tiktu aizturēts, uzsūkts un attīrīts tuvu nokrišņu vietai un pēc tam lēni novadīts. Pasaules Banka šo pieeju apraksta kā dabas pasākumus, kas atdarina dabisko ūdens apriti: caurlaidīgi ceļi un stāvlaukumi, apstādīti lietus dārzi, zaļie jumti un mākslīgie mitrāji kopā ar parastajām caurulēm un notekām. Bioievalkas ir garas apstādītas teknes gar ielām un dara to pašu darbu šaurā joslā.',
      'Amerikas Savienoto Valstu Vides aizsardzības aģentūra par zaļo infrastruktūru sauc augu un augsnes sistēmas, caurlaidīgus segumus, lietus ūdens savākšanu un apstādījumus, kas uzkrāj, uzsūc vai iztvaicē lietus noteci un samazina pieplūdi kanalizācijai. Mākslīgie mitrāji tur seklu ūdens slāni, nosēdina netīrumus un uzņem barības vielas, pirms ūdens dodas tālāk. Aiztures parki un mitrāji dod pilsētai vietu vētrai, ko viens lietus dārzs nespēj noturēt.',
    ],
    why: [
      'Ķīna sūkļa pilsētu programmu sāka 2014. gadā pēc smagiem plūdiem. Pasaules Banka ziņo, ka plūdi jau regulāri notiek 641 no Ķīnas 654 lielākajām pilsētām. Sešpadsmit izmēģinājuma pilsētas izvēlējās 2015. gadā un vēl 14 pilsētas 2016. gadā. Valsts mērķis ir, lai līdz 2030. gadam 80 procenti pilsētu teritoriju darbotos kā sūklis, pēc agrāka mērķa 20 procenti līdz 2020. gadam. Vienības izmaksas vērtēja no 15 līdz 22 miljoniem Amerikas Savienoto Valstu dolāru par kvadrātkilometru, bet tādās pilsētās kā Pekina un Šanhaja augstāk. Programmas paplašināšanu vērtēja 1 triljona Amerikas Savienoto Valstu dolāru apmērā līdz 2030. gadam.',
      'Tas pats Pasaules Bankas pārskats ziņo, ka 2018. gada 25. maija lietusgāzē Šanhajā peļķes pazuda dzīvojamos izmēģinājuma rajonos, kas savienoja caurlaidīgus segumus un stāvlaukumus, zaļos jumtus un mākslīgos mitrājus. Šeņdžeņā darbi Futjanas upē pacēla aizsardzības standartu pret plūdiem no 20 gadu atkārtošanās perioda līdz 100 gadu periodam. Tie ir ziņoti projektu rezultāti, nevis apgalvojums, ka jebkurš sūkļa pasākums aptur jebkurus plūdus.',
      'Apvienoto Nāciju Organizācijas Vides programmas Kopenhāgenas klimata centrs Džeņdzjanu pie Jandzi Dzjansu provincē apraksta kā sūkļa pilsētas piemēru. Pēc 2015. gada oktobra pilsēta prasīja, lai piemēroti jauni projekti atbilstu sūkļa pilsētas standartiem. Centrs ziņo par projektiem aptuveni 19 kvadrātkilometru platībā ap vienu ezeru un trim upēm un aptuveni 200 miljoniem Amerikas Savienoto Valstu dolāru, kas savākti publiskā un privātā partnerībā plānotam 23 gadu termiņam. Caurlaidīgi segumi un dabiskas teritorijas ir aprakstītas kā līdzekļi, kas uzsūc ūdeni, papildina gruntsūdeņus un palīdz dzesēt pilsētu karstuma viļņos.',
    ],
    read: [
      'Skaitlis 80 procenti ir Ķīnas paziņotais mērķis 2030. gadam, nevis izmērīta jau pārbūvēto ielu daļa. Skaitlis 20 procenti bija agrāks mērķis 2020. gadam. Platība 19 kvadrātkilometri Džeņdzjanā ir projektu platība, par kuriem ziņo klimata centrs, nevis visa pilsēta.',
      'Sūkļa pasākumi darbojas parastā un stiprā lietū, samazinot maksimālo noteci un netīro aizskalojumu. Aizsardzības standarts pret 20 vai 100 gadu plūdiem apraksta, cik retus upes plūdus būvēm jāiztur. Peļķu pazušana izmēģinājuma kvartālā ir vietējs rezultāts. Tas nenozīmē, ka visa pilsēta palika sausa.',
    ],
    limits: [
      'Sūkļa pilsētai joprojām vajag caurules, sūkņus un drošus ceļus ārkārtējiem plūdiem. Lietus dārzi un caurlaidīgi segumi aizsērē, ja tos neslauka un neravē, un slikti darbojas stāvā mālā vai tur, kur zeme jau ir slapja. Pasaules Banka norāda, ka finansējums paliek galvenais ierobežojums, jo pēc centrālajiem izmēģinājuma piešķīrumiem lielākā izmaksu daļa gulstas uz vietējām varām un partneriem. Zaļajām ielām vajag arī zemi, ko blīvas pilsētas bieži atdod satiksmei un stāvvietām.',
    ],
    sources: [
      {
        label: 'World Bank: The Gray, Green, Blue Continuum, Valuing the Benefits of Nature-Based Solutions for Integrated Urban Flood Management in China (2021, PDF)',
        url: 'https://documents1.worldbank.org/curated/en/510361622787005043/pdf/The-Gray-Green-Blue-Continuum-Valuing-the-Benefit-of-Nature-Based-Solutions-for-Integrated-Urban-Flood-Management-in-China.pdf',
      },
      {
        label: 'World Bank: Valuing the Benefits of Nature-Based Solutions, A Manual for Integrated Urban Flood Management in China (PDF)',
        url: 'https://documents1.worldbank.org/curated/en/486911622787803268/pdf/Valuing-the-Benefits-of-Nature-Based-Solutions-A-Manual-for-Integrated-Urban-Flood-Management-in-China.pdf',
      },
      {
        label: 'UNEP Copenhagen Climate Centre: Sponge city soaks up rainfall to boost climate resiliency, Zhenjiang',
        url: 'https://c2e2.unepccc.org/kms_object/sponge-city-soaks-up-rainfall-to-boost-climate-resiliency/',
      },
      {
        label: 'United States Environmental Protection Agency: About Green Infrastructure',
        url: 'https://www.epa.gov/green-infrastructure/about-green-infrastructure',
      },
      {
        label: 'United States Environmental Protection Agency: Types of Green Infrastructure',
        url: 'https://www.epa.gov/green-infrastructure/types-green-infrastructure',
      },
      {
        label: 'United States Environmental Protection Agency: Constructed Wetlands',
        url: 'https://www.epa.gov/wetlands/constructed-wetlands',
      },
    ],
  },
  'street-cooling': {
    title: 'Ielu dzesēšana',
    hook: grid['street-cooling'].fix,
    imageAlt: grid['street-cooling'].imageAlt,
    caption:
      'Dzīvojamā iela zem sakļauta pieaugušu koku vainaga Sakramento, Kalifornijā. Ēna aizsedz sauli no seguma un no cilvēkiem, kas iet apakšā.',
    credit: 'Foto: Treefan86, Vikikrātuve',
    licenseLabel: 'Creative Commons Atsauce, tādi paši noteikumi 4.0 Starptautiskā',
    what: [
      'Ielu dzesēšana ir pārmaiņu kopums, kas atklātās pilsētas vietas karstumā uztur dzīvojamas: koku vainags, ēnas konstrukcijas, piemēram, nojumes un pārsegumi, vēsi vai atstarojoši jumti un segumi, kā arī vēsuma koridori, kas savieno parkus, kokus un ūdeni, lai ēna un kustīgs gaiss ietu cauri apkaimei. Pasaules Meteoroloģijas organizācija noēnotas publiskās vietas, pilsētas kokus un atstarojošus jumtus un virsmas nosauc starp praktiskajiem soļiem, kas pilsētas padara drošākas ārkārtējā karstumā.',
      'Koki dzesē ar ēnu un ar ūdens atdevi. Amerikas Savienoto Valstu Vides aizsardzības aģentūra ziņo, ka viens 308 pētījumu pārskats atrada pilsētas mežus vidēji par 1,6 °C vēsākus nekā pilsētas teritorijas bez zaļumiem, un pilsētas koki var uzņemt no 15 līdz 27 procentiem gada nokrišņu. Vēsi jumti un segumi paliek vēsāki, jo atstaro vairāk saules gaismas vai, dažos segumos, tur ūdeni, kas iztvaiko.',
    ],
    why: [
      'Pasaules Veselības organizācija norāda, ka iekšzemes pilsētas var būt no 3 līdz 5 °C karstākas par apkārtējiem laukiem lielu betona platību un zaļumu trūkuma dēļ. Apvienoto Nāciju Organizācijas Vides programmas Kopenhāgenas klimata centra 2021. gada ceļvedis saka, ka pilsētas siltuma sala var padarīt lielas pilsētas no 3 līdz 12 °C siltākas par laukiem, un starpība bieži ir lielāka naktī. Starptautiskās Enerģētikas aģentūras ziņojums par dzesēšanas emisijām min vērtības aptuveni 3 °C un vairāk karstās dienās un līdz 12 °C vakarā un norāda, ka līdz 10 procentiem pilsētas elektroenerģijas pieprasījuma var tikt izmantoti siltuma salas izlīdzināšanai.',
      'Tas pats Starptautiskās Enerģētikas aģentūras ziņojums saka, ka tīrs balts jumts, kas atstaro 80 procentus saules gaismas, paliek aptuveni par 30 °C vēsāks nekā pelēks jumts, kas atstaro tikai 20 procentus, tipiskā saulainā vasaras pēcpusdienā. Starptautiskās Enerģētikas aģentūras ziņojums The Future of Cooling piebilst, ka gaisa kondicionēšana dažās pilsētās var pacelt nakts temperatūru par vairāk nekā 1 °C, jo iekārtas izmet telpu siltumu uz ielas. Parki, dārzi un vairāk atstarojošas virsmas ir nosaukti starp atbildēm.',
      'Organizācija RMI, rakstot par Apvienoto Nāciju Organizācijas Vides programmas rokasgrāmatu Beating the Heat, norāda, ka pilsētas sakarst divreiz ātrāk par pasaules vidējo tempu siltuma salas dēļ un ka enerģijas vajadzība telpu dzesēšanai, pēc prognozes, no 2016. līdz 2050. gadam trīskāršosies. Pasaules Veselības organizācija ziņo par aptuveni 489 000 ar karstumu saistītu nāves gadījumu gadā no 2000. līdz 2019. gadam. Pētījums par 93 Eiropas pilsētām žurnālā The Lancet novērtēja, ka koku seguma palielināšana līdz 30 procentiem būtu novērsusi 2 644 priekšlaicīgas nāves 2015. gada vasarā.',
    ],
    read: [
      'Siltuma salas skaitļi apraksta starpību starp pilsētu un laukiem, nevis solījumu, ka viena ielas apstrāde šo starpību aizvērs. Pasaules Veselības organizācijas diapazons no 3 līdz 5 °C attiecas uz iekšzemes pilsētām vidēji. Diapazons no 3 līdz 12 °C klimata centra ceļvedī attiecas uz lielām pilsētām un ietver nakti. Balta jumta virsmas temperatūra var kristies par desmitiem grādu, kamēr gaiss uz ielas mainās daudz mazāk.',
      'Skaitlis 2 644 nāves no pētījuma The Lancet ir modelēts veselības ieguvums 93 Eiropas pilsētām vienā vasarā, nevis jau izglābto dzīvību skaits. Skaitlis 1,6 °C ir vidējā vērtība daudzos pilsētas mežu pētījumos, nevis rezultāts vienas jaunu koku rindas iestādīšanai.',
    ],
    limits: [
      'Kokiem vajag gadus, augsni, ūdeni un kopšanu, un daudzi ielu koki agri iet bojā. Ēnas konstrukcijas palīdz ātrāk, bet neatdzesē gaisu tā, kā to dara liels parks. Atstarojoši segumi var padarīt ielu karstāku cilvēkam pusdienlaikā, pat ja virsma paliek vēsāka, tāpēc ēna joprojām ir vajadzīga. Ielas dzesēšana neaizstāj dzeramo ūdeni, vēsas telpas un brīdinājumus par karstumu bīstama karstuma viļņa laikā. Apkaimēs ar mazākiem ienākumiem bieži ir mazāk koku un vairāk tumšu virsmu, tāpēc vieta, kur pievieno dzesēšanu, ir taisnīguma, ne tikai temperatūras jautājums.',
    ],
    sources: [
      {
        label: 'World Health Organization: Urban health',
        url: 'https://www.who.int/news-room/fact-sheets/detail/urban-health',
      },
      {
        label: 'World Health Organization: Heat and health',
        url: 'https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health',
      },
      {
        label: 'World Meteorological Organization: El Niño is here, time to act on urban heat resilience (22 September 2026)',
        url: 'https://wmo.int/secretariat/celeste-saulo/el-nino-here-time-act-urban-heat-resilience',
      },
      {
        label: 'United States Environmental Protection Agency: Benefits of Trees and Vegetation',
        url: 'https://www.epa.gov/heatislands/benefits-trees-and-vegetation',
      },
      {
        label: 'United States Environmental Protection Agency: Using Cool Roofs to Reduce Heat Islands',
        url: 'https://www.epa.gov/heatislands/using-cool-roofs-reduce-heat-islands',
      },
      {
        label: 'United States Environmental Protection Agency: Using Cool Pavements to Reduce Heat Islands',
        url: 'https://www.epa.gov/heatislands/using-cool-pavements-reduce-heat-islands',
      },
      {
        label: 'International Energy Agency: The Future of Cooling (2018, PDF)',
        url: 'https://iea.blob.core.windows.net/assets/0bb45525-277f-4c9c-8d0c-9c0cb5e7d525/The_Future_of_Cooling.pdf',
      },
      {
        label: 'International Energy Agency and United Nations Environment Programme: Cooling Emissions and Policy Synthesis Report (PDF)',
        url: 'https://iea.blob.core.windows.net/assets/71c8db7e-1137-41ef-99c3-8f2c8d3a5d86/Cooling_Emissions_and_Policy_Synthesis_Report.pdf',
      },
      {
        label: 'RMI: Beating the Heat, A Sustainable Cooling Handbook for Cities',
        url: 'https://rmi.org/resources/sustainable-urban-cooling-handbook/',
      },
      {
        label: 'UNEP Copenhagen Climate Centre: Climate technologies in an urban context (2021, PDF)',
        url: 'https://tech-action.unepccc.org/wp-content/uploads/sites/2/2021/10/2021-06-tna-cities-guidebook-web.pdf',
      },
      {
        label: 'Iungman and others: Cooling cities through urban green infrastructure, a health impact assessment of European cities (The Lancet, 2023), London School of Hygiene and Tropical Medicine repository',
        url: 'https://researchonline.lshtm.ac.uk/id/eprint/4668939/',
      },
    ],
  },
};
