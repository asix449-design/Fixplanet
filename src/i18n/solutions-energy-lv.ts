import type { EnergyDetailCopy, EnergyEncyclopediaSlug } from '../data/solutions-energy';
import { detail as en } from './solutions-energy-en';

const src = (slug: EnergyEncyclopediaSlug, index: number) => en[slug].sources[index].url;

export const detail: Record<EnergyEncyclopediaSlug, EnergyDetailCopy> = {
  "onshore-wind": {
    title: "Sauszemes vējš: Samsø un Urugvaja",
    hook: "Dānijas sala, kuras iedzīvotājiem pieder pašiem savas vēja turbīnas, un valsts, kas sešpadsmit gados no gandrīz nulles vēja enerģijas nonāca līdz vairāk nekā ceturtdaļai savas elektrības.",
    imageAlt: "Traktors apstrādā brūnu lauku zem trim baltām vēja turbīnām Samsø salā, Dānijā.",
    caption: "Lauka apstrāde zem Samsø salas sauszemes vēja turbīnām Dānijā, 2009. gada septembrī.",
    credit: "Foto: Laurent Chamussy, Sipa Press, Eiropas Savienības uzdevumā, 2009, caur Vikikrātuvi, licence Creative Commons Atsauce 4.0 (https://creativecommons.org/licenses/by/4.0/). Faila lapa: https://commons.wikimedia.org/wiki/File:The_island_of_Samsoe-_an_example_of_a_self-sufficient_community_in_renewable_energy_%28P-015696-00-10%29.tiff",
    what: [
      "Sauszemes vēja turbīnas pārvērš gaisa kustību elektrībā uz sauszemes. Tās ražo strāvu tikai tad, kad pūš vējš, tāpēc tīklam, kas uz tām balstās, bezvēja stundām vajag arī citus avotus, uzkrāšanu vai savienojumus ar kaimiņiem. Divas ļoti atšķirīgas vietas rāda, cik tālu var aiziet vējš uz sauszemes, ja to plāno ilgam laikam: Dānijas sala Samsø un Dienvidamerikas valsts Urugvaja.",
    ],
    why: [
      "1997. gadā Samsø uzvarēja Dānijas valsts konkursā par reālistiskāko plānu pilnībā apgādāt salu ar atjaunojamo enerģiju. 2000. gadā uz sauszemes uzstādīja vienpadsmit turbīnas pa 1 MW, lai segtu salas gada elektrības patēriņu, aptuveni 29 000 MWh. Deviņas no tām pieder vietējiem zemniekiem, divas pieder 450 iedzīvotāju kooperatīvam. Pēc tam jūrā uzstādīja desmit turbīnas pa 2,3 MW, lai pārdotu lieko elektrību uz cietzemi un līdzsvarotu fosilo degvielu, ko patērē salas transports. Piecas jūras turbīnas pieder pašvaldībai, kas peļņu iegulda jaunos atjaunojamās enerģijas projektos. Eiropas Komisijas programma par salu enerģētiku raksta, ka 1997. gadā sāktais plāns līdz 2007. gadam kļuva par realitāti.",
      "Urugvajai nav pašai savas naftas, gāzes vai ogļu. 2008. gadā Ministru padome apstiprināja ilgtermiņa enerģētikas politiku ar īpašu uzsvaru uz atjaunojamo enerģiju, un 2010. gadā to atbalstīja komisija, kurā bija visu parlamentā pārstāvēto partiju pārstāvji. 2008. gadā vēja turbīnas saražoja 7 GWh. Līdz 2024. gadam valstī bija 1516,5 MW vēja jaudas, kas saražoja 4751 GWh jeb 28% no visas elektrības. Tajā pašā gadā 99% Urugvajas elektrības nāca no atjaunojamiem avotiem, liecina Rūpniecības, enerģētikas un kalnrūpniecības ministrijas valsts enerģētikas bilance.",
    ],
    read: [
      "Samsø 100% ir gada bilance: gada laikā sala saražo vismaz tikpat daudz atjaunojamās enerģijas, cik patērē. Tā joprojām ir savienota ar Dānijas cietzemes tīklu, kas pieņem tās pārpalikumu.",
      "Urugvajas skaitļi ir daļas no valsts ražošanas vienā kalendārajā gadā, un tie mainās līdz ar laikapstākļiem. 2020. gadā, kad hidroelektrostacijas deva mazāk, vējš nodrošināja 40% ražošanas. 2024. gadā pirmajā vietā bija hidroenerģija ar 43%, bet vējš deva 28%.",
    ],
    limits: [
      "Siltuma mērķi Samsø sasniedza tikai daļēji. 2013. gada pārskats Samsø Enerģētikas akadēmijas arhīvā konstatēja, ka projekta laikā uzbūvētā centralizētā siltumapgāde sedza 43% salas siltuma vajadzību pret mērķi 65%, bet transportu līdzsvaroja, pārdodot vēja elektrību, nevis ar tīrāku degvielu pašā salā. Tagad Samsø vēlas pilnībā atteikties no fosilās degvielas līdz 2030. gadam.",
      "Urugvajas tīrais tīkls ir atkarīgs ne tikai no vēja, bet arī no lietus. Sausajā 2023. gadā atjaunojamo avotu daļa nokritās līdz 92%, un ministrija ziņoja, ka savienojumi ar Argentīnas un Brazīlijas tīkliem ļāva retāk iedarbināt termoelektrostacijas. Transports joprojām brauc galvenokārt ar naftu: 2024. gadā naftas produkti veidoja 35% no enerģijas galapatēriņa.",
    ],
    sources: [
      { label: "Eiropas Komisija, programma Tīra enerģija Eiropas Savienības salām: Samsø salas profils", url: src("onshore-wind", 0) },
      { label: "Samsø Enerģētikas akadēmija: Samsø jaunā skatījumā, no atjaunojamās enerģijas salas līdz salai bez fosilās degvielas (2013)", url: src("onshore-wind", 1) },
      { label: "Urugvajas Rūpniecības, enerģētikas un kalnrūpniecības ministrija: enerģētikas politika", url: src("onshore-wind", 2) },
      { label: "Urugvajas Rūpniecības, enerģētikas un kalnrūpniecības ministrija: valsts enerģētikas bilance 2024, kopsavilkuma kartīte", url: src("onshore-wind", 3) },
      { label: "Urugvajas atvērto datu katalogs: elektroenerģijas ražošana pa avotiem, valsts enerģētikas bilance", url: src("onshore-wind", 4) },
      { label: "Urugvajas prezidenta administrācija: rūpniecības ministrija iepazīstināja ar valsts enerģētikas bilanci 2024", url: src("onshore-wind", 5) },
      { label: "Urugvajas Rūpniecības, enerģētikas un kalnrūpniecības ministrija: enerģijas piegāde 2023. gadā pieauga par 8%", url: src("onshore-wind", 6) },
    ],
  },
  "concentrating-solar-power": {
    title: "Koncentrētā saules enerģija: Noor Ouarzazate",
    hook: "Pie Ouarzazate pilsētas Marokas dienvidos trīs saules siltuma elektrostacijas uzkrāj dienas siltumu izkausētā sālī un griež turbīnas arī pēc saulrieta.",
    imageAlt: "Saules siltuma elektrostacijas Noor III augstais uztvērēja tornis paceļas pāri spoguļu rindām pie Ouarzazate, Marokā.",
    caption: "Noor III uztvērēja tornis Noor Ouarzazate saules kompleksā Marokā, 2019. gada oktobrī.",
    credit: "Foto: Richard Allaway, caur Vikikrātuvi, licence Creative Commons Atsauce 2.0 (https://creativecommons.org/licenses/by/2.0/). Faila lapa: https://commons.wikimedia.org/wiki/File:Noor_3_-_Ouarzazate_Solar_Power_Station_%2848985145947%29.jpg",
    what: [
      "Koncentrētā saules enerģija rodas tā: spoguļi savāc saules gaismu uz uztvērēja. Siltums rada tvaiku, kas griež turbīnu, kā parastā elektrostacijā. Siltumu uzkrāt ir vieglāk nekā elektrību, tāpēc stacija daļu siltuma var turēt tvertnēs ar karstu izkausētu sāli un ražot strāvu arī tumsā. Tā ir cita tehnoloģija nekā parastie saules paneļi, kas gaismu pārvērš elektrībā tieši.",
    ],
    why: [
      "Noor Ouarzazate kompleksu Marokas dienvidos pārvalda Marokas Ilgtspējīgas enerģijas aģentūra. Kompleksā ir četras stacijas. Noor I ar 160 MW jaudu izmanto garus ieliektus renveida spoguļus ar siltuma krātuvi aptuveni 3 stundām, un to nodeva ekspluatācijā 2016. gada februārī. Noor II ar 200 MW jaudu arī ir renveida, ar krātuvi vairāk nekā 7 stundām. Noor III ar 150 MW jaudu ir tornis spoguļu lauka vidū, arī ar krātuvi vairāk nekā 7 stundām. Noor II un Noor III dzesē ar gaisu, nevis ar ūdeni. Noor IV ir saules paneļu stacija ar 72 MW jaudu.",
      "Pasaules Banka visa kompleksa jaudu norāda kā 580 MW, kas pietiek, lai apgādātu vairāk nekā 1,1 miljonu marokāņu, un sagaida, ka komplekss ļaus izvairīties no aptuveni 690 000 tonnu emisiju oglekļa dioksīda ekvivalentā gadā. Attīstības bankas un fondi piešķīra aptuveni 1,6 miljardus dolāru aizdevumos un dotācijās Noor II un Noor III, kuru būvniecība izmaksāja aptuveni 1,1 miljardu un 900 miljonus dolāru.",
    ],
    read: [
      "580 MW ir visu četru staciju kopējā maksimālā jauda, nevis to vidējā ražošana. Saules siltuma stacijai svarīgi ir tas, cik tā patiešām atdod, arī pēc saulrieta. Pasaules Banka to seko: visas trīs saules siltuma stacijas pilnā apjomā strādāja no 2018. gada oktobra, un 2019. gadā komplekss pārdeva 1229 GWh elektrības.",
      "Novērsto emisiju aplēses Pasaules Bankas un tās partneru dokumentos atšķiras, no aptuveni 690 000 līdz 760 000 tonnām gadā, jo tās veiktas dažādos projekta posmos.",
    ],
    limits: [
      "Sākumā ražošana atpalika no plāna: 2020. gada pirmajā pusē komplekss piegādāja 71% no gaidītās enerģijas, liecina Pasaules Bankas projekta pārskats. Saules siltuma stacijām vajag spēcīgu tiešu sauli un daudz zemes: četras Noor Ouarzazate stacijas aizņem aptuveni 1800 hektārus.",
    ],
    sources: [
      { label: "Pasaules Banka, publiskās un privātās partnerības resursu centrs: Maroka, Noor Ouarzazate koncentrētās saules enerģijas komplekss", url: src("concentrating-solar-power", 0) },
      { label: "Pasaules Banka, Āfrikas Attīstības banka un Eiropas Investīciju banka: Noor Ouarzazate projekta apraksts (2017)", url: src("concentrating-solar-power", 1) },
      { label: "Pasaules Banka: Marokas Noor saules projekts, īstenošanas gaitas pārskats, 2020. gada novembris", url: src("concentrating-solar-power", 2) },
      { label: "Marokas Ilgtspējīgas enerģijas aģentūra: Noor Ouarzazate I", url: src("concentrating-solar-power", 3) },
      { label: "Marokas Ilgtspējīgas enerģijas aģentūra: Noor Ouarzazate II", url: src("concentrating-solar-power", 4) },
      { label: "Marokas Ilgtspējīgas enerģijas aģentūra: Noor Ouarzazate III", url: src("concentrating-solar-power", 5) },
      { label: "Marokas Ilgtspējīgas enerģijas aģentūra: Noor Ouarzazate IV", url: src("concentrating-solar-power", 6) },
      { label: "Pasaules Banka: vairāk nekā elektrība, kā Marokas saules stacija palīdz vietējiem iedzīvotājiem (2018)", url: src("concentrating-solar-power", 7) },
    ],
  },
  "grid-scale-batteries": {
    title: "Tīkla baterijas: Hornsdale enerģijas krātuve",
    hook: "2017. gadā litija jonu baterija blakus vēja parkam Dienvidaustrālijā parādīja, cik ātri baterija var stabilizēt tīklu un cik daudz tas var ietaupīt.",
    imageAlt: "Baltu bateriju konteineru rindas uz kailas tuksneša zemes pie Moapa, Nevadā, skats no augšas.",
    caption: "Tāda paša veida bateriju stacija Reid Gardner pie Moapa, Nevadas štatā, Amerikas Savienotajās Valstīs, 2025. gada martā. Hornsdale krātuve atrodas Dienvidaustrālijā.",
    credit: "Foto: Sig. Chiocciola, caur Vikikrātuvi, nodošana publiskajā domēnā Creative Commons Zero 1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Faila lapa: https://commons.wikimedia.org/wiki/File:Reid_Gardner_BESS.jpg",
    what: [
      "Tīkla baterija glabā elektrību lielos elementu blokos un var to atdot sekundes daļā. Papildus enerģijas pārnešanai no lētām stundām uz dārgām tā var noturēt tīkla frekvenci, kad pēkšņi atslēdzas elektrostacija vai līnija. Tieši šī ātrā reakcija padarīja Hornsdale bateriju pazīstamu visā pasaulē.",
    ],
    why: [
      "Hornsdale enerģijas krātuve atrodas blakus Hornsdale vēja parkam, aptuveni 15 kilometrus uz ziemeļiem no Jamestown pilsētas Dienvidaustrālijā. Tās īpašnieks un operators ir uzņēmums Neoen, bet baterijas piegādāja uzņēmums Tesla. Pirmie 100 MW un 129 MWh bija gatavi 2017. gada novembrī. Saskaņā ar līgumu ar štata valdību 70 MW no šīs jaudas rezervēja tīkla drošībai. 2020. gada septembrī paplašināšana ar Austrālijas Atjaunojamās enerģijas aģentūras atbalstu palielināja krātuvi līdz 150 MW un 193,5 MWh.",
      "Agrāk Dienvidaustrālija pirka 35 MW frekvences regulēšanas no vietējiem ražotājiem ikreiz, kad tās savienojums ar kaimiņu štatu Viktoriju bija apdraudēts. Inženieru uzņēmums Aurecon aplēsa, ka šis noteikums gan 2016., gan 2017. gadā pievienoja gandrīz 40 miljonus Austrālijas dolāru izmaksu. Kad baterija ienāca tirgū, Dienvidaustrālijas ražotāju vidējās regulēšanas cenas nokritās no 470 līdz mazāk nekā 40 Austrālijas dolāriem par MWh, un 2018. gada oktobrī Austrālijas Enerģijas tirgus operators paziņoja, ka vietējā prasība tam vairs nav vajadzīga.",
    ],
    read: [
      "Megavati un megavatstundas mēra dažādas lietas. 150 MW ir jauda, ko baterija var atdot uzreiz. 193,5 MWh ir enerģijas daudzums, ko tā glabā, tāpēc ar pilnu jaudu tā darbojas aptuveni 1,3 stundas. Tās vērtība ir ātrumā, nevis ilgā uzkrāšanā.",
      "Ietaupījumu skaitļi ir aplēses no uzņēmuma Aurecon pētījumiem, nevis tirgus norēķini. Par 2019. gadu Aurecon aprēķināja frekvences regulēšanas izmaksu samazinājumu par aptuveni 116 miljoniem Austrālijas dolāru visā valsts elektroenerģijas tirgū.",
    ],
    limits: [
      "Šāda izmēra baterija nenoturēs tīklu bezvēja nedēļā. Tai arī jāpiegādā tieši tas, ko tā piedāvā. 2022. gadā Austrālijas Federālā tiesa uzdeva uzņēmumam, kam pieder Hornsdale, samaksāt 900 000 Austrālijas dolāru sodu, jo pēc programmatūras atjauninājuma 2019. gada jūlijā baterijas reakcija samazinājās un līdz 2019. gada novembrim tā piedāvāja frekvences regulēšanas pakalpojumus, kurus nevarēja pilnībā sniegt.",
    ],
    sources: [
      { label: "Hornsdale enerģijas krātuve: projekta oficiālā vietne", url: src("grid-scale-batteries", 0) },
      { label: "Austrālijas Atjaunojamās enerģijas aģentūra: Dienvidaustrālijas baterija kļūst lielāka un labāka (2020)", url: src("grid-scale-batteries", 1) },
      { label: "Aurecon: Hornsdale enerģijas krātuve, tehniskā un tirgus ietekme pirmajā gadā (2018)", url: src("grid-scale-batteries", 2) },
      { label: "Aurecon: Hornsdale enerģijas krātuve, tehniskā un tirgus ietekme otrajā gadā (2020)", url: src("grid-scale-batteries", 3) },
      { label: "Austrālijas Federālā tiesa: Austrālijas Enerģētikas regulatora lieta pret Hornsdale krātuves uzņēmumu, 2022. gada 28. jūnija spriedums", url: src("grid-scale-batteries", 4) },
    ],
  },
  geothermal: {
    title: "Ģeotermālais siltums un elektrība: Islande un Kenija",
    hook: "Islande ar karstu ūdeni no zemes dzīlēm apsilda gandrīz deviņas desmitdaļas no savu ēku apsildāmās telpas. Kenija aptuveni divas piektdaļas elektrības iegūst no tvaika Lielajā Rifta ielejā.",
    imageAlt: "Tvaiks virs Olkaria V ģeotermālās elektrostacijas zaļā līdzenumā zem mākoņainām debesīm Kenijā.",
    caption: "Olkaria V ģeotermālā elektrostacija Kenijas Lielajā Rifta ielejā, 2019. gada oktobrī.",
    credit: "Foto: Macabe5387, caur Vikikrātuvi, licence Creative Commons Atsauce, tādi paši noteikumi 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Faila lapa: https://commons.wikimedia.org/wiki/File:Olkaria_V_Geothermal_Power_Station.jpg",
    what: [
      "Ģeotermālā enerģija izmanto siltumu no Zemes dzīlēm. Karstu ūdeni var novadīt tieši radiatoros pa centralizētās siltumapgādes tīkliem, bet tvaiks no dziļiem urbumiem var griezt turbīnas. Tur, kur karsti ieži atrodas tuvu virsmai, tie dod siltumu un elektrību visu diennakti neatkarīgi no laikapstākļiem.",
    ],
    why: [
      "1970. gadā ģeotermālais ūdens apsildīja 49,6% no Islandes ēku apsildāmās telpas, bet nafta 46%. Līdz 2020. gadam ģeotermālā siltuma daļa sasniedza 89,6%, liecina Islandes Nacionālās enerģētikas pārvaldes dati. Tajā pašā gadā ģeotermālās elektrostacijas ar 799 MW jaudu saražoja 31,16% no valsts elektrības. Gandrīz viss pārējais nāca no hidroelektrostacijām.",
      "Kenijā izpēte Olkaria apvidū Lielajā Rifta ielejā sākās 20. gadsimta 50. gados un paātrinājās 60. gados. Pirmā ģeotermālā elektrostacija Āfrikā, Olkaria I, savu pirmo 15 MW bloku iedarbināja 1981. gada jūnijā. Līdz 2024. gada jūnijam Kenijā bija 943,7 MW ģeotermālās jaudas. Gadā līdz 2024. gada jūnijam ģeotermālās stacijas saražoja 5707,71 GWh jeb 41,7% no valsts elektrības, vairāk nekā jebkurš cits avots, liecina Kenijas Enerģētikas un naftas regulēšanas iestādes dati.",
    ],
    read: [
      "Islandes 89,6% ir daļa no ēku apsildāmās telpas, mērot pēc tilpuma. Šis skaitlis attiecas uz siltumu, nevis uz elektrību un ne uz visu valstī izmantoto enerģiju. Kenijas 41,7% ir daļa no elektrības, kas saražota vienā finanšu gadā, no jūlija līdz jūnijam.",
      "Kenijas daļa mainās, kad mainās citi avoti. Gadu iepriekš ģeotermālās stacijas deva 45,4%. Daļa samazinājās daļēji tāpēc, ka vecāko staciju Olkaria I ar 45 MW jaudu izņēma no ekspluatācijas, bet stipras lietusgāzes palielināja hidroelektrostaciju ražošanu.",
    ],
    limits: [
      "Viegli pieejams ģeotermālais siltums atrodams galvenokārt vulkāniskos apgabalos, piemēram, Islandē un Austrumāfrikas riftā. Pat Islandē tie 10% apsildāmās telpas, kas nav pieslēgti ģeotermālajam ūdenim, joprojām tiek apsildīti galvenokārt ar tiešu elektrisko apkuri vai no tīkliem, kuros ūdeni silda ar elektrību vai naftu.",
      "Kenijā Olkaria atradnes atrodas nacionālajā parkā pie Naivasha ezera, un izaugsmei bija cilvēciska cena. 2014. gadā Olkaria IV stacijas dēļ pārvietoja četrus masaju ciemus. 2015. gadā Pasaules Bankas Inspekcijas padome konstatēja, ka pārvietošanas laikā visneaizsargātākie cilvēki cieta kaitējumu un kļuva nabadzīgāki, un ka ciemu vecākie netika iesaistīti plānošanā.",
    ],
    sources: [
      { label: "Islandes Nacionālā enerģētikas pārvalde: ēku apsilde Islandē pēc enerģijas avotiem no 1952. līdz 2020. gadam", url: src("geothermal", 0) },
      { label: "Islandes Nacionālā enerģētikas pārvalde: Islandes enerģētikas statistika 2020. gadā", url: src("geothermal", 1) },
      { label: "Kenijas Enerģētikas un naftas regulēšanas iestāde: enerģētikas un naftas statistikas pārskats par finanšu gadu, kas beidzās 2024. gada 30. jūnijā", url: src("geothermal", 2) },
      { label: "Kenijas Elektroenerģijas ražošanas uzņēmums: ģeotermālā enerģija", url: src("geothermal", 3) },
      { label: "Pasaules Bankas Inspekcijas padome: Kenijas elektroapgādes paplašināšanas projekts", url: src("geothermal", 4) },
    ],
  },
  "utility-scale-solar": {
    title: "Tīkla mēroga saules enerģija: Topaz Solar Farm, Kalifornija",
    hook: "550 MW stacija Kalifornijas līdzenumā rāda, ko dod viena liela saules ferma un ar ko jātiek galā tās tīklam, bet saules elektrības ražošana pasaulē 2025. gadā pieauga par 30%.",
    imageAlt: "Zilu saules paneļu rindas uz tērauda rāmjiem stāv uz kailas sausas zemes zem zilām debesīm ar baltiem mākoņiem saules fermā Topaz Kalifornijā.",
    caption: "Saules paneļu uzstādīšana Topaz saules fermā Kalifornijā, 2012. gada oktobrī.",
    credit: "Foto: Sarah Swenty, ASV Zivju un savvaļas dzīvnieku dienests, caur Vikikrātuvi, publiskais domēns kā ASV federālās valdības darbs. Faila lapa: https://commons.wikimedia.org/wiki/File:Solar_Panels_at_Topaz_Solar_2_%288159035028%29.jpg",
    what: [
      "Tīkla mēroga saules enerģija ir lielas fotoelementu stacijas: paneļu lauki, kas saules gaismu pārvērš tieši elektrībā un caur apakšstaciju ievada augstsprieguma tīklā. Paneļi uz jumta ir cits veids. Topaz saules ferma Sanluisobispo apgabalā Kalifornijā ir labi dokumentēts piemērs. Pēc tās operatora teiktā, būvniecības brīdī tā bija lielākā saules ferma pasaulē.",
    ],
    why: [
      "Topaz jauda ir 550 MW, un tajā ir aptuveni 8,5 miljoni paneļu, norāda operators, uzņēmums BHE Renewables. Būvniecība sākās 2011. gadā, un elektrība tiek pārdota energouzņēmumam Pacific Gas and Electric ilgtermiņa līgumā. ASV Nacionālās aeronautikas un kosmosa pārvaldes Zemes observatorija apraksta 9,5 kvadrātjūdžu (25,6 km²) lielu teritoriju Karrizo līdzenumā, paneļi ir uzstādīti aptuveni 1,5 m virs zemes. Operators lēš, ka stacija apgādā aptuveni 180 000 mājokļu ekvivalentu un novērš aptuveni 407 000 tonnu oglekļa dioksīda gadā. Dabas aizsardzībai atvēlēti 4700 akru (aptuveni 1900 ha), un veģetāciju uztur ganīti aitu bari. ASV Enerģētikas departaments projektu vērtēja kā nominālās jaudas 550 MW staciju, kad izskatīja federālo kredīta garantiju.",
      "Visā pasaulē saule tagad ir galvenais jaunās jaudas avots. Pētniecības centrs Ember ziņo, ka saules elektrības ražošana 2025. gadā pieauga par rekordlielajiem 636 TWh jeb par 30% līdz 2778 TWh, vairāk nekā desmit reižu vairāk nekā 256 TWh 2015. gadā. Šis pieaugums sedza 75% no pasaules elektrības pieprasījuma kāpuma. Starptautiskā enerģētikas aģentūra (SEA) paredz, ka saules fotoelementi dos gandrīz 80% no 4600 GW atjaunojamās jaudas, ko pasaule pievienos no 2025. līdz 2030. gadam, un tam palīdz moduļu cenu kritums Ķīnā par vairāk nekā 60% kopš 2023. gada.",
    ],
    read: [
      "Jauda un izstrāde ir dažādi skaitļi. 550 MW ir tas, ko Topaz var dot pilnā saulē. Gada laikā tas dod mazāk, jo naktī paneļi neražo neko, bet zem mākoņiem ražo maz. 180 000 mājokļu ir operatora ekvivalents šai gada enerģijai, nevis klientu skaits.",
      "Avoti atšķiras arī sīkumos. Operators min aptuveni 8,5 miljonus paneļu, bet observatorija raksta par deviņiem miljoniem moduļu. Operators kā ekspluatācijas gadu norāda 2015., bet observatorija raksta, ka staciju ieslēdza 2014. gada novembrī un būvniecība beidzās 2015. gada februārī. Lielas stacijas nav visa saules enerģētika: SEA paredz, ka izkliedētās sistēmas, tas ir, jumta, komerciālie un autonomie projekti, dos 42% no saules fotoelementu pieauguma līdz 2030. gadam.",
    ],
    limits: [
      "Šāda izmēra stacijai vajag tīklu, kas spēj uzņemt tās izstrādi. 2024. gadā Kalifornijas tīkla operators ierobežoja 3,4 miljonus MWh vēja un saules elektrības, par 29% vairāk nekā 2023. gadā, un 93% no tās bija saules elektrība, norāda ASV Enerģētikas informācijas administrācija. Šādi ierobežojumi rodas, kad līnijas ir pārslogotas vai piedāvājums pārsniedz pieprasījumu, un visbiežāk pavasarī. Bateriju jauda šajā tīklā 2024. gadā pieauga no 8,0 līdz 11,6 GW, kas palīdz pārnest saules elektrību uz vakaru, taču pavasarī ierobežojumi joprojām iespējami.",
      "Pieslēgšanās ir lēna. Lorensa Berklijas Nacionālā laboratorija 2024. gada beigās saskaitīja aptuveni 956 GW saules jaudas ASV tīklu pieslēguma rindās. Lielākā daļa netiks uzbūvēta: no jaudas, kas rindās nonāca no 2000. līdz 2019. gadam, līdz 2024. gada beigām darbojās tikai 13%, bet 77% pieteikumu atsaukti. Reģionos ar datiem projekti, kas uzbūvēti no 2018. līdz 2024. gadam, gaidīja vidēji (mediāna) vairāk nekā 4 gadus. SEA piebilst, ka ierobežojumi un negatīvas elektrības cenas vairākos tirgos kļūst biežāki, bet saules moduļu ražošana paliek koncentrēta vienā valstī, un 2030. gadā paredzama daļa virs 90% galvenajos posmos.",
    ],
    sources: [
      { label: "BHE Renewables: Topaz saules fermas", url: src("utility-scale-solar", 0) },
      { label: "ASV Nacionālās aeronautikas un kosmosa pārvaldes Zemes observatorija: Topaz saules ferma, Kalifornija (2015. gada 5. marts)", url: src("utility-scale-solar", 1) },
      { label: "ASV Enerģētikas departaments: ietekmes novērtējums EIS-0458, ierosinātā kredīta garantija Topaz saules fermas būvniecībai un palaišanai", url: src("utility-scale-solar", 2) },
      { label: "Starptautiskā enerģētikas aģentūra: «Atjaunojamie resursi 2025», kopsavilkums", url: src("utility-scale-solar", 3) },
      { label: "Starptautiskā enerģētikas aģentūra: «Atjaunojamie resursi 2025», atjaunojamā elektroenerģija", url: src("utility-scale-solar", 4) },
      { label: "Ember: Globālais elektroenerģijas pārskats 2026", url: src("utility-scale-solar", 5) },
      { label: "ASV Enerģētikas informācijas administrācija: saules un vēja elektrības ierobežojumi Kalifornijā kļūst biežāki (2025. gada 28. maijs)", url: src("utility-scale-solar", 6) },
      { label: "Lorensa Berklijas Nacionālā laboratorija: «Rindā», 2025. gada izdevums (dati līdz 2024. gada beigām)", url: src("utility-scale-solar", 7) },
    ],
  },
  "offshore-wind": {
    title: "Jūras vējš: Middelgrunden Dānijā un pasaules parks",
    hook: "Divdesmit turbīnas pie Kopenhāgenas, no kurām desmit pieder vietējo iedzīvotāju kooperatīvam, rāda, kāds jūras vējš ir bijis kopš 2000. gada, bet pasaules parks sasniedzis 92,5 GW un pieaugums palēninājies.",
    imageAlt: "Deviņas baltas jūras vēja turbīnas stāv līkumotā rindā tumši zilā ūdenī, horizontā redzams garš zems tilts, priekšplānā divas mazas buru laivas.",
    caption: "Middelgrunden jūras vēja parks Eresundā pie Kopenhāgenas Dānijā, 2009. gada jūlijā.",
    credit: "Foto: CGP Grey, caur Vikikrātuvi, licence Creative Commons Atsauce 2.0 (https://creativecommons.org/licenses/by/2.0/). Faila lapa: https://commons.wikimedia.org/wiki/File:DK-84_-_K%C3%B8benhavn_-_Energy_-_Copenhagen_-_Denmark_-_Wind_Farm_%284890897324%29.jpg",
    what: [
      "Jūras vēja turbīnas stāv jūrā, nevis uz sauszemes. Tām vajag pamatus jūras gultnē un kabeļus uz krastu. Dānija pirmo jūras vēja parku pasaulē uzbūvēja 1991. gadā, un Dānijas Enerģētikas aģentūra joprojām uzskaita 17 jūras vēja parkus ar kopējo jaudu 2627,7 MW. Middelgrunden, dažus kilometrus no Kopenhāgenas centra, ir viens no tiem.",
    ],
    why: [
      "Middelgrundenā ir 20 turbīnas pa 2 MW, kopā 40 MW, uzbūvētas 2000. gadā uz sēkļa un ar kabeli savienotas ar transformatoru Amāgeras spēkstacijā 3,5 km attālumā. Katras turbīnas rumba augstums ir 64 m, rotora diametrs 76 m un kopējais augstums 102 m; pamati stāv ūdenī no 4 līdz 8 m dziļumā. Middelgrunden vēja turbīnu kooperatīvam, ko izveidoja vietējie iedzīvotāji, pieder desmit turbīnas, bet vēl desmit pieder energouzņēmumam. Aptuveni 10 000 vietējo iedzīvotāju iepriekš pierakstījās uz daļām, un ieguldījums bija 48 miljoni eiro. Parka brošūrā teikts, ka tas apgādā ar elektrību vairāk nekā 40 000 mājsaimniecību Kopenhāgenā, un norādīta 100 GWh izstrāde 2002. gadā.",
      "Pasaulē Globālā vēja enerģijas padome 2025. gada beigās saskaita 92,5 GW jūras vēja 19 tirgos, tas ir 7,1% no visas vēja jaudas. 2025. gadā tīklam pieslēdza 9,3 GW: 6,6 Ķīnā un gandrīz 2 Eiropā. Ķīna, Lielbritānija, Vācija, Nīderlande un Taivāna tur 90,3% no pasaules kopsummas. Vidējā 2025. gadā uzstādītā turbīna bija 10,3 MW, vairāk nekā piecas reizes lielāka par Middelgrundena iekārtām.",
    ],
    read: [
      "Jauda nav izstrāde. 40 MW parks, kas visu gadu strādātu ar pilnu jaudu, saražotu 350 400 MWh. Paša kooperatīva aplēse Middelgrundenam ir 99 000 MWh gadā, no tiem 89 000 garantēti, tas ir aptuveni 28% no pilnas jaudas lieluma pēc mūsu aprēķina. Vējš reti pūš ar spēku, kas vajadzīgs pilnai jaudai.",
      "Globālā vēja enerģijas padome saka, ka skaitlis 102 miljoni mājokļu, ko apgādā pasaules jūras vējš, ir tās pašas aprēķins, tāpēc tas atkarīgs no mājsaimniecības patēriņa, ko tā pieņēmusi. To vajag uztvert kā mēroga ilustrāciju, nevis kā pieslēgto mājokļu skaitu.",
    ],
    limits: [
      "Pieaugums ir palēninājies. 2025. gadā pieslēgtie 9,3 GW bija trešais labākais gads vēsturē, taču padome saka, ka nozare nesasniedz rekordus, jo to bremzē inflācija, augstākas procentu likmes, piegādes ķēžu ierobežojumi un politikas nenoteiktība. 2025. gada pārskatā padome par 24% samazināja īstermiņa prognozi, minot politikas maiņu ASV, neizdevušās izsoles Lielbritānijā un Dānijā un tīklu kavēšanos Eiropā. Starptautiskā enerģētikas aģentūra ziņojumā «Atjaunojamie resursi 2025» samazināja jūras vēja prognozi līdz 2030. gadam par vairāk nekā 25%.",
      "Tīkla pieslēgumi kavējas. Padome saka, ka pārvades tīklu attīstība parasti atpaliek no ražošanas plāniem par gadiem, un bez tīklu ieguldījumiem projektiem draud kavējumi, ierobežojumi vai atcelšana. Arī turbīnām pienāk mūža beigas: pirmais jūras vēja parks pasaulē, Vindeby Dānijā, kas 1991. gadā uzbūvēts no 11 turbīnām ar kopējo jaudu 5 MW, tika demontēts 2017. gadā.",
    ],
    sources: [
      { label: "Globālā vēja enerģijas padome: Globālais jūras vēja pārskats 2026", url: src("offshore-wind", 0) },
      { label: "Globālā vēja enerģijas padome: Globālais jūras vēja pārskats 2025 (publicēts 2025. gada 25. jūnijā)", url: src("offshore-wind", 1) },
      { label: "Starptautiskā enerģētikas aģentūra: «Atjaunojamie resursi 2025», kopsavilkums", url: src("offshore-wind", 2) },
      { label: "Dānijas Enerģētikas aģentūra: esošie jūras vēja parki (dāņu valodā)", url: src("offshore-wind", 3) },
      { label: "Middelgrunden vēja turbīnu kooperatīvs un Kopenhāgenas Vides un enerģijas birojs: Middelgrunden jūras vēja parks, tautas iniciatīva (brošūra)", url: src("offshore-wind", 4) },
      { label: "Middelgrunden vēja turbīnu kooperatīvs: Middelgrunden vēja parks", url: src("offshore-wind", 5) },
      { label: "Middelgrunden vēja turbīnu kooperatīvs: Middelgrunden izstrāde", url: src("offshore-wind", 6) },
    ],
  },
  "hydropower": {
    title: "Hidroenerģētika: Trīs aizu dambis Ķīnā un Norvēģija",
    hook: "Lielākā hidroelektrostacija pasaulē atrodas uz Jandzi upes, bet Norvēģijā hidroenerģētika ir visa tīkla pamats. Abas rāda, ko var dot ūdens un cik tas maksā.",
    imageAlt: "Ūdens plūst cauri Trīs aizu dambja pārplūdei uz Jandzi upes, labajā pusē garā betona dambja siena un sarkani celtņi, priekšplānā augstsprieguma līnijas.",
    caption: "Trīs aizu dambis uz Jandzi upes Ķīnā, ūdens tiek izlaists caur pārplūdi, 2008. gada septembrī.",
    credit: "Foto: allen watkin, Londona, caur Vikikrātuvi, licence Creative Commons Atsauce, tādi paši noteikumi 2.0 (https://creativecommons.org/licenses/by-sa/2.0/). Faila lapa: https://commons.wikimedia.org/wiki/File:Three_Gorges_Dam_%282872397048%29.jpg",
    what: [
      "Parastā hidroenerģētika izmanto upes plūsmu, parasti aizsprostotu ar dambi, lai grieztu turbīnas. Stacijas ar ūdenskrātuvi uzkrāj ūdeni mēnešiem, tāpēc var ražot, kad elektrība ir vajadzīga, bet caurplūdes stacijas laiž plūsmu cauri gandrīz bez krājuma. Starptautiskā hidroenerģētikas asociācija saka, ka hidroenerģētika ir lielākais atjaunojamās elektrības avots pasaulē un dod 14,3% pasaules elektrības, bet pasaules hidroelektrostaciju jauda 2025. gadā pieauga par 28 GW. Sūkņu akumulācijas stacijām, kas uzglabā elektrību, nevis izmanto upi, ir sava lapa.",
    ],
    why: [
      "Trīs aizu stacijas uz Jandzi uzstādītā jauda ir 22,5 GW: 32 ģeneratori pa 700 MW un divi pa 50 MW. Tās operators, Ķīnas Trīs aizu korporācija, to sauc par lielāko hidroelektrostaciju pasaulē pēc jaudas. Pirmais ģenerators sāka darboties 2003. gadā. Staciju projektēja 88,2 miljardu kilovatstundu gadā ražošanai. Līdz 2020. gada 15. novembrim tā bija saražojusi 103,1 miljardu, kas ir pasaules rekords vienai hidroelektrostacijai, bet 2021. gadā saražoja 103,649 miljardus kilovatstundu. Tās elektrība nonāk 10 provincēs Ķīnas centrālajā, austrumu un dienvidu daļā, un projekts kalpo arī plūdu aizsardzībai un kuģošanai.",
      "Norvēģija dzīvo uz ūdens. Tās 1791 hidroelektrostacijas ar 33 947 MW jaudu dod aptuveni 88% no valsts normālās gada elektrības ražošanas, norāda avots «Fakti par Norvēģijas enerģētiku». Aptuveni 1100 ūdenskrātuvju satur vairāk nekā 87 TWh, tas ir aptuveni puse no Eiropas ūdenskrātuvju krājuma, un vairāk nekā 75% jaudas ir elastīgas, tāpēc ražošanu var ātri palielināt un samazināt. 2024. gadā hidroelektrostacijas saražoja 140 TWh, salīdzinājumā ar 137,3 2023. gadā, norāda Norvēģijas Statistikas pārvalde.",
    ],
    read: [
      "Jauda un izstrāde atkal atšķiras. 22,5 GW, kas strādātu visu gadu, dotu aptuveni 197 TWh, taču Trīs aizu rekordgads ir 103,649 miljardi kilovatstundu, aptuveni puse no tā, jo upes caurplūdums un pieprasījums mainās. Operators saka, ka 2021. gada izstrāde atbilst 31,758 miljoniem tonnu standartdegvielas un 86,858 miljoniem tonnu novērsta oglekļa dioksīda. Tas ir operatora aprēķins salīdzinājumā ar ogļu dedzināšanu, nevis mērījums.",
      "Norvēģijas hidroelektrostaciju «normālā» gada izstrāde, 137,6 TWh, ir vidējais lielums, ko enerģētikas direktorāts aprēķina pēc novērotās ūdens pietekas no 1991. līdz 2020. gadam. Reālie gadi no tā atšķiras: 137,3 TWh 2023. gadā un 140 2024. gadā.",
    ],
    limits: [
      "Dambji maina upes un cilvēku dzīvi. Ķīnas amatpersonas 2009. gadā paziņoja, ka Trīs aizu dēļ pārvietoti 1,27 miljoni cilvēku, un uzdevumu nosauca par gandrīz pabeigtu, bet 2007. gadā teica, ka kopumā būs jāpārvieto 1,35 miljoni, par 220 000 vairāk nekā sākotnēji plānots. Starptautiskā enerģētikas aģentūra (SEA) raksta, ka Ķīnas daļa jaunajā hidrojaudā kritās no gandrīz 60% laikā no 2001. līdz 2010. gadam, jo auga bažas par ietekmi uz vidi un labu vietu kļuva mazāk, un ka Ķīnai joprojām paredzēts dot 40% no pasaules pieauguma līdz 2030. gadam.",
      "Ūdenskrātuves var izdalīt siltumnīcefekta gāzes, kad appludinātie augi sadalās, visvairāk pirmajos gados, no 10 līdz 20 gadiem pēc piepildīšanas. Asociācija, atsaucoties uz Klimata pārmaiņu starpvaldību padomi, min mediānu 24 grami oglekļa dioksīda ekvivalenta uz kilovatstundu visā dzīves ciklā pret 490 gāzei, taču saka, ka emisijas atkarīgas no ūdenskrātuves. Izstrāde seko lietum: Norvēģijas kopējā elektrības izstrāde bija 146,1 TWh sausajā 2022. gadā un rekordlielie 157,2 2024. gadā. SEA atzīmē arī, ka vidējā hidroelektrostacija Ziemeļamerikā ir gandrīz 50 gadu veca, bet Eiropā 45.",
    ],
    sources: [
      { label: "Starptautiskā hidroenerģētikas asociācija: Pasaules hidroenerģētikas pārskats 2026", url: src("hydropower", 0) },
      { label: "Starptautiskā hidroenerģētikas asociācija: Pasaules hidroenerģētikas pārskats 2025", url: src("hydropower", 1) },
      { label: "Starptautiskā hidroenerģētikas asociācija: hidroenerģētikas oglekļa pēda", url: src("hydropower", 2) },
      { label: "Starptautiskā enerģētikas aģentūra: īpašais ziņojums par hidroenerģētikas tirgu, kopsavilkums", url: src("hydropower", 3) },
      { label: "Ķīnas Trīs aizu korporācija: Trīs aizu stacija 2021. gadā pārsniedza 100 miljardu kilovatstundu atzīmi", url: src("hydropower", 4) },
      { label: "Ķīnas Valsts padomes Valsts īpašuma uzraudzības un pārvaldības komisija: Trīs aizu dambis uzstādīja pasaules rekordu gada izstrādē (2020. gada 20. novembris)", url: src("hydropower", 5) },
      { label: "«Fakti par Norvēģijas enerģētiku»: elektroenerģijas ražošana", url: src("hydropower", 6) },
      { label: "Norvēģijas Statistikas pārvalde: rekordliela elektrības ražošana 2024. gadā (norvēģu valodā)", url: src("hydropower", 7) },
      { label: "china.org.cn, aģentūra Sjiņhua: no Trīs aizu projekta zonas pārvietoti 1,35 miljoni iedzīvotāju (2007. gada 27. februāris)", url: src("hydropower", 8) },
      { label: "china.org.cn, aģentūra Sjiņhua: pārvietošana Trīs aizu projekta dēļ gandrīz pabeigta (2009. gada 13. septembris)", url: src("hydropower", 9) },
    ],
  },
  "pumped-hydro": {
    title: "Sūkņu akumulācijas stacijas: Bath County Virdžīnijā",
    hook: "Divas ūdenskrātuves kalnā Virdžīnijā veido 3003 MW krātuvi, kas piepildās, kad elektrība ir lēta, un atdod to, kad tā vajadzīga tīklam. Pasaulē šādu staciju jauda 2025. gadā pārsniedza 200 GW.",
    imageAlt: "Bath County stacijas ēkas stāv starp mežainiem Virdžīnijas pakalniem, priekšplānā tērauda masts un augstsprieguma līnijas.",
    caption: "Bath County sūkņu akumulācijas stacija Alegeni kalnos Virdžīnijā ar tās elektrolīnijām, 2023. gada jūnijā.",
    credit: "Foto: Z22, caur Vikikrātuvi, licence Creative Commons Atsauce, tādi paši noteikumi 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Faila lapa: https://commons.wikimedia.org/wiki/File:Bath_County_Pumped_Storage_Station.jpg",
    what: [
      "Sūkņu akumulācijas hidroelektrostacija ir divas ūdenskrātuves dažādā augstumā. Kad elektrība ir lēta vai tās ir daudz, sūkņi paceļ ūdeni augšējā ūdenskrātuvē. Kad strāva ir vajadzīga, ūdens plūst atpakaļ lejā caur turbīnām. ASV Enerģētikas departaments šādu staciju salīdzina ar milzu bateriju. Atvērtā cikla stacijā ūdenskrātuve ir savienota ar dabisku ūdenstilpi, slēgtā cikla stacijā ne. Ideja ir sena: pirmās stacijas uzbūvēja Itālijā un Šveicē 19. gadsimta deviņdesmitajos gados, bet pirmo ASV 1930. gadā. Parastajam dambim, kas izmanto upes plūsmu, ir sava lapa.",
    ],
    why: [
      "Bath County sūkņu akumulācijas stacijā Alegeni kalnos Virdžīnijā ir seši agregāti un neto jauda 3003 MW. Tās operators, Dominion Energy, to sauc par lielāko sūkņu akumulācijas objektu Ziemeļamerikā un saka, ka tā apkalpo sešus štatus. Augšējā ūdenskrātuve atrodas aiz 460 pēdu (aptuveni 140 m) augsta dambja, un ūdens līmenis tajā var mainīties par 105 pēdām (aptuveni 32 m). Apakšējais dambis ir 135 pēdu (aptuveni 41 m) augsts. Pie augsta pieprasījuma ūdens plūst lejā ar ātrumu līdz 13,5 miljoniem ASV galonu minūtē. Licence izsniegta 1977. gada janvārī, bet komerciālā darbība sākās 1985. gada decembrī. Dominion Energy pieder 60%, Bath County Energy aptuveni 24% un Allegheny Power System aptuveni 16%.",
      "Sūkņu akumulācija šodien ir lielākā elektrības krātuve tīklos. ASV tā veido 88% no tīkla mēroga enerģijas uzkrāšanas ar 43 stacijām, norāda ASV Enerģētikas departaments, atsaucoties uz savu 2024. gada hidroenerģētikas tirgus ziņojumu. Pasaulē, pēc Starptautiskās hidroenerģētikas asociācijas datiem, sūkņu akumulācijas jauda 2025. gadā pārsniedza 200 GW pēc rekordliela 11,7 GW pieauguma šajā gadā. Asociācija saskaita 621 GW šādu staciju projektu visos posmos, saka, ka 243 GW jau tiek būvēti, un min 218 GW būvējamu staciju Ķīnā. Starptautiskā enerģētikas aģentūra (SEA) paredz, ka straujāka sūkņu akumulācijas izaugsme no 2025. līdz 2030. gadam hidroenerģētikas pieaugumu paaugstinās krietni virs iepriekšējo piecu gadu līmeņa.",
    ],
    read: [
      "Krātuvei ir divi skaitļi. Jauda megavatos saka, cik tā var atdot uzreiz, bet enerģija megavatstundās saka, cik ilgi tā to var turēt. Bath County 3003 MW ir jaudas lielums. Visām ASV Enerģētikas departaments norādīja, ka sūkņu akumulācijas stacijas var uzņemt līdz 553 GWh enerģijas, 2021. gada stāvoklī.",
      "Uzkrāšana nav ražošana. Sūknēšana patērē vairāk elektrības, nekā stacija atdod. Enerģētikas departaments norāda lietderību no 70 līdz 80%, bet ASV Enerģētikas informācijas administrācija raksta, ka lielākajai daļai staciju ūdens pacelšanai vajag par lielumu no 15 līdz 30% vairāk elektrības, nekā tās saražo, ūdenim plūstot lejā. Stacija pārbīda enerģiju laikā un pati neko neražo.",
    ],
    limits: [
      "Labu vietu ir maz, un projekti ilgst gadiem. SEA raksta, ka jauniem hidroenerģētikas projektiem bieži ir gari termiņi, ilgas atļaujas, augstas izmaksas un vietējo iedzīvotāju pretestība, un sūkņu akumulācijas ekonomiskais pamats paliek ļoti sarežģīts, jo stacijas ir kapitālietilpīgas un ne vienmēr tiek apmaksāta elastība, ko tās dod. Bath County no licences 1977. gadā līdz komerciālai darbībai 1985. gadā vajadzēja astoņus gadus.",
      "Šāda stacija maina arī ūdens režīmu. Dominion Energy ziņo, ka ūdens līmenis tās augšējā ūdenskrātuvē darbības laikā var mainīties par 105 pēdām, bet apakšējā par 60 pēdām, un saka, ka stacijas ūdenskrātuves sausuma laikā palielina plūsmu divos vietējos strautos. SEA min vides novērtējumus starp riskiem, kas bremzē jaunus hidroenerģētikas projektus.",
    ],
    sources: [
      { label: "ASV Enerģētikas departaments: sūkņu akumulācijas hidroenerģētika", url: src("pumped-hydro", 0) },
      { label: "ASV Enerģētikas departaments: 10 iemesli iemīlēt ūdens baterijas (2021. gada 24. augusts)", url: src("pumped-hydro", 1) },
      { label: "Dominion Energy: Bath County sūkņu akumulācijas stacija", url: src("pumped-hydro", 2) },
      { label: "ASV Enerģētikas informācijas administrācija: lielāko daļu ASV sūkņu akumulācijas staciju uzbūvēja 20. gadsimta septiņdesmitajos gados (2019. gada 31. oktobris)", url: src("pumped-hydro", 3) },
      { label: "Starptautiskā hidroenerģētikas asociācija: Pasaules hidroenerģētikas pārskats 2026", url: src("pumped-hydro", 4) },
      { label: "Starptautiskā enerģētikas aģentūra: īpašais ziņojums par hidroenerģētikas tirgu, kopsavilkums", url: src("pumped-hydro", 5) },
      { label: "Starptautiskā enerģētikas aģentūra: «Atjaunojamie resursi 2025», kopsavilkums", url: src("pumped-hydro", 6) },
    ],
  },
  "nuclear-fission": {
    title: "Kodolšķelšanās, esošais parks: Cattenom Francijā un pasaules reaktori",
    hook: "Četri reaktori Francijas ziemeļaustrumos un 419 reaktori visā pasaulē parāda, ko dod strādājošais kodolenerģijas parks un ko prasa tā uzturēšana.",
    imageAlt: "Četri Cattenom atomelektrostacijas dzesēšanas torņi stāv aiz nopļauta lauka un kukurūzas lauka, no diviem no tiem bālajās debesīs paceļas balti tvaiki.",
    caption: "Cattenom atomelektrostacija Francijas reģionā Grand Est, virs dzesēšanas torņiem paceļas tvaiki, 2013. gads.",
    credit: "Foto: Gerd Eichmann, caur Vikikrātuvi, licence Creative Commons Atsauce 4.0 (https://creativecommons.org/licenses/by/4.0/). Faila lapa: https://commons.wikimedia.org/wiki/File:Cattenom-Kernkraftwerk-02-2013-gje.jpg",
    what: [
      "Kodolšķelšanās spēkstacija reaktorā sašķeļ urāna atomus un siltumu pārvērš tvaikā, kas griež turbīnu. Šī lapa apraksta tikai reaktorus, kas strādā šodien. Starptautiskā Atomenerģijas aģentūra uztur Enerģētisko reaktoru informācijas sistēmu. Nolasīšanas dienā, 2026. gada 12. decembrī, tajā bija 419 darbojošies reaktori 31 valstī ar kopējo neto jaudu 381 222 MW un 2025. gadā pasaulē saražotas 2635 TWh kodolelektroenerģijas. Sistēma četrus Cattenom reaktorus apraksta kā reaktorus ar ūdeni zem spiediena, konstrukciju, kurā serdi dzesējošais ūdens tiek turēts zem augsta spiediena.",
    ],
    why: [
      "Cattenom, Mozeles departamentā Francijas ziemeļaustrumu reģionā Grand Est, ir četri reaktori, katrs ar neto jaudu 1300 MW. Sistēma norāda to pieslēgšanas tīklam datumus: 1986. gada 13. novembris, 1987. gada 17. septembris, 1990. gada 6. jūlijs un 1991. gada 27. maijs. Operators ir Électricité de France. 2024. gadā stacija saražoja 28,57 TWh, kas pēc operatora teiktā ir 8% no Francijas kodolstaciju izlaides un atbilst 75% no reģiona Grand Est elektroenerģijas vajadzībām.",
      "Francija ir gadījums, kad kodolenerģija nodrošina lielāko daļu tīkla. Francijas pārvades tīkla operators ziņo, ka 2024. gadā kodolstacijas saražoja 361,7 TWh no 539,0 TWh, kas saražoti Francijā, pēc vēsturiski zemā līmeņa 279,0 TWh 2022. gadā, un ka kodolenerģija un atjaunojamie resursi kopā deva 95% Francijas ražošanas. Francijas Revīzijas palāta raksta, ka 57 operatora Électricité de France reaktori dod vairāk nekā divas trešdaļas valsts elektroenerģijas.",
    ],
    read: [
      "Jauda un izlaide ir dažādi skaitļi. Četri reaktori pa 1300 MW, kas strādātu katru 2024. gada stundu, garajā gadā ar 8784 stundām, dotu 45,7 TWh. Cattenom saražoja 28,57 TWh, aptuveni 63% no tā, pēc mūsu pašu aprēķina. Operatora preses lapā minētas trīs Cattenom apstādināšanas 2024. gadā, to skaitā bloka 4 trešā desmit gadu pārbaude. Avoti pārējo starpību neizskaidro, un šī lapa to arī nedara.",
      "Uzticamību mēra dažādi. Pasaules Kodolasociācija, izmantojot Enerģētisko reaktoru informācijas sistēmas datus, norāda pasaules vidējo jaudas izmantošanas koeficientu 83% par 2024. gadu un 82% par 2023. gadu un rekordlielu kodolstaciju izlaidi 2024. gadā, 2667 TWh. Revīzijas palāta mēra Francijas parka pieejamību un atrod vidēji 74% laikposmā no 2014. līdz 2024. gadam pret 80% iepriekšējā desmitgadē. Jaudas izmantošanas koeficients un pieejamība ir dažādi mērījumi dažādiem parkiem, tāpēc šos skaitļus nevajag atņemt vienu no otra. Oglekļa skaitļi arī atkarīgi no metodes: Cattenom lapā operators min 4 gramus oglekļa dioksīda uz kWh stacijas visā dzīves ciklā, tas ir paša operatora skaitlis, bet pārvades tīkla operators ziņo 21,7 gramus oglekļa dioksīda ekvivalenta uz kWh visai Francijas ražošanai 2024. gadā.",
    ],
    limits: [
      "Novecošana un uzturēšana izmaksā ļoti daudz. Revīzijas palāta saskaita 56 vēsturiskos operatora Électricité de France reaktorus, neskaitot jaunāko reaktoru Flamanvilē, un raksta, ka uzturēšana izmaksā vairāk nekā 6 miljardus eiro gadā. Programmu Grand Carénage, kas pagarina reaktoru mūžu un tos modernizē, tā novērtē vairāk nekā 100 miljardu eiro apmērā laikposmam no 2014. līdz 2035. gadam. Francijas kodoldrošības iestāde prasa drošības pārskatu ik pēc desmit gadiem un uzskata, ka darbība pēc 40 gadiem ir iedomājama tikai ar vērienīgu drošības uzlabojumu programmu. 2025. gada 1. jūlijā tā izteica nostāju par 20 reaktoriem pa 1300 MW, tipu, kuram pieder Cattenom: operatora plānotie pasākumi un tie, ko iestāde noteikusi, paver ceļu darbībai desmit gadus pēc katras ceturtās pārskatīšanas, reaktoru pa reaktoram.",
      "Cattenom 2021. gadā uz vairāku reaktoru palīgcauruļvadiem konstatēja sprieguma koroziju, kas izjauca apstādināšanas grafiku. Bloka 4 trešo pārskatīšanu nevarēja pabeigt līdz termiņam, 2023. gada 19. decembrim, un kodoldrošības iestāde noteica jaunu termiņu, 2024. gada 31. oktobri. Operatora gada ziņojumā teikts, ka pēc trešās pārskatīšanas visi četri bloki ir derīgi darbam līdz nākamajai pārskatīšanai ar apmierinošu drošības līmeni. Tas pats ziņojums saskaita Cattenom 2024. gadā 49 nozīmīgus notikumus: 41 par drošību, 4 par radiācijas aizsardzību, 3 par vidi un 1 par transportu. No drošības notikumiem 2 bija starptautiskās kodolnotikumu skalas 1. līmeņa, un vēl viens vispārējs 1. līmeņa notikums, kas kopīgs ar citiem operatora reaktoriem. Preses lapa pievieno 29 drošības iestādes pārbaudes, 9 no tām nepieteiktas, un augstāko individuāli saņemto devu 6,773 mSv pie likumīgā gada ierobežojuma 20.",
      "Atkritumus skaita valstī, nevis pa stacijām. Francijas nacionālā radioaktīvo atkritumu aģentūra 2021. gada beigās saskaitīja aptuveni 1 760 000 m³ visu kategoriju radioaktīvo atkritumu no visām nozarēm. No tiem 4320 m³ augstas aktivitātes atkritumu un 39 500 m³ vidējas aktivitātes ilgdzīvojošu atkritumu vēl nav apglabāšanas vietas un paliek ražotāju teritorijās, bet dziļās apglabāšanas projekts tiek izstrādāts. Aptuveni 75% no kopējā tilpuma, 1 320 000 m³, jau bija apglabāti aģentūras objektos, un aptuveni 25%, 441 000 m³, joprojām atradās pie ražotājiem. Uzskaitē nav skaitļa tikai par Cattenom.",
    ],
    sources: [
      { label: "Starptautiskā Atomenerģijas aģentūra: Enerģētisko reaktoru informācijas sistēma, pasaules statistika", url: src("nuclear-fission", 0) },
      { label: "Starptautiskā Atomenerģijas aģentūra: Enerģētisko reaktoru informācijas sistēma, Francijas reaktori (dati)", url: src("nuclear-fission", 1) },
      { label: "Électricité de France: Cattenom atomelektrostacija, preses lapa 2025 (franču valodā)", url: src("nuclear-fission", 2) },
      { label: "Électricité de France: Cattenom atomelektrostacija, gada ziņojums par 2024. gadu (franču valodā)", url: src("nuclear-fission", 3) },
      { label: "Francijas kodoldrošības iestāde: Cattenom, reaktora 4 trešā periodiskā pārskatīšana (franču valodā)", url: src("nuclear-fission", 4) },
      { label: "Francijas kodoldrošības iestāde: atomelektrostaciju periodiskās pārskatīšanas (franču valodā)", url: src("nuclear-fission", 5) },
      { label: "Francijas pārvades tīkla operators: elektroenerģijas bilance 2024, kopsavilkums (franču valodā)", url: src("nuclear-fission", 6) },
      { label: "Francijas Revīzijas palāta: Électricité de France kodolparka uzturēšana (2025. gada 17. novembris, franču valodā)", url: src("nuclear-fission", 7) },
      { label: "Francijas nacionālā radioaktīvo atkritumu aģentūra: radioaktīvo materiālu un atkritumu nacionālā uzskaite, galvenais 2023", url: src("nuclear-fission", 8) },
      { label: "Pasaules Kodolasociācija: Pasaules kodolenerģētikas darbības ziņojums 2025 (nozares asociācija, balstīts uz Enerģētisko reaktoru informācijas sistēmas datiem)", url: src("nuclear-fission", 9) },
    ],
  },
  "heat-pumps": {
    title: "Siltumsūkņi: Norvēģija un Somija",
    hook: "Norvēģijā 2022. gadā siltumsūknis bija 41% mājsaimniecību, bet Somijā pārdoti vairāk nekā 1,6 miljoni sūkņu. Abas valstis ir aukstas, tāpēc tas ir smags pārbaudījums mašīnai, kas siltumu pārvieto, nevis rada.",
    imageAlt: "Tuvplāns āra siltumsūkņa bloka ventilatora restēm, ar biezu sniega kārtu uz sāna pie sarkanas ķieģeļu sienas un sniegpārslām gaisā.",
    caption: "Āra siltumsūkņa bloks ar sniegu uz korpusa, 2021. gada martā. Fotogrāfs nenorāda, kur tas atrodas.",
    credit: "Foto: PeterEastern, caur Vikikrātuvi, licence Creative Commons Atsauce, tādi paši noteikumi 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), apgriezts labajā pusē. Faila lapa: https://commons.wikimedia.org/wiki/File:Ecodan_outdoor_unit_in_the_snow.jpg",
    what: [
      "Siltumsūknis izmanto elektrību, lai pārvietotu siltumu no ārgaisa, grunts vai ūdens ēkā. Tā kā lielākā daļa siltuma tiek pārvietota, nevis radīta, tas var dot vairāk siltuma, nekā patērē elektrības. Starptautiskā enerģētikas aģentūra (SEA) norāda, ka gandrīz 85% pasaulē ēkām pārdoto siltumsūkņu ir gaisa iekārtas un ka 2024. gadā siltumsūkņi nodrošināja aptuveni 5% pasaules siltuma vajadzību un aptuveni 12% telpu apkures vajadzību. Norvēģijā 2015. gadā pēc Norvēģijas Ūdens resursu un enerģijas direktorāta datiem siltumsūkņi saražoja aptuveni 15 TWh siltuma no 6,5 TWh elektrības, bet pārējās 8,5 TWh ņēma no apkārtējās vides. Tas ir aptuveni 2,3 siltuma vienības uz katru elektrības vienību, pēc mūsu pašu dalījuma.",
    ],
    why: [
      "Norvēģijas statistikas pārvaldes 2022. gada aptaujā siltumsūknis bija 41% mājsaimniecību, pret 27% 2012. gadā. Savrupmājās daļa bija 65%, rindu un divu ģimeņu mājās 33%, bet dzīvokļos daudzdzīvokļu namos 13%. Aptuveni 35% visu mājsaimniecību bija gaisa-gaisa sūknis, bet 7% cits veids, kas ņem siltumu no grunts, ūdens vai iežiem. Apkure ar kurināmo eļļu ir aizliegta kopš 2020. gada. Norvēģijas Ūdens resursu un enerģijas direktorāta 2016. gada ziņojums ar 2015. gada datiem saskaitīja aptuveni 750 000 siltumsūkņu Norvēģijā, lielākoties gaisa-gaisa iekārtas ar jaudu zem 10 kW mājokļos.",
      "Somijā Somijas Siltumsūkņu asociācija ziņo, ka 2024. gadā pārdoti vairāk nekā 100 000 sūkņu: 85 000 gaisa-gaisa, 7000 gaisa-ūdens, 7000 grunts un 1900 izplūdes gaisa. Iepriekšējās desmitgadēs tur pārdoti vairāk nekā 1,6 miljoni, un trešdaļa šodienas gaisa-gaisa sūkņu pārdošanas ir vecu iekārtu nomaiņa. Par Zviedriju SEA 2022. gada ziņojumā raksta, ka Zviedrijā un Somijā siltumsūkņi bija vairāk nekā 40% ēku, bet Norvēģijā 60%, un ka katrā ceturtajā Zviedrijas mājā ir grunts siltumsūknis.",
    ],
    read: [
      "Dažādi skaitīšanas veidi dod dažādas atbildes. Norvēģijas statistikas pārvalde skaita mājsaimniecības un atrod 41% 2022. gadā. SEA skaita ēkas un Norvēģijai 2022. gada ziņojumā dod 60%. Šie divi skaitļi attiecas uz dažādiem gadiem un avotiem, tāpēc tie nav pretrunā, un tos nevajag likt blakus. Daļa ir atkarīga arī no mājas veida: 65% savrupmāju, bet 13% dzīvokļu daudzdzīvokļu namos.",
      "Ietaupījumu vienmēr mēra pret kaut ko. Norvēģijas pētniecības institūta pētnieki izpētīja 675 savrupmājas visā Norvēģijā. Lielākajā daļā vietu mājas ar gaisa-gaisa siltumsūkņiem ziemā uz kvadrātmetru patērēja par 4% līdz 21% mazāk elektrības nekā mājas ar elektriskajiem sildītājiem, un to maksimālā slodze bija zemāka par 10% līdz 12%. Salīdzinājums ir ar elektriskajiem sildītājiem, nevis ar eļļu vai gāzi. Norvēģijas statistikas pārvalde norāda, ka mājsaimniecības enerģijas patēriņš no 2012. līdz 2022. gadam kritās aptuveni par 13%, no aptuveni 20 200 līdz 17 500 kWh, un ka tas, visticamāk, saistīts ar vairāk siltumsūkņiem un citiem ietaupījumiem. Tā piebilst, ka palīdzēja arī siltāks laiks, tāpēc kritumu nevar piedēvēt tikai siltumsūkņiem. Norvēģijas Ūdens resursu un enerģijas direktorāts atzīmē, ka gaisa-gaisa sūkņu pārdošana pēc 2010. gada samazinājās, visticamāk, krītošu elektrības cenu un maigu temperatūru dēļ.",
    ],
    limits: [
      "Aukstums un ziemas maksimumi. SEA raksta, ka aukstā klimatā gaisa siltumsūkņa ārējo daļu atkausēšana var patērēt papildu enerģiju, bet ļoti aukstam klimatam nākamās paaudzes sūkņiem jābūt efektīviem plašākā temperatūru diapazonā. Šajā pētījumā teikts, ka noderētu turpmāki pētījumi ar lielāku datu bāzi un aukstākos periodos. Tur arī atzīmēts, ka ēku slodzes maksimumi aukstos periodos var sakrist un noslogot tīklu. Norvēģijas Ūdens resursu un enerģijas direktorāta 2018. gada lapā par tā brīža elektrības patēriņa rekordstundu Norvēģijā minēta stunda no 8 līdz 9 no rīta 2016. gada 21. janvārī, 24,49 GWh. SEA konstatēja, ka 2024. gadā siltumsūkņi lielajos tirgos veidoja no 2% līdz 16% no gada maksimālā elektrības pieprasījuma, atkarībā no klimata un izplatības līmeņa.",
      "Izmaksas, pārdošana un aukstumaģenti. SEA raksta, ka augstas sākotnējās izmaksas un elektrība, kurai nodokļi un maksājumi ir augstāki nekā fosilajam kurināmajam, bremzē izplatību, un ka pasaules siltumsūkņu pārdošana ēkām sasniedza maksimumu 2022. gadā un 2023. un 2024. gadā palēninājās. Somijas asociācija ziņo, ka pārdošana Somijā 2024. gadā kritās par 13,7%, un to skaidro ar būvniecības atslābumu, procentu likmēm un drūmo investīciju klimatu. Aukstumaģenti ir fluorētas gāzes, kas silda klimatu, ja noplūst. SEA raksta, ka noplūdes var mazināt ieguvumu klimatam, bet ar mūsdienu aukstumaģentiem siltumsūkņi tāpat samazina siltumnīcefekta gāzu emisijas vismaz par 20% salīdzinājumā ar gāzes katlu, pat strādājot ar elektrību ar lielām emisijām.",
    ],
    sources: [
      { label: "Norvēģijas statistikas pārvalde: mēs lietojam mazāk enerģijas, mājsaimniecību enerģijas patēriņš 2022. gadā (norvēģu valodā)", url: src("heat-pumps", 0) },
      { label: "Norvēģijas Ūdens resursu un enerģijas direktorāts: siltumsūkņi enerģētikas sistēmā, 2016. gada ziņojums (norvēģu valodā)", url: src("heat-pumps", 1) },
      { label: "Norvēģijas Ūdens resursu un enerģijas direktorāts: enerģija un jauda (2018)", url: src("heat-pumps", 2) },
      { label: "SINTEF: telpu apkures tehnoloģiju ietekme uz elektrības pieprasījumu Norvēģijas savrupmājās (2025)", url: src("heat-pumps", 3) },
      { label: "Somijas Siltumsūkņu asociācija: siltumsūkņu pārdošana 2024. gadā kritās par 14% (2025. gada 22. janvāris, somu valodā)", url: src("heat-pumps", 4) },
      { label: "Starptautiskā enerģētikas aģentūra: siltumsūkņu nākotne (2022)", url: src("heat-pumps", 5) },
      { label: "Starptautiskā enerģētikas aģentūra: siltumsūkņu tirgus pārskats 2026, galvenie secinājumi", url: src("heat-pumps", 6) },
    ],
  },
  "solar-microgrids": {
    title: "Saules mikrotīkli: Nigērijas minitīkli",
    hook: "Nigērija maksāja privātiem izstrādātājiem dotāciju par katru pieslēgumu mazajiem saules tīkliem vietās, kur nenonāk galvenais tīkls. Līdz 2024. gada decembrim tas deva 180 minitīklus un 118 123 apmaksātus pieslēgumus, krietni mazāk par kādreiz plānotajiem 850 minitīkliem.",
    imageAlt: "Skats no augšas uz saules minitīklu Bajelsas štatā Nigērijā: saules paneļu rindas attīrītā laukumā pie neliela zila jumta ēkas, apkārt palmas un mežs, tālumā upe un ciems.",
    caption: "Saules minitīkls Bajelsas štatā Nigērijā, skats no augšas, 2020. gada janvārī. Fotogrāfs nenosauc vietu, tāpēc šī lapa bildi nesaista ne ar kādiem skaitļiem.",
    credit: "Foto: Rupumped, caur Vikikrātuvi, licence Creative Commons Atsauce, tādi paši noteikumi 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Faila lapa: https://commons.wikimedia.org/wiki/File:Mini-Grid_Bayelsa.jpg",
    what: [
      "Saules mikrotīkls, Nigērijā saukts par minitīklu, ir neliela vietēja enerģētikas sistēma: saules paneļi, akumulatori un vietējs tīkls, kas apkalpo vienu kopienu. Nigērijas Elektroenerģētikas regulēšanas komisijas 2023. gada minitīklu noteikumi šo jēdzienu attiecina uz izolētām un pieslēgtām sistēmām ar jaudu līdz 1 MW vienā vietā, ar atsevišķām atļauju kategorijām izolētām sistēmām līdz 100 kW un no 100 kW līdz 1 MW. Viens piemērs ir minitīkls Rokotas kopienā Nigēras štatā, ko 2020. gada pētījumā apraksta Pasaules Bankas Enerģētikas sektora pārvaldības atbalsta programma. Tajā ir 64 kW saules paneļu un 360 kWh akumulatoru, to nodeva ekspluatācijā 2019. gada decembrī, un tas sniedz elektrību 3000 cilvēku.",
    ],
    why: [
      "Vajadzība ir liela. Pēc Starptautiskās enerģētikas aģentūras (SEA) datiem 2023. gadā bez elektrības dzīvoja 750 miljoni cilvēku, un 80% no viņiem dzīvo Subsahāras Āfrikā, aptuveni 600 miljoni cilvēku. Enerģētikas sektora pārvaldības atbalsta programma 2019. gadā novērtēja, ka aptuveni pusmiljardu cilvēku var izdevīgi apgādāt ar minitīkliem, un atzīmē, ka gandrīz visas elektrosistēmas augsta ienākumu līmeņa valstīs sākās ar izolētiem minitīkliem, kas vēlāk savienojās.",
      "Nigērijas elektrifikācijas projekts, ko ar Pasaules Bankas atbalstu vada Lauku elektrifikācijas aģentūra, maksāja izstrādātājiem rezultātu dotāciju par katru jaunu pieslēgumu minitīklam. Līdz 2024. gada 15. decembrim Pasaules Banka saskaitīja 180 nodotus ekspluatācijā minitīklus un 118 123 pārbaudītus un apmaksātus pieslēgumus, no tiem 111 290 mājsaimniecības un 6833 mikro, mazie un vidējie uzņēmumi. Tie sniedzās līdz aptuveni 556 450 cilvēkiem un pievienoja 19,2 MW saules jaudas, un izstrādātājiem izmaksāti 75,0 miljoni ASV dolāru rezultātu finansējuma. Noslēguma ziņojumā 2025. gada jūnijā Pasaules Banka piebilst, ka minitīkli apgādāja ar elektrību arī 2405 sabiedriskās iestādes.",
    ],
    read: [
      "Cena un dotācija. Pēc Pasaules Bankas noslēguma ziņojuma klienti maksāja aptuveni 150 nairu par kWh no minitīkla, vairāk nekā divreiz vairāk par vidējo tīkla tarifu 70 nairu, un tomēr tika iekasēti vairāk nekā 95% rēķinu. Dotācija par pieslēgumu projekta laikā pieauga no 350 līdz 600 un tad samazinājās līdz 450 ASV dolāriem, bet vidējo kapitāla dotāciju Pasaules Banka novērtē aptuveni 475 ASV dolāru apmērā uz pieslēgumu minitīklam, minitīkliem izmaksājot 82,8 miljonus dolāru. Enerģētikas sektora pārvaldības atbalsta programma 2020. gadā atzīmēja, ka tarifi, kas sedz pilnas izmaksas, ir augstāki par subsidētajām mazumtirdzniecības cenām.",
      "Skaitļi atšķiras pēc avota. Pasaules Banka 2024. gada decembrī skaita 180 minitīklus, bet Lauku elektrifikācijas aģentūras projekta lapā ir 176. Šī lapa izmanto Pasaules Bankas skaitli. Visa programma, mājas saules sistēmas un minitīkli kopā, līdz 2025. gada aprīlim sniedzās līdz 1 228 798 mājsaimniecībām, tāpēc minitīklu skaitļi ir tikai tās daļa.",
    ],
    limits: [
      "Plāns pret rezultātu. Projekta novērtēšanā mērķis bija aptuveni 850 privāti būvētu minitīklu, ap 300 000 mājsaimniecību un 30 000 uzņēmumu. Līdz 2024. gada decembrim bija 180 minitīkli, 111 290 mājsaimniecības un 6833 uzņēmumi. Noslēguma mērķi Pasaules Bankas rezultātu tabulā bija zemāki par sākotnējo mērķi: 60 000 mājsaimniecību, 2300 uzņēmumu, 300 000 cilvēku un 15,5 MW, un tie visi tika pārsniegti. Noslēguma ziņojums nosauc kavējumu iemeslus: nairas vērtības krišanās, attālums, drošības problēmas un plūdi sadārdzināja un palēnināja darbus. Izstrādātāji paši izvēlējās vietas un gāja uz pieejamām, komerciāli izdevīgām vietām, bet uz attālām un konfliktu skartām teritorijām sniedzās maz. Lielākā daļa pieslēgumu nonāca mājsaimniecībās, un ražošanas lietojumam, piemēram, uzņēmumiem, pievērsa maz uzmanības, un ziņojumā teikts, ka minitīkliem bez lieliem enkura patērētājiem grūti nopelnīt pietiekami, lai pastāvētu ilgi.",
      "Kas sistēmas sagaida tālāk. Noslēguma ziņojumā teikts, ka litija jonu akumulatori sasniegs nomaiņas ciklu no 2027. gada, kas pievieno izmaksas, un ka valūtas svārstības joprojām apdraud cenu pieejamību un minitīklu finanses. 2023. gada noteikumi paredz arī kārtību dienai, kad pienāks galvenais tīkls: minitīkla īpašnieks var nodot aktīvus sadales uzņēmumam un pirms nodošanas saņem kompensāciju. Tie pievienoja kopu apdzīvoto vietu tarifa iespēju, ko noslēguma ziņojums saista ar datiem, ka klienti ir gatavi maksāt 150 nairu par kWh par drošu apgādi.",
    ],
    sources: [
      { label: "Starptautiskā enerģētikas aģentūra: ilgtspējīgas attīstības mērķis 7, dati un prognozes, piekļuve elektrībai", url: src("solar-microgrids", 0) },
      { label: "Pasaules Banka, Enerģētikas sektora pārvaldības atbalsta programma: minitīkli pusmiljardam cilvēku, kopsavilkums (2019. gada 25. jūnijs)", url: src("solar-microgrids", 1) },
      { label: "Pasaules Banka, Enerģētikas sektora pārvaldības atbalsta programma: pasaules minitīklu tirgus stāvokļa ziņojums 2020, Nigērijas piemērs", url: src("solar-microgrids", 2) },
      { label: "Pasaules Banka: Nigērijas elektrifikācijas projekts, noslēguma ziņojums par īstenošanu un rezultātiem (2025. gada 30. jūnijs)", url: src("solar-microgrids", 3) },
      { label: "Pasaules Banka: Nigērijas elektrifikācijas projekts, ziņojums par īstenošanas gaitu un rezultātiem (2024. gada decembris)", url: src("solar-microgrids", 4) },
      { label: "Nigērijas Lauku elektrifikācijas aģentūra: Nigērijas elektrifikācijas programma", url: src("solar-microgrids", 5) },
      { label: "Nigērijas Elektroenerģētikas regulēšanas komisija: minitīklu noteikumi 2023", url: src("solar-microgrids", 6) },
    ],
  },
  "farm-biogas-power": {
    title: "Fermas biogāze elektrībai: ASV lopkopības fermu fermentācijas iekārtas un Eiropas biogāze",
    hook: "Kūtsmēsli pūstot izdala metānu, un fermentācijas iekārta šo gāzi savāc un sadedzina elektrībai un siltumam. 2024. gada jūnijā ASV lopkopības fermās darbojās 400 šādu sistēmu, bet kopš 2017. gada gandrīz viss pieaugums ir bijis gāzei transportam un gāzesvadiem, nevis elektrībai.",
    imageAlt: "Divi lieli bāli biogāzes stacijas kupoli stāv aiz zāliena un grants ceļa zem mākoņainām debesīm, labajā pusē dzīvžogs un koki.",
    caption: "Biogāzes stacija Great Thorns Farm fermā pie Swaffham Norfolkas grāfistē Anglijā, 2017. gada oktobrī. Šajā lapā nav skaitļu par šo staciju, tās skaitļi ir no ASV un Eiropas.",
    credit: "Foto: Colin Park, geograph.org.uk, caur Vikikrātuvi, licence Creative Commons Atsauce, tādi paši noteikumi 2.0 (https://creativecommons.org/licenses/by-sa/2.0/). Faila lapa: https://commons.wikimedia.org/wiki/File:Biogas_plant_at_Great_Thorns_Farm_near_Swaffham_-_geograph.org.uk_-_5621243.jpg",
    what: [
      "Kūtsmēsli bez gaisa piekļuves, noslēgtā lagūnā vai slēgtā tvertnē, rūgst un pārvēršas biogāzē, gāzē, kas bagāta ar metānu. ASV Vides aizsardzības aģentūras programma par fermu fermentācijas iekārtām norāda, ka gāzi var sadedzināt elektrības ražošanai, izmantot kā kurināmo katliem un krāsnīm, attīrīt līdz cauruļvadu gāzes kvalitātei vai saspiest kā transportlīdzekļu degvielu. Koģenerācijas projektos atlikušais siltums silda fermentācijas iekārtu vai tuvējās ēkas. No 400 ASV sistēmām, kas saskaitītas 2024. gada jūnijā, 174 bija pārklātas lagūnas, 107 ar virzuļa plūsmu, 105 ar pilnu maisīšanu un 14 citu konstrukciju.",
    ],
    why: [
      "Programma 2024. gada jūnijā saskaitīja 400 darbojošos kūtsmēslu fermentācijas iekārtu ASV: 343 piena fermās, 50 cūku fermās, 8 putnu fermās un 9 gaļas liellopu fermās, un dažas pieņem kūtsmēslus no vairākiem dzīvnieku veidiem. 2000. gadā to bija 25. 2023. gadā tās samazināja siltumnīcefekta gāzu emisijas par 14,8 miljoniem tonnu oglekļa dioksīda ekvivalenta, no tiem 13,8 ar metānu, kas netika izlaists, bet pārējo ar emisijām, kas izvairītas citur, un saražoja enerģiju, kas vienāda ar 3,29 miljoniem MWh. Mēroga izpratnei: ASV Enerģētikas departaments novērtē metāna emisijas no kūtsmēslu apsaimniekošanas ASV 2022. gadā 2,31 miljona tonnu apmērā.",
      "Programmas datubāze uzskaita fermas pa vienai. Piena fermas fermentācijas iekārta Candor Ņujorkas štatā, ar virzuļa plūsmu, darbojas kopš 1998. gada, fermā ir 520 piena dzīvnieku, un iekārta ziņo par 613 000 kWh elektrības gadā ar koģenerāciju. Fermentācijas iekārta Bakersfield Kalifornijā, pārklāta lagūna, kas sākta 2013. gadā, apkalpo 15 500 piena dzīvnieku un ziņo par 16 206 000 kWh elektrības gadā. Eiropā Eiropas Biogāzes asociācija, nozares organizācija, ziņo par 22 miljardiem kubikmetru 2023. gadā saražotas biogāzes un biometāna, kas vienāds ar 7% no Eiropas Savienībā patērētās dabasgāzes. Tas attiecas uz visām izejvielām, ne tikai uz fermām. Biometāna bija 4,9 miljardi kubikmetru, un 15% no 2023. gadā izmantotā biometāna aizgāja elektrības ražošanai.",
    ],
    read: [
      "Skaitļi uz vienu dzīvnieku ir aptuveni. 613 000 kWh uz 520 dzīvniekiem ir aptuveni 1180 uz dzīvnieku, bet 16 206 000 uz 15 500 ir aptuveni 1050. Cits ieraksts no Bakersfield norāda 1700 piena dzīvnieku un 4 204 800 kWh, aptuveni 2470 uz dzīvnieku. Vides aizsardzības aģentūra raksta, ka dati nāk no brīvprātīgiem avotiem, ka tā nevar garantēt to precizitāti un ka datubāze nav izsmeļoša, tāpēc rindas nevajag salīdzināt tieši.",
      "Izvairītās emisijas ir modelis, un enerģija nav tas pats, kas elektrība. 14,8 miljoni tonnu ir novērtējums pret to, kas citādi notiktu ar kūtsmēsliem. Enerģētikas departaments paskaidro, ka šādi skaitļi ir atkarīgi no pretfaktiska scenārija, svērtā vidējā tam, kā kūtsmēslus citādi apsaimniekotu, un ka tā metode neņem vērā emisijas, kad fermentācijas atlikumu vēlāk izkliedē laukos. 3,29 miljoni MWh ir visi gāzes lietojumi: elektrības projekti 2023. gadā saražoja 952,2 miljonus kWh, aptuveni 29%, pēc mūsu pašu dalījuma, bet projekti, kas pārdod gāzi, deva pārējos 2335,5 miljonus kWh ekvivalenta.",
    ],
    limits: [
      "Pieaugums nav elektrībā. Programmas tabulas rāda elektrību no fermentācijas iekārtām aptuveni tajā pašā līmenī kopš 2013. gada: toreiz 945,7 miljoni kWh un 2023. gadā 952,2 miljoni. Projektu ar koģenerāciju vai elektrību 2013. gadā bija 200 un 2024. gadā 191, bet projektu, kas pārdod saspiesto vai cauruļvadu gāzi, kļuva vairāk: no 6 līdz 191. Programma raksta, ka vēl 73 sistēmas tika būvētas vai pārbūvētas, lai biogāzi pārveidotu atjaunojamā dabasgāzē, un ka 13 projekti, aptuveni 3,2%, pastāvīgi dedzina biogāzi lāpā. Tā novērtē, ka biogāzes sistēmas ir tehniski iespējamas vairāk nekā 8000 lielās piena un cūku saimniecībās, pie 400 strādājošām, un saka, ka putnkopības un gaļas liellopu sistēmu ekonomika ir atšķirīga. Eiropas Savienībā redzams tas pats sadalījums: Starptautiskā enerģētikas aģentūra raksta, ka ES biogāze, ko izmanto galvenokārt elektrībai un koģenerācijai, 2024. gadā augusi par 1%, bet biometāns par 14%, un ka Vācijai pieder 53% no ES biogāzes ražošanas.",
      "Noplūdes un izlaide. Kornela Universitātes pētnieki reizi ceturksnī vismaz gadu ar infrasarkano gāzes attēlošanas kameru apsekoja divpadsmit biogāzes savākšanas sistēmas piena fermās Ņujorkas štatā. Astoņās vietās, kas pabeigtas līdz 2025. gada martam, fermentācijas iekārtas biogāzi biežāk izlaida, nekā zaudēja noplūdēs, bet pārklātas kūtsmēslu krātuves ar lāpu biežāk zaudēja gāzi noplūdēs, nekā to izlaida. Pētnieki raksta, ka lāpām ir grūti strādāt pie mainīgas gāzes plūsmas un kvalitātes, tāpēc gāze ilgus gada periodus netiek sadedzināta, un ka vajag vairāk datu. Teksts ir konferences materiāls, nevis recenzēta publikācija.",
    ],
    sources: [
      { label: "ASV Vides aizsardzības aģentūra, programma AgSTAR: dati un tendences", url: src("farm-biogas-power", 0) },
      { label: "ASV Vides aizsardzības aģentūra, programma AgSTAR: lopkopības fermu anaerobo fermentācijas iekārtu datubāze", url: src("farm-biogas-power", 1) },
      { label: "ASV Enerģētikas departaments: vispārīgs pretfaktisks siltumnīcefekta gāzu emisiju koeficients kūtsmēslu biogāzes un atjaunojamās dabasgāzes dzīves cikla novērtēšanai (2025. gada janvāris)", url: src("farm-biogas-power", 2) },
      { label: "Lopkopības un putnkopības vides mācību kopiena, konference «No atkritumiem uz vērtību» 2025: metāna noplūžu attēlošana, atklāšana un kvantificēšana no biogāzes savākšanas sistēmām piena fermās", url: src("farm-biogas-power", 3) },
      { label: "Eiropas Biogāzes asociācija: 2023. gadā Eiropā saražoti 22 miljardi kubikmetru biogāzu (2024. gada 4. decembris)", url: src("farm-biogas-power", 4) },
      { label: "Eiropas Biogāzes asociācija: statistikas ziņojums 2024 (priekšskatījums)", url: src("farm-biogas-power", 5) },
      { label: "Starptautiskā enerģētikas aģentūra: «Atjaunojamie resursi 2025», biogāzes", url: src("farm-biogas-power", 6) },
    ],
  },
};
