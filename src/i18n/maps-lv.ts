import type { MapCopy } from '../data/maps';
import { cite } from '../data/sources';

export const lv: Record<string, MapCopy> = {
  'armed-conflict-events': {
    title: 'Politiskās vardarbības notikumi',
    hook: 'Kur reģistrēti bruņoti sadursmes un protesti, ne spriedums par to, kam ir taisnība.',
    description:
      'Bruņoto konfliktu notikumu datubāze apkopo ģeolocētus ziņojumus par kaujām, sprādzieniem, vardarbību pret civiliedzīvotājiem, nemieriem un protestiem. Publiskais panelis un konfliktu novērošanas saraksts rāda nesenās ainavas. Šī kartīte ir ieeja dzīvajā datu kopā, ne katra punkta kopija.',
    howToRead:
      'Lasi kā reģistrētu notikumu karti. Blīvi saišķi nozīmē vairāk fiksētu incidentu, ne automātiski „sliktāko valsti” un ne morālu rangu. Laika logs ir svarīgs: pēdējais mēnesis nav pēdējā desmitgade.',
    caveats:
      'Pārklājums atkarīgs no vietējām ziņām, valodas un piekļuves. Daži kari ir par maz saskaitīti; daži protesti ir pārāk redzami. Šī datubāze neizlemj, kura puse ir likumīga. Piespraude nav visu nāvju skaitīšana.',
    licenseNote:
      'Bruņoto konfliktu notikumu datubāzes datus var lietot ar atsauci pēc viņu noteikumiem; mēs neuzturam viņu notikumu datubāzi. Atver viņu karti. Nenokasiet un nepārpublicējiet viņu pilno plūsmu no šīs vietnes.',
    imageAlt:
      'Tumša pasaules karte ar sarkaniem un oranžiem punktiem zināmos konfliktu ziņošanas reģionos, marķēta kā Fix Planet pārskats',
  },
  'battle-related-deaths': {
    title: 'Kaujās bojāgājušie',
    hook: 'Upsalas konfliktu datu programmas aplēses par cilvēkiem, kas nogalināti organizētā bruņotā konfliktā, salīdzinājumam laikā.',
    description:
      'Uppsala konfliktu datu programma reģistrē konfliktus ar valsts dalību, bez tās un vienpusēju vardarbību, tad aplēš ar kaujām saistītās nāves. Our World in Data publicē rindas kā grafikus un kartes ar dokumentāciju.',
    howToRead:
      'Valsts gads ir nāvju aplēse pēc Upsalas konfliktu datu programmas definīcijām, ne „visi, ko karš skāris”. Salīdzini tendences, ne viena gada rangus. Our World in Data lapa par karu un mieru ir saprotamā ieeja.',
    caveats:
      'Definīcijas izlaiž daudz civilā kaitējuma (pārvietošana, bads, slimības). Agrīnie gadi un slēgtas vides ir nenoteiktas. Skaitļus pārskata. Šī nav karte par to, kurš karu sāka.',
    licenseNote:
      'Upsalas konfliktu datu programma ļauj nekomerciālu lietojumu ar citātu. Our World in Data grafiki parasti ir CC BY. Mēs dodam saiti, nevis pārzīmējam viņu horoplētu.',
    imageAlt:
      'Our World in Data karte par nāvēm bruņotos konfliktos: bāla zeme, Ukraina un vairākas Āfrikas un Āzijas valstis oranžā un sarkanā',
  },
  'global-peace-index': {
    title: 'Globālais miera indekss',
    hook: 'Valstu miera rangs no Ekonomikas un miera institūta: saliktais rādītājs, ne bruņoto konfliktu notikumu datubāzes punkti un ne verdikts «kuram taisnība».',
    description: 'Globālais miera indekss (Ekonomikas un miera institūts, vietne Vision of Humanity) salīdzina valstis ar salikto miera indeksu.',
    whyOnShelf: 'Cits objekts nekā bruņoto konfliktu notikumu datubāze un Upsalas konfliktu datu programma (kaujas zaudējumi).',
    howToRead: 'Krāsa: ranga josla, ne tiesas spriedums. Atvērt indeksa karti un ziņojumu.',
    caveats: 'Saliktais rādītājs, ne bruņoto konfliktu notikumu datubāzes punkti un ne verdikts «kuram taisnība».',
    licenseNote: 'Priekšskatījums: Fix Planet pārskats, ne izdevēja oficiālā grafika.',
    imageAlt:
      'Fix Planet pārskats: zaļš: mierīgāka josla, sarkans, mazāk mierīga, pelēka zeme bez klases. Tā nav Vision of Humanity grafika un ne indeksa balles.',
  },
  'fragile-states-index': {
    title: 'Trauslo valstu indekss',
    hook: 'Valstu trausluma vērtējumi pēc spiediena un kohēzijas, trausluma risks, ne kaujas zaudējumi un ne miera rangs.',
    description: 'Trauslo valstu indekss (Miera fonds): salīdzinoša skala par spiedienu uz valsti un kohēziju.',
    whyOnShelf: 'Ne bruņoto konfliktu notikumu datubāzes karte un ne Globālais miera indekss.',
    howToRead: 'Skatīt methodology un global data.',
    caveats: 'Augsts rezultāts nav spriedums un nav kara prognoze uz rītdienu.',
    licenseNote: 'Priekšskatījums: Fix Planet pārskats, ne izdevēja oficiālā grafika.',
    imageAlt:
      'Fix Planet pārskats: tumšāk: augstāks trauslums šajā shēmā, gaišāk, zemāks, vidējs tonis bez klases. Tā nav Miera fonda karte un ne indeksa balles.',
  },
  'military-expenditure-sipri': {
    title: 'Militārie izdevumi (Stokholmas Starptautiskais miera pētījumu institūts)',
    hook: 'Salīdzināmas valstu militāro izdevumu sērijas no Stokholmas Starptautiskā miera pētījumu institūta, budžeti un slodze, ne notikumu punkti un ne ieroču katalogs.',
    description: 'Milex (Stokholmas Starptautiskais miera pētījumu institūts): izdevumi, ne «kurš sāka karu» un ne Upsalas konfliktu datu programmas zaudējumu skaits.',
    whyOnShelf: 'Nejauc ar Stokholmas Starptautiskā miera pētījumu institūta ieroču piegāžu bāzi.',
    howToRead:
      'Interaktīvais milex.sipri.org pārbaudē neatbildēja, balstīties uz sipri.org/databases/milex un faktu lapu.',
    caveats: 'Augsti tēriņi nenozīmē agresoru.',
    licenseNote: 'Priekšskatījums: Fix Planet pārskats, ne izdevēja oficiālā grafika.',
    imageAlt:
      'Fix Planet pārskats: tumšāks zils, augstāks militāro izdevumu līmenis, gaišāka zeme bez klases. Tā nav Stokholmas Starptautiskā miera pētījumu institūta gadagrāmatas vāks un ne Milex skaitļi.',
  },
  'conflict-barometer-hiik': {
    title: 'Konfliktu barometrs (Heidelbergas Starptautisko konfliktu pētījumu institūts)',
    hook: 'Ikgadēja konfliktu intensitāte pa valstīm un reģioniem no Heidelbergas Starptautisko konfliktu pētījumu institūta, intensitātes klases, ne notikumu punkti un ne zaudējumu summas.',
    description: 'Heidelbergas Starptautisko konfliktu pētījumu institūta Konfliktu barometrs kodē politisko konfliktu intensitāti gada griezumā.',
    whyOnShelf: 'Cits objekts nekā bruņoto konfliktu notikumu datubāze un Upsalas konfliktu datu programma.',
    howToRead: 'Atvērt aktuālo PDF un institūta kartes.',
    caveats: 'Intensitātes klase nav ANO rezolūcija. ANO miera uzturēšanas karte nav vajadzīga: institūta lapa atbild ar kodu 200.',
    licenseNote: 'Priekšskatījums: Fix Planet pārskats, ne izdevēja oficiālā grafika.',
    imageAlt:
      'Fix Planet pārskats: dziļi sarkans: kara intensitātes orientācija, oranžs, cita vardarbība, pelēka zeme bez klases. Tā nav konfliktu barometra vāks un ne bruņoto konfliktu notikumu datubāzes punkti.',
  },
  'language-families': {
    title: 'Pasaules valodu saimes',
    hook: 'Lingvistiska radniecīgu valodu karte: etnolingvistiskās ģeogrāfijas tuvinājums, ne tautu tautasskaitīšana.',
    description:
      'Maksa Planka evolūcijas antropoloģijas institūta Glottolog klasificē pasaules valodas un rāda tās kartē. WALS ir radniecīgs zinātnisks struktūru atlants. Abi ir par valodām, ne politisko etniskumu.',
    howToRead:
      'Krāsas un punkti apzīmē valodu saimes vai valodas, parasti atsauces vietā. Liels vienas krāsas laukums nenozīmē vienu „etnosu”, vienu viedokli vai vienu valsti. Daudzi cilvēki ir daudzvalodīgi; daudzas identitātes nav lingvistiskas.',
    caveats:
      'Etnolingvistiskās kartes ir strīdīgas. Koloniālās robežas, piespiedu asimilācija un pašidentifikācija šķērso valodu kokus. Šis ir zinātnisks runas kopienu uzmetums, nekad apgalvojums par asinīm, lojalitāti vai teritoriju.',
    licenseNote:
      'Glottolog saturs parasti ir CC BY. Interaktīvā karte ir viņu: atver to. Ethnologue komerciālo atlantu mēs neizvietojam.',
    imageAlt:
      'Krāsaina pasaules karte ar valodu saimēm: zilganzaļš indoeiropiešu, oranžs afroaziātu, zaļš nigēriešu-kongo, magenta sinotibetiešu, bordo austronēziešu',
  },
  'world-religions': {
    title: 'Reliģiskais sastāvs pa valstīm',
    hook: 'Pew aplēses, kā cilvēki nosauc savu reliģiju: piederība, ne dievbijība un ne „civilizāciju” karte.',
    description:
      'Pew pētniecības centrs publicē valstu reliģiskā sastāva aplēses (kristieši, musulmaņi, hinduisti, budisti, ebreji, tautas reliģijas, nepiesaistītie un citi), tostarp pārskatu 2010-2050. Tās ir aptauju un tautas skaitīšanu identifikācijas aplēses.',
    howToRead:
      'Valsts vairākuma etiķete ir statistiska aplēse. Minoritātes tur tik un tā dzīvo. „Nepiesaistītie” nav viena kultūra. Valstu robežas slikti tur ticību. Lieto Pew tabulas, ne saukli.',
    caveats:
      'Reliģiju kartes ir politiski jutīgas. Valstis dažkārt soda vai uzpūš piederību. Mājsaimniecību aptaujas palaid garām slēptu praksi. Nelasi to kā tikuma rangu vai konflikta prognozi. Pew kartogrāfiju mēs neizvietojam.',
    licenseNote:
      'Pew ļauj citēt secinājumus ar saiti. Viņu kartes un grafika paliek viņu. Atver avota pārskatu, nevis kopē noformējumu.',
    imageAlt:
      'Krāsaina karte ar vairākuma reliģiju reģioniem: violets kristietība, zaļš islāms, oranžs hinduisms, dzeltens budisms, pelēks nepiesaistītie',
  },
  'homicide-rates': {
    title: 'Tīšu slepkavību rādītāji',
    cardMeta: 'Apvienoto Nāciju Organizācijas Narkotiku un noziedzības birojs un Our World in Data, 2019-2023.',
    gridSource: {
      label: 'Apvienoto Nāciju Organizācijas Narkotiku un noziedzības birojs, pētījums par tīšām slepkavībām',
      url: 'https://www.unodc.org/unodc/en/data-and-analysis/global-study-on-homicide.html',
    },
    hook: 'Apvienoto Nāciju Organizācijas Narkotiku un noziedzības biroja salīdzināmi tīšu slepkavību rādītāji, viens vardarbības mērs.',
    description:
      'Apvienoto Nāciju Organizācijas Narkotiku un noziedzības birojs apkopo tīšu slepkavību statistiku no krimināltiesībām un veselības avotiem. Our World in Data pārvērš salīdzināmo rindu kartē un grafikā. Slepkavību definē vienotāk nekā laupīšanu vai noziedzību vispār.',
    howToRead:
      'Parastā vienība ir tīšas slepkavības uz 100 000 iedzīvotājiem gadā. Augsti rādītāji bieži sakrājas pilsētās vai koridoros, ne vienmērīgi visā valstī. Salīdzini tuvus gadus; uzskaite mainās.',
    caveats:
      'Nepietiekama reģistrācija, juridiskās definīcijas un iztrūkstoši gadi atšķiras. Konflikta nāves skaita Upsalas konfliktu datu programma. Sīktēls rāda valstu rādītājus.',
    licenseNote:
      'Apvienoto Nāciju Organizācijas Narkotiku un noziedzības biroja statistikas produktus parasti var lietot ar atsauci. Our World in Data grafiki parasti ir ar Creative Commons Atsauces licenci. Atver viņu karti aktuālajam slānim.',
    imageAlt:
      'Our World in Data karte par tīšām slepkavībām: dzeltenoranža zeme, tumšāks sarkans daļā Latīņamerikas un Dienvidāfrikas',
    sources: [
      {
        label:
          'Apvienoto Nāciju Organizācijas Narkotiku un noziedzības birojs: pētījums par tīšām slepkavībām',
        url: 'https://www.unodc.org/unodc/en/data-and-analysis/global-study-on-homicide.html',
      },
      {
        label: 'Our World in Data: tīšu slepkavību rādītāji (Homicides)',
        url: 'https://ourworldindata.org/homicides',
      },
    ],
  },
  'organized-crime-index': {
    title: 'Globālais organizētās noziedzības indekss',
    cardMeta:
      'Globālā iniciatīva pret transnacionālo organizēto noziedzību, 2025. gada indekss, novērtējums par 2024. gadu.',
    gridSource: {
      label: 'Globālā iniciatīva pret transnacionālo organizēto noziedzību, 2025. gada indekss',
      url: 'https://ocindex.net/2025/',
    },
    hook: 'Valstu vērtējumi noziedzīgiem tirgiem, aktoriem un noturībai: ekspertu siltumkarte organizētajai noziedzībai.',
    description:
      'Globālā iniciatīva pret transnacionālo organizēto noziedzību vērtē 193 Apvienoto Nāciju Organizācijas dalībvalstis pēc noziedzības, tirgiem un aktoriem, un pēc noturības. Publiskais rīks ir ocindex.net. 2025. gada izdevums ir trešais; novērtējuma gads ir 2024. Šī kartīte ved uz šo ekspertu kompozītu.',
    whyOnShelf:
      'Organizētās noziedzības noziedzība un noturība apraksta tirgus, aktorus un valsts spēju tiem pretoties.',
    howToRead:
      'Valsts vērtējums ir ekspertu kompozīts. Tirgi, aktori un noturība ir atsevišķi stabi. Aktuālo slāni atveriet oficiālajā siltumkartē ocindex.net.',
    caveats:
      'Tas ir ekspertu vērtējums, ne nodarījumu tautas skaitīšana. Definīcijas un pierādījumu blīvums atšķiras. Tirgus vērtējumu un slepkavību rādītāju skaita atsevišķi.',
    licenseNote:
      'Foto: Philippe Alès, konteinerkuģis Havrā (Creative Commons Atsauces un tādu pašu nosacījumu licence, 3.0 versija). Indeksa siltumkarte ir ocindex.net.',
    imageAlt:
      'Konteinerkuģis un celtņi Havrā. Attēlā ir osta, bet Globālā organizētās noziedzības indeksa siltumkarte ir publicēta atsevišķi.',
  },
  'corruption-perceptions-index': {
    title: 'Korupcijas uztveres indekss',
    cardMeta: 'Transparency International, Korupcijas uztveres indekss 2025.',
    gridSource: {
      label: 'Transparency International, Korupcijas uztveres indekss 2025',
      url: 'https://www.transparency.org/en/cpi/2025',
    },
    hook: 'Uztvertā publiskā sektora korupcija skalā no 0 līdz 100, pēc ekspertu un uzņēmēju aptaujām: pārvaldības riska mērs.',
    description:
      'Transparency International Korupcijas uztveres indekss 2025 kārto valstis pēc uztvertās publiskā sektora korupcijas. Skala no 0 (ļoti korumpēts) līdz 100 (ļoti tīrs) apvieno ekspertu un uzņēmēju aptaujas. Our World in Data publicē rindu kā atklātu karti. Tas ir pārvaldības riska kompozīts.',
    whyOnShelf:
      'Uztvertā publiskā sektora korupcija rāda pārvaldības risku pēc ekspertu un uzņēmēju aptaujām.',
    howToRead:
      'Vērtējums ir uztveres kompozīts. Gada etiķete ir indeksa izdevuma gads (šeit 2025), ne obligāti katras aptaujas kalendārais gads. Augstāk nozīmē tīrāk. Salīdziniet tuvus izdevumus; viena vai divu punktu maiņa bieži ir troksnis. Oficiālie vērtējumi ir Transparency International lapā; interaktīvā karte ir Our World in Data.',
    caveats:
      'Trūkstoša valsts paliek ārpus reitinga. Mājsaimniecību kukuļu pieredze ir cita rinda. Sīktēls rāda indeksa vērtējumus.',
    licenseNote:
      'Mēs izvietojam apgrieztu Wikimedia Commons 2025. gada valstu karti (Cnscrptr un ConnerMiner, Creative Commons Atsauces un tādu pašu nosacījumu licence, 4.0 versija) pēc Transparency International datiem. Our World in Data publicē indeksu kā atklātu karti (Creative Commons Atsauces licence). Izdevums ir Transparency International 2025. gada lapā.',
    imageAlt:
      'Pasaules karte pēc Korupcijas uztveres indeksa 2025: vēsāks zaļš tur, kur uztvertā korupcija ir zemāka, siltāks sarkans tur, kur augstāka',
  },
  'trafficking-in-persons': {
    title: 'Cilvēku tirdzniecība',
    cardMeta:
      'Apvienoto Nāciju Organizācijas Narkotiku un noziedzības birojs, Globālais ziņojums par cilvēku tirdzniecību, 2024. gada ziņojums.',
    gridSource: {
      label: 'Apvienoto Nāciju Organizācijas Narkotiku un noziedzības birojs, Globālais ziņojums par cilvēku tirdzniecību',
      url: 'https://www.unodc.org/unodc/en/data-and-analysis/glotip.html',
    },
    hook: 'Konstatētie cilvēku tirdzniecības upuri un modeļi Apvienoto Nāciju Organizācijas Narkotiku un noziedzības biroja Globālajā ziņojumā: izmantošana un piespiešana.',
    description:
      'Apvienoto Nāciju Organizācijas Narkotiku un noziedzības biroja Globālais ziņojums par cilvēku tirdzniecību 2024 ir astotais izdevums saskaņā ar Apvienoto Nāciju Organizācijas Konvencijas pret transnacionālo organizēto noziedzību Protokolu par cilvēku tirdzniecību un 2010. gada Globālo rīcības plānu. Tas ziņo par konstatētajiem upuriem, izmantošanas formām un modeļiem. Šī kartīte ved uz šo konstatēšanas pārskatu.',
    whyOnShelf:
      'Cilvēku tirdzniecība ir atsevišķa Starptautiskās noziegumu klasifikācijas statistikas vajadzībām nodarījumu saime. Tā papildina Globālā organizētās noziedzības indeksa cilvēku tirdzniecības tirgus vērtējumu ar Apvienoto Nāciju Organizācijas Narkotiku un noziedzības biroja statistiku par konstatētajiem upuriem.',
    howToRead:
      'Skaitļi ir konstatētie upuri: pārklājums atkarīgs no policijas, definīcijām un piekļuves. Zems skaits var nozīmēt mazāk konstatējumu, ne mazāk upuru. Ziņojums šķir izmantošanas formas, tostarp seksuālu izmantošanu un piespiedu darbu. Tabulas ir ziņojumā un Apvienoto Nāciju Organizācijas Narkotiku un noziedzības biroja datu portālā.',
    caveats:
      'Konstatēšana nav tautas skaitīšana. Pārrobežu plūsmas ziņojumā ir konstatēti modeļi, ne pilns maršrutu inventārs.',
    licenseNote:
      'Foto: Vladimir Platonow / Agência Brasil (Creative Commons Atsauces licence, 3.0 versija, Brazīlija). Kristus Pestītājs izgaismots zilā pret cilvēku tirdzniecību, 2014. gada 28. jūlijs.',
    imageAlt:
      'Kristus Pestītājs Riodežaneiro, izgaismots zilā pret cilvēku tirdzniecību.',
  },
  'air-quality-pm25': {
    title: 'Sīko daļiņu gaisa piesārņojums (PM2.5)',
    hook: 'Ārtelpas sīkās daļiņas, kas kaitē plaušām un sirdij: no satelītiem, modeļiem un stacijām, ne „pēc smaržas”.',
    description:
      'PVO publicē gaisa kvalitātes vadlīnijas un iedarbības datubāzi. Our World in Data kartē iedzīvotāju svērto PM2.5. ASV kosmosa aģentūras instrumenti (MODIS, VIIRS un radniecīgi) vēro aerosolus, no kuriem šīs aplēses būvē. Kartīte ved uz šiem atklātajiem slāņiem.',
    howToRead:
      'Tumšākas vai augstākas vērtības parasti nozīmē lielāku gada vidējo PM2.5. Pilsētas var būt krietni sliktākas par valsts vidējo. Iekštelpu dūmi un ozons ir atsevišķas problēmas. PVO orientieris (5 µg/m³ gadā) ir veselības mērs, ne visur juridisks limits.',
    caveats:
      'Satelīta-modeļa maisījumi nogludina vietējos maksimumus. Zemestrādes stacijas ir nevienmērīgas. Putekļu vētras un ugunssezonas dod īsus lēcienus. Šajā lapā valstu rangu neizdomājam.',
    licenseNote:
      'ASV kosmosa aģentūras attēli ir sabiedriskais īpašums. PVO un Our World in Data materiālus var citēt; Our World in Data parasti CC BY. Interaktīvo slāni atver Our World in Data gaisa piesārņojuma kartē.',
    imageAlt:
      'Our World in Data horoplēts par PM2.5: bālas valstis un tumši brūna josla pāri Ziemeļāfrikai, Tuvajiem Austrumiem, Dienvid- un Austrumāzijai',
  },
  'co2-emissions': {
    title: 'Teritoriālās CO₂ emisijas',
    hook: 'Oglekļa dioksīds no fosilā kurināmā un rūpniecības pēc ražotājvalsts: Global Carbon Project rinda.',
    description:
      'Global Carbon Project aplēš teritoriālo CO₂ no oglēm, naftas, gāzes un cementa. Our World in Data kartē kopsummas un rādītājus uz iedzīvotāju, kā arī apspriež patēriņa (ar tirdzniecības korekciju) uzskaiti.',
    howToRead:
      'Liela industriāla valsts dominēs „kopējo emisiju” kartē. Skats uz iedzīvotāju un patēriņu maina ainu. Bunkura degviela un zemes lietojuma maiņa bieži ir atsevišķas rindas.',
    caveats:
      'Teritoriālie inventāri neredz importā iegultās emisijas. Gada lēcieni var būt metodika vai recesija, ne tikums. Šī nav pilsētas smoga karte.',
    licenseNote:
      'Globālā oglekļa projekta datus publicē atkārtotai lietošanai ar atsauci. Our World in Data grafiki parasti ir CC BY. Mēs saistām uz viņu emisiju karti, nevis to pārzīmējam.',
    imageAlt:
      'Our World in Data horoplēts par teritoriālo CO₂: Ķīna un ASV tumšākajā sarkanajā, citas lielās ekonomikas vidēji sarkanā',
  },
  'consumption-co2-emissions': {
    title: 'Patēriņa CO₂ emisijas',
    cardMeta: 'Globālais oglekļa projekts, Our World in Data, ar tirdzniecības korekciju',
    hook: 'Oglekļa dioksīds, attiecināts uz preču un pakalpojumu patēriņa valsti, teritoriālais uzskaitījums ar tirdzniecības korekciju, ne otra ražošanas karte.',
    description:
      'Patēriņa CO₂ emisijas (ar tirdzniecības korekciju) no Globālā oglekļa projekta un Our World in Data. Cits objekts nekā dzīvā teritoriālo emisiju karte.',
    whyOnShelf: 'Cits objekts nekā dzīvā teritoriālo emisiju karte. Ne otra ražošanas karte.',
    howToRead:
      'Augsts rezultāts nav morāls verdikts un nav PM2.5. Atvērt Our World in Data karti; priekšskatījums: Fix Planet pārskats.',
    caveats: 'Augsts rezultāts nav morāls verdikts un nav PM2.5. Tā nav ražošanas karte un nav PM2.5 karte.',
    licenseNote:
      'Priekšskats ir Fix Planet pārskats, ne Our World in Data oficiālā grafika. Atribūcija: Globālais oglekļa projekts / Our World in Data (CC BY). Atvērt Our World in Data karti.',
    imageAlt:
      'Fix Planet pārskats: patēriņa CO₂ emisiju horoplēts, ne teritoriālā ražošanas karte un ne Our World in Data eksports',
  },
  'nitrogen-dioxide-no2': {
    title: 'Slāpekļa dioksīds (NO₂)',
    cardMeta: 'Copernicus Sentinel-5P, TROPOMI, 2024. gada vidējais',
    hook: 'Satelīta slāpekļa dioksīda kolonna virs pilsētām, rūpniecības un kuģniecības: degšanas piesārņojums, ne tas pats, kas PM2.5 masa.',
    description:
      'Troposfēras NO₂ no TROPOMI / Sentinel-5P. Plate ir 2024. gada vidējais: divpadsmit Nīderlandes Karaliskā meteoroloģijas institūta vietnes TEMIS mēneša režģu vidējais. Cits objekts nekā dzīvā PM2.5 karte.',
    whyOnShelf: 'Cits objekts nekā dzīvā PM2.5 karte. Degšanas piesārņojums, ne daļiņu masa.',
    howToRead:
      'Krāsa ir 2024. gada kolonnas logaritmiskā skala. Tīrs fons paliek pamatkarte; oranžs un tumši sarkans ir pilsētu un rūpniecības perēkļi. Tas nav gada limits un nav PM2.5 karte.',
    caveats: 'Mākoņi slēpj virsmu. Spilgta kolonna nav gada limits. Tā nav PM2.5 karte.',
    licenseNote:
      'Priekšskats ir Fix Planet pārskats par 2024. gada vidējo NO₂ kolonnu, ne Eiropas Kosmosa aģentūras vai vietnes TEMIS mārketinga kadrs. Atribūcija: Copernicus Sentinel-5P / TROPOMI un Nīderlandes Karaliskā meteoroloģijas institūta vietne TEMIS.',
    imageAlt:
      'Fix Planet pārskats: dzintara slāpekļa dioksīda kolonnas virs pilsētām, rūpniecības un kuģniecības, ne PM2.5 horoplēts un ne Eiropas Kosmosa aģentūras kadrs',
  },
  'mismanaged-plastic-waste': {
    title: 'Nekontrolēti plastmasas atkritumi',
    cardMeta: 'Our World in Data, Meijer et al. 2021',
    hook: 'Plastmasa, kas nav pārstrādāta, sadedzināta vai hermētiski apglabāta: noplūdes risks upēs un piekrastē, ne pludmales atkritumu foto.',
    description:
      'Nepareizi apsaimniekoti plastmasas atkritumi pēc Our World in Data (Meijer et al. 2021, teksts repozitorijā PubMed Central). Cits objekts nekā CO₂ un PM2.5.',
    whyOnShelf: 'Cits objekts nekā CO₂ un PM2.5. Tie ir atkritumi, ne emisijas un ne daļiņu masa.',
    howToRead:
      'Liela masa bieži saistīta ar iedzīvotājiem un vāju infrastruktūru, ne ar «valsts raksturu». Atvērt Our World in Data karti; priekšskatījums: Fix Planet pārskats.',
    caveats:
      'Liela masa bieži saistīta ar iedzīvotājiem un vāju infrastruktūru, ne ar «valsts raksturu». Ne pludmales atkritumu foto.',
    licenseNote:
      'Priekšskats ir Fix Planet pārskats, ne okeāna plastmasas foto un ne Our World in Data oficiālais kadrs. Atribūcija: Our World in Data (CC BY) pēc Meijer et al. 2021; raksta teksts ir repozitorijā PubMed Central.',
    imageAlt:
      'Fix Planet pārskats: nekontrolētu plastmasas atkritumu horoplēts, ne pludmales foto un ne Our World in Data eksports',
  },
  'methane-emissions': {
    title: 'Metāna emisijas (CH₄)',
    cardMeta: 'EDGAR, Kopīgais pētniecības centrs, Our World in Data, CH₄',
    hook: 'Valstu un režģa metāna kartes no fosilā kurināmā, lauksaimniecības un atkritumiem: cits siltumnīcefekta gāze nekā dzīvās CO₂ kartes.',
    description: 'CH₄ pēc EDGAR / Our World in Data (un Starptautiskā metāna emisiju observatorija izmērītām strūklām). Ne CO₂ un ne PM2.5.',
    whyOnShelf:
      'Ne CO₂ un ne PM2.5. Cits siltumnīcefekta gāze nekā oglekļa dioksīda kartes. Tā nav Climate TRACE kartīte Innovations plauktā.',
    howToRead:
      'Inventārs nav satelīta spraudīte. Atvērt Our World in Data karti un EDGAR_2025_GHG; priekšskatījums: Fix Planet pārskats.',
    caveats: 'Inventārs nav satelīta spraudīte. Ne teritoriālās un ne patēriņa CO₂.',
    licenseNote:
      'Priekšskats ir Fix Planet pārskats, ne lāpas foto un ne EDGAR vai Our World in Data oficiālais kadrs. Atribūcija: EDGAR (Eiropas Komisijas Kopīgais pētniecības centrs) / Our World in Data. Starptautiskās metāna emisiju observatorijas vietne „Acs uz metānu” ir izmērītas strūklas, ne inventāra aizstājējs.',
    imageAlt: 'Fix Planet pārskats: metāna emisiju horoplēts, ne CO₂ karte un ne lāpas foto',
  },
  'oil-gas-reserves': {
    title: 'Nafta un gāze pasaulē',
    cardMeta: 'Amerikas Savienoto Valstu Enerģētikas informācijas pārvalde, nafta un dabasgāze, 2023-2024',
    hook: 'Naftas un dabasgāzes atradnes, rezerves un tirdzniecība pēc Amerikas Savienoto Valstu Enerģētikas informācijas pārvaldes datiem.',
    description:
      'Amerikas Savienoto Valstu Enerģētikas informācijas pārvalde publicē starptautisku statistiku, valstu analīzes un naftas un gāzes kartes. Amerikas Savienoto Valstu Ģeoloģijas dienesta pasaules naftas novērtējumi aplēš neatklātos resursus, ko tehniski var iegūt. Datu rindas aptver atradnes, rezerves un tirdzniecības plūsmas.',
    howToRead:
      'Rezerves ir apjomi, ko uzskata par ekonomiskiem pie šodienas cenām un tehnoloģijas. Resursi ir plašāks ģeoloģiskais apjoms ar lielāku nenoteiktību. Iekrāsots kontūrs šajā kartē ir novērtēts slānekļa gāzes baseins. Cauruļvadi un sašķidrinātā dabasgāze ved gāzi no ieguves valsts uz valsti, kas to izmanto.',
    caveats:
      'Valstis pašas sagatavo rezervju ziņojumus, un šie ziņojumi seko valsts noteikumiem līdzās ģeoloģijai. Amerikas Savienoto Valstu Enerģētikas informācijas pārvaldes skaitļi ir starp caurspīdīgākajām publiskajām datu rindām. Publiskajās tabulās ir valstu kopsummas un novērtētie baseini.',
    licenseNote:
      'Amerikas Savienoto Valstu Enerģētikas informācijas pārvaldes un Amerikas Savienoto Valstu Ģeoloģijas dienesta darbi ir Amerikas Savienoto Valstu valdības darbi publiskajā īpašumā. Priekšskats ir izgriezums no šīs pārvaldes kartes ar novērtētajiem slānekļa gāzes baseiniem. Aktuālās naftas un gāzes kartes un tabulas ir pārvaldes starptautiskajās lapās.',
    imageAlt:
      'Amerikas Savienoto Valstu Enerģētikas informācijas pārvaldes karte ar novērtētiem slānekļa gāzes baseiniem: baltas un pelēkas valstis ar bordo un dzelteniem baseinu daudzstūriem',
    caption:
      'Novērtētie slānekļa gāzes baseini, izgriezums no Amerikas Savienoto Valstu Enerģētikas informācijas pārvaldes kartes publiskajā īpašumā.',
    legend: [
      {
        title: 'Kartes apzīmējumi',
        items: [
          { swatch: '#97272b', label: 'Novērtētie baseini ar resursu aplēsi' },
          { swatch: '#fef984', label: 'Novērtētie baseini bez resursu aplēses' },
          { swatch: '#fdfefe', label: 'Valstis ziņojuma tvērumā' },
        ],
      },
    ],
    gridSource: cite(
      'Amerikas Savienoto Valstu Enerģētikas informācijas pārvalde, starptautiskie enerģētikas dati',
      'https://www.eia.gov/international/data/world',
    ),
    sources: [
      cite(
        'Amerikas Savienoto Valstu Enerģētikas informācijas pārvalde: starptautiskais pārskats',
        'https://www.eia.gov/international/overview/world.php',
      ),
      cite(
        'Amerikas Savienoto Valstu Enerģētikas informācijas pārvalde: starptautiskie enerģētikas dati (International energy data)',
        'https://www.eia.gov/international/data/world',
      ),
    ],
  },
  'mineral-resources': {
    title: 'Derīgo izrakteņu atradnes',
    cardMeta: 'Amerikas Savienoto Valstu Ģeoloģijas dienests, atradnes un izejvielas, 2024',
    hook: 'Zināmās metālu un rūpniecisko minerālu atradnes, tostarp zelts, pēc Amerikas Savienoto Valstu Ģeoloģijas dienesta datiem.',
    description:
      'Amerikas Savienoto Valstu Ģeoloģijas dienesta minerālresursu programma un tās minerālresursu datu sistēma apkopo atradnes, izpausmes un izejvielu kopsavilkumus: zelts, varš, dzelzs, litijs un citi. „Minerālo izejvielu pārskats” ir atklātais gada reģistrs par ieguvi un rezervēm.',
    howToRead:
      'Katrs punkts ir zināma atradne vai rajons minerālresursu datu sistēmā. Rezerve ir ekonomiska lielums. Resurss ir ģeoloģisks lielums. Zelts bieži ir kopā ar citiem metāliem. Amatniecības ieguves vietas šajā slānī bieži ir izlaistas.',
    caveats:
      'Pilnība atšķiras pa valstīm un pēc tā, cik daudz valdība publicē. Tukšs laukums ir vieta, kur šajā pārskatā nav ierakstītas atradnes. Slānis fiksē atrašanās vietu un izejvielu.',
    licenseNote:
      'Amerikas Savienoto Valstu Ģeoloģijas dienesta informācija ir publiskais īpašums. Priekšskats ir Fix Planet pārskats par zelta, vara, dzelzs, litija un retzemju metālu reģistrētajiem rajoniem pēc minerālresursu datu sistēmas.',
    imageAlt:
      'Bēša pasaules karte ar krāsainiem punktiem reģistrētos minerālu rajonos: zelts, varš, dzelzs, litijs un retzemju metāli',
    gridSource: cite(
      'Amerikas Savienoto Valstu Ģeoloģijas dienests, minerālresursu datu sistēma',
      'https://mrdata.usgs.gov/',
    ),
    sources: [
      cite(
        'Amerikas Savienoto Valstu Ģeoloģijas dienests: minerālresursu programma (Mineral Resources Program)',
        'https://www.usgs.gov/programs/mineral-resources-program',
      ),
      cite(
        'Amerikas Savienoto Valstu Ģeoloģijas dienests: minerālresursu datu sistēma (Mineral Resources Data System)',
        'https://mrdata.usgs.gov/',
      ),
    ],
  },
  'world-countries': {
    title: 'Pasaules valstis un robežas',
    hook: 'Sabiedriskā īpašuma politiskā pamatne: kurš administrē kuru daudzstūri, ar parastajām atrunām par strīdīgām robežām.',
    description:
      'Natural Earth publicē kultūras un fiziskos vektorus vairākos mērogos, tostarp admin-0 valstis. Kartogrāfi tos ņem skaidrās licences un vispārinājuma dēļ, kas der sīkmēroga pasaules kartēm.',
    howToRead:
      'Šis ir atsauces kontūrs, ne tiesa. Strīdīgie apgabali uzzīmēti vienā veidā, lai karti vispār varētu uzzīmēt. Tiesiskam prasījumam lasi līgumu vai tiesas lēmumu, ne 1:110 miljonu shapefile.',
    caveats:
      'Robežas pārvietojas, vārdi mainās, dažas līnijas ir vardarbīgi strīdīgas. Natural Earth dokumentē strīdīgo robežu izvēli. Tukša politiskā karte joprojām ir politisks akts.',
    licenseNote:
      'Natural Earth ir sabiedriskais īpašums. Priekšskata SVG ir Wikimedia sabiedriskā īpašuma BlankMap-World, līdzīgs sīkmēroga valstu kontūrs.',
    imageAlt: 'Sabiedriskā īpašuma kontūrkarte ar pasaules valstīm, krēmīga zeme uz gaiši zila, bez uzrakstiem',
  },
  'forest-cover-loss': {
    title: 'Koku seguma zudums',
    hook: 'Hansen / Global Forest Watch: kur izzudis vainags, izciršana, uguns un cirte, ne tikai „pirmatnējā meža iznīcināšana”.',
    description:
      'Hansens un kolēģi Merilendas universitātē kartē ikgadējo koku seguma zudumu no Landsat. Global Forest Watch (Pasaules resursu institūts) pasniedz slāni. ASV kosmosa aģentūras novērojumi stāv aiz tiem pašiem satelītiem. Zudums ir vainaga maiņa, ne automātiski primārā meža pārvēršana.',
    howToRead:
      'Krāsa ir to 30 m pikseļu daļa šūnā, kur koku segums izzuda no 2001. līdz 2024. gadam. Plantācijas, uguns un vējgāzes arī skaitās zudums. Valsts kopsumma slēpj izciršanas robežu. Interaktīvo slāni pasniedz Global Forest Watch.',
    caveats:
      'Koku segums nav primārais mežs. Daļa zuduma ir likumīga cirte. Daļa neskarta meža jau ir degradēta. Global Forest Watch dokumentē definīcijas.',
    licenseNote:
      'Hansena globālo meža izmaiņu karte ir CC BY 4.0 (Hansens, Merilendas Universitāte, Google, ASV Ģeoloģijas dienests, ASV kosmosa aģentūra). Karte skaita lossyear pikseļus no 2001. līdz 2024. gadam uz 0,02° režģa. Interaktīvo slāni atver Global Forest Watch kartē.',
    imageAlt:
      'Pasaules karte ar koku seguma zuduma pikseļu daļu no 2001. līdz 2024. gadam: tumšāk tur, kur zaudēta lielāka šūnas daļa',
  },
  'protected-areas': {
    title: 'Aizsargājamās teritorijas',
    hook: 'WDPA / Protected Planet: parki, rezervāti un citi daudzstūri: pārklājums uz papīra, ne vienmēr aizsardzība uz zemes.',
    description:
      'Pasaules aizsargājamo teritoriju datubāze, ko uztur ANO Vides programmas Pasaules dabas aizsardzības monitoringa centrs un Starptautiskā dabas aizsardzības savienība un rāda vietne Protected Planet, ir globālais sauszemes un jūras aizsargājamo teritoriju saraksts. Tas ir standarta slānis, uz ko atsaucas valdības un pētnieki.',
    howToRead:
      'Zaļš daudzstūris ir ziņots statuss (Starptautiskās dabas aizsardzības savienības kategorijas I-VI un citi pasākumi). Pārklāšanās, „papīra parki” un iztrūkstošas pirmiedzīvotāju teritorijas ir bieži. Aizsargātā platība nav tas pats, kas neskarta dzīvotne.',
    caveats:
      'Ziņošana atpaliek. Dažas valstis ieraksta gandrīz visu, citas: maz. Medības, ceļi un ieguve notiek arī līniju iekšpusē. Papildu slāņi (citi efektīvi teritoriāli aizsardzības pasākumi, pirmiedzīvotāju zemes) ir nepilnīgi.',
    licenseNote:
      'WDPA ir īpaši noteikumi: var skatīt un citēt; pilnīga datubāzes izplatīšana ir ierobežota. Mēs saistām uz Protected Planet, nevis sūtām viņu daudzstūrus.',
    imageAlt:
      'Our World in Data zaļš horoplēts par katras valsts zemes daļu, kas ziņota kā aizsargājama',
  },
  'water-stress': {
    title: 'Ūdens stress',
    hook: 'Pasaules resursu institūta Aqueduct: kur pieprasījums pēc ūdens ir augsts pret pieejamo noteci, modelis, ne akas žurnāls.',
    description:
      'Pasaules resursu institūta Aqueduct ūdens riska atlants modelē bāzes ūdens stresu un radniecīgus riskus (izsīkums, plūdi, sausums) baseina mērogā. 4. versija (2023) ir aktuālais atklātais atlants.',
    howToRead:
      'Augsts stress nozīmē, ka ņemšana ir liela pret atjaunojamo noteci. Pilsētas var pievest ūdeni; tīrumi tik un tā izžūst. Klimata scenāriji atlantā ir projekcijas, ne laikapstākļu prognoze.',
    caveats:
      'Modeļi nogludina vietējās tiesības, nelegālās akas un sezonu pulsāciju. Upju politiskā kontrole nav tikai hidroloģija. Sarkans baseins nav kara pravietojums.',
    licenseNote:
      'Aqueduct dati parasti ir CC BY ar atsauci uz Pasaules resursu institūtu. Interaktīvos baseinus atver Water Risk Atlas.',
    imageAlt:
      'Pasaules karte no tirkīza ūdeņiem bagātiem reģioniem līdz sarkanām sausuma joslām Ziemeļāfrikā, Tuvajos Austrumos un citās sausajās zemēs',
  },
  'population-density': {
    title: 'Iedzīvotāju blīvums',
    hook: 'Kur cilvēki dzīvo, uz režģa: ASV kosmosa aģentūras sociālekonomisko datu centra pasaules iedzīvotāju režģis un WorldPop, modeļi pēc tautas skaitīšanām, ne katras ielas skaitīšana.',
    description:
      'Pasaules iedzīvotāju režģis (ASV kosmosa aģentūras sociālekonomisko datu centrs un Starptautiskais Zemes zinātņu informācijas tīkls) un WorldPop izklāj tautas skaitīšanu skaitļus uz režģa ar satelītu kovariātēm. ANO iedzīvotāju perspektīvas dod nacionālos kopsummas, pie kurām režģus bieži pieskaņo. Nakts gaismas (sk. Zemi naktī) ir spožums, ne tautas skaitīšana.',
    howToRead:
      'Gaišas vai tumšas šūnas ir aplēse par cilvēkiem uz kvadrātkilometru. Lauku retums var slēpt lielus absolūtos skaitļus. Pilsētu centri piesātina jebkuru krāsu skalu.',
    caveats:
      'Tautas skaitīšanas ir nevienmērīgas un dažkārt vecas. Konfliktu zonas un neformālās apmetnes ir grūti saskaitīt. Režģis ir aplēse. Priekšskats ir ASV kosmosa aģentūras nakts gaismas: elektrificēta apdzīvotība, ne paši iedzīvotāji.',
    licenseNote:
      'Pasaules iedzīvotāju režģim ir akadēmiskas lietošanas noteikumi; WorldPop parasti CC BY. ASV kosmosa aģentūras nakts gaismu attēli ir sabiedriskais īpašums. Iedzīvotāju režģi atver sociālekonomisko datu centra kartes skatītājā.',
    imageAlt:
      'Brūns horoplēts par iedzīvotāju blīvumu pēc valstīm un izraudzītiem reģioniem, tumšākais Dienvid- un Austrumāzijā un daļā Eiropas',
  },
  'earth-at-night': {
    title: 'Zeme naktī',
    hook: 'ASV kosmosa aģentūras „Melnā bumbiņa”: pilsētu gaismas un lāpas no orbītas, elektrificētas apdzīvotības attēls.',
    description:
      '2012. gada VIIRS nakts gaismu plakanā karte saliek mākoņbrīvus Suomi NPP novērojumus. Vēlākie Black Marble produkti skatu precizē. Gaismas iezīmē pilsētas, ceļus un daļu rūpniecisko lāpu; tumša sauszeme tik un tā var būt apdzīvota.',
    howToRead:
      'Baltais ir gaisma uz augšu. Okeāni paliek melni. Salīdzini ar blīvuma kartīti: spožums seko elektrībai un bagātībai ne mazāk kā galvu skaitam. Lauku Āfrika un daļa Dienvidāzijas ir tumšākas par saviem iedzīvotājiem.',
    caveats:
      'LED ielu laternas, mēness gaismas algoritmi un gāzes lāpas maina ainu. Tumšs pikselis nav „tukšums”. 2012. gada mozaīka ir vintāža, ne šīsdienas Zeme.',
    licenseNote:
      'ASV kosmosa aģentūras Zemes observatorijas attēli ir sabiedriskais īpašums. Mēs izvietojam 2012. gada plakanās kartes JPEG. Vēlākie ikgadējie „Melnās bumbiņas” izdevumi ir ASV kosmosa aģentūras vietnē „Redzamā Zeme”.',
    imageAlt:
      'ASV kosmosa aģentūras 2012. gada nakts gaismu karte: pilsētu gaismas uz tumšas sauszemes un melniem okeāniem, bez robežām un uzrakstiem',
  },
  'global-river-basins': {
    title: 'Globālie upju baseini',
    hook: 'Iekļauti apakšbaseinu daudzstūri visai planētai (Pfafstettera līmeņi), hidrografiska pamatkarte, ne stresa indekss.',
    description:
      'HydroBASINS no HydroSHEDS ir globāls hierarchiski iekļautu sateces baseinu kopums, izvilkts no HydroSHEDS augstumu hidrografijas 15 loka sekundēs. Divpadsmit Pfafstettera līmeņi iet no kontinentu mēroga baseiniem līdz sīkiem apakšbaseiniem (ap miljonu daudzstūru vissīkākajā sadalījumā). Tas ir slānis «kas kur tek», ne pieprasījuma un piedāvājuma modelis. Pasaules resursu institūta Aqueduct (kartīte Ūdens stress) ir riska atlants. HydroSHEDS hubs ir hydrosheds.org.',
    howToRead:
      'Krāsains daudzstūris ir notece, ne valsts un ne sausuma balles. Iekļautie līmeņi ļauj tuvināt. Beznoteces baseini nesasniedz okeānu. Lejupielādes daudzstūri ir HydroBASINS. Priekšskats ir Commons pasaules sateces baseinu izlase, ne HydroBASINS shapefile.',
    caveats:
      'DEM atvasināti ūdensšķirtnes var palaist garām karstu, kanālus un cilvēku pārliešanu starp baseiniem. Antarktīda nav iekļauta. Nelasi sīktēlu kā ūdens tiesības, stresu vai konflikta prognozi.',
    licenseNote:
      'HydroBASINS izplata zinātnei, izglītībai un komercijai ar HydroSHEDS licenci (citējiet Lehner & Grill 2013). Priekšskats ir Babelia Hidromundi sateces baseinu izlase (CC BY-SA 4.0), ne HydroSHEDS produkta figūra.',
    imageAlt:
      'Pasaules karte ar izraudzītiem upju sateces baseiniem pasteļtoņu daudzstūros uz gaiši zila okeāna, hidrografiska bāze, ne ūdens stresa indekss',
  },
  'freshwater-aquastat': {
    title: 'Saldūdens resursi (AQUASTAT)',
    hook: 'Valstu atjaunojamais ūdens un izņemšana no ANO Pārtikas un lauksaimniecības organizācijas globālās ūdens informācijas sistēmas, statistika un valstu profili, ne viens stresa rastrs.',
    description:
      'ANO Pārtikas un lauksaimniecības organizācijas datubāze AQUASTAT vāc atjaunojamos ūdens resursus, izņemšanu un apūdeņošanas statistiku, plus valstu un baseinu profilus. Tā ir nacionālo ūdens rēķinu grāmata, ne baseina mēroga riska modelis un ne aku žurnāls. Nesajauc ar Pasaules resursu institūta Aqueduct (kartīte Ūdens stress) un ne ar gruntsūdens līmeņa karti. Starptautiskais gruntsūdeņu resursu novērtēšanas centrs ir cits produkts, ne šī kartīte.',
    howToRead:
      'Valsts vidējais slēpj pilsētas, kas ved ūdeni, un saimniecības, kas izžūst. Pārrobežu upes ir kopīgas; AQUASTAT raksta nacionālos rēķinus. Tabulas un profili ir AQUASTAT portālā. Priekšskats ir Our World in Data valstu karte par atjaunojamo saldūdeni uz cilvēku (AQUASTAT caur Pasaules Banku), ne Aqueduct baseini.',
    caveats:
      'Nacionālā statistika kavējas, definīcijas atšķiras. «Atjaunojams» nav tas pats, kas pieejams vai tīrs. Neizgudro slāpstošu valstu rangu no sīktēla.',
    licenseNote:
      'AQUASTAT ir ANO Pārtikas un lauksaimniecības organizācijas sistēma; citējiet šo organizāciju. Mēs izvietojam apgrieztu Our World in Data kartes eksportu (CC BY) par atjaunojamo saldūdeni uz iedzīvotāju, no AQUASTAT caur Pasaules Banku. Aktuālās tabulas ir datubāzē AQUASTAT.',
    imageAlt:
      'Our World in Data horoplēts par atjaunojamo saldūdeni uz cilvēku: blāvas sausās zemes un tumšāks tirkīzs ūdeņiem bagātām valstīm',
  },
  'exclusive-economic-zones': {
    title: 'Ekskluzīvās ekonomiskās zonas',
    hook: 'Jūras IEZ daudzstūri: kas piesaka kuru okeāna joslu. Papildina sauszemes robežas; ne otrs valstu slānis.',
    description:
      'Ekskluzīvā ekonomiskā zona parasti ir josla līdz 200 jūras jūdzēm no sākuma līnijas, kur valstij ir suverēnas tiesības uz resursiem ūdenī un gultnē. Vietne Marine Regions (Flandrijas jūras institūts) publicē globālu IEZ ģeodatubāzi, parasto publisko atsauci. Tā ir jūras jurisdikcija, ne otra Natural Earth admin-0 valstu karte. Vietne Marine Regions ir marineregions.org.',
    howToRead:
      'Zila okeāna josla ir pretenzija vai līguma līnija, dažkārt ar pārklāšanos. Atklātā jūra ir tālāk. Strīdīgās IEZ zīmē vienā veidā, lai karti vispār varētu uzzīmēt. Aktuālie daudzstūri ir vietnē Marine Regions. Priekšskats ir Commons pasaules IEZ shēma, ne viņu datubāzes izgāšana.',
    caveats:
      'Līgumi, viduslīnijas un kopīgi režīmi mainās. Sīktēls nav tiesvedība pēc ANO Jūras tiesību konvencijas. Zvejas un naftas tiesības nav suverenitāte pār katru ūdens staba lietošanu.',
    licenseNote:
      'Vietnes Marine Regions IEZ dati parasti ir CC BY 4.0 (citējiet Flandrijas jūras institūtu). Priekšskats ir B1mbo Commons pasaules IEZ / teritoriālo ūdeņu shēma (CC BY-SA 3.0 CL) pēc Flandrijas jūras institūta jūras robežām.',
    imageAlt:
      'Pasaules kontūra ar tumši zilu jūras joslu ap krastiem un salām, ekskluzīvās ekonomiskās zonas, ne sauszemes robežas',
  },
  'living-languages-count': {
    title: 'Dzīvo valodu skaits',
    hook: 'Ethnologue publiskais ieskats, cik dzīvu valodu tie skaita: mēroga kartīte blakus Glottolog saimju kartei, ne otrs saimju atlants.',
    description:
      'Ethnologue (SIL International) publicē publisku ieskatu par dzīvo valodu skaitu savā sarakstā. Šis kopsumma kustas, kad mainās ISO 639-3 un kad valodas pārklasificē par dzīvām vai izmirušām. Šī kartīte ir par šī inventāra lielumu, ne par otru valodu saimju karti. Glottolog šajā plauktā paliek saimju klasifikācijas karte.',
    howToRead:
      'Dzīvais skaitlis ir Ethnologue ieskata lapā. Mēs šeit neliekam virsraksta skaitli, jo lapa ir uzskaites avots un skaitlis mainās. Priekšskats ir vecāks Ethnologue valodu daudzveidības indeksa horoplēts: tumšāks tur, kur daudzas valodas dala valsti, ne saimju koka atlants un ne tautu skaitīšana.',
    caveats:
      '«Valoda» ir zinātnisks un politisks lēmums. Koloniālās robežas griež runas kopienas. Nelasi toni kā etniskumu, lojalitāti vai teritoriju. Neklonē šo kartīti kā otru Glottolog.',
    licenseNote:
      'Ieskata teksts ir Ethnologue. Priekšskats ir Wikimedia Ethnologue 18 valodu daudzveidības indeksa karte (cmglee, CC BY-SA 3.0): valstu daudzveidības horoplēts, ne Glottolog saimes un ne pašreizējā izdevuma Ethnologue grafika.',
    imageAlt:
      'Zaļš horoplēts par valodu daudzveidību pēc valstīm: tumšāks zaļš tur, kur daudzas valodas dala valsti, blāvāks tur, kur maz, ne valodu saimju atlants',
  },
  'disputed-breakaway-areas': {
    title: 'Strīdīgās un atdalījušās teritorijas',
    hook: 'Poligoni, ko Natural Earth atzīmē kā atdalījušās vai strīdīgas, kartogrāfa darba kopa strīdīgai sauszemei, nevis tiesas spriedums un ne otrs pasaules valstu slānis.',
    description:
      'Slānis „0. līmenis: atdalījušās un strīdīgas teritorijas”. Tā pati public domain ģimene kā valstu kartīte, bet cits objekts: strīdīgi / īpaši poligoni, ne parastā admin-0 aizpilde. Nelasīt kā valsts atzīšanu. IEZ paliek jūra; šeit sauszeme.',
    howToRead: 'Nelasīt kā valsts atzīšanu. IEZ paliek jūra; šeit sauszeme.',
    caveats:
      'Natural Earth atzīmē šos poligonus kā atdalījušās vai strīdīgas, lai karti vispār varētu uzzīmēt. Tas ir kartogrāfisks kodējums, ne valsts atzīšana un ne tiesas spriedums. Nesajauc šo slāni ar valstu kartīti kā otru admin-0 aizpildi.',
    licenseNote:
      'Natural Earth ir sabiedriskais īpašums. Sīktēls pārkrāso tikai slāņa „0. līmenis: atdalījušās un strīdīgas teritorijas” poligonus. Sīktēls ir kartogrāfija, ne tiesas spriedums.',
    imageAlt:
      'Pasaules karte ar krēmīgu sauszemi un gaiši zilu okeānu; koraļļu poligoni atzīmē tikai Natural Earth strīdīgās un atdalījušās teritorijas, ne otra valstu aizpilde un ne tiesas spriedums',
  },
  'states-provinces': {
    title: 'Štati un provinces',
    hook: 'Iekšējās pirmās kārtas vienības (štati, provinces, apgabali…): administratīvās līnijas valstu iekšienē, ne otrs suverēno robežu atlants un ne IEZ.',
    description:
      'Slānis Admin 1. Papildina valstu kartīti: valsts iekšienē, ne suverenitāte un ne jūra. Vispārinājums maza mēroga kartēm; ne GADM. Natural Earth: tā pati licence kā dzīvajai valstu kartītei.',
    howToRead:
      'Vispārinājums maza mēroga kartēm; ne GADM. Natural Earth: tā pati licence kā dzīvajai valstu kartītei.',
    caveats:
      'Provinču nosaukumi un robežas mainās. Natural Earth vispārina pirmās kārtas vienības maza mēroga kartēm. Tas nav GADM un nav vietējo pašvaldību tautas skaitīšana.',
    licenseNote:
      'Natural Earth ir sabiedriskais īpašums. Sīktēls rāda Admin 1 štatu un provincu kontūras. Sīktēls ir kartogrāfija, ne tiesas spriedums.',
    imageAlt:
      'Pasaules karte ar pirmās kārtas iekšējām vienībām kā plānām kontūrām: štati, provinces, apgabali, ne valstu horoplēts un ne jūras joslas',
  },
  'land-boundary-lines': {
    title: 'Sauszemes robežlīnijas',
    hook: 'Starptautiskās sauszemes robežas kā līnijas: mala starp poligoniem, ne valstu aizpilde un ne jūras IEZ robežas.',
    description:
      'Lineārais robežu slānis pie admin-0. Papildina valstu aizpildi; ne IEZ un ne strīdīgie poligoni. Tās pašas atrunas par strīdīgiem posmiem, līnija mazā mērogā joprojām ir kartogrāfiska izvēle, ne ANO kadastrs.',
    howToRead:
      'Tās pašas atrunas par strīdīgiem posmiem, līnija mazā mērogā joprojām ir kartogrāfiska izvēle, ne ANO kadastrs.',
    caveats:
      'Daži sauszemes robežu posmi ir strīdīgi; Natural Earth dokumentē šo kodējumu. Līnija mazā mērogā joprojām ir kartogrāfiska izvēle, ne ANO kadastrs.',
    licenseNote:
      'Natural Earth ir sabiedriskais īpašums. Sīktēls ir Admin 0 sauszemes robežlīniju slānis. Sīktēls ir kartogrāfija, ne tiesas spriedums.',
    imageAlt:
      'Pasaules karte ar starptautiskām sauszemes robežām kā tumšām līnijām uz gaišas sauszemes, līniju ģeometrija, ne valstu aizpilde un ne jūras robežas',
  },
  'endangered-languages-unesco': {
    title: 'Apdraudētās valodas (ANO Izglītības, zinātnes un kultūras organizācijas atlants)',
    hook: 'Valodas, ko ANO Izglītības, zinātnes un kultūras organizācija klasificēja kā apdraudētas vai izzūdošas, apdraudējuma atlants, ne tautu skaitīšana un ne otra ģimeņu karte.',
    description:
      'Moseley 2010 izdevums (~2500 valodas, apdraudējuma pakāpes pēc paaudžu pārmantošanas). Blakus Glottolog (radniecība) un Ethnologue (dzīvo skaits), cits jautājums: ko ANO Izglītības, zinātnes un kultūras organizācija uzskatīja par apdraudētu. Nelasīt kā etnisko karti vai tiesas spriedumu.',
    whyOnShelf:
      'Blakus Glottolog (radniecība) un Ethnologue (dzīvo skaits), cits jautājums: ko ANO Izglītības, zinātnes un kultūras organizācija uzskatīja par apdraudētu.',
    howToRead: 'Nelasīt kā etnisko karti vai tiesas spriedumu.',
    caveats: 'Valodas nav tautas, un tautas nav valstis. Nelasīt kā etnisko karti vai tiesas spriedumu.',
    licenseNote:
      'ANO Izglītības, zinātnes un kultūras organizācija / Moseley (red.) 2010. Priekšskats ir atlanta apdraudējuma pakāpju shēma (no ievainojamas līdz izzudušai) uz sabiedriskā īpašuma pasaules kontūra, ne etnisks horoplēts un ne otrs Glottolog ģimeņu koks. Citējiet UNESDOC izdevumu.',
    imageAlt:
      'Shēmatiska pasaules karte ar ANO Izglītības, zinātnes un kultūras organizācijas atlanta apdraudējuma pakāpju punktiem no ievainojamas (dzeltena) līdz izzudušai (melna), ne tautu skaitīšana un ne valodu saimju karte',
  },
  'wals-language-structures': {
    title: 'Pasaules valodu struktūru atlants (WALS)',
    hook: 'Valodu strukturālās iezīmes: fonētika, vārdu kārtība, gramatika, no aprakstošām gramatikām. Tipoloģija, ne etniskums un ne ģimeņu koks.',
    description:
      'WALS Online datubāze (Maksa Planka Evolucionārās antropoloģijas institūts). Glottolog rāda radniecību; WALS rāda, kuras strukturālās iezīmes kur sastopamas. Krāsa iezīmes kartē: kods izlasē, ne «tauta» un ne valsts.',
    whyOnShelf: 'Glottolog rāda radniecību; WALS rāda, kuras strukturālās iezīmes kur sastopamas.',
    howToRead: 'Krāsa iezīmes kartē: kods izlasē, ne «tauta» un ne valsts.',
    caveats: 'Valodas nav tautas, un tautas nav valstis. Krāsa: kods izlasē, ne «tauta» un ne valsts.',
    licenseNote:
      'WALS Online dati ir CC BY 4.0 (Dryer & Haspelmath / Maksa Planka evolūcijas antropoloģijas institūts). Priekšskats pārzīmē iezīmi 1A, līdzskaņu inventāra lielumu (Maddieson), no CLDF laidiena: strukturālās tipoloģijas karte, ne Glottolog saimes un ne ANO Izglītības, zinātnes un kultūras organizācijas apdraudējuma punkti.',
    imageAlt:
      'WALS Online karte par līdzskaņu inventāra lielumu: krāsaini punkti valodu atsauces vietās no maza (zils) līdz lielam (sarkans), tipoloģija, ne etniskums un ne ģimeņu koks',
  },
  'language-areas-asher-moseley': {
    title: 'Valodu areāli (Asher & Moseley)',
    hook: 'Atvērti areālu poligoni no Asher & Moseley atlanta, piesaistīti Glottocode: laukumi, ne Glottolog punkti, un joprojām ne tautu skaitīšana.',
    description: '~6992 poligoni; Glottolog punkti nav areāli. Lasīt kā atlanta vispārinājumu, ne suverenitāti un ne «asinis».',
    whyOnShelf: 'Glottolog punkti nav areāli.',
    howToRead: 'Lasīt kā atlanta vispārinājumu, ne suverenitāti un ne «asinis».',
    caveats: 'Valodas nav tautas, un tautas nav valstis. Lasīt kā atlanta vispārinājumu, ne suverenitāti un ne «asinis».',
    licenseNote:
      'Areālu poligoni no Glottography/asher2007world (CC BY 4.0), digitalizēti no Asher & Moseley un piesaistīti Glottocode; citējiet Ranacher et al., Scientific Data 2025. Priekšskats ir laukumu izlase no tradicionālajām / kontakta laika lapām, ne Glottolog saimju horoplēts un ne tautu skaitīšana.',
    imageAlt:
      'Valodu areālu poligonu izlase, digitalizēta no Asher & Moseley atlanta un piesaistīta Glottocode, laukumi, ne Glottolog punkti un ne tautu skaitīšana',
  },
  'endangered-languages-project': {
    title: 'Apdraudēto valodu projekta katalogs',
    hook: 'Dzīvs katalogs un karte apdraudētajām valodām ar resursiem kopienām, cits skats uz apdraudējumu blakus ANO Izglītības, zinātnes un kultūras organizācijas 2010 atlantam, ne otrs Glottolog.',
    description:
      'Bezpeļņas Apdraudēto valodu projekts: katalogs, karte, vitalitāte, resursu bibliotēka. Nejauc ar ANO Izglītības, zinātnes un kultūras organizācijas 2010 izdevumu un nelasīt kā etnisko/politisko karti.',
    whyOnShelf: 'Nejauc ar ANO Izglītības, zinātnes un kultūras organizācijas 2010 izdevumu.',
    howToRead: 'Nejauc ar ANO Izglītības, zinātnes un kultūras organizācijas 2010 izdevumu un nelasīt kā etnisko/politisko karti.',
    caveats: 'Valodas nav tautas, un tautas nav valstis. Nelasīt kā etnisko/politisko karti.',
    licenseNote:
      'Apdraudēto valodu projekts. Priekšskats ir dzīva kataloga shēma: atšķirīga no ANO Izglītības, zinātnes un kultūras organizācijas atlanta pakāpēm un Ethnologue EGIDS punktiem, un ne politiska karte.',
    imageAlt:
      'Shēmatiska apdraudēto valodu kataloga karte Apdraudēto valodu projekta krāsās, vitalitātes punkti, ne ANO Izglītības, zinātnes un kultūras organizācijas 2010 atlants un ne otrs Glottolog',
  },
  'groundwater-whymap': {
    title: 'Gruntsūdens līmeņa pazemināšanās',
    hook: 'Kur Aqueduct 4.0 vērtē krītošu gruntsūdens līmeni, baseina riska vērtējums, ne WHYMAP ūdensnesēju karte un ne akas žurnāls.',
    description:
      'Pasaules resursu institūta Aqueduct 4.0 publicē bāzes rādītāju gruntsūdens līmeņa pazemināšanai apakšbaseinos, vērtējumā no 0 līdz 5. Tas ir modelēts kritums, ne WHYMAP vides karte un ne ūdens stresa vērtējums blakus kartē.',
    whyOnShelf:
      'Ūdens stress salīdzina pieprasījumu ar pieejamo ūdeni. Šī karte ir atsevišķs Aqueduct rādītājs par krītošu gruntsūdens līmeni.',
    howToRead:
      'Krāsa ir Aqueduct vērtējums no 0 līdz 5. Pelēka zeme nozīmē, ka bāzes slānī vērtējuma nav. Augsts vērtējums ir modelēts kritums, ne izmērīta aka.',
    caveats:
      'Daudziem baseiniem vērtējuma nav: pelēks ir iztrūkums, ne „ūdens nav”. Tas ir modelis, ne WHYMAP karte un ne Starptautiskā gruntsūdeņu resursu novērtēšanas centra sistēma GGIS.',
    licenseNote:
      'Aqueduct 4.0 ir CC BY 4.0 (Pasaules resursu institūts). Karte ir bāzes gruntsūdens līmeņa pazemināšanās vērtējums. Citējiet Kuzma et al. 2023. Šī nav WHYMAP karte.',
    imageAlt:
      'Pasaules karte ar Aqueduct 4.0 gruntsūdens līmeņa pazemināšanās vērtējumiem: tumšāk tur, kur modelis rāda kritumu, pelēki tur, kur vērtējuma nav',
  },
  'global-lakes-hydrolakes': {
    title: 'Globālie ezeri (HydroLAKES)',
    hook: 'Krasta poligoni ~1,4 milj. ezeriem un ūdenskrātuvēm ≥10 ha: ezeru inventārs, ne baseini un ne stresa indekss.',
    description:
      'Tā pati HydroSHEDS saime kā HydroBASINS, bet objekts ir ezera/ūdenskrātuves krasts. Ne mitrāju karte (GLWD) un ne ūdens kvalitāte.',
    whyOnShelf: 'Tā pati HydroSHEDS saime kā HydroBASINS, bet objekts ir ezera/ūdenskrātuves krasts.',
    howToRead: 'Ne mitrāju karte (GLWD) un ne ūdens kvalitāte.',
    caveats:
      'Ne mitrāju karte (GLWD) un ne ūdens kvalitāte. Tilpums un dziļums lielākajai daļai ir modeļa aplēses.',
    licenseNote:
      'Priekšskats ir Fix Planet pārskats par zināmiem ezeru apvidiem, ne HydroSHEDS produkta figūra un ne otra baseinu aizpilde. Lejupielāde ir HydroLAKES lapā. Citējiet Messager et al. 2016.',
    imageAlt:
      'Pasaules karte ar tumši ziliem ezeru un ūdenskrātuvju punktiem zināmos ezeru apvidos, krastu inventārs, ne upju baseini',
  },
  'lakes-wetlands-glwd': {
    title: 'Ezeri un mitrāji (GLWD v2)',
    hook: 'Pasaules iekšzemes ūdeņi 33 ūdenstilpju un mitrāju klasēs, purvi, kūdrāji, periodiski ūdeņi u.c., ne otrs HydroLAKES krastu slānis.',
    description:
      'GLWD v2 (~15″, līdz ~18,2 milj. km²). HydroLAKES ir krasti ≥10 ha; GLWD ir plašākas mitrāju klases. Ne Ramsar saraksts un ne ūdens stress.',
    whyOnShelf: 'HydroLAKES ir krasti ≥10 ha; GLWD ir plašākas mitrāju klases.',
    howToRead: 'Ne Ramsar saraksts un ne ūdens stress.',
    caveats: 'Ne Ramsar saraksts un ne ūdens stress. HydroLAKES paliek krastu inventārs.',
    licenseNote:
      'Priekšskats ir Fix Planet pārskats par iekšzemes ūdeņu klasēm (atklāts ūdens, purvs, kūdra, periodisks ūdens), ne HydroSHEDS produkta figūra un ne otrs HydroLAKES krastu slānis. GLWD v2 ir CC BY 4.0 (citējiet Lehner et al. 2025). Produkta lapa ir HydroSHEDS.',
    imageAlt:
      'Pasaules karte ar tirkīza atklātu ūdeni, zaļiem purviem, brūnu kūdru un zeltainu periodisku ūdeni, mitrāju klases, ne ezeru krasti',
  },
  'flood-hazard-aqueduct': {
    title: 'Upju plūdu risks',
    hook: 'Aqueduct 4.0 bāzes upju plūdu risks: vērtējums no 0 līdz 5, ne ūdens stresa karte un ne applūšanas dziļuma karte.',
    description:
      'Karte ir Pasaules resursu institūta Aqueduct 4.0 bāzes upju plūdu riska vērtējums apakšbaseinos, no 0 līdz 5. Tas ir modeļa vērtējums, ne ūdens dziļums. Rīks Aqueduct Floods publicē applūšanas dziļumu pēc atkārtošanās perioda upēm un piekrastei; šie rastri šeit nav uzzīmēti.',
    whyOnShelf: 'Ūdens stress salīdzina pieprasījumu ar noteci. Šī kartīte ir atsevišķs Aqueduct vērtējums upju plūdu riskam.',
    howToRead:
      'Krāsa ir vērtējums no 0 līdz 5. Augstāks vērtējums ir augstāks modelētais upju plūdu risks, ne ūdens dziļums un ne prognoze, ka pilsēta applūdīs rīt.',
    caveats:
      'Vērtējums ir modelis. Tā nav applūšanas dziļuma karte un ne ūdens stresa vērtējums. Dziļuma kartes un piekrastes risks paliek Aqueduct Floods.',
    licenseNote:
      'Aqueduct 4.0 ir CC BY 4.0 (Pasaules resursu institūts). Karte ir bāzes upju plūdu riska vērtējums, ne Aqueduct Floods dziļuma rastrs un ne ūdens stresa vērtējums. Citējiet Kuzma et al. 2023.',
    imageAlt:
      'Pasaules karte ar Aqueduct 4.0 upju plūdu riska vērtējumiem: tumšāk tur, kur vērtējums ir augstāks',
  },
  'intact-forest-landscapes': {
    title: 'Neskartie meža ainavu kompleksi (IFL)',
    hook: 'Neskartie meža ainavu kompleksi 2020. gadā: IFL komandas savvaļas meža mozaīka, nevis Hansen ikgadējie pikseļi un nevis parku robežas.',
    description:
      'Neskartie meža ainavu kompleksi (IFL) ir lielas meža mozaīkas bez konstatētas rūpnieciskas infrastruktūras. Šī plate ir 2020. gada izplatība no IFL komandas (Merilendas Universitātes Globālās zemes analīzes laboratorija un partneri), CC BY 4.0. Tā pati komanda publicē arī 2000., 2013., 2016. un 2025. gadu. Metode: Potapov et al., Science Advances 2017.',
    howToRead:
      'Zaļš laukums ir IFL poligons 2020. gada slānī, ne plantācija un ne parka robeža. Starpība starp publicētajiem gadiem ir fragmentācija vai rūpnieciska ielaušanās; tā var atšķirties no Hansen vainagu zuduma kopsummām.',
    caveats:
      'IFL ir minimāla izmēra savvaļas klase (apmēram 500 km² mozaīka bez konstatētas rūpnieciskas infrastruktūras), ne visi primārie meži un ne oglekļa krājums. Mežs var būt primārs un tomēr neiekļūt IFL, ja to sašķeļ ceļi vai izcirtumi. Robežas pārvietojas starp atjauninājumu gadiem. Sīku vai vainaga apakšēju izmantošanu satelīts var nepamanīt.',
    licenseNote:
      'Karte ir Intact Forest Landscapes 2020. gada izplatība (IFL Mapping Team, CC BY 4.0). Vēlāki atjauninājumi sniedzas līdz 2025. gadam; šī plate ir 2020. gada slānis. Citējiet IFL komandu un Potapov et al. 2017. Faili ir intactforests.org un Zenodo.',
    imageAlt:
      'Tumša pasaules karte ar spilgti zaļiem savvaļas meža blokiem Amazōnijā, Kongo baseinā, boreālajā Kanādā un Sibīrijā un Jaungvinejā, neskartas ainavas, ne ikgadējie vainagu zuduma pikseļi',
  },
  'mangrove-extent': {
    title: 'Mangrovju platība',
    hook: 'Global Mangrove Watch, 3. versija, 2020. gada platība: paisuma mežs, nevis iekšzemes Hansen un nevis WDPA parki.',
    description:
      'Karte ir Global Mangrove Watch 3. versijas 2020. gada izplatība: mangrovju pikseļu daļa uz 0,02° režģa (Bunting et al., CC BY 4.0). Vēlākās versijas, tostarp v4.1 gada rinda no 1985. līdz 2025. gadam, publicē Japānas Aerokosmosa izpētes aģentūra un Zenodo. Šī plate ir 2020. gada v3 izplatība, ne šī vēlākā rinda.',
    howToRead:
      'Tumšāks zaļš ir lielāka mangrovju pikseļu daļa 2020. gadā. Tas ir GMW klasifikatora paisuma mežs, ne koraļļu rifs, ne sāls purvs un ne aizsardzības statuss. Nejaukt šo platību ar Hansen kopsummām.',
    caveats:
      'Mangrovju kartes vājāk darbojas dubļainās malās, akvakultūras dīķos un retā apmalē. Ikgadējā izmaiņa nav tas pats, kas likumīga meža izciršana. Ogleklis un sugas ir atsevišķi produkti tajā pašā platformā. Precizitāte atšķiras pa valstīm un duļķainību. Atjaunošanas stādījumi klasifikatorā var kavēties. Brīdinājumi ir atlase, tad vietējais attēls.',
    licenseNote:
      'Karte ir Global Mangrove Watch 3. versija, 2020. gada izplatība (CC BY 4.0; Bunting et al.). Vēlākas GMW versijas pastāv; šī plate ir v3 2020. gadam. Dzīvā platforma ir globalmangrovewatch.org.',
    imageAlt:
      'Pasaules karte ar Global Mangrove Watch v3 mangrovju izplatību 2020. gadā: tumši zaļa apmale gar tropu piekrastēm',
  },
  'primary-humid-tropical-forests': {
    title: 'Primārie mitrie tropu meži',
    hook: 'Merilendas Universitātes Globālās zemes analīzes laboratorijas 30 m karte: primāro mitro tropu mežu platība 2001. (Turubanova et al.): primaritātes bāze, nevis Hansen ikgadējie zudumi un nevis IFL izmēra noteikumi.',
    description:
      '2001. bāzes slānis. Merilendas Universitātes Globālās zemes analīzes laboratorija kartēja primāros mitros tropu mežus 30 m no Landsat: mežs, kas nebija pilnībā nocirsts ierakstā, ko izmantoja šai bāzei. Kontinentālie GeoTIFF un Earth Engine kolekcija ir publiski. Metode: Turubanova et al., Environmental Research Letters 2018 (DOI 10.1088/1748-9326/aacd1c). Tikai mitrie tropi.',
    howToRead:
      'Pikselis 1 ir primārais mitrais tropu mežs 2001. kartē; 0 ir cita zeme vai ūdens. Zudumus pēc 2001. parasti lasa ar Hansen / Global Forest Watch. 2001. slānis pats nav 2025. platības karte.',
    caveats:
      'Tikai mitrie tropi, ne boreālais primārais mežs un ne sausais mežs. Sekundārais mežs pēc nociršanas ir ārpus 2001. primārās klases. Klasifikācijas kļūdas ir malās un sarežģītās mozaīkās. Plantācijas, kas ierīkotas pirms bāzes loģikas, var jaukt vietējo lasījumu: lasi laboratorijas piezīmes.',
    licenseNote:
      'Slāņi ir laboratorijas datu kopas lapā un Google Earth Engine katalogā. Priekšskats ir Fix Planet mitro tropu joslas shēma, ne 30 m GeoTIFF. Citē Turubanova et al. 2018 un Merilendas Universitātes Globālās zemes analīzes laboratoriju.',
    imageAlt:
      'Pasaules karte ar piesātināti zaļu primāro mitro tropu mežu joslu Amazōnijā, Kongo un Dienvidaustrumāzijā 2001. bāzē, ne boreālais mežs un ne ikgadējais vainagu zudums',
  },
  'forest-landscape-integrity': {
    title: 'Meža ainavu integritātes indekss (FLII)',
    hook: 'Grantham et al. nepārtrauktais mežu integritātes vērtējums (~2019): antropogēna modificēšana un savienojamība, nevis tikai Hansen un nevis WDPA pārklājums.',
    description:
      'Meža ainavu integritātes indekss (FLII) apvieno meža platību, kartētus cilvēka spiedienus, izsecinātus saistītos spiedienus un savienojamības zudumu nepārtrauktā 0-10 vērtējumā pasaules mežiem (Grantham et al., Nature Communications 2020). Aptuveni 40% atlikušo mežu iekrita autoru ilustratīvajā augstas integritātes joslā; tikai daļa no tās ir aizsargājamās teritorijās.',
    howToRead:
      'Augsts vērtējums nozīmē mazāku modelētu antropogēnu modificēšanu ainavas mērogā, ne „neskarts uz visiem laikiem” un ne oglekļa blīvumu. Zems vērtējums joprojām var būt zem vainaga. FLII nav IFL un nav vainagu zuduma datums. Zema / vidēja / augsta griezumi ir ilustrācija; produkts ir nepārtrauktais vērtējums.',
    caveats:
      'FLII ir modelēts indekss ap 300 m, aptuveni 2019. gada sākumā, ne 2025. gada ikgadējs atjauninājums oriģinālajā rakstā. Tas neaizstāj lauka ekoloģiju un nav pirmiedzīvotāju zemju karte. Vietējie svari var atšķirties no globālā noklusējuma. Medības un pameža degradāciju daļēji izsecina no pieejamības.',
    licenseNote:
      'Raksts ir Nature Communications. Rastri ir Forest Landscape Integrity lejupielādes lapā. Priekšskats ir Fix Planet integritātes joslu shēma, ne autoru rastrs. Citē Grantham et al. 2020.',
    imageAlt:
      'Pasaules karte ar meža integritātes skalu: tumši zaļi attāli masīvi, zelta vidus un oranžs stipri pārveidots mežs, ne vainagu zuduma datums',
  },
  'world-population': {
    title: 'Pasaules iedzīvotāju skaits',
    cardMeta: 'ANO „Pasaules iedzīvotāju perspektīvas 2024”: 8,16 miljardi (2024. gada 1. jūlijs)',
    hook: 'Cik cilvēku dzīvo katrā valstī 2024. gada 1. jūlijā, pēc ANO vidējā varianta aplēsēm.',
    description:
      'Katra valsts ir krāsota pēc iedzīvotāju skaita 2024. gada 1. jūlijā ANO „Pasaules iedzīvotāju perspektīvu 2024” vidējā variantā. Tās pašas tabulas pasaules kopskaits ir 8,16 miljardi. Lielākā valsts kopsumma ir Indijai, tad Ķīnai. Krāsa ir cilvēku skaita logaritmiskā skala: no aptuveni 16 tūkstošiem (zīmēto valstu 5. procentile) līdz 1,45 miljardiem Indijā.',
    whyOnShelf:
      'Viens ANO pārskatījums liek katras valsts kopsummu uz vienu datumu. Krāsa ir cilvēku skaits, nevis skaits uz kvadrātkilometru un ne nakts gaismas.',
    howToRead:
      'Tumšāks brūns ir lielāka valsts kopsumma. Skalā ir cilvēku skaits, logaritmiski. Pelēka zeme ir daudzstūris bez 2024. gada rindas. Ezeri un Kaspijas jūra paliek ūdens.',
    caveats:
      'Valsts kopsumma nav blīvuma režģis. Franču Gviāna, Gvadelupa, Martinika, Majota, Reinjona, Gibraltārs, Bonaire, Sinteistatiusa un Saba, kā arī Tokelau ir tabulā, bet šajā Natural Earth 1:50m krasta līnijā tiem nav atsevišķa daudzstūra. 8,16 miljardi ir tabulas rindas „pasaule” kopskaits, nevis krāsoto valstu summa.',
    licenseNote:
      'ANO Ekonomikas un sociālo lietu departaments, „Pasaules iedzīvotāju perspektīvas 2024”, demogrāfiskie rādītāji, vidējais variants, iedzīvotāju skaits 2024. gada 1. jūlijā. Robežas: Natural Earth 1:50m, publiskais īpašums.',
    imageAlt:
      'Equal Earth karte ar ANO „Pasaules iedzīvotāju perspektīvu 2024” valstu iedzīvotāju skaitu 2024. gada 1. jūlijā: tumšāks brūns ir lielāka kopsumma, ar skaitļu skalu',
  },
  'cities-and-towns': {
    title: 'Pilsētas un pilsētciemati',
    cardMeta: 'GHS-SMOD R2023A, 2020. gada epoha, 0,02° tīkls',
    hook: 'Pilsētu centri, pilsētciemati un lauku zeme GHSL apdzīvojuma tīklā 2020. gadam.',
    description:
      'Plate ir GHS-SMOD R2023A 2020. gada epoha, Global Human Settlement Layer apdzīvojuma klasifikācija: pēdējā šī izdevuma epoha, kas veidota no satelītu novērojumiem. 30 loka sekunžu klases ir saskaitītas ar vairākumu 0,02° šūnā. Sarkans ir pilsētas centrs (30. klase). Oranžs ir pilsētciemats vai pusblīvs sakopojums (21., 22. un 23. klase). Olīvzaļš ir lauku šūnas (11., 12. un 13. klase). Lielākā daļa sauszemes platības ir lauku klase.',
    whyOnShelf:
      'Tīkls rāda zemes apdzīvojuma klasi un ir zīmēts vienādi katrā valstī. Tas nav valsts pilsētu iedzīvotāju procents un nav cilvēku skaits.',
    howToRead:
      'Sarkans apzīmē pilsētu centrus, oranžs pilsētciematus un pusblīvas vietas, olīvzaļš lauku šūnas. Skaitļu skalas nav: trīs krāsas ir šīs klašu grupas. Ūdens apdzīvojuma tīklā un Natural Earth ezeri paliek nekrāsoti.',
    caveats:
      '30. klase ir pilsētas centrs GHSL klasifikācijā, nevis katra vieta, ko valsts sauc par pilsētu. Atsevišķi: 2025. un 2030. gada epohas tajā pašā izdevumā ir modeļa prognozes, un tās nav šī karte. Plate nerāda, cik cilvēku dzīvo katrā klasē.',
    licenseNote:
      'Eiropas Komisijas Kopīgais pētniecības centrs, GHSL GHS-SMOD R2023A, 2020. gada epoha, CC BY 4.0. Klases saskaitītas 0,02° tīklā. Robežas: Natural Earth.',
    imageAlt:
      'Equal Earth karte ar GHSL apdzīvojuma klasēm 2020. gadam: sarkani pilsētu centri, oranži pilsētciemati, olīvzaļa lauku zeme',
  },
  'built-up-surface': {
    title: 'Apbūvētā virsma',
    cardMeta: 'GHS-BUILT-S R2023A, 2020. gada epoha, šūnas procents',
    hook: 'Cik lielu daļu no katras šūnas veido apbūvētā virsma 2020. gada GHSL tīklā.',
    description:
      'Plate summē GHS-BUILT-S R2023A apbūvēto virsmu 2020. gada epohai, pēdējai šī izdevuma epohai, kas veidota no satelītu novērojumiem. Kvadrātmetri no 30 loka sekunžu tīkla ir saskaitīti katrā 0,02° šūnā un dalīti ar šīs šūnas laukumu. Krāsa ir šis procents logaritmiskā skalā no 0,1 līdz aptuveni 24. Šūnas zem 0,1 procenta paliek zemes krāsā. Skalas augša ir 99,5. procentile šūnām, kurās ir kaut kāda apbūve.',
    whyOnShelf:
      'Apbūvētā virsma ir zeme zem ēkām. Tas nav cilvēku skaits un nav gaismas, kas redzamas naktī.',
    howToRead:
      'No dzeltena uz tumši sarkanu šūnas daļa ir lielāka. Skaitlis skalā ir 0,02° šūnas procents. Šūna var pārsniegt 0,1 procentu ar blīvu kvartālu vai ar retāku apbūvi.',
    caveats:
      'Vērtība ir apbūvētā virsma, dalīta ar šūnas laukumu, nevis stāvu platība torņos un ne juridiskā pilsētas robeža. Okeāns un ezeri nav krāsoti. Atsevišķi: 2025. un 2030. gada epohas tajā pašā izdevumā ir modeļa prognozes, un tās nav šī karte.',
    licenseNote:
      'Eiropas Komisijas Kopīgais pētniecības centrs, GHSL GHS-BUILT-S R2023A, 2020. gada epoha, CC BY 4.0. Apkopots 0,02° tīklā. Robežas: Natural Earth.',
    imageAlt:
      'Equal Earth karte ar apbūvētās virsmas procentu katrā 0,02° šūnā 2020. gadā, no dzeltena uz sarkanu, ar skaitļu skalu',
  },
  'population-growth': {
    title: 'Iedzīvotāju skaita pieaugums',
    cardMeta: 'ANO „Pasaules iedzīvotāju perspektīvas 2024”: 2024. gada temps, procents gadā',
    hook: 'Katras valsts iedzīvotāju skaita gada izmaiņu temps 2024. gadā, no tā paša ANO vidējā varianta.',
    description:
      'Katra valsts ir krāsota pēc 2024. gada iedzīvotāju skaita pieauguma tempa ANO „Pasaules iedzīvotāju perspektīvu 2024” vidējā variantā, procentos gadā. Skala iet no aptuveni −1,7 līdz 3,4 un ir centrēta uz nulli. No zīmētajām valstīm 60 temps ir negatīvs. Temps virs 3 procentiem šajā tabulā ir arī Angolai (3,0), Kongo Demokrātiskajai Republikai (3,2), Nigērai (3,3), Centrālāfrikas Republikai (3,4) un Somālijai (3,4).',
    whyOnShelf:
      'Liels iedzīvotāju skaits var mainīties lēni. Šajā tabulā Ķīnas 2024. gada temps ir −0,2 procenti, bet vairākām mazākām valstīm tas ir virs 3 procentiem. Plate rāda tempu, nevis cilvēku skaitu.',
    howToRead:
      'Zils ir iedzīvotāju skaita samazinājums, bālais vidus ir tuvu nullei, sarkans ir pieaugums. Skalā ir procenti gadā. Temps apvieno dzimstību, mirstību un migrāciju. Tas nav fertilitāte pati par sevi.',
    caveats:
      'Skalas gali ir zīmēto valstu 2. un 98. procentile, tāpēc dažas ātrākas un lēnākas teritorijas dala galu krāsas. Tās pašas mazās teritorijas, kuru nav iedzīvotāju skaita platē, nav arī šeit. Šī nav karte gadam, kurā iedzīvotāju skaits sasniedza maksimumu.',
    licenseNote:
      'ANO Ekonomikas un sociālo lietu departaments, „Pasaules iedzīvotāju perspektīvas 2024”, demogrāfiskie rādītāji, vidējais variants, 2024. gada iedzīvotāju skaita pieauguma temps. Robežas: Natural Earth 1:50m, publiskais īpašums.',
    imageAlt:
      'Equal Earth karte ar ANO 2024. gada iedzīvotāju skaita pieauguma tempu: zils ir samazinājums, sarkans ir pieaugums, ar skaitļu skalu',
  },
};
