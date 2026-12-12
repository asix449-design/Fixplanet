import type { EnergyDetailCopy, EnergyEncyclopediaSlug } from '../data/solutions-energy';
import { detail as en } from './solutions-energy-en';

const src = (slug: EnergyEncyclopediaSlug, index: number) => en[slug].sources[index].url;

export const detail: Record<EnergyEncyclopediaSlug, EnergyDetailCopy> = {
  "onshore-wind": {
    title: "Wiatr lądowy: Samsø i Urugwaj",
    hook: "Duńska wyspa, której mieszkańcy są właścicielami własnych turbin wiatrowych, i kraj, który w szesnaście lat przeszedł od prawie zerowej energii wiatru do ponad jednej czwartej swojej elektryczności.",
    imageAlt: "Traktor orze brązowe pole pod trzema białymi turbinami wiatrowymi na wyspie Samsø w Danii.",
    caption: "Orka pod lądowymi turbinami wiatrowymi na wyspie Samsø w Danii, wrzesień 2009 roku.",
    credit: "Zdjęcie: Laurent Chamussy, Sipa Press, dla Unii Europejskiej, 2009, za pośrednictwem Wikimedia Commons, licencja Creative Commons Uznanie autorstwa 4.0 (https://creativecommons.org/licenses/by/4.0/). Strona pliku: https://commons.wikimedia.org/wiki/File:The_island_of_Samsoe-_an_example_of_a_self-sufficient_community_in_renewable_energy_%28P-015696-00-10%29.tiff",
    what: [
      "Lądowe turbiny wiatrowe zamieniają ruch powietrza w elektryczność na lądzie. Wytwarzają prąd tylko wtedy, gdy wieje wiatr, dlatego sieć, która na nich polega, potrzebuje także innych źródeł, magazynów lub połączeń z sąsiadami na bezwietrzne godziny. Dwa bardzo różne miejsca pokazują, jak daleko może zajść wiatr na lądzie, gdy planuje się go na długo: duńska wyspa Samsø i południowoamerykański Urugwaj.",
    ],
    why: [
      "W 1997 roku Samsø wygrała duński konkurs krajowy na najbardziej realistyczny plan zasilenia wyspy w całości energią odnawialną. W 2000 roku na lądzie stanęło jedenaście turbin po 1 MW, które miały pokryć roczne zużycie prądu na wyspie, około 29 000 MWh. Dziewięć z nich należy do miejscowych rolników, a dwie do spółdzielni 450 mieszkańców. Następnie na morzu stanęło dziesięć turbin po 2,3 MW, które sprzedają nadwyżkę prądu na stały ląd i równoważą paliwa kopalne zużywane przez transport na wyspie. Pięć turbin morskich należy do gminy, która inwestuje zysk w nowe projekty energii odnawialnej. Program Komisji Europejskiej poświęcony energii na wyspach pisze, że plan rozpoczęty w 1997 roku stał się rzeczywistością do 2007 roku.",
      "Urugwaj nie ma własnej ropy, gazu ani węgla. W 2008 roku Rada Ministrów przyjęła długoterminową politykę energetyczną ze szczególnym naciskiem na energię odnawialną, a w 2010 roku poparła ją komisja złożona z przedstawicieli wszystkich partii w parlamencie. W 2008 roku turbiny wiatrowe wytworzyły 7 GWh. Do 2024 roku kraj miał 1516,5 MW mocy wiatrowej, która wytworzyła 4751 GWh, czyli 28% całej elektryczności. W tym samym roku 99% prądu w Urugwaju pochodziło ze źródeł odnawialnych, według krajowego bilansu energetycznego Ministerstwa Przemysłu, Energii i Górnictwa.",
    ],
    read: [
      "100% na Samsø to bilans roczny: w ciągu roku wyspa wytwarza co najmniej tyle energii odnawialnej, ile zużywa. Pozostaje połączona z siecią na duńskim lądzie, która odbiera jej nadwyżki.",
      "Liczby z Urugwaju to udziały w krajowej produkcji w jednym roku kalendarzowym i zmieniają się razem z pogodą. W 2020 roku, gdy elektrownie wodne dały mniej, wiatr dostarczył 40% produkcji. W 2024 roku prowadziła energia wodna z 43%, a wiatr dał 28%.",
    ],
    limits: [
      "Cel w zakresie ciepła Samsø osiągnęła tylko częściowo. Raport z 2013 roku z archiwum Akademii Energii Samsø wykazał, że ciepłownictwo sieciowe zbudowane w czasie projektu pokrywało 43% potrzeb cieplnych wyspy przy celu 65%, a transport równoważono sprzedażą energii z wiatru, a nie czystszym paliwem na samej wyspie. Teraz Samsø chce całkowicie odejść od paliw kopalnych do 2030 roku.",
      "Czysta sieć Urugwaju zależy nie tylko od wiatru, ale i od deszczu. W suchym 2023 roku udział źródeł odnawialnych spadł do 92%, a ministerstwo podało, że połączenia z sieciami Argentyny i Brazylii pozwoliły rzadziej uruchamiać elektrownie cieplne. Transport nadal jeździ głównie na ropie: w 2024 roku produkty naftowe stanowiły 35% końcowego zużycia energii.",
    ],
    sources: [
      { label: "Komisja Europejska, program Czysta energia dla wysp Unii Europejskiej: profil wyspy Samsø", url: src("onshore-wind", 0) },
      { label: "Akademia Energii Samsø: Samsø w nowej perspektywie, od wyspy energii odnawialnej do wyspy bez paliw kopalnych (2013)", url: src("onshore-wind", 1) },
      { label: "Ministerstwo Przemysłu, Energii i Górnictwa Urugwaju: polityka energetyczna", url: src("onshore-wind", 2) },
      { label: "Ministerstwo Przemysłu, Energii i Górnictwa Urugwaju: krajowy bilans energetyczny 2024, karta podsumowania", url: src("onshore-wind", 3) },
      { label: "Katalog otwartych danych Urugwaju: produkcja energii elektrycznej według źródeł, krajowy bilans energetyczny", url: src("onshore-wind", 4) },
      { label: "Kancelaria Prezydenta Urugwaju: ministerstwo przemysłu przedstawiło krajowy bilans energetyczny 2024", url: src("onshore-wind", 5) },
      { label: "Ministerstwo Przemysłu, Energii i Górnictwa Urugwaju: zaopatrzenie w energię wzrosło w 2023 roku o 8%", url: src("onshore-wind", 6) },
    ],
  },
  "concentrating-solar-power": {
    title: "Skoncentrowana energia słoneczna: Noor Ouarzazate",
    hook: "Pod Warzazatem na południu Maroka trzy słoneczne elektrownie cieplne magazynują ciepło dnia w stopionej soli i napędzają turbiny po zachodzie słońca.",
    imageAlt: "Wysoka wieża odbiorcza słonecznej elektrowni cieplnej Noor III nad rzędami luster pod Warzazatem w Maroku.",
    caption: "Wieża odbiorcza elektrowni Noor III w kompleksie słonecznym Noor Ouarzazate w Maroku, październik 2019 roku.",
    credit: "Zdjęcie: Richard Allaway, za pośrednictwem Wikimedia Commons, licencja Creative Commons Uznanie autorstwa 2.0 (https://creativecommons.org/licenses/by/2.0/). Strona pliku: https://commons.wikimedia.org/wiki/File:Noor_3_-_Ouarzazate_Solar_Power_Station_%2848985145947%29.jpg",
    what: [
      "Skoncentrowana energia słoneczna powstaje tak: lustra skupiają światło słońca na odbiorniku. Ciepło wytwarza parę, która napędza turbinę, jak w zwykłej elektrowni. Ciepło łatwiej magazynować niż prąd, więc elektrownia może trzymać część ciepła w zbiornikach z gorącą stopioną solą i wytwarzać prąd po zmroku. To inna technologia niż zwykłe panele słoneczne, które zamieniają światło bezpośrednio w elektryczność.",
    ],
    why: [
      "Kompleksem Noor Ouarzazate na południu Maroka zarządza Marokańska Agencja Zrównoważonej Energii. Kompleks ma cztery elektrownie. Noor I o mocy 160 MW wykorzystuje długie wklęsłe lustra rynnowe z magazynem ciepła na około 3 godziny i została oddana do użytku w lutym 2016 roku. Noor II o mocy 200 MW także jest rynnowa, z magazynem na ponad 7 godzin. Noor III o mocy 150 MW to wieża otoczona polem luster, również z magazynem na ponad 7 godzin. Noor II i Noor III są chłodzone powietrzem, a nie wodą. Noor IV to elektrownia z panelami słonecznymi o mocy 72 MW.",
      "Bank Światowy podaje moc całego kompleksu jako 580 MW, co wystarcza do zasilenia ponad 1,1 miliona Marokańczyków, i oczekuje, że kompleks pozwoli uniknąć około 690 000 ton emisji w przeliczeniu na dwutlenek węgla rocznie. Banki rozwoju i fundusze przekazały około 1,6 miliarda dolarów pożyczek i dotacji na Noor II i Noor III, których budowa kosztowała około 1,1 miliarda i 900 milionów dolarów.",
    ],
    read: [
      "580 MW to moc szczytowa wszystkich czterech elektrowni razem, a nie ich średnia produkcja. W przypadku elektrowni słonecznej cieplnej liczy się, ile rzeczywiście oddaje, także po zachodzie słońca. Bank Światowy to śledzi: wszystkie trzy elektrownie cieplne pracowały w pełni od października 2018 roku, a w 2019 roku kompleks sprzedał 1229 GWh prądu.",
      "Szacunki unikniętych emisji różnią się w dokumentach Banku Światowego i jego partnerów, od około 690 000 do 760 000 ton rocznie, ponieważ powstawały na różnych etapach projektu.",
    ],
    limits: [
      "Na początku produkcja była niższa od planu: w pierwszej połowie 2020 roku kompleks dostarczył 71% oczekiwanej energii, według raportu Banku Światowego o projekcie. Słoneczne elektrownie cieplne potrzebują silnego bezpośredniego słońca i dużo ziemi: cztery elektrownie Noor Ouarzazate zajmują około 1800 hektarów.",
    ],
    sources: [
      { label: "Bank Światowy, centrum zasobów partnerstwa publiczno-prywatnego: Maroko, kompleks skoncentrowanej energii słonecznej Noor Ouarzazate", url: src("concentrating-solar-power", 0) },
      { label: "Bank Światowy, Afrykański Bank Rozwoju i Europejski Bank Inwestycyjny: opis projektu Noor Ouarzazate (2017)", url: src("concentrating-solar-power", 1) },
      { label: "Bank Światowy: projekt słoneczny Noor w Maroku, raport o stanie realizacji, listopad 2020 roku", url: src("concentrating-solar-power", 2) },
      { label: "Marokańska Agencja Zrównoważonej Energii: Noor Ouarzazate I", url: src("concentrating-solar-power", 3) },
      { label: "Marokańska Agencja Zrównoważonej Energii: Noor Ouarzazate II", url: src("concentrating-solar-power", 4) },
      { label: "Marokańska Agencja Zrównoważonej Energii: Noor Ouarzazate III", url: src("concentrating-solar-power", 5) },
      { label: "Marokańska Agencja Zrównoważonej Energii: Noor Ouarzazate IV", url: src("concentrating-solar-power", 6) },
      { label: "Bank Światowy: więcej niż elektryczność, jak marokańska elektrownia słoneczna pomaga mieszkańcom (2018)", url: src("concentrating-solar-power", 7) },
    ],
  },
  "grid-scale-batteries": {
    title: "Baterie sieciowe: magazyn energii Hornsdale",
    hook: "W 2017 roku bateria litowo-jonowa obok farmy wiatrowej w Australii Południowej pokazała, jak szybko bateria może ustabilizować sieć i ile można dzięki temu zaoszczędzić.",
    imageAlt: "Rzędy białych kontenerów z bateriami na gołej pustynnej ziemi pod Moapą w Nevadzie, widok z góry.",
    caption: "Magazyn bateryjny tego samego typu Reid Gardner pod Moapą w stanie Nevada w Stanach Zjednoczonych, marzec 2025 roku. Magazyn Hornsdale znajduje się w Australii Południowej.",
    credit: "Zdjęcie: Sig. Chiocciola, za pośrednictwem Wikimedia Commons, przekazanie do domeny publicznej Creative Commons Zero 1.0 (https://creativecommons.org/publicdomain/zero/1.0/). Strona pliku: https://commons.wikimedia.org/wiki/File:Reid_Gardner_BESS.jpg",
    what: [
      "Bateria sieciowa przechowuje prąd w dużych zestawach ogniw i może go oddać w ułamku sekundy. Poza przesuwaniem energii z tanich godzin do drogich potrafi utrzymać stałą częstotliwość w sieci, gdy nagle wyłącza się elektrownia albo linia. Właśnie ta szybka reakcja rozsławiła baterię w Hornsdale na całym świecie.",
    ],
    why: [
      "Magazyn energii Hornsdale stoi obok farmy wiatrowej Hornsdale, około 15 kilometrów na północ od Jamestown w Australii Południowej. Jego właścicielem i operatorem jest firma Neoen, a baterie dostarczyła firma Tesla. Pierwsze 100 MW i 129 MWh były gotowe w listopadzie 2017 roku. Na mocy umowy z rządem stanowym 70 MW tej mocy zarezerwowano dla bezpieczeństwa sieci. We wrześniu 2020 roku rozbudowa wsparta przez Australijską Agencję Energii Odnawialnej zwiększyła magazyn do 150 MW i 193,5 MWh.",
      "Wcześniej Australia Południowa kupowała 35 MW regulacji częstotliwości od miejscowych wytwórców zawsze wtedy, gdy jej połączenie z sąsiednim stanem Wiktoria było zagrożone. Firma inżynieryjna Aurecon oszacowała, że ta zasada dokładała prawie 40 milionów dolarów australijskich kosztów zarówno w 2016, jak i w 2017 roku. Gdy bateria weszła na rynek, średnie ceny regulacji u wytwórców z Australii Południowej spadły z 470 do mniej niż 40 dolarów australijskich za MWh, a w październiku 2018 roku Australijski Operator Rynku Energii ogłosił, że lokalny wymóg nie jest mu już potrzebny.",
    ],
    read: [
      "Megawaty i megawatogodziny mierzą co innego. 150 MW to moc, jaką bateria może oddać naraz. 193,5 MWh to ilość energii, jaką przechowuje, więc przy pełnej mocy pracuje około 1,3 godziny. Jej wartość leży w szybkości, a nie w długim magazynowaniu.",
      "Liczby oszczędności to szacunki z badań firmy Aurecon, a nie rozliczenia rynkowe. Za 2019 rok Aurecon obliczył spadek kosztów regulacji częstotliwości o około 116 milionów dolarów australijskich na całym krajowym rynku energii.",
    ],
    limits: [
      "Bateria tej wielkości nie przeprowadzi sieci przez bezwietrzny tydzień. Musi też dostarczać dokładnie to, co oferuje. W 2022 roku Federalny Sąd Australii nakazał spółce, do której należy Hornsdale, zapłacić karę 900 000 dolarów australijskich, ponieważ po aktualizacji oprogramowania w lipcu 2019 roku reakcja baterii osłabła i do listopada 2019 roku oferowała usługi regulacji częstotliwości, których nie mogła w pełni wykonać.",
    ],
    sources: [
      { label: "Magazyn energii Hornsdale: oficjalna strona projektu", url: src("grid-scale-batteries", 0) },
      { label: "Australijska Agencja Energii Odnawialnej: bateria w Australii Południowej rośnie i działa lepiej (2020)", url: src("grid-scale-batteries", 1) },
      { label: "Aurecon: magazyn energii Hornsdale, wpływ techniczny i rynkowy w pierwszym roku (2018)", url: src("grid-scale-batteries", 2) },
      { label: "Aurecon: magazyn energii Hornsdale, wpływ techniczny i rynkowy w drugim roku (2020)", url: src("grid-scale-batteries", 3) },
      { label: "Federalny Sąd Australii: sprawa Australijskiego Regulatora Energii przeciwko spółce magazynu Hornsdale, wyrok z 28 czerwca 2022 roku", url: src("grid-scale-batteries", 4) },
    ],
  },
  geothermal: {
    title: "Ciepło i prąd z geotermii: Islandia i Kenia",
    hook: "Islandia ogrzewa gorącą wodą z głębi ziemi prawie dziewięć dziesiątych ogrzewanej przestrzeni swoich budynków. Kenia czerpie około dwóch piątych prądu z pary w Wielkim Rowie Afrykańskim.",
    imageAlt: "Para nad elektrownią geotermalną Olkaria V na zielonej równinie pod pochmurnym niebem w Kenii.",
    caption: "Elektrownia geotermalna Olkaria V w kenijskiej części Wielkiego Rowu Afrykańskiego, październik 2019 roku.",
    credit: "Zdjęcie: Macabe5387, za pośrednictwem Wikimedia Commons, licencja Creative Commons Uznanie autorstwa na tych samych warunkach 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Strona pliku: https://commons.wikimedia.org/wiki/File:Olkaria_V_Geothermal_Power_Station.jpg",
    what: [
      "Energia geotermalna wykorzystuje ciepło z wnętrza Ziemi. Gorącą wodę można kierować prosto do grzejników przez sieci ciepłownicze, a para z głębokich odwiertów może napędzać turbiny. Tam, gdzie gorące skały leżą blisko powierzchni, dają ciepło i prąd przez całą dobę, niezależnie od pogody.",
    ],
    why: [
      "W 1970 roku woda geotermalna ogrzewała 49,6% ogrzewanej przestrzeni w budynkach Islandii, a ropa 46%. Do 2020 roku udział geotermii wzrósł do 89,6%, według Krajowego Urzędu Energii Islandii. W tym samym roku elektrownie geotermalne o mocy 799 MW wytworzyły 31,16% prądu w kraju. Prawie cała reszta pochodziła z elektrowni wodnych.",
      "W Kenii poszukiwania w Olkarii w Wielkim Rowie Afrykańskim zaczęły się w latach 50. XX wieku i przyspieszyły w latach 60. Pierwsza w Afryce elektrownia geotermalna, Olkaria I, uruchomiła swój pierwszy blok o mocy 15 MW w czerwcu 1981 roku. Do czerwca 2024 roku Kenia miała 943,7 MW mocy geotermalnej. W roku zakończonym w czerwcu 2024 roku elektrownie geotermalne wytworzyły 5707,71 GWh, czyli 41,7% prądu w kraju, więcej niż jakiekolwiek inne źródło, według Urzędu Regulacji Energii i Ropy Naftowej Kenii.",
    ],
    read: [
      "89,6% w Islandii to udział ogrzewanej przestrzeni budynków liczonej według kubatury. Ta liczba dotyczy ciepła, a nie prądu i nie całej energii zużywanej w kraju. 41,7% w Kenii to udział prądu wytworzonego w jednym roku obrachunkowym, od lipca do czerwca.",
      "Udział Kenii zmienia się, gdy zmieniają się inne źródła. Rok wcześniej geotermia dała 45,4%. Udział spadł częściowo dlatego, że najstarsza elektrownia, Olkaria I o mocy 45 MW, została wyłączona z eksploatacji, a obfite deszcze zwiększyły produkcję elektrowni wodnych.",
    ],
    limits: [
      "Łatwo dostępne ciepło geotermalne występuje głównie w regionach wulkanicznych, takich jak Islandia i Wielki Rów Afrykański we wschodniej Afryce. Nawet w Islandii 10% ogrzewanej przestrzeni, która nie korzysta z wody geotermalnej, nadal ogrzewa się głównie bezpośrednio prądem albo z sieci, w których wodę podgrzewa się prądem lub ropą.",
      "W Kenii złoża Olkarii leżą w parku narodowym nad jeziorem Naivasha, a rozwój miał swój ludzki koszt. W 2014 roku z powodu budowy elektrowni Olkaria IV przesiedlono cztery wioski Masajów. W 2015 roku Panel Inspekcyjny Banku Światowego stwierdził, że podczas przesiedlenia najbardziej bezbronni ludzie ponieśli szkody i zubożeli, a starszyzna wiosek nie uczestniczyła w planowaniu.",
    ],
    sources: [
      { label: "Krajowy Urząd Energii Islandii: ogrzewanie budynków w Islandii według źródeł energii od 1952 do 2020 roku", url: src("geothermal", 0) },
      { label: "Krajowy Urząd Energii Islandii: statystyka energetyczna Islandii za 2020 rok", url: src("geothermal", 1) },
      { label: "Urząd Regulacji Energii i Ropy Naftowej Kenii: raport statystyczny o energii i ropie za rok obrachunkowy zakończony 30 czerwca 2024 roku", url: src("geothermal", 2) },
      { label: "Kenijska Spółka Wytwarzania Energii Elektrycznej: geotermia", url: src("geothermal", 3) },
      { label: "Panel Inspekcyjny Banku Światowego: projekt rozbudowy elektroenergetyki w Kenii", url: src("geothermal", 4) },
    ],
  },
  "utility-scale-solar": {
    title: "Wielkoskalowa fotowoltaika: farma Topaz, Kalifornia",
    hook: "Elektrownia o mocy 550 MW na kalifornijskiej równinie pokazuje, co daje jedna duża farma słoneczna i z czym musi sobie radzić jej sieć, a produkcja energii słonecznej na świecie wzrosła w 2025 roku o 30%.",
    imageAlt: "Rzędy niebieskich paneli słonecznych na stalowych ramach stoją na nagiej, suchej ziemi pod niebieskim niebem z białymi chmurami na farmie słonecznej Topaz w Kalifornii.",
    caption: "Montaż paneli słonecznych na farmie Topaz w Kalifornii, październik 2012 roku.",
    credit: "Zdjęcie: Sarah Swenty, Amerykańska Służba ds. Ryb i Dzikiej Przyrody, za pośrednictwem Wikimedia Commons, domena publiczna jako utwór rządu federalnego Stanów Zjednoczonych. Strona pliku: https://commons.wikimedia.org/wiki/File:Solar_Panels_at_Topaz_Solar_2_%288159035028%29.jpg",
    what: [
      "Wielkoskalowa fotowoltaika to duże elektrownie fotowoltaiczne: pola paneli, które zamieniają światło słoneczne bezpośrednio w prąd i oddają go do sieci wysokiego napięcia przez stację transformatorową. Panele na dachu to coś innego. Farma słoneczna Topaz w hrabstwie San Luis Obispo w Kalifornii jest dobrze udokumentowanym przykładem. Według jej operatora była największą farmą słoneczną na świecie w chwili budowy.",
    ],
    why: [
      "Topaz ma moc 550 MW i około 8,5 miliona paneli, podaje operator, firma BHE Renewables. Budowa ruszyła w 2011 roku, a prąd jest sprzedawany przedsiębiorstwu energetycznemu Pacific Gas and Electric na podstawie długoterminowej umowy. Obserwatorium Ziemi amerykańskiej Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej opisuje teren o powierzchni 9,5 mili kwadratowej (25,6 km²) na równinie Carrizo, a panele są zamontowane około 1,5 m nad ziemią. Operator szacuje, że elektrownia zasila równowartość około 180 000 domów i pozwala uniknąć około 407 000 ton dwutlenku węgla rocznie. Pod ochronę przyrody przeznaczono 4700 akrów (około 1900 ha), a roślinność utrzymują wypasane owce. Departament Energii Stanów Zjednoczonych oceniał projekt jako elektrownię o mocy nominalnej 550 MW, gdy rozważał federalną gwarancję kredytową.",
      "Na całym świecie energia słoneczna jest dziś głównym źródłem nowych mocy. Ośrodek analityczny Ember podaje, że produkcja energii słonecznej wzrosła w 2025 roku o rekordowe 636 TWh, czyli o 30%, do 2778 TWh, ponad dziesięć razy więcej niż 256 TWh w 2015 roku. Ten wzrost pokrył 75% przyrostu światowego popytu na prąd. Międzynarodowa Agencja Energetyczna (MAE) spodziewa się, że fotowoltaika da prawie 80% z 4600 GW mocy odnawialnych, które świat doda w latach 2025 do 2030, a pomaga w tym spadek cen modułów w Chinach o ponad 60% od 2023 roku.",
    ],
    read: [
      "Moc i produkcja to różne liczby. 550 MW to tyle, ile Topaz może dać w pełnym słońcu. W ciągu roku daje mniej, bo w nocy panele nic nie produkują, a pod chmurami niewiele. 180 000 domów to równoważnik operatora dla tej rocznej energii, a nie liczba klientów.",
      "Źródła różnią się też w drobiazgach. Operator podaje około 8,5 miliona paneli, a obserwatorium pisze o dziewięciu milionach modułów. Operator wskazuje 2015 rok jako rok uruchomienia, a obserwatorium pisze, że elektrownię włączono w listopadzie 2014 roku, a budowę zakończono w lutym 2015 roku. Wielkie elektrownie to też nie cała energetyka słoneczna: MAE spodziewa się, że systemy rozproszone, czyli dachowe, komercyjne i wyspowe, dadzą 42% wzrostu mocy fotowoltaicznej do 2030 roku.",
    ],
    limits: [
      "Elektrownia tej wielkości potrzebuje sieci, która przyjmie jej produkcję. W 2024 roku operator sieci Kalifornii ograniczył odbiór 3,4 miliona MWh energii wiatrowej i słonecznej, o 29% więcej niż w 2023 roku, a 93% tego wolumenu stanowiła energia słoneczna, podaje Amerykańska Administracja Informacji Energetycznej. Takie ograniczenia zdarzają się, gdy linie są przeciążone albo podaż przewyższa popyt, najczęściej wiosną. Moc baterii w tej sieci wzrosła z 8,0 do 11,6 GW w 2024 roku, co pomaga przesuwać energię słoneczną na wieczór, ale wiosną ograniczenia nadal mogą się zdarzać.",
      "Przyłączenie trwa długo. Narodowe Laboratorium im. Lawrence'a w Berkeley naliczyło około 956 GW mocy słonecznej w kolejkach do przyłączenia do sieci w Stanach Zjednoczonych na koniec 2024 roku. Większość z nich nie powstanie: z mocy, która weszła do kolejek w latach 2000 do 2019, do końca 2024 roku działało tylko 13%, a 77% wniosków wycofano. W regionach z danymi projekty zbudowane w latach 2018 do 2024 czekały średnio (mediana) ponad 4 lata. MAE dodaje, że ograniczenia odbioru i ujemne ceny prądu przybierają na sile na kilku rynkach, a produkcja modułów fotowoltaicznych pozostaje skupiona w jednym kraju, z udziałem powyżej 90% na kluczowych etapach, jak oczekuje się w 2030 roku.",
    ],
    sources: [
      { label: "BHE Renewables: farmy słoneczne Topaz", url: src("utility-scale-solar", 0) },
      { label: "Obserwatorium Ziemi amerykańskiej Narodowej Agencji Aeronautyki i Przestrzeni Kosmicznej: farma słoneczna Topaz, Kalifornia (5 marca 2015)", url: src("utility-scale-solar", 1) },
      { label: "Departament Energii Stanów Zjednoczonych: ocena oddziaływania EIS-0458, proponowana gwarancja kredytowa na budowę i uruchomienie farmy słonecznej Topaz", url: src("utility-scale-solar", 2) },
      { label: "Międzynarodowa Agencja Energetyczna: „Odnawialne źródła energii 2025”, streszczenie", url: src("utility-scale-solar", 3) },
      { label: "Międzynarodowa Agencja Energetyczna: „Odnawialne źródła energii 2025”, energia elektryczna ze źródeł odnawialnych", url: src("utility-scale-solar", 4) },
      { label: "Ember: Globalny przegląd energii elektrycznej 2026", url: src("utility-scale-solar", 5) },
      { label: "Amerykańska Administracja Informacji Energetycznej: ograniczenia odbioru energii słonecznej i wiatrowej w Kalifornii rosną (28 maja 2025)", url: src("utility-scale-solar", 6) },
      { label: "Narodowe Laboratorium im. Lawrence'a w Berkeley: „W kolejce”, wydanie 2025 (dane do końca 2024 roku)", url: src("utility-scale-solar", 7) },
    ],
  },
  "offshore-wind": {
    title: "Morska energetyka wiatrowa: Middelgrunden w Danii i flota światowa",
    hook: "Dwadzieścia turbin przy Kopenhadze, z których dziesięć należy do spółdzielni mieszkańców, pokazuje, czym morski wiatr był od 2000 roku, a flota światowa osiągnęła 92,5 GW i wzrost zwolnił.",
    imageAlt: "Dziewięć białych morskich turbin wiatrowych stoi łukiem w ciemnoniebieskiej wodzie, na horyzoncie widać długi niski most, a z przodu dwie małe żaglówki.",
    caption: "Morska farma wiatrowa Middelgrunden w Sundzie przy Kopenhadze w Danii, lipiec 2009 roku.",
    credit: "Zdjęcie: CGP Grey, za pośrednictwem Wikimedia Commons, licencja Creative Commons Uznanie autorstwa 2.0 (https://creativecommons.org/licenses/by/2.0/). Strona pliku: https://commons.wikimedia.org/wiki/File:DK-84_-_K%C3%B8benhavn_-_Energy_-_Copenhagen_-_Denmark_-_Wind_Farm_%284890897324%29.jpg",
    what: [
      "Morskie turbiny wiatrowe stoją w morzu, a nie na lądzie. Potrzebują fundamentów w dnie morskim i kabli do brzegu. Dania postawiła pierwszą na świecie morską farmę wiatrową w 1991 roku, a Duńska Agencja Energii nadal wymienia 17 morskich farm wiatrowych o łącznej mocy 2627,7 MW. Middelgrunden, kilka kilometrów od centrum Kopenhagi, jest jedną z nich.",
    ],
    why: [
      "Middelgrunden ma 20 turbin po 2 MW, razem 40 MW, zbudowanych w 2000 roku na mieliźnie i połączonych kablem z transformatorem w elektrowni Amager, oddalonej o 3,5 km. Piasta każdej turbiny jest na wysokości 64 m, wirnik ma średnicę 76 m, a całkowita wysokość wynosi 102 m; fundamenty stoją w wodzie o głębokości od 4 do 8 m. Spółdzielnia turbin wiatrowych Middelgrunden, założona przez miejscowych mieszkańców, jest właścicielem dziesięciu turbin, a pozostałe dziesięć należy do przedsiębiorstwa energetycznego. Około 10 000 miejscowych osób zapisało się wcześniej na udziały, a inwestycja kosztowała 48 milionów euro. Z broszury farmy wynika, że zasila ona w prąd ponad 40 000 gospodarstw domowych w Kopenhadze, a produkcja w 2002 roku wyniosła 100 GWh.",
      "Na świecie Globalna Rada Energii Wiatrowej naliczyła 92,5 GW morskiej energetyki wiatrowej na koniec 2025 roku na 19 rynkach, czyli 7,1% całej mocy wiatrowej. W 2025 roku do sieci przyłączono 9,3 GW: 6,6 w Chinach i prawie 2 w Europie. Chiny, Wielka Brytania, Niemcy, Holandia i Tajwan mają 90,3% światowego wyniku. Średnia turbina zainstalowana w 2025 roku miała 10,3 MW, ponad pięć razy więcej niż maszyny na Middelgrunden.",
    ],
    read: [
      "Moc to nie produkcja. Farma o mocy 40 MW pracująca z pełną mocą przez cały rok wyprodukowałaby 350 400 MWh. Szacunek samej spółdzielni dla Middelgrunden to 99 000 MWh rocznie, z czego 89 000 gwarantowane, czyli około 28% wartości przy pełnej mocy według naszego rachunku. Wiatr rzadko wieje z siłą potrzebną do pracy z pełną mocą.",
      "Globalna Rada Energii Wiatrowej mówi, że liczba 102 milionów domów zasilanych przez morską energetykę wiatrową na świecie to jej własne wyliczenie, więc zależy od zużycia na gospodarstwo domowe, które przyjęła. Warto traktować ją jako ilustrację skali, a nie liczbę podłączonych domów.",
    ],
    limits: [
      "Wzrost zwolnił. Przyłączone w 2025 roku 9,3 GW to trzeci najlepszy rok w historii, ale Rada mówi, że branża nie bije rekordów, bo hamują ją inflacja, wyższe stopy procentowe, ograniczenia łańcuchów dostaw i niepewność polityczna. W raporcie z 2025 roku Rada obniżyła krótkoterminową prognozę o 24%, powołując się na zmianę polityki w Stanach Zjednoczonych, nieudane aukcje w Wielkiej Brytanii i Danii oraz opóźnienia sieci w Europie. Międzynarodowa Agencja Energetyczna w raporcie „Odnawialne źródła energii 2025” obniżyła prognozę dla morskiej energetyki wiatrowej do 2030 roku o ponad 25%.",
      "Przyłączenia do sieci się opóźniają. Rada mówi, że rozwój sieci przesyłowych zwykle pozostaje o lata w tyle za planowaniem wytwarzania, a bez inwestycji w sieci projektom grozi opóźnienie, ograniczenie odbioru albo anulowanie. Turbiny też dożywają końca: pierwsza na świecie morska farma wiatrowa, Vindeby w Danii, zbudowana w 1991 roku z 11 turbin o łącznej mocy 5 MW, została rozebrana w 2017 roku.",
    ],
    sources: [
      { label: "Globalna Rada Energii Wiatrowej: Globalny raport o morskiej energetyce wiatrowej 2026", url: src("offshore-wind", 0) },
      { label: "Globalna Rada Energii Wiatrowej: Globalny raport o morskiej energetyce wiatrowej 2025 (opublikowany 25 czerwca 2025)", url: src("offshore-wind", 1) },
      { label: "Międzynarodowa Agencja Energetyczna: „Odnawialne źródła energii 2025”, streszczenie", url: src("offshore-wind", 2) },
      { label: "Duńska Agencja Energii: istniejące morskie farmy wiatrowe (po duńsku)", url: src("offshore-wind", 3) },
      { label: "Spółdzielnia turbin wiatrowych Middelgrunden i Kopenhaskie Biuro Środowiska i Energii: Morska farma wiatrowa Middelgrunden, inicjatywa społeczna (broszura)", url: src("offshore-wind", 4) },
      { label: "Spółdzielnia turbin wiatrowych Middelgrunden: farma wiatrowa Middelgrunden", url: src("offshore-wind", 5) },
      { label: "Spółdzielnia turbin wiatrowych Middelgrunden: produkcja Middelgrunden", url: src("offshore-wind", 6) },
    ],
  },
  "hydropower": {
    title: "Hydroenergetyka: Trzy Przełomy w Chinach i Norwegia",
    hook: "Największa elektrownia wodna świata stoi na rzece Jangcy, a w Norwegii hydroenergetyka jest kręgosłupem całej sieci. Obie pokazują, co może dać woda i ile to kosztuje.",
    imageAlt: "Woda spada przez przelew zapory Trzech Przełomów na rzece Jangcy, po prawej długi betonowy mur zapory i czerwone dźwigi, z przodu linie wysokiego napięcia.",
    caption: "Zapora Trzech Przełomów na rzece Jangcy w Chinach, woda spuszczana przez przelew, wrzesień 2008 roku.",
    credit: "Zdjęcie: allen watkin, Londyn, za pośrednictwem Wikimedia Commons, licencja Creative Commons Uznanie autorstwa na tych samych warunkach 2.0 (https://creativecommons.org/licenses/by-sa/2.0/). Strona pliku: https://commons.wikimedia.org/wiki/File:Three_Gorges_Dam_%282872397048%29.jpg",
    what: [
      "Konwencjonalna hydroenergetyka wykorzystuje nurt rzeki, zwykle spiętrzonej zaporą, do obracania turbin. Elektrownie ze zbiornikiem magazynują wodę przez miesiące, więc mogą produkować, gdy prąd jest potrzebny, a elektrownie przepływowe przepuszczają nurt prawie bez zapasu. Międzynarodowe Stowarzyszenie Hydroenergetyki mówi, że hydroenergetyka jest największym na świecie źródłem odnawialnej energii elektrycznej i daje 14,3% światowego prądu, a światowa moc elektrowni wodnych wzrosła w 2025 roku o 28 GW. Elektrownie szczytowo-pompowe, które magazynują prąd zamiast korzystać z rzeki, mają własną stronę.",
    ],
    why: [
      "Elektrownia Trzech Przełomów na Jangcy ma moc zainstalowaną 22,5 GW: 32 generatory po 700 MW i dwa po 50 MW. Jej operator, Chińska Korporacja Trzech Przełomów, nazywa ją największą elektrownią wodną świata pod względem mocy. Pierwszy generator ruszył w 2003 roku. Elektrownię zaprojektowano na produkcję 88,2 miliarda kilowatogodzin rocznie. Do 15 listopada 2020 roku wyprodukowała 103,1 miliarda, co jest światowym rekordem dla jednej elektrowni wodnej, a w 2021 roku wyprodukowała 103,649 miliarda kilowatogodzin. Jej prąd płynie do 10 prowincji w środkowych, wschodnich i południowych Chinach, a projekt służy też ochronie przed powodziami i żegludze.",
      "Norwegia stoi na wodzie. Jej 1791 elektrowni wodnych ma 33 947 MW mocy i daje około 88% normalnej rocznej produkcji prądu w kraju, według serwisu „Fakty o energetyce Norwegii”. Około 1100 zbiorników mieści ponad 87 TWh, mniej więcej połowę zasobów zbiorników Europy, a ponad 75% mocy jest elastyczne, więc produkcję można szybko zwiększać i zmniejszać. W 2024 roku elektrownie wodne wyprodukowały 140 TWh, wobec 137,3 w 2023 roku, podaje Norweski Urząd Statystyczny.",
    ],
    read: [
      "Moc i produkcja znów się różnią. 22,5 GW pracujące przez cały rok dałyby około 197 TWh, ale rekordowy rok Trzech Przełomów to 103,649 miliarda kilowatogodzin, mniej więcej połowa, bo przepływ rzeki i popyt się zmieniają. Operator mówi, że produkcja z 2021 roku odpowiada 31,758 miliona ton paliwa umownego i 86,858 miliona ton unikniętego dwutlenku węgla. To szacunek operatora względem spalania węgla, a nie pomiar.",
      "„Normalna” roczna produkcja norweskich elektrowni wodnych, 137,6 TWh, to średnia, którą urząd energetyczny wylicza z obserwowanego dopływu wody w latach 1991 do 2020. Rzeczywiste lata się od niej różnią: 137,3 TWh w 2023 roku i 140 w 2024 roku.",
    ],
    limits: [
      "Zapory zmieniają rzeki i życie ludzi. Chińscy urzędnicy powiedzieli w 2009 roku, że z powodu Trzech Przełomów przesiedlono 1,27 miliona ludzi, i nazwali to zadanie prawie ukończonym, a w 2007 roku mówili, że łącznie trzeba będzie przesiedlić 1,35 miliona, o 220 000 więcej niż pierwotnie planowano. Międzynarodowa Agencja Energetyczna (MAE) pisze, że udział Chin w nowych mocach wodnych spadł z prawie 60% w latach 2001 do 2010, gdy rosły obawy o skutki dla środowiska i brakowało dobrych miejsc, i że Chiny nadal mają dać 40% światowego przyrostu do 2030 roku.",
      "Zbiorniki mogą uwalniać gazy cieplarniane, gdy zalane rośliny się rozkładają, najczęściej w pierwszych latach, od 10 do 20 lat po napełnieniu. Stowarzyszenie Hydroenergetyki, powołując się na Międzyrządowy Zespół do spraw Zmian Klimatu, podaje medianę 24 gramów dwutlenku węgla w ekwiwalencie na kilowatogodzinę w całym cyklu życia, wobec 490 dla gazu, ale mówi, że emisje zależą od zbiornika. Produkcja idzie za deszczem: łączna produkcja prądu w Norwegii wyniosła 146,1 TWh w ubogim w opady 2022 roku i rekordowe 157,2 w 2024 roku. MAE zauważa też, że przeciętna elektrownia wodna w Ameryce Północnej ma prawie 50 lat, a w Europie 45.",
    ],
    sources: [
      { label: "Międzynarodowe Stowarzyszenie Hydroenergetyki: Światowy przegląd hydroenergetyki 2026", url: src("hydropower", 0) },
      { label: "Międzynarodowe Stowarzyszenie Hydroenergetyki: Światowy przegląd hydroenergetyki 2025", url: src("hydropower", 1) },
      { label: "Międzynarodowe Stowarzyszenie Hydroenergetyki: ślad węglowy hydroenergetyki", url: src("hydropower", 2) },
      { label: "Międzynarodowa Agencja Energetyczna: specjalny raport o rynku hydroenergetyki, streszczenie", url: src("hydropower", 3) },
      { label: "Chińska Korporacja Trzech Przełomów: elektrownia Trzech Przełomów przekroczyła próg 100 miliardów kilowatogodzin w 2021 roku", url: src("hydropower", 4) },
      { label: "Komisja ds. Nadzoru i Zarządzania Majątkiem Państwowym przy Radzie Państwa Chin: zapora Trzech Przełomów ustanowiła światowy rekord rocznej produkcji (20 listopada 2020)", url: src("hydropower", 5) },
      { label: "„Fakty o energetyce Norwegii”: produkcja energii elektrycznej", url: src("hydropower", 6) },
      { label: "Norweski Urząd Statystyczny: rekordowa produkcja prądu w 2024 roku (po norwesku)", url: src("hydropower", 7) },
      { label: "china.org.cn, agencja Xinhua: przy projekcie Trzech Przełomów przesiedlono 1,35 miliona mieszkańców (27 lutego 2007)", url: src("hydropower", 8) },
      { label: "china.org.cn, agencja Xinhua: przesiedlenia przy projekcie Trzech Przełomów prawie zakończone (13 września 2009)", url: src("hydropower", 9) },
    ],
  },
  "pumped-hydro": {
    title: "Elektrownie szczytowo-pompowe: Bath County w Wirginii",
    hook: "Dwa zbiorniki na górze w Wirginii tworzą magazyn o mocy 3003 MW, który napełnia się, gdy prąd jest tani, i oddaje go, gdy potrzebuje go sieć. Na świecie moc takich elektrowni przekroczyła w 2025 roku 200 GW.",
    imageAlt: "Budynki elektrowni Bath County stoją między zalesionymi wzgórzami Wirginii, z przodu stalowy słup i linie wysokiego napięcia.",
    caption: "Elektrownia szczytowo-pompowa Bath County w Górach Allegheny w Wirginii, z liniami przesyłowymi, czerwiec 2023 roku.",
    credit: "Zdjęcie: Z22, za pośrednictwem Wikimedia Commons, licencja Creative Commons Uznanie autorstwa na tych samych warunkach 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Strona pliku: https://commons.wikimedia.org/wiki/File:Bath_County_Pumped_Storage_Station.jpg",
    what: [
      "Elektrownia szczytowo-pompowa to dwa zbiorniki wody na różnych wysokościach. Gdy prąd jest tani lub go dużo, pompy podnoszą wodę do zbiornika górnego. Gdy prąd jest potrzebny, woda spływa w dół przez turbiny. Departament Energii Stanów Zjednoczonych porównuje taką elektrownię do gigantycznej baterii. W elektrowni o obiegu otwartym zbiornik jest połączony z naturalnym zbiornikiem wodnym, a w elektrowni o obiegu zamkniętym nie. Pomysł jest stary: pierwsze elektrownie zbudowano we Włoszech i Szwajcarii w latach dziewięćdziesiątych XIX wieku, a pierwszą w Stanach Zjednoczonych w 1930 roku. Zwykła zapora, która wykorzystuje nurt rzeki, ma własną stronę.",
    ],
    why: [
      "Elektrownia szczytowo-pompowa Bath County w Górach Allegheny w Wirginii ma sześć bloków i moc netto 3003 MW. Jej operator, Dominion Energy, nazywa ją największym obiektem szczytowo-pompowym w Ameryce Północnej i mówi, że obsługuje sześć stanów. Górny zbiornik leży za zaporą o wysokości 460 stóp (około 140 m), a poziom wody w nim może się zmieniać o 105 stóp (około 32 m). Zapora dolna ma 135 stóp (około 41 m) wysokości. Przy wysokim popycie woda spływa z szybkością do 13,5 miliona galonów amerykańskich na minutę. Licencję wydano w styczniu 1977 roku, a komercyjną pracę rozpoczęto w grudniu 1985 roku. Dominion Energy ma 60%, Bath County Energy około 24%, a Allegheny Power System około 16%.",
      "Elektrownie szczytowo-pompowe to dziś największy magazyn prądu w sieciach. W Stanach Zjednoczonych stanowią 88% magazynowania energii na skalę sieciową, przy 43 elektrowniach, podaje Departament Energii Stanów Zjednoczonych, powołując się na swój raport o rynku hydroenergetyki z 2024 roku. Na świecie, według Międzynarodowego Stowarzyszenia Hydroenergetyki, moc elektrowni szczytowo-pompowych przekroczyła 200 GW w 2025 roku, po rekordowym przyroście 11,7 GW w tym roku. Stowarzyszenie liczy 621 GW projektów takich elektrowni na wszystkich etapach, mówi, że 243 GW jest już w budowie, i podaje 218 GW budowanych elektrowni w Chinach. Międzynarodowa Agencja Energetyczna (MAE) spodziewa się, że szybszy wzrost elektrowni szczytowo-pompowych w latach 2025 do 2030 podniesie przyrost mocy wodnych znacznie powyżej poziomu poprzednich pięciu lat.",
    ],
    read: [
      "Magazyn ma dwie liczby. Moc w megawatach mówi, ile może oddać naraz, a energia w megawatogodzinach mówi, jak długo utrzyma to oddawanie. 3003 MW w Bath County to wielkość mocy. Dla całych Stanów Zjednoczonych Departament Energii podał, że elektrownie szczytowo-pompowe mogą pomieścić do 553 GWh energii, według stanu z 2021 roku.",
      "Magazynowanie to nie wytwarzanie. Pompowanie zużywa więcej prądu, niż elektrownia oddaje. Departament Energii podaje sprawność od 70 do 80%, a Amerykańska Administracja Informacji Energetycznej pisze, że większość elektrowni potrzebuje od 15 do 30% więcej prądu na pompowanie wody w górę, niż wytwarza przy spuszczaniu w dół. Elektrownia przenosi energię w czasie i sama jej nie wytwarza.",
    ],
    limits: [
      "Dobrych miejsc jest mało, a projekty trwają latami. MAE pisze, że nowe projekty hydroenergetyczne często napotykają długie terminy, żmudne pozwolenia, wysokie koszty i sprzeciw lokalnych społeczności, a opłacalność elektrowni szczytowo-pompowych pozostaje bardzo trudna, bo są kapitałochłonne i nie zawsze płaci się im za elastyczność, którą dają. Bath County potrzebowała ośmiu lat od licencji w 1977 roku do komercyjnej pracy w 1985 roku.",
      "Taka elektrownia zmienia też gospodarkę wodną. Dominion Energy podaje, że poziom wody w jej górnym zbiorniku może się podczas pracy zmieniać o 105 stóp, a w dolnym o 60 stóp, i mówi, że zbiorniki elektrowni zwiększają przepływ w dwóch miejscowych strumieniach w czasie suszy. MAE wymienia oceny oddziaływania na środowisko wśród ryzyk, które spowalniają nowe projekty hydroenergetyczne.",
    ],
    sources: [
      { label: "Departament Energii Stanów Zjednoczonych: elektrownie szczytowo-pompowe", url: src("pumped-hydro", 0) },
      { label: "Departament Energii Stanów Zjednoczonych: 10 powodów, by pokochać baterie wodne (24 sierpnia 2021)", url: src("pumped-hydro", 1) },
      { label: "Dominion Energy: elektrownia szczytowo-pompowa Bath County", url: src("pumped-hydro", 2) },
      { label: "Amerykańska Administracja Informacji Energetycznej: większość elektrowni szczytowo-pompowych w USA zbudowano w latach siedemdziesiątych (31 października 2019)", url: src("pumped-hydro", 3) },
      { label: "Międzynarodowe Stowarzyszenie Hydroenergetyki: Światowy przegląd hydroenergetyki 2026", url: src("pumped-hydro", 4) },
      { label: "Międzynarodowa Agencja Energetyczna: specjalny raport o rynku hydroenergetyki, streszczenie", url: src("pumped-hydro", 5) },
      { label: "Międzynarodowa Agencja Energetyczna: „Odnawialne źródła energii 2025”, streszczenie", url: src("pumped-hydro", 6) },
    ],
  },
};
