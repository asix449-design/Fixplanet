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
};
