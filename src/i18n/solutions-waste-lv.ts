import type { WasteDetailCopy, WasteEncyclopediaSlug } from '../data/solutions-waste';
import type { SolutionCopy } from '../data/solutions';
import { detail as en } from './solutions-waste-en';

const src = (slug: WasteEncyclopediaSlug, index: number) => en[slug].sources[index].url;

const krefeld =
  'https://commons.wikimedia.org/wiki/File:Krefeld,_Germany_-_Bottle_reverse_vending_machine_in_Rewe.jpg';
const almeria =
  'https://commons.wikimedia.org/wiki/File:Contenedores_de_reciclaje_Almer%C3%ADa.jpg';
const tsukuba =
  'https://commons.wikimedia.org/wiki/File:Electronic_junk_separation_in_view_of_recycling_3.jpg';
const munich =
  'https://commons.wikimedia.org/wiki/File:Lithium-Ion_Battery_for_BMW_i3_-_Battery_Pack.JPG';
const produce = 'https://commons.wikimedia.org/wiki/File:Treasure_trove_of_wasted_food.JPG';
const shafdan =
  'https://commons.wikimedia.org/wiki/File:%D7%9E%D7%A2%D7%9B%D7%9C%D7%99%D7%9D_%D7%90%D7%A0%D7%90%D7%99%D7%A8%D7%95%D7%91%D7%99%D7%99%D7%9D_%D7%91%D7%9E%D7%9B%D7%95%D7%9F_%D7%94%D7%A9%D7%A4%D7%93%22%D7%9F.jpg';
const frauenfeld =
  'https://commons.wikimedia.org/wiki/File:PET-Flaschen-Recycling_in_Frauenfeld_(2021).jpg';
const recology =
  'https://commons.wikimedia.org/wiki/File:Finished_Municipal_Compost_for_Resale_at_Recology%27s_Facility.jpg';
const cappedLandfill =
  'https://commons.wikimedia.org/wiki/File:Landfill_gas_collection_from_capped_landfill_area.jpg';
const ccBy = 'https://creativecommons.org/licenses/by/4.0/';
const ccBySa4 = 'https://creativecommons.org/licenses/by-sa/4.0/';
const ccBySa3 = 'https://creativecommons.org/licenses/by-sa/3.0/';
const cc0 = 'https://creativecommons.org/publicdomain/zero/1.0/';

export const grid: Record<WasteEncyclopediaSlug, SolutionCopy> = {
  'deposit-return-systems': {
    problemTitle: 'Tukšais dzērienu iepakojums nonāk atkritumos un jauktajos konteineros',
    fixTitle: 'Depozīta sistēmas',
    problem: 'Tukšais dzērienu iepakojums nonāk atkritumos un jauktajos konteineros',
    fix: 'Nelielu depozītu par pudeli vai bundžu atmaksā, kad tukšo iepakojumu nodod savākšanas punktā. Dažas sistēmas savāc vairāk nekā 90 procentus aptvertā iepakojuma, un atkritumu apsekojumos šādu pudeļu un bundžu uz zemes ir mazāk.',
    imageAlt: 'Depozīta pudeļu un bundžu pieņemšanas automāta ievades atvere lielveikalā Krēfeldē, Vācijā.',
    sourceLabel: 'Ekonomiskās sadarbības un attīstības organizācija, depozīta sistēmas',
  },
  'extended-producer-responsibility-packaging': {
    problemTitle: 'Iepakojuma atkritumu kļūst vairāk, un to savākšanas izmaksas sedz pašvaldības',
    fixTitle: 'Ražotāju paplašinātā atbildība par iepakojumu',
    problem: 'Iepakojuma atkritumu kļūst vairāk, un to savākšanas izmaksas sedz pašvaldības',
    fix: 'Ražotāju paplašinātā atbildība nozīmē, ka uzņēmumi, kas laiž tirgū iepakojumu, atbild par to arī pēc lietošanas: maksā par savākšanu un pārstrādi vai paši tās organizē. Eiropas Savienībā iepakojuma atkritumi 2022. gadā sasniedza 186,5 kg uz iedzīvotāju.',
    imageAlt:
      'Šķirotas savākšanas konteineri Almerijā, Spānijā: papīram un kartonam, stiklam, organiskajiem atkritumiem un iepakojumam, kā arī plastmasai un metālam.',
    sourceLabel: 'Eiropas Komisija, iepakojuma atkritumi',
  },
  'e-waste-recycling': {
    problemTitle: 'Izmestās elektronikas kļūst vairāk, nekā spēj pārstrādāt oficiālā sistēma',
    fixTitle: 'Elektronisko atkritumu savākšana un pārstrāde',
    problem: 'Izmestās elektronikas kļūst vairāk, nekā spēj pārstrādāt oficiālā sistēma',
    fix: 'Dokumentēta izmesto elektroierīču savākšana un pārstrāde atgūst varu, zeltu un citus metālus. 2022. gadā pasaulē radās 62 miljardi kg elektronisko atkritumu, un 22,3 procenti no tiem tika dokumentēti kā oficiāli savākti un pārstrādāti.',
    imageAlt:
      'Sasmalcinātas iespiedplates un elektroniskās sastāvdaļas, sašķirotas materiālu atgūšanai, eksponāts Cukubā, Japānā.',
    sourceLabel: 'Starptautiskā telekomunikāciju savienība, Globālais elektronisko atkritumu monitors 2024',
  },
  'lithium-ion-battery-recycling': {
    problemTitle:
      'Kritiskie minerāli ir akumulatoros, kas pārstrādātājiem lielā apjomā nonāks tikai aptuveni no 2035. gada',
    fixTitle: 'Litija jonu akumulatoru pārstrāde',
    problem:
      'Kritiskie minerāli ir akumulatoros, kas pārstrādātājiem lielā apjomā nonāks tikai aptuveni no 2035. gada',
    fix: 'Litija jonu akumulatoru pārstrāde atgūst litiju, niķeli, kobaltu un varu: vispirms no ražošanas atlikumiem, vēlāk no akumulatoriem, kas tiek izņemti no transportlīdzekļiem un uzglabāšanas sistēmām. Pēc Starptautiskās enerģētikas aģentūras datiem pārstrādes jaudas šobrīd pārsniedz pieejamo izejvielu.',
    imageAlt: 'Atvērts elektroauto litija jonu akumulators izstādē Minhenē, redzami moduļi un vadības elektronika.',
    sourceLabel: 'Starptautiskā enerģētikas aģentūra, elektrotransportlīdzekļu akumulatori',
  },
  'food-waste-reduction': {
    problemTitle: 'Ēdamu pārtiku izmet veikalos, virtuvēs un mājās',
    fixTitle: 'Pārtikas atkritumu samazināšana',
    problem: 'Ēdamu pārtiku izmet veikalos, virtuvēs un mājās',
    fix: 'Pārtikas atkritumu samazināšana atstāj ēdienu cilvēku pārtikas ķēdē un saudzē lauksaimniecības resursus, kas jau iztērēti tā ražošanai. 2022. gadā pasaule izmeta 1,05 miljardus tonnu pārtikas, tas ir 19 procentus no patērētājiem pieejamās pārtikas.',
    imageAlt: 'Svaigi dārzeņi un augļi, kas izmesti no hipermārketa pēc vienas vai divām dienām plauktos.',
    sourceLabel: 'Apvienoto Nāciju Organizācijas Vides programma, Pārtikas atkritumu indekss 2024',
  },
  'anaerobic-digesters': {
    problemTitle: 'Pārtikas atkritumi pūst poligonos un izdala metānu',
    fixTitle: 'Anaerobās digestācijas iekārtas',
    problem: 'Pārtikas atkritumi pūst poligonos un izdala metānu',
    fix: 'Anaerobās digestācijas iekārtas noārda pārtikas atkritumus un citu organisko vielu bez skābekļa, dodot biogāzi un barības vielām bagātu digestātu. Amerikas Savienoto Valstu Vides aizsardzības aģentūra lēš, ka šādi jau apsaimnieko 43 procentus no 40 miljoniem tonnu izmestās pārtikas no ražotājiem un pārstrādātājiem.',
    imageAlt:
      'Skats no gaisa uz apaļām anaerobo digestoru tvertnēm un tehnoloģiskajām ēkām Šafdanas notekūdeņu attīrīšanas stacijā',
    sourceLabel: 'Amerikas Savienoto Valstu Vides aizsardzības aģentūra, anaerobā digestācija',
  },
  'pet-bottle-recycling': {
    problemTitle: 'Caurspīdīgās dzērienu pudeles izmanto vienreiz un pazaudē',
    fixTitle: 'Pārstrāde no pudeles pudelē',
    problem: 'Caurspīdīgās dzērienu pudeles izmanto vienreiz un pazaudē',
    fix: 'Mehāniskā pārstrāde šķiro, mazgā un pārkausē izlietotās polietilēntereftalāta pudeles, lai plastmasa atkal kļūtu par pudelēm. Eiropas Savienībā dzērienu pudelēm no šīs plastmasas no 2025. gada jāsatur vismaz 25 procenti pārstrādātas plastmasas, bet visām plastmasas dzērienu pudelēm no 2030. gada vismaz 30 procenti.',
    imageAlt:
      'Saspiestu plastmasas pudeļu ķīpu kaudzes pārstrādes rūpnīcas pagalmā Frāuenfeldē, Šveicē',
    sourceLabel: 'Eiropas Komisija, vienreizlietojamā plastmasa',
  },
  'municipal-composting': {
    problemTitle: 'Pārtikas atliekas un dārza atkritumi, ko aprok poligonos',
    fixTitle: 'Pašvaldību organikas kompostēšana',
    problem: 'Pārtikas atliekas un dārza atkritumi, ko aprok poligonos',
    fix: 'Pašvaldību kompostēšana savāc pārtikas atliekas vai dārza atkritumus un pārvērš tos kompostā vadītā procesā ar gaisa piekļuvi. 2019. gadā Amerikas Savienotajās Valstīs radās 66,2 miljoni tonnu izmestas pārtikas mazumtirdzniecībā, ēdināšanā un mājās, un tikai 5 procentus šīs pārtikas kompostēja.',
    imageAlt:
      'Liela gatava tumša komposta kaudze pašvaldības organikas objektā, tehnika un otra kaudze fonā',
    sourceLabel: 'Amerikas Savienoto Valstu Vides aizsardzības aģentūra, kompostēšana',
  },
  'landfill-gas-capture': {
    problemTitle: 'Metāns, kas izplūst no pašvaldību poligoniem',
    fixTitle: 'Poligona gāzes uztveršana un izmantošana',
    problem: 'Metāns, kas izplūst no pašvaldību poligoniem',
    fix: 'Akas un caurules novada poligona gāzi uz lāpu vai enerģijas iekārtu. 2024. gada septembrī Amerikas Savienotajās Valstīs darbojās 542 enerģijas projekti ar poligona gāzi. Uztveršana ir daļēja, un pārtika poligonos joprojām dod lielāko daļu metāna, kas nonāk gaisā.',
    imageAlt: 'Gāzes uztveršanas caurules un šļūtenes, kas iznāk caur pelēku ģeomembrānu nosegtā poligona šūnā',
    sourceLabel: 'Amerikas Savienoto Valstu Vides aizsardzības aģentūra, poligona metāna programma',
  },
};

export const detail: Record<WasteEncyclopediaSlug, WasteDetailCopy> = {
  'deposit-return-systems': {
    title: grid['deposit-return-systems'].fixTitle,
    hook: grid['deposit-return-systems'].fix,
    imageAlt: grid['deposit-return-systems'].imageAlt,
    caption: 'Depozīta pudeļu un bundžu pieņemšanas automāta ievades atvere lielveikalā Krēfeldē, Vācijā.',
    credit: `Foto: Alexis Jazz, caur Vikikrātuvi, apgriezts, licence Creative Commons Atsauce 4.0 (${ccBy}). Faila lapa: ${krefeld}`,
    what: [
      'Depozīta sistēmā pircējs, pērkot dzērienu, samaksā depozītu un saņem naudu atpakaļ, kad tukšo iepakojumu nodod savākšanas punktā. Ekonomiskās sadarbības un attīstības organizācija uzskata šādu sistēmu par vienu no ražotāju paplašinātās atbildības veidiem, ja ražotāji paši to finansē un vada. Savākšanas punktos strādā darbinieki, vai arī tur stāv automāti, kas tukšo iepakojumu pieņem automātiski.',
    ],
    why: [
      'Pēc Ekonomiskās sadarbības un attīstības organizācijas datiem dažās valstīs un reģionos ar depozīta sistēmu savāc vairāk nekā 90 procentus aptvertā iepakojuma, bet atkritumu apsekojumos depozīta iepakojuma skaits samazinājies par lielumu no 40 līdz 90 procentiem. Vācijā, Lietuvā un Norvēģijā depozīta sistēma darbojas līdzās ražotāju pienākumam pieņemt iepakojumu atpakaļ. Eiropas Komisija min mērķi atsevišķi savākt 77 procentus vienreizlietojamo plastmasas pudeļu līdz 2025. gadam un 90 procentus līdz 2029. gadam.',
    ],
    read: [
      'Atgriešanas rādītājs rāda, kāda daļa pārdotā iepakojuma ar depozītu ir atgriezta, saņemot depozītu atpakaļ. Tajā pašā analīzē teikts, ka depozīta apmērs ietekmē pircēju vēlmi piedalīties un ir saistīts ar augstāku atgriešanas rādītāju, bet diagrammā tirgi ar augstāku minimālo depozītu uzrāda augstāku atgriešanas rādītāju. Neizmantotie depozīti var daļēji segt sistēmas darbības izmaksas, un analīze iesaka apsvērt savākšanas mērķus vai nodokli, kas piesaistīts savākšanas rādītājam, lai operatori tiektos uz augstu atgriešanas rādītāju un tikai daļēji paļautos uz neizmantotajiem depozītiem.',
    ],
    limits: [
      'Salīdzinājumā ar savākšanu pie mājām katra papildu iepakojuma vienības savākšana depozīta sistēmā parasti izmaksā vairāk, un ieņēmumi no materiāla pārdošanas vairumā gadījumu sedz tikai daļu izmaksu, tāpēc šādām sistēmām parasti vajag ražotāju maksājumus vai valsts atbalstu. Taras pieņemšanas automāti prasa lielus kapitālieguldījumus. Tur, kur jau darbojas iepakojuma savākšana pie mājām, depozīta sistēma šai shēmai atņem vērtīgu materiālu, tāpēc noteikumos jānosaka, kuri produkti pieder pie kuras shēmas, un katrai precei jāietilpst tikai vienā no tām.',
    ],
    sources: [
      {
        label:
          'Ekonomiskās sadarbības un attīstības organizācija: depozīta atmaksas sistēmas un to mijiedarbība ar papildu obligātajiem ražotāju paplašinātās atbildības pasākumiem (Organisation for Economic Co-operation and Development (OECD): Deposit-refund systems and the interplay with additional mandatory extended producer responsibility policies)',
        url: src('deposit-return-systems', 0),
      },
      {
        label:
          'Ekonomiskās sadarbības un attīstības organizācija: depozīta atmaksas sistēmas un to mijiedarbība ar papildu obligātajiem ražotāju paplašinātās atbildības pasākumiem, vides darba dokuments Nr. 208, dokuments (Organisation for Economic Co-operation and Development (OECD): Deposit-refund systems and the interplay with additional mandatory extended producer responsibility policies, OECD Environment Working Papers No. 208 (PDF))',
        url: src('deposit-return-systems', 1),
      },
      {
        label: 'Eiropas Komisija: vienreizlietojamā plastmasa (European Commission: Single-use plastics)',
        url: src('deposit-return-systems', 2),
      },
    ],
  },
  'extended-producer-responsibility-packaging': {
    title: grid['extended-producer-responsibility-packaging'].fixTitle,
    hook: grid['extended-producer-responsibility-packaging'].fix,
    imageAlt: grid['extended-producer-responsibility-packaging'].imageAlt,
    caption:
      'Šķirotas savākšanas konteineri Almerijā, Spānijā: papīram un kartonam, stiklam, organiskajiem atkritumiem un iepakojumam, kā arī plastmasai un metālam.',
    credit: `Foto: Schumi4ever, caur Vikikrātuvi, licence Creative Commons Atsauce, tādi paši noteikumi 4.0 (${ccBySa4}). Faila lapa: ${almeria}`,
    what: [
      'Ražotāju paplašinātā atbildība ir politikas pieeja, kurā ražotāji atbild par saviem izstrādājumiem visā to dzīves ciklā, arī pēc tam, kad patērētāji tos izmet. Ekonomiskās sadarbības un attīstības organizācija to raksturo kā atbildības par produktiem pārnešanu no pašvaldībām un patērētājiem uz ražotājiem. Ražotājs šo pienākumu var pildīt, nodrošinot naudu, pārņemot no pašvaldībām savākšanas un šķirošanas organizēšanu, kā bieži notiek ar iepakojumu, vai darot abus. Visbiežāk ražotāji darbojas kopīgi ražotāju atbildības organizācijās.',
    ],
    why: [
      'Pēc Eiropas Komisijas datiem iepakojuma atkritumi Eiropas Savienībā 2022. gadā sasniedza rekordaugstus 186,5 kg uz iedzīvotāju, un iepakojums veido gandrīz pusi no visiem jūras atkritumiem. Regula par iepakojumu un iepakojuma atkritumiem, kas stājusies spēkā 2025. gada 11. februārī un tiek piemērota no 2026. gada 12. augusta, aizstāj 1994. gada direktīvu ar kopīgiem noteikumiem par dizainu, pārstrādāto materiālu saturu, atkritumu novēršanu, atkalizmantošanu, savākšanu un pārstrādi. Pārskats, ko Ekonomiskās sadarbības un attīstības organizācija apkopoja 2016. gadā, saskaitīja aptuveni 400 darbojošos ražotāju paplašinātās atbildības sistēmu: lielākā grupa ir elektronika (35 procenti), bet iepakojums un riepas katrs veido 17 procentus. Dažās valstīs, piemēram, Francijā, pierādījumi liecina, ka šādas sistēmas daļu atkritumu apsaimniekošanas finansiālā sloga ir pārnesušas no pašvaldībām un nodokļu maksātājiem uz ražotājiem.',
    ],
    read: [
      'Ražotāju paplašinātā atbildība var būt brīvprātīga vai likumā noteikta, un tā var balstīties uz pienākumu pieņemt produktus atpakaļ, depozīta atmaksas sistēmām vai iepriekš maksājamām atkritumu apsaimniekošanas nodevām. Pienākums pieņemt produktus atpakaļ ir visbiežāk lietotais instruments: uz to attiecas gandrīz trīs ceturtdaļas aptaujāto sistēmu. Šīs organizācijas 2001. gada pamatprincipi paredz, ka sistēmām jādod ražotājiem stimuli mainīt izstrādājumu dizainu.',
    ],
    limits: [
      'Šādu sistēmu ietekmi novērtēt ir grūti: trūkst datu, to ietekmi grūti nodalīt no citiem faktoriem, un pašas sistēmas ir pārāk dažādas, lai tās salīdzinātu. Organizācija norāda, ka dažās valstīs un nozarēs tās ir veicinājušas atkritumu novēršanu, piemēram, ekodizainu, taču reti ar to pietiek, lai to izraisītu pašas vien. Aptuveni 400 sistēmu skaits ņemts no pārskata, kas apkopots 2016. gadā.',
    ],
    sources: [
      {
        label: 'Eiropas Komisija: iepakojuma atkritumi (European Commission: Packaging waste)',
        url: src('extended-producer-responsibility-packaging', 0),
      },
      {
        label:
          'Ekonomiskās sadarbības un attīstības organizācija: ražotāju paplašinātā atbildība un ekonomiskie instrumenti (Organisation for Economic Co-operation and Development (OECD): Extended producer responsibility and economic instruments)',
        url: src('extended-producer-responsibility-packaging', 1),
      },
      {
        label:
          'Ekonomiskās sadarbības un attīstības organizācija: ražotāju paplašinātā atbildība, pamatfakti un galvenie principi, vides politikas dokuments Nr. 41 (2024) (Organisation for Economic Co-operation and Development (OECD): Extended Producer Responsibility: Basic facts and key principles, OECD Environment Policy Papers No. 41 (2024))',
        url: src('extended-producer-responsibility-packaging', 2),
      },
      {
        label:
          'Ekonomiskās sadarbības un attīstības organizācija: ražotāju paplašinātā atbildība, galvenie secinājumi (2016, dokuments) (Organisation for Economic Co-operation and Development (OECD): Extended Producer Responsibility: Policy Highlights (2016, PDF))',
        url: src('extended-producer-responsibility-packaging', 3),
      },
    ],
  },
  'e-waste-recycling': {
    title: grid['e-waste-recycling'].fixTitle,
    hook: grid['e-waste-recycling'].fix,
    imageAlt: grid['e-waste-recycling'].imageAlt,
    caption:
      'Sasmalcinātas iespiedplates un elektroniskās sastāvdaļas, sašķirotas materiālu atgūšanai, eksponāts Cukubā, Japānā.',
    credit: `Foto: Syced, caur Vikikrātuvi, nodošana publiskajā domēnā Creative Commons Zero (${cc0}). Faila lapa: ${tsukuba}`,
    what: [
      'Elektroniskie atkritumi ir izmesti elektriskie un elektroniskie izstrādājumi, sākot no tālruņiem un klēpjdatoriem līdz lielām sadzīves ierīcēm. Monitors uzskata elektroniskos atkritumus par pārstrādātiem tikai tad, ja tie dokumentēti kā oficiāli savākti un pārstrādāti videi drošā veidā. Ziņojumu «Globālais elektronisko atkritumu monitors» sagatavo Starptautiskā telekomunikāciju savienība un Apvienoto Nāciju Organizācijas Mācību un pētījumu institūts, un tā 2024. gada izdevums aptver 2022. gadu.',
    ],
    why: [
      '2022. gadā pasaulē radās rekordliels elektronisko atkritumu apjoms: 62 miljardi kg jeb vidēji 7,8 kg uz cilvēku. Tikai 22,3 procenti (13,8 miljardi kg) tika dokumentēti kā oficiāli savākti un pārstrādāti. Kopš 2010. gada, kad radās 34 miljardi kg, šis apjoms aug vidēji par 2,3 miljardiem kg gadā, bet dokumentētā oficiālā savākšana un pārstrāde pieauga no 8 miljardiem kg vidēji par 0,5 miljardiem kg gadā. Tāpēc atkritumu rašanās pieaugums apsteidz oficiālās pārstrādes pieaugumu gandrīz 5 reizes. Metālu vērtība 2022. gada elektroniskajos atkritumos novērtēta 91 miljarda ASV dolāru apmērā, tostarp varš (19 miljardi), zelts (15 miljardi) un dzelzs (16 miljardi).',
    ],
    read: [
      'Skaitlis 22,3 procenti ietver tikai tos elektroniskos atkritumus, kas dokumentēti kā oficiāli savākti un pārstrādāti; pārējo, pēc Monitora aplēsēm, izmeta kopā ar sadzīves atkritumiem, savāca un pārstrādāja ārpus oficiālajām sistēmām vai apsaimniekoja galvenokārt neformālais sektors. Savākšanas un pārstrādes rādītāji parasti ir augstākie smagākām un apjomīgākām ierīcēm, piemēram, lielajām ierīcēm, siltuma apmaiņas iekārtām un ekrāniem, bet mazo ierīču, piemēram, rotaļlietu, mikroviļņu krāsniņu, putekļsūcēju un e-cigarešu, pārstrāde joprojām ir ļoti zema, pasaulē tikai 12 procentu apmērā. No reģioniem augstākā dokumentētā savākšana un pārstrāde ir Eiropā: 7,53 kg uz cilvēku.',
    ],
    limits: [
      'Nodaļā par Āziju Monitors norāda, ka neformālie darbinieki bieži strādā ar ierobežotiem resursiem un bez pienācīgiem aizsarglīdzekļiem, tāpēc saskaras ar bīstamām ķimikālijām, bet prasībām neatbilstoša elektronisko atkritumu apsaimniekošana katru gadu vidē izdala 58 tūkstošus kg dzīvsudraba un 45 miljonus kg plastmasas ar bromētiem liesmas slāpētājiem. Starptautiskie tirdzniecības kodi jaunas un lietotas ierīces apzīmē vienādi, kas paver ceļu nelikumīgu piegāžu kļūdainai klasifikācijai. Tā kā skaitlis 22,3 procenti ietver tikai dokumentētu oficiālu savākšanu un pārstrādi, plūsmas ārpus oficiālās sistēmas ir aplēses.',
    ],
    sources: [
      {
        label:
          'Starptautiskā telekomunikāciju savienība: Globālais elektronisko atkritumu monitors 2024 (International Telecommunication Union (ITU): The Global E-waste Monitor 2024)',
        url: src('e-waste-recycling', 0),
      },
      {
        label:
          'Starptautiskā telekomunikāciju savienība un Apvienoto Nāciju Organizācijas Mācību un pētījumu institūts: Globālais elektronisko atkritumu monitors 2024, dokuments (International Telecommunication Union (ITU) and United Nations Institute for Training and Research (UNITAR): Global E-waste Monitor 2024 (PDF))',
        url: src('e-waste-recycling', 1),
      },
      {
        label:
          'Starptautiskā telekomunikāciju savienība: Globālais elektronisko atkritumu monitors 2024, publikācijas lapa (International Telecommunication Union (ITU): Global E-waste Monitor 2024 (publication page))',
        url: src('e-waste-recycling', 2),
      },
    ],
  },
  'lithium-ion-battery-recycling': {
    title: grid['lithium-ion-battery-recycling'].fixTitle,
    hook: grid['lithium-ion-battery-recycling'].fix,
    imageAlt: grid['lithium-ion-battery-recycling'].imageAlt,
    caption: 'Atvērts elektroauto litija jonu akumulators izstādē Minhenē, redzami moduļi un vadības elektronika.',
    credit: `Foto: RudolfSimon, caur Vikikrātuvi, licence Creative Commons Atsauce, tādi paši noteikumi 3.0 (${ccBySa3}). Faila lapa: ${munich}`,
    what: [
      'Litija jonu akumulatoru pārstrāde apstrādā lietotus elementus un blokus, lai atgūtu metālus jauniem akumulatoriem un citiem mērķiem. Šodien tā balstās galvenokārt uz ražošanas atlikumiem, kas rodas, ražojot elementus un komponentus. Elektrotransportlīdzekļu un enerģijas uzglabāšanas sistēmu akumulatori kļūs par galveno izejvielu tikai ap 2035. gadu, jo gandrīz visi pēdējos gados uzstādītie joprojām tiek lietoti, un tas rada aptuveni 15 gadu laika nobīdi.',
    ],
    why: [
      'Starptautiskā enerģētikas aģentūra ziņo, ka Ķīnā atrodas vairāk nekā 85 procenti pasaules pārstrādes jaudu, bet jaudas pasaulē kopumā lielā mērā pārsniedz pieejamo izejvielu. Ražošanas atlikumi 2030. gadā joprojām veido divas trešdaļas no pieejamās pārstrādes izejvielas. No 2035. gada elektrotransportlīdzekļu un uzglabāšanas sistēmu akumulatori, kas beiguši kalpot, kļūst par lielāko avotu un līdz 2050. gadam veido vairāk nekā 90 procentus pieejamās izejvielas. Scenārijā, kurā tiek sasniegti valstu klimata mērķi, plaša pārstrāde var samazināt litija un niķeļa pieprasījumu par 25 procentiem un kobalta pieprasījumu par 40 procentiem 2050. gadā. Eiropas Komisija norāda, ka pasaules pieprasījums pēc akumulatoriem līdz 2030. gadam pieaugs 14 reizes un Eiropas Savienībai var piederēt 17 procenti no tā.',
    ],
    read: [
      'Šie skaitļi apraksta materiāla plūsmas: šodien izejviela galvenokārt nāk no rūpnīcām ražošanas atlikumu veidā un tikai vēlāk nāks no akumulatoriem, kas beiguši kalpot. Eiropas Savienības Akumulatoru regula stājās spēkā 2023. gada 17. augustā un tiek piemērota no 2024. gada 18. februāra, bet atsevišķas prasības tiek ieviestas pakāpeniski līdz 2031. gadam; tās mērķis ir panākt, lai akumulatori būtu ilgtspējīgi visā to dzīves ciklā, no izejvielu iegūšanas līdz savākšanai un pārstrādei. Ķīmiskajiem sastāviem ar mazāku materiālu vērtību, piemēram, litija dzelzs fosfātam, var būt vajadzīgi citi biznesa modeļi un īpaši noteikumi, lai lietotos akumulatorus pareizi savāktu un apstrādātu. Modeļos ar samaksu par pakalpojumu pārstrādātājam maksā par pakalpojumu, bet pasūtītājs saglabā īpašumtiesības uz atgūtajiem materiāliem; īpaši efektīvi tas ir kopā ar pasākumiem, kas atbildību par akumulatoriem to kalpošanas beigās uzliek automobiļu vai akumulatoru ražotājiem.',
    ],
    limits: [
      'Starptautiskā enerģētikas aģentūra pārstrādes ieguldījumu akumulatoru nozares minerālu vajadzību apmierināšanā šodien dēvē par ierobežotu, un 2050. gada scenāriju skaitļi ir atkarīgi no pārstrādes iekārtu paplašināšanas un lietoto akumulatoru savākšanas rādītāju paaugstināšanas. Līdz 2025. gada augustam melnās masas, metālu bagātā pārstrādes pulvera, imports Ķīnā bija aizliegts; kopš tā laika augstas kvalitātes melnās masas imports ir atļauts, bet noteikumi citās valstīs var ierobežot šo plūsmu. Lietotiem elektroauto, pārvietojoties starp valstīm, vajadzīgas piemērotas dzīves cikla beigu stratēģijas.',
    ],
    sources: [
      {
        label:
          'Starptautiskā enerģētikas aģentūra: elektrotransportlīdzekļu akumulatori, «Globālais elektrotransportlīdzekļu pārskats 2026» (International Energy Agency (IEA): Electric vehicle batteries, Global EV Outlook 2026)',
        url: src('lithium-ion-battery-recycling', 0),
      },
      {
        label:
          'Starptautiskā enerģētikas aģentūra: kritisko minerālu pārstrāde, kopsavilkums (International Energy Agency (IEA): Recycling of Critical Minerals, executive summary)',
        url: src('lithium-ion-battery-recycling', 1),
      },
      {
        label:
          'Starptautiskā enerģētikas aģentūra: elektrotransportlīdzekļu akumulatoru piegādes ķēdes ilgtspēja (International Energy Agency (IEA): EV Battery Supply Chain Sustainability)',
        url: src('lithium-ion-battery-recycling', 2),
      },
      {
        label: 'Eiropas Komisija: akumulatori (European Commission: Batteries)',
        url: src('lithium-ion-battery-recycling', 3),
      },
    ],
  },
  'food-waste-reduction': {
    title: grid['food-waste-reduction'].fixTitle,
    hook: grid['food-waste-reduction'].fix,
    imageAlt: grid['food-waste-reduction'].imageAlt,
    caption: 'Svaigi dārzeņi un augļi, kas izmesti no hipermārketa pēc vienas vai divām dienām plauktos.',
    credit: `Foto: Foerster, caur Vikikrātuvi, nodošana publiskajā domēnā Creative Commons Zero (${cc0}). Faila lapa: ${produce}`,
    what: [
      'Pārtikas atkritumu samazināšana nozīmē, ka ēdama pārtika veikalos, restorānos un mājās tiek izmantota paredzētajā veidā, bet citiem lietojumiem nodod tikai neizbēgamās atliekas. Apvienoto Nāciju Organizācijas Vides programma savā Pārtikas atkritumu indeksā seko pārtikas atkritumiem mazumtirdzniecībā, ēdināšanā un mājsaimniecībās. Ilgtspējīgas attīstības mērķu uzdevums ir līdz 2030. gadam uz pusi samazināt pasaules pārtikas atkritumus uz vienu iedzīvotāju mazumtirdzniecības un patērētāju līmenī. Amerikas Savienoto Valstu Vides aizsardzības aģentūra savā izmesta ēdiena skalā sakārto iespējas: atkritumu novēršana, ēdiena nodošana vajadzīgajiem un tā pārstrāde jaunos produktos ir visvēlamākie, bet apglabāšana poligonos, sadedzināšana un novadīšana kanalizācijā ir vismazāk vēlamie.',
    ],
    why: [
      '2022. gadā pasaule izmeta aptuveni 1,05 miljardus tonnu pārtikas mazumtirdzniecībā, ēdināšanā un mājsaimniecībās, tas ir 19 procentus no patērētājiem pieejamās pārtikas. Mājsaimniecības izmeta 631 miljonu tonnu (60 procentus), ēdināšana 290 miljonus tonnu, mazumtirdzniecība 131 miljonu tonnu. Uz vienu cilvēku tas ir 132 kg gadā, no tiem 79 kg izmet mājsaimniecībās. Ja vismaz ceturtā daļa mājsaimniecību izmestās pārtikas bija ēdama, ko ziņojums dēvē par ļoti piesardzīgu vērtējumu, tas ir līdzvērtīgi 1 miljardam maltīšu, kas tiek izmestas katru dienu. Pārtikas atkritumi rada aptuveni no 8 līdz 10 procentiem pasaules siltumnīcefekta gāzu emisiju, ja ieskaita gan zudumus, gan atkritumus. Amerikas Savienotajās Valstīs no 30 līdz 40 procentiem pārtikas piedāvājuma paliek neapēsta, un valsts mērķis ir līdz 2030. gadam uz pusi samazināt pārtikas zudumus un atkritumus.',
    ],
    read: [
      'Izmesta ēdiena skala sakārto iespējas no vēlamākās līdz mazāk vēlamajai: novēršana, nodošana vajadzīgajiem un pārstrāde jaunos produktos atstāj ēdienu ēdienu, bet kompostēšana un anaerobā pārstrāde atgūst barības vielas un enerģiju no atliekām. Šajos 1,05 miljardos tonnu ietilpst arī neēdamās daļas, kas nāk līdzi pārtikai, bet uzskaitīta tikai mazumtirdzniecība, ēdināšana un mājsaimniecības. Šīs tonnas pievienojas aptuveni 13 procentiem pasaules pārtikas, kas tiek zaudēti piegādes ķēdē pirms mazumtirdzniecības.',
    ],
    limits: [
      'Mājsaimniecību dati ir uzlabojušies visvairāk: 194 datu punkti no 93 valstīm, un 85 procenti pasaules iedzīvotāju dzīvo valstī, kurā ir vismaz daži dati par mājsaimniecību pārtikas atkritumiem. Dati par mazumtirdzniecību un ēdināšanu mainījušies maz, bet precīzu valsts mēroga datu ārpus augsta ienākuma valstīm joprojām trūkst, tāpēc pasaules rādītājs paliek aplēse. Ilgtspējīgas attīstības mērķu uzdevums aptver mazumtirdzniecību un patērētājus, bet 13 procentus, kas tiek zaudēti agrāk piegādes ķēdē, uzskaita atsevišķi.',
    ],
    sources: [
      {
        label:
          'Apvienoto Nāciju Organizācijas Vides programma: Pārtikas atkritumu indeksa ziņojums 2024 (United Nations Environment Programme (UNEP): Food Waste Index Report 2024)',
        url: src('food-waste-reduction', 0),
      },
      {
        label:
          'Apvienoto Nāciju Organizācijas Vides programma: Pārtikas atkritumu indeksa ziņojums 2024, dokuments (United Nations Environment Programme (UNEP): Food Waste Index Report 2024 (PDF))',
        url: src('food-waste-reduction', 1),
      },
      {
        label:
          'Apvienoto Nāciju Organizācijas Vides programma: Pārtikas atkritumu indeksa ziņojums 2024, galvenie secinājumi, dokuments (United Nations Environment Programme (UNEP): Food Waste Index Report 2024, Key messages (PDF))',
        url: src('food-waste-reduction', 2),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: izmesta ēdiena skala (United States Environmental Protection Agency (EPA): Wasted Food Scale)',
        url: src('food-waste-reduction', 3),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: Amerikas Savienoto Valstu 2030. gada mērķis pārtikas zudumu un atkritumu samazināšanai (United States Environmental Protection Agency (EPA): United States 2030 Food Loss and Waste Reduction Goal)',
        url: src('food-waste-reduction', 4),
      },
    ],
  },
  'anaerobic-digesters': {
    title: grid['anaerobic-digesters'].fixTitle,
    hook: grid['anaerobic-digesters'].fix,
    imageAlt: grid['anaerobic-digesters'].imageAlt,
    caption:
      'Anaerobās digestācijas iekārtas Šafdanas notekūdeņu attīrīšanas stacijā Izraēlā, 2017. gada jūnijā. Šajā lapā nav šīs stacijas darbības rādītāju: skaitļi nāk no Amerikas Savienoto Valstu aptaujām par digestoriem, kas pieņem pārtikas atkritumus.',
    credit: `Foto: Shosh27, caur Vikikrātuvi, samazināts, licence Creative Commons Atsauce 4.0 (${ccBy}). Faila lapa: ${shafdan}`,
    what: [
      'Anaerobā digestācija ir process, kurā mikroorganismi bez skābekļa noārda organiskus materiālus, piemēram, pārtikas atkritumus, taukus, kūtsmēslus un notekūdeņu nogulsnes. Uzbūvētā tvertne vai nosegtā lagūna, kur tas notiek, saucas digestors. Process dod divus produktus: biogāzi, kas galvenokārt sastāv no metāna un oglekļa dioksīda, un digestātu, mitru atlikumu, ko parasti sadala cietajā un šķidrajā daļā. Kopdigestācija nozīmē vairāku izejvielu apstrādi vienā digestorā, piemēram, pārtikas atkritumus kopā ar kūtsmēsliem vai notekūdeņu nogulsnēm. Amerikas Savienoto Valstu Vides aizsardzības aģentūra raksta, ka pamatprocess ir tas pats, ja stacija galvenokārt pieņem pārtikas atkritumus, saimniecību kūtsmēslus vai notekūdeņu nogulsnes.',
    ],
    why: [
      'Amerikas Savienoto Valstu Vides aizsardzības aģentūra savā izmestās pārtikas skalā anaerobo digestāciju ar digestāta lietderīgu izmantošanu liek augstāk par kompostēšanu un krietni augstāk par apglabāšanu, sadedzināšanu un ēdiena novadīšanu kanalizācijā. Amerikas Savienotajās Valstīs aģentūra lēš, ka no 40 miljoniem tonnu izmestās pārtikas no ražotājiem un pārstrādātājiem 43 procentus apsaimnieko ar anaerobo digestāciju. No 66 miljoniem tonnu, kas rodas mazumtirdzniecībā, ēdināšanā un mājsaimniecībās, šādi nonāk tikai aptuveni 1 procents, kamēr 75 procentus apglabā vai sadedzina un 24 procenti iet citos ceļos. Aģentūra arī lēš, ka pārtika veido 24 procentus materiāla pašvaldību poligonos un atbild par 58 procentiem poligonu metāna emisiju atmosfērā, jo tā ātri sadalās un liela daļa šī metāna aizplūst, pirms to pagūst savākt gāzes akas.',
      '2024. gadā aģentūra saskaitīja 313 digestorus Amerikas Savienotajās Valstīs, kas pieņem pārtikas atkritumus: 96 atsevišķas stacijas, 89 saimniecību kopdigestācijas iekārtas un 128 sistēmas pie notekūdeņu attīrīšanas stacijām. Šis skaits pieauga no 154 2017. gadā. Pēdējā aptaujā 65 strādājošas stacijas 29 štatos ziņoja, ka 2022. gadā pārstrādāja 16 021 588 tonnas pārtikas atkritumu un 2023. gadā 7 681 322 tonnas. Bez dzērienu ražošanas atkritumiem kopsummas bija 1 357 046 tonnas un 1 428 154 tonnas. Stacijas, kas atbildēja, saražoja biogāzi, kas atbilst 49 megavatiem 2022. gadā un 51 megavatam 2023. gadā, un pēc aģentūras pārrēķina ar to pietiek, lai gadu apgādātu 30 087 un 31 336 mājas.',
    ],
    read: [
      'Aptaujas kopsummas samazina valsts plūsmu, jo atbildēja tikai 21 procents strādājošo staciju. Gandrīz puse atsevišķo staciju, kas atbildēja, atrodas pie alus darītavām un pieņem alus darītavu atkritumus, kas ir smagi, jo galvenokārt sastāv no ūdens, tāpēc alus darītavu tonnāžas kritums lielā mērā izskaidro kritumu no 2022. gada uz 2023. gadu. Lielākā daļa staciju pārtikas atkritumus kopdigestē ar citu organisko vielu: notekūdeņu stacijas galvenokārt pieņem notekūdeņu nogulsnes, bet saimniecību iekārtas galvenokārt kūtsmēslus. No 44 respondentiem 55 procenti teica, ka viņiem ir brīva jauda izejvielai no ārpuses. No 60 respondentiem 80 procenti iekasēja pieņemšanas maksu; 2023. gadā mediānā maksa starp stacijām, kas sniedza skaitļus, bija 22,23 Amerikas Savienoto Valstu dolāri par tonnu, bet vidējā 32,27 dolāri. No 55 stacijām 84 procenti attīrīja biogāzi, visbiežāk atdalot sērūdeņradi, sēru un mitrumu. No 62 stacijām 84 procenti sadedzināja lāpā daļu vai visu gāzi. Lielākā daļa sistēmu aptaujā, 52 no 60, bija mitras un mezofīlas.',
    ],
    limits: [
      'Atkritumu novēršana, pārtikas nodošana tiem, kam tā vajadzīga, un tās pārstrāde jaunos produktos joprojām stāv augstāk par digestāciju, jo atstāj ēdienu kā ēdienu. Digestācija palīdz tikai tad, ja atlikušo digestātu izmanto, piemēram, kā mēslojumu vai augsnes piedevu; ja to apglabā, barības vielas zūd. Atbilžu īpatsvars aptaujās ir krities, un aģentūra raksta, ka dažādu gadu kopsummas nevajadzētu lasīt kā tendenci. Saimniecību digestori, kas galvenokārt dod elektrību vai gāzi cauruļvadiem, pieder lapai par saimniecību biogāzi. Iepakojums, smiltis un nepareizs izejvielu maisījums joprojām ierobežo, cik daudz pārtikas atkritumu stacija var pieņemt.',
    ],
    sources: [
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: anaerobā digestācija (United States Environmental Protection Agency (EPA): Anaerobic Digestion (AD))',
        url: src('anaerobic-digesters', 0),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: pamatinformācija par anaerobo digestāciju (United States Environmental Protection Agency (EPA): Basic Information about Anaerobic Digestion)',
        url: src('anaerobic-digesters', 1),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: anaerobās digestācijas datu vākšanas projekts (United States Environmental Protection Agency (EPA): Anaerobic Digestion Data Collection Project)',
        url: src('anaerobic-digesters', 2),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: anaerobās digestācijas iekārtas, kas pārstrādā pārtikas atkritumus Amerikas Savienotajās Valstīs 2022. un 2023. gadā (United States Environmental Protection Agency (EPA): Anaerobic Digestion Facilities Processing Food Waste in the U.S. (2022 and 2023))',
        url: src('anaerobic-digesters', 3),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: izmestās pārtikas skala (United States Environmental Protection Agency (EPA): Wasted Food Scale)',
        url: src('anaerobic-digesters', 4),
      },
    ],
  },
  'pet-bottle-recycling': {
    title: grid['pet-bottle-recycling'].fixTitle,
    hook: grid['pet-bottle-recycling'].fix,
    imageAlt: grid['pet-bottle-recycling'].imageAlt,
    caption:
      'Saspiestu polietilēntereftalāta dzērienu pudeļu ķīpas pārstrādes uzņēmumā Frāuenfeldē, Šveicē, 2021. gadā.',
    credit: `Foto: JoachimKohler-HB, caur Vikikrātuvi, licence Creative Commons Atsauce, tādi paši noteikumi 4.0 (${ccBySa4}). Faila lapa: ${frauenfeld}`,
    what: [
      'Pārstrāde no pudeles pudelē ņem izlietotas polietilēntereftalāta pudeles, caurspīdīgu plastmasu ar sveķu kodu 1, un atkal taisa no tām pudeles, kas der pārtikai. Mehāniskā pārstrāde, joprojām galvenā metode, atdala pudeles, mazgā tās, samaļ pārslās un pārkausē pārslas granulās. Amerikas Savienoto Valstu Vides aizsardzības aģentūra raksta, ka tuvās infrasarkanās gaismas šķirotāji var atdalīt šo plastmasu no citām plastmasām, bet etiķete pa visu virsmu var tos maldināt, un melnu plastmasu tie šķirot nespēj. Eiropas Savienībā pārstrādātai plastmasai, kas paredzēta saskarei ar pārtiku, jātop atļautā procesā. Polietilēntereftalāta mehāniskā pārstrāde ir viena no divām pārstrādes tehnoloģijām, kas jau atzītas par piemērotām, un katram procesam plastmasa jāattīra līdz drošības līmenim, kas noteikts kopā ar Eiropas Pārtikas nekaitīguma iestādi.',
    ],
    why: [
      'Eiropas Komisija raksta, ka vienreizlietojamie plastmasas izstrādājumi veido pusi no jūras atkritumiem Eiropas pludmalēs. No 2025. gada dalībvalstīm atsevišķi jāsavāc 77 procenti plastmasas pudeļu, bet līdz 2029. gadam 90 procenti; dzērienu pudelēm, kas galvenokārt izgatavotas no polietilēntereftalāta, jāsatur vismaz 25 procenti pārstrādātas plastmasas, bet no 2030. gada visām plastmasas dzērienu pudelēm vismaz 30 procenti. Eurostat ziņo, ka 2022. gadā Eiropas Savienība pārstrādāja 41 procentu plastmasas iepakojuma atkritumu, kamēr 2012. gadā šī daļa bija 38 procenti. Tajā gadā uz vienu iedzīvotāju radās 36,1 kilograms plastmasas iepakojuma atkritumu, no kuriem pārstrādāja 14,7 kilogramus. Komisijas iepakojuma lapā vēlāk ierakstīts, ka 2024. gadā pārstrādāja 42,4 procentus plastmasas iepakojuma atkritumu. Amerikas Savienotajās Valstīs Vides aizsardzības aģentūra ziņo, ka 2018. gadā pārstrādāja 29,1 procentu polietilēntereftalāta pudeļu un burku, kamēr no visas plastmasas pašvaldību atkritumos pārstrādāja tikai 8,7 procentus.',
    ],
    read: [
      'Pārstrādes rādītājs nav tas pats, kas pārstrādātā materiāla saturs jaunā pudelē. Savākšana un šķirošana izšķir, cik daudz tīras plastmasas nonāk pie pārstrādātāja. Depozīta sistēmas, kurām ir sava lapa, ir viens veids, kā celt savākšanas kvalitāti. Pārstrādāts polietilēntereftalāts iet arī šķiedrā, lentē un paplātēs, tāpēc ne katra pārstrādātā pudele kļūst par jaunu pudeli. Noteikumi par saskari ar pārtiku koncentrējas uz pārstrādes rūpnīcu: kontrolieri pārbauda, vai izejviela, iekārtas un darba apstākļi atbilst atļautajam procesam, jo iepriekš nevar zināt visus iespējamos piesārņotājus savāktajā plastmasā.',
    ],
    limits: [
      'Mehāniskā pārstrāde nepieņems jebkuru pudeli. Jauktas krāsas, etiķetes, vāciņi no citām plastmasām un ēdiena atlikumi samazina iznākumu. Plastmasa arī nolietojas no karstuma, gaismas un lietošanas, tāpēc to var pārstrādāt tikai ierobežotu reižu skaitu, pirms sveķi sadalās. Amerikas Savienoto Valstu Vides aizsardzības aģentūra raksta, ka ķīmiskā un termiskā pārstrāde vēl nav plaši izplatīta. Augstāki savākšanas mērķi un noteikumi par pārstrādātā materiāla saturu paši par sevi nesamazina jauno pudeļu skaitu tirgū. Ellen MacArthur fonds uzskata pārstrādi par vienu daļu no aprites sistēmas, kurai arī jāizslēdz nevajadzīgs iepakojums un jāpaplašina atkārtota izmantošana.',
    ],
    sources: [
      {
        label: 'Eiropas Komisija: vienreizlietojamā plastmasa (European Commission: Single-use plastics)',
        url: src('pet-bottle-recycling', 0),
      },
      {
        label: 'Eiropas Komisija: iepakojuma atkritumi (European Commission: Packaging waste)',
        url: src('pet-bottle-recycling', 1),
      },
      {
        label:
          'Eurostat: 2022. gadā pārstrādāti 41 procents plastmasas iepakojuma atkritumu (Eurostat: 41% of plastic packaging waste recycled in 2022)',
        url: src('pet-bottle-recycling', 2),
      },
      {
        label:
          'Eiropas Komisija: plastmasas pārstrāde saskarei ar pārtiku (European Commission: Plastic recycling for food contact)',
        url: src('pet-bottle-recycling', 3),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: plastmasas, dati par materiāliem (United States Environmental Protection Agency (EPA): Plastics, material-specific data)',
        url: src('pet-bottle-recycling', 4),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: padziļināta plastmasu pārstrāde (United States Environmental Protection Agency (EPA): Advanced recycling of plastics)',
        url: src('pet-bottle-recycling', 5),
      },
      {
        label:
          'Ellen MacArthur fonds: plastmasas piesārņojuma novēršana ar aprites ekonomiku (Ellen MacArthur Foundation: Designing out plastic pollution with the circular economy)',
        url: src('pet-bottle-recycling', 6),
      },
    ],
  },
  'municipal-composting': {
    title: grid['municipal-composting'].fixTitle,
    hook: grid['municipal-composting'].fix,
    imageAlt: grid['municipal-composting'].imageAlt,
    caption:
      'Pašvaldības komposta kaudze no pārtikas atliekām un dārza atkritumiem Sanfrancisko. Fotogrāfijā redzams gatavs komposts pilsētas organikas objektā; skaitļi šajā lapā nāk no Amerikas Savienoto Valstu un Eiropas Savienības avotiem, nevis no šī objekta.',
    credit: `Foto: Ckgurney, caur Vikikrātuvi, licence Creative Commons Atsauce, tādi paši noteikumi 3.0 (${ccBySa3}). Faila lapa: ${recology}`,
    what: [
      'Kompostēšana ir vadīta organisko materiālu sadalīšanās ar mikroorganismiem, piekļūstot gaisam. Amerikas Savienoto Valstu Vides aizsardzības aģentūra definē kompostu kā bioloģiski stabilu augsnes piedevu, kas iegūta šādā veidā. Pašvaldību kompostēšana ir vietējās pašvaldības programma, kas savāc dārza atkritumus vai pārtikas atliekas no mājām un uzņēmumiem vai nodošanas punktos. To var vadīt pilsēta, apgabals vai cieto atkritumu rajons, dažkārt pēc līguma ar privātiem pārvadātājiem. Pašvaldība var kompostēt materiālu pati vai nosūtīt to uz lielāku rūpnīcu. Vagas, garas rindas aptuveni divreiz platākas nekā augstas, ir visizplatītākā kompostēšanas metode Amerikas Savienotajās Valstīs. Slēgtās iekārtas padod materiālu mucā, tvertnē vai līdzīgā slēgtā tilpnē. Kompostēšanai vajag oglekli saturoša un slāpekli saturoša materiāla līdzsvaru, mitrumu un gaisu. Aģentūra nosauc par ideālu maisījumu aptuveni trīs daļas «brūnā» materiāla pret vienu daļu «zaļā» pēc tilpuma, aptuveni 30 pret 1 pēc elementārā oglekļa un slāpekļa. Materiāls no anaerobās digestācijas nav komposts.',
    ],
    why: [
      '2019. gadā Amerikas Savienotajās Valstīs radās 66,2 miljoni tonnu izmestas pārtikas mazumtirdzniecībā, ēdināšanā un mājās, un tikai 5 procentus šīs pārtikas kompostēja. Aģentūras pārtikas tabulā kompostēšana ir 3 304 764 tonnas, 4,99 procenti no 66 216 242 tonnām, kamēr 39 621 902 tonnas, 59,84 procenti, nonāca poligonā. Agrāka materiālu faktu lapa, uz kuru atsaucas kompostēšanas lapa, raksta, ka 2018. gadā pārtika veidoja 24,1 procentu pašvaldību cieto atkritumu, kas nonāca poligonos; kopā ar dārza atkritumiem, koksni un papīru šī daļa bija 51,4 procenti. Pārtika poligonos atbild par 58 procentiem poligonu metāna emisiju atmosfērā. Pašvaldību cieto atkritumu poligoni bija trešais lielākais ar cilvēka darbību saistītā metāna avots Amerikas Savienotajās Valstīs un 2022. gadā deva aptuveni 14 procentus šo emisiju. Kompostēšana atrodas izmestās pārtikas skalas ceturtajā pakāpē, zem novēršanas, pārtikas nodošanas, pārstrādes jaunos produktos, dzīvnieku barības un anaerobās digestācijas ar digestāta lietderīgu izmantošanu. Eiropas Savienībā 2018. gadā poligonos nonāca 24 procenti pašvaldību atkritumu, un poligonu direktīva šo daļu ierobežo līdz 10 procentiem līdz 2035. gadam. Eiropas Komisijas paziņojums fiksē, ka no 2023. gada 31. decembra bioatkritumi jāsavāc atsevišķi vai jāpārstrādā rašanās vietā.',
    ],
    read: [
      'Kompostēšanas rādītājs nav tas pats, kas iepakojuma pārstrādes rādītājs. Skaitlis 5 procenti attiecas uz izmesto pārtiku no mazumtirdzniecības, ēdināšanas un mājām, nevis uz dārza atkritumiem. Gatavs komposts var nonākt laukos, parkos, ceļmalās un citos augsnes lietojumos, ko uzskaita aģentūra. Kaudzes temperatūra no 131 līdz 160 grādiem pēc Fārenheita veicina ātru sadalīšanos un iznīcina patogēnus un nezāļu sēklas; tirdzniecības komposts parasti iziet šo karsto, termofilo posmu. Dalītā vākšana ir svarīga, jo plastmasa, stikls un augļu uzlīmes sabojā kaudzi. Novēršana, pārtikas nodošana un pārstrāde jaunos produktos joprojām stāv augstāk par kompostēšanu, jo atstāj pārtiku kā pārtiku.',
    ],
    limits: [
      'Kompostēšana palīdz tikai tad, ja gatavo kompostu izmanto. Herbicīdi, iepakojums un uzlīmes nedrīkst nonākt izejvielā. Mājas kaudzes parasti nesakarst pietiekami, lai sadalītu gaļu, kaulus un piena produktus. 2019. gada kompostēšanas vērtējums izmantoja štatu iesniegtos datus un neaizpildīja tukšumus tur, kur ziņojumu nebija, tāpēc valsts daļa ir vērtējums. Kompostēšana neaizstāj izmestās pārtikas samazināšanu. Poligona gāzes uztveršana, kurai ir sava lapa, attiecas uz metānu no jau apraktiem atkritumiem.',
    ],
    sources: [
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: kompostēšana (United States Environmental Protection Agency (EPA): Composting)',
        url: src('municipal-composting', 0),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: kompostēšanas pieejas (United States Environmental Protection Agency (EPA): Approaches to Composting)',
        url: src('municipal-composting', 1),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: pārtika, dati par materiālu (United States Environmental Protection Agency (EPA): Food, material-specific data)',
        url: src('municipal-composting', 2),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: 2019. gada izmestās pārtikas ziņojums, dokuments (United States Environmental Protection Agency (EPA): 2019 Wasted Food Report (PDF))',
        url: src('municipal-composting', 3),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: izmestās pārtikas skala (United States Environmental Protection Agency (EPA): Wasted Food Scale)',
        url: src('municipal-composting', 4),
      },
      {
        label: 'Eiropas Komisija: atkritumi poligonos (European Commission: Landfill waste)',
        url: src('municipal-composting', 5),
      },
      {
        label:
          'Eiropas Komisija: Eiropas Savienības politikas satvars par biobāzētu, bioloģiski noārdāmu un kompostējamu plastmasu, COM(2022) 682 final, dokuments (European Commission: EU policy framework on biobased, biodegradable and compostable plastics, COM(2022) 682 final (PDF))',
        url: src('municipal-composting', 6),
      },
    ],
  },
  'landfill-gas-capture': {
    title: grid['landfill-gas-capture'].fixTitle,
    hook: grid['landfill-gas-capture'].fix,
    imageAlt: grid['landfill-gas-capture'].imageAlt,
    caption:
      'Poligona gāzes uztveršanas caurules un aku galvas nosegtā poligona šūnā, fotografēts 2015. gada 30. martā. Šajā lapā nav šī objekta darbības skaitļu; tās skaitļi nāk no Amerikas Savienoto Valstu Vides aizsardzības aģentūras poligona gāzes programmas.',
    credit: `Foto: Z22, caur Vikikrātuvi, licence Creative Commons Atsauce, tādi paši noteikumi 4.0 (${ccBySa4}). Faila lapa: ${cappedLandfill}`,
    what: [
      'Poligona gāze rodas, organiskajiem atkritumiem sadaloties poligonā. Amerikas Savienoto Valstu Vides aizsardzības aģentūra raksta, ka tā aptuveni 50 procentu sastāv no metāna, 50 procentu no oglekļa dioksīda un neliela daudzuma citu organisko savienojumu. Kad atkritumus tikko aprok, tie sadalās ar gaisa piekļuvi, un metāna gandrīz nav. Parasti mazāk nekā viena gada laikā iestājas apstākļi bez gaisa, un sāk darboties baktērijas, kas veido metānu. Uztveršana parasti sākas pēc tam, kad šūnu slēdz jauniem atkritumiem. Visizplatītākā sistēma urbj vertikālas akas atkritumu masā un savieno aku galvas ar caurulēm, ko pūtējs vai retinājums velk uz vienu punktu. Horizontālas tranšejas izmanto tur, kur aizpildīšana vēl notiek. Tālāk gāzi var sadedzināt lāpā vai novirzīt uz enerģijas projektu. Elektroenerģijas ražošana, vidējas siltumspējas gāzes tieša izmantošana un kvalitātes celšana līdz atjaunīgai dabasgāzei ir trīs galvenie projektu veidi.',
    ],
    why: [
      'Pašvaldību cieto atkritumu poligoni ir trešais lielākais ar cilvēka darbību saistītā metāna avots Amerikas Savienotajās Valstīs un 2022. gadā deva aptuveni 14,4 procentus šo emisiju. Aģentūra 2022. gada poligonu metānu pielīdzina gada siltumnīcefekta gāzu emisijām no vairāk nekā 24,0 miljoniem benzīna vieglo automobiļu vai oglekļa dioksīdam no vairāk nekā 13,1 miljona māju gada enerģijas patēriņa. Metāns 100 gadu laikā siltumu aiztur vismaz 28 reizes efektīvāk nekā oglekļa dioksīds, atsaucoties uz Klimata pārmaiņu starpvaldību padomes piekto novērtējuma ziņojumu. 2024. gada septembrī Amerikas Savienotajās Valstīs darbojās 542 enerģijas projekti ar poligona gāzi un bija 444 poligoni, kas bija labi kandidāti šādiem projektiem. Aptuveni 63 procenti darbojošos projektu ražo elektroenerģiju, aptuveni 17 procenti gāzi izmanto tieši, un aptuveni 20 procenti ražo atjaunīgo dabasgāzi. Poligona metāna programma, kas sākta 1994. gada decembrī ar 25 partneriem, ir brīvprātīga un veicina šīs gāzes uztveršanu un izmantošanu.',
    ],
    read: [
      'Poligona gāzes siltumspēja ir no 350 līdz 600 Lielbritānijas siltuma vienībām uz kubikpēdu, aptuveni puse no dabasgāzes siltumspējas. Primārā attīrīšana atdala mitrumu; tālāka attīrīšana var atdalīt siloksānus un sēru; padziļināta attīrīšana var palielināt metāna daļu cauruļvadu gāzei vai transporta degvielai. Programmas datubāze nav pilns visu pašvaldību poligonu uzskaitījums. Pārtika ir atsevišķs ierobežojums: izmestās pārtikas skala atzīmē, ka pārtika sadalās ātri, tāpēc liela daļa no tās radītā metāna var aizplūst, pirms uztveršanas sistēma to noķer. Kompostēšana un anaerobā digestācija, kurām ir savas lapas, notur organiku ārpus poligona.',
    ],
    limits: [
      'Uztveršana ir daļēja. Akas un segumi nesavāc katru gāzes kubikpēdu, un operatoriem jāregulē aku lauks. Lāpa iznīcina metānu, neizmantojot enerģiju. Gāzes projekts neaptur jaunu atkritumu pieplūdi un neatgūst apraktās pārtikas barības vielas. Projektu skaits 2024. gada septembrī ir programmas datubāzes momentuzņēmums, un aģentūra raksta, ka tā nav izsmeļoša. Izmestās pārtikas samazināšana un organikas nenovirzīšana uz poligoniem joprojām stāv augstāk atkritumu hierarhijā nekā gāzes uztveršana no jau apraktiem atkritumiem.',
    ],
    sources: [
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: poligona metāna programma (United States Environmental Protection Agency (EPA): Landfill Methane Outreach Program (LMOP))',
        url: src('landfill-gas-capture', 0),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: pamatinformācija par poligona gāzi (United States Environmental Protection Agency (EPA): Basic Information about Landfill Gas)',
        url: src('landfill-gas-capture', 1),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: bieži uzdotie jautājumi par poligona gāzi (United States Environmental Protection Agency (EPA): Frequent Questions about Landfill Gas)',
        url: src('landfill-gas-capture', 2),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: par poligona metāna programmu (United States Environmental Protection Agency (EPA): About the Landfill Methane Outreach Program)',
        url: src('landfill-gas-capture', 3),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: poligona gāzes enerģijas projektu dati (United States Environmental Protection Agency (EPA): Landfill Gas Energy Project Data)',
        url: src('landfill-gas-capture', 4),
      },
      {
        label:
          'Amerikas Savienoto Valstu Vides aizsardzības aģentūra: izmestās pārtikas skala (United States Environmental Protection Agency (EPA): Wasted Food Scale)',
        url: src('landfill-gas-capture', 5),
      },
    ],
  },
};
