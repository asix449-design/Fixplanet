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
      "Na całym świecie energia słoneczna jest dziś głównym źródłem nowych mocy. Ośrodek analityczny Ember podaje, że produkcja energii słonecznej wzrosła w 2025 roku o rekordowe 636 TWh, czyli o 30%, do 2778 TWh, ponad dziesięć razy więcej niż 256 TWh w 2015 roku. Ten wzrost pokrył 75% przyrostu światowego popytu na prąd. Międzynarodowa Agencja Energetyczna (MAE) spodziewa się, że fotowoltaika da prawie 80% z 4600 GW mocy odnawialnych, które świat doda w latach od 2025 do 2030, a pomaga w tym spadek cen modułów w Chinach o ponad 60% od 2023 roku.",
    ],
    read: [
      "Moc i produkcja to różne liczby. 550 MW to tyle, ile Topaz może dać w pełnym słońcu. W ciągu roku daje mniej, bo w nocy panele nic nie produkują, a pod chmurami niewiele. 180 000 domów to równoważnik operatora dla tej rocznej energii, a nie liczba klientów.",
      "Źródła różnią się też w drobiazgach. Operator podaje około 8,5 miliona paneli, a obserwatorium pisze o dziewięciu milionach modułów. Operator wskazuje 2015 rok jako rok uruchomienia, a obserwatorium pisze, że elektrownię włączono w listopadzie 2014 roku, a budowę zakończono w lutym 2015 roku. Wielkie elektrownie to też nie cała energetyka słoneczna: MAE spodziewa się, że systemy rozproszone, czyli dachowe, komercyjne i wyspowe, dadzą 42% wzrostu mocy fotowoltaicznej do 2030 roku.",
    ],
    limits: [
      "Elektrownia tej wielkości potrzebuje sieci, która przyjmie jej produkcję. W 2024 roku operator sieci Kalifornii ograniczył odbiór 3,4 miliona MWh energii wiatrowej i słonecznej, o 29% więcej niż w 2023 roku, a 93% tego wolumenu stanowiła energia słoneczna, podaje Amerykańska Administracja Informacji Energetycznej. Takie ograniczenia zdarzają się, gdy linie są przeciążone albo podaż przewyższa popyt, najczęściej wiosną. Moc baterii w tej sieci wzrosła z 8,0 do 11,6 GW w 2024 roku, co pomaga przesuwać energię słoneczną na wieczór, ale wiosną ograniczenia nadal mogą się zdarzać.",
      "Przyłączenie trwa długo. Narodowe Laboratorium im. Lawrence'a w Berkeley naliczyło około 956 GW mocy słonecznej w kolejkach do przyłączenia do sieci w Stanach Zjednoczonych na koniec 2024 roku. Większość z nich nie powstanie: z mocy, która weszła do kolejek w latach od 2000 do 2019, do końca 2024 roku działało tylko 13%, a 77% wniosków wycofano. W regionach z danymi projekty zbudowane w latach od 2018 do 2024 czekały średnio (mediana) ponad 4 lata. MAE dodaje, że ograniczenia odbioru i ujemne ceny prądu przybierają na sile na kilku rynkach, a produkcja modułów fotowoltaicznych pozostaje skupiona w jednym kraju, z udziałem powyżej 90% na kluczowych etapach, jak oczekuje się w 2030 roku.",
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
      "„Normalna” roczna produkcja norweskich elektrowni wodnych, 137,6 TWh, to średnia, którą urząd energetyczny wylicza z obserwowanego dopływu wody w latach od 1991 do 2020. Rzeczywiste lata się od niej różnią: 137,3 TWh w 2023 roku i 140 w 2024 roku.",
    ],
    limits: [
      "Zapory zmieniają rzeki i życie ludzi. Chińscy urzędnicy powiedzieli w 2009 roku, że z powodu Trzech Przełomów przesiedlono 1,27 miliona ludzi, i nazwali to zadanie prawie ukończonym, a w 2007 roku mówili, że łącznie trzeba będzie przesiedlić 1,35 miliona, o 220 000 więcej niż pierwotnie planowano. Międzynarodowa Agencja Energetyczna (MAE) pisze, że udział Chin w nowych mocach wodnych spadł z prawie 60% w latach od 2001 do 2010, gdy rosły obawy o skutki dla środowiska i brakowało dobrych miejsc, i że Chiny nadal mają dać 40% światowego przyrostu do 2030 roku.",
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
      "Elektrownie szczytowo-pompowe to dziś największy magazyn prądu w sieciach. W Stanach Zjednoczonych stanowią 88% magazynowania energii na skalę sieciową, przy 43 elektrowniach, podaje Departament Energii Stanów Zjednoczonych, powołując się na swój raport o rynku hydroenergetyki z 2024 roku. Na świecie, według Międzynarodowego Stowarzyszenia Hydroenergetyki, moc elektrowni szczytowo-pompowych przekroczyła 200 GW w 2025 roku, po rekordowym przyroście 11,7 GW w tym roku. Stowarzyszenie liczy 621 GW projektów takich elektrowni na wszystkich etapach, mówi, że 243 GW jest już w budowie, i podaje 218 GW budowanych elektrowni w Chinach. Międzynarodowa Agencja Energetyczna (MAE) spodziewa się, że szybszy wzrost elektrowni szczytowo-pompowych w latach od 2025 do 2030 podniesie przyrost mocy wodnych znacznie powyżej poziomu poprzednich pięciu lat.",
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
  "nuclear-fission": {
    title: "Rozszczepienie jądra, działająca flota: Cattenom we Francji i reaktory świata",
    hook: "Cztery reaktory w północno-wschodniej Francji i 419 reaktorów na świecie pokazują, co daje pracująca flota jądrowa i ile kosztuje jej utrzymanie.",
    imageAlt: "Cztery chłodnie kominowe elektrowni jądrowej Cattenom stoją za skoszonym polem i polem kukurydzy, z dwóch z nich unosi się biała para w blade niebo.",
    caption: "Elektrownia jądrowa Cattenom w regionie Grand Est we Francji, z parą nad chłodniami kominowymi, 2013 rok.",
    credit: "Zdjęcie: Gerd Eichmann, za pośrednictwem Wikimedia Commons, licencja Creative Commons Uznanie autorstwa 4.0 (https://creativecommons.org/licenses/by/4.0/). Strona pliku: https://commons.wikimedia.org/wiki/File:Cattenom-Kernkraftwerk-02-2013-gje.jpg",
    what: [
      "Elektrownia jądrowa na rozszczepieniu rozbija atomy uranu w reaktorze, a ciepło zamienia na parę, która obraca turbinę. Ta strona opisuje tylko reaktory, które pracują dziś. Międzynarodowa Agencja Energii Atomowej prowadzi System Informacji o Reaktorach Energetycznych. W dniu odczytu, 12 grudnia 2026 roku, wymieniał on 419 pracujących reaktorów w 31 krajach, o łącznej mocy netto 381 222 MW, oraz 2635 TWh energii jądrowej wyprodukowanej na świecie w 2025 roku. System opisuje cztery reaktory Cattenom jako reaktory z wodą pod ciśnieniem, czyli konstrukcję, w której woda chłodząca rdzeń jest utrzymywana pod wysokim ciśnieniem.",
    ],
    why: [
      "Cattenom, w departamencie Moselle w regionie Grand Est w północno-wschodniej Francji, ma cztery reaktory, każdy o mocy netto 1300 MW. System podaje daty ich przyłączenia do sieci: 13 listopada 1986, 17 września 1987, 6 lipca 1990 i 27 maja 1991 roku. Operatorem jest Électricité de France. W 2024 roku elektrownia wyprodukowała 28,57 TWh, co według operatora stanowi 8% produkcji francuskich elektrowni jądrowych i odpowiada 75% zapotrzebowania regionu Grand Est na prąd.",
      "Francja to przypadek, w którym energia jądrowa zasila większość sieci. Operator francuskiej sieci przesyłowej podaje, że w 2024 roku elektrownie jądrowe wyprodukowały 361,7 TWh z 539,0 TWh wytworzonych we Francji, po historycznym minimum 279,0 TWh w 2022 roku, a energia jądrowa i odnawialna razem dały 95% francuskiej produkcji. Francuski Trybunał Obrachunkowy pisze, że 57 reaktorów operatora Électricité de France dostarcza ponad dwie trzecie prądu w kraju.",
    ],
    read: [
      "Moc i produkcja to różne liczby. Cztery reaktory po 1300 MW, pracujące przez każdą godzinę 2024 roku, roku przestępnego liczącego 8784 godziny, dałyby 45,7 TWh. Cattenom wyprodukował 28,57 TWh, około 63% tej wartości, według naszego własnego rachunku. Informacja prasowa operatora wymienia trzy postoje w Cattenom w 2024 roku, w tym trzeci dziesięcioletni przegląd bloku 4. Źródła nie rozkładają reszty różnicy na czynniki i ta strona też tego nie robi.",
      "Niezawodność mierzy się na różne sposoby. Światowe Stowarzyszenie Jądrowe, na danych Systemu Informacji o Reaktorach Energetycznych, podaje średni światowy współczynnik wykorzystania mocy 83% za 2024 rok i 82% za 2023 rok oraz rekordową produkcję elektrowni jądrowych w 2024 roku, 2667 TWh. Trybunał Obrachunkowy mierzy dostępność francuskiej floty i znajduje średnią 74% w okresie od 2014 do 2024 roku, wobec 80% w poprzedniej dekadzie. Współczynnik wykorzystania mocy i dostępność to różne miary różnych flot, więc tych liczb nie należy odejmować od siebie. Dane o węglu też zależą od metody: w informacji o Cattenom operator podaje 4 gramy dwutlenku węgla na kWh w całym cyklu życia elektrowni, jest to liczba samego operatora, a operator sieci przesyłowej podaje 21,7 grama ekwiwalentu dwutlenku węgla na kWh dla całej francuskiej produkcji w 2024 roku.",
    ],
    limits: [
      "Starzenie się i utrzymanie kosztują bardzo dużo. Trybunał Obrachunkowy liczy 56 historycznych reaktorów operatora Électricité de France, bez nowszego reaktora we Flamanville, i pisze, że utrzymanie kosztuje dziś ponad 6 miliardów euro rocznie. Program Grand Carénage, który wydłuża życie reaktorów i je modernizuje, wycenia na ponad 100 miliardów euro na okres od 2014 do 2035 roku. Francuski organ dozoru jądrowego wymaga przeglądu bezpieczeństwa co dziesięć lat i uważa, że praca po 40 latach jest do pomyślenia tylko przy ambitnym programie poprawy bezpieczeństwa. 1 lipca 2025 roku zajął stanowisko w sprawie 20 reaktorów po 1300 MW, typu, do którego należy Cattenom: środki planowane przez operatora i te, które organ nakazał, otwierają drogę do pracy przez dziesięć lat po każdym czwartym przeglądzie, reaktor po reaktorze.",
      "W Cattenom w 2021 roku wykryto korozję naprężeniową na rurociągach pomocniczych kilku reaktorów, co zaburzyło harmonogram postojów. Trzeciego przeglądu bloku 4 nie udało się zakończyć w terminie, do 19 grudnia 2023 roku, więc organ dozoru wyznaczył nowy termin, 31 października 2024 roku. Raport roczny operatora mówi, że po trzecim przeglądzie wszystkie cztery bloki nadają się do pracy do następnego przeglądu przy zadowalającym poziomie bezpieczeństwa. Ten sam raport liczy w Cattenom w 2024 roku 49 istotnych zdarzeń: 41 dotyczących bezpieczeństwa, 4 ochrony radiologicznej, 3 środowiska i 1 transportu. Spośród zdarzeń dotyczących bezpieczeństwa 2 były poziomu 1 międzynarodowej skali zdarzeń jądrowych, a do tego jedno zdarzenie ogólne poziomu 1, wspólne z innymi reaktorami operatora. Informacja prasowa dodaje 29 inspekcji organu dozoru, 9 z nich niezapowiedzianych, oraz najwyższą indywidualną otrzymaną dawkę 6,773 mSv przy rocznym limicie prawnym 20.",
      "Odpady liczy się w skali kraju, a nie elektrowni. Francuska krajowa agencja odpadów promieniotwórczych naliczyła na koniec 2021 roku około 1 760 000 m³ odpadów promieniotwórczych wszystkich kategorii i wszystkich sektorów. Z tego 4320 m³ odpadów wysokoaktywnych i 39 500 m³ odpadów średnioaktywnych długożyciowych nie ma jeszcze miejsca składowania i pozostaje na terenie wytwórców, a projekt głębokiego składowiska jest w przygotowaniu. Około 75% całej objętości, 1 320 000 m³, było już złożone w obiektach agencji, a około 25%, 441 000 m³, nadal znajdowało się u wytwórców. Spis nie podaje liczby tylko dla Cattenom.",
    ],
    sources: [
      { label: "Międzynarodowa Agencja Energii Atomowej: System Informacji o Reaktorach Energetycznych, statystyki światowe", url: src("nuclear-fission", 0) },
      { label: "Międzynarodowa Agencja Energii Atomowej: System Informacji o Reaktorach Energetycznych, reaktory Francji (dane)", url: src("nuclear-fission", 1) },
      { label: "Électricité de France: elektrownia jądrowa Cattenom, informacja prasowa 2025 (po francusku)", url: src("nuclear-fission", 2) },
      { label: "Électricité de France: elektrownia jądrowa Cattenom, raport roczny 2024 (po francusku)", url: src("nuclear-fission", 3) },
      { label: "Francuski organ dozoru jądrowego: Cattenom, trzeci przegląd okresowy reaktora 4 (po francusku)", url: src("nuclear-fission", 4) },
      { label: "Francuski organ dozoru jądrowego: przeglądy okresowe elektrowni jądrowych (po francusku)", url: src("nuclear-fission", 5) },
      { label: "Operator francuskiej sieci przesyłowej: bilans elektryczny 2024, streszczenie (po francusku)", url: src("nuclear-fission", 6) },
      { label: "Francuski Trybunał Obrachunkowy: utrzymanie floty jądrowej Électricité de France (17 listopada 2025, po francusku)", url: src("nuclear-fission", 7) },
      { label: "Francuska krajowa agencja odpadów promieniotwórczych: krajowy spis materiałów i odpadów promieniotwórczych, najważniejsze informacje 2023", url: src("nuclear-fission", 8) },
      { label: "Światowe Stowarzyszenie Jądrowe: Raport o pracy światowej energetyki jądrowej 2025 (stowarzyszenie branżowe, na danych Systemu Informacji o Reaktorach Energetycznych)", url: src("nuclear-fission", 9) },
    ],
  },
  "heat-pumps": {
    title: "Pompy ciepła: Norwegia i Finlandia",
    hook: "W Norwegii w 2022 roku pompę ciepła miało 41% gospodarstw domowych, a w Finlandii sprzedano ponad 1,6 miliona pomp. Oba kraje są zimne, więc to trudny sprawdzian dla maszyny, która przenosi ciepło zamiast je wytwarzać.",
    imageAlt: "Zbliżenie na kratę wentylatora zewnętrznej jednostki pompy ciepła, z grubą warstwą śniegu na boku przy czerwonej ceglanej ścianie i płatkami śniegu w powietrzu.",
    caption: "Zewnętrzna jednostka pompy ciepła ze śniegiem na obudowie, marzec 2021 roku. Autor zdjęcia nie podaje, gdzie ona stoi.",
    credit: "Zdjęcie: PeterEastern, za pośrednictwem Wikimedia Commons, licencja Creative Commons Uznanie autorstwa na tych samych warunkach 4.0 (https://creativecommons.org/licenses/by-sa/4.0/), przycięte z prawej strony. Strona pliku: https://commons.wikimedia.org/wiki/File:Ecodan_outdoor_unit_in_the_snow.jpg",
    what: [
      "Pompa ciepła zużywa prąd, by przenosić ciepło z powietrza zewnętrznego, gruntu lub wody do budynku. Ponieważ większość ciepła jest przenoszona, a nie wytwarzana, może dać więcej ciepła, niż zużywa prądu. Międzynarodowa Agencja Energetyczna (MAE) podaje, że prawie 85% pomp ciepła sprzedanych na świecie do budynków to urządzenia powietrzne oraz że w 2024 roku pompy ciepła dostarczyły około 5% światowego zapotrzebowania na ciepło i około 12% zapotrzebowania na ogrzewanie pomieszczeń. W Norwegii w 2015 roku, według Norweskiego Zarządu Zasobów Wodnych i Energii, pompy ciepła wytworzyły około 15 TWh ciepła z 6,5 TWh prądu, a pozostałe 8,5 TWh pobrały z otoczenia. To około 2,3 jednostki ciepła na jednostkę prądu, według naszego własnego dzielenia.",
    ],
    why: [
      "W badaniu norweskiego urzędu statystycznego za 2022 rok pompę ciepła miało 41% gospodarstw domowych, wobec 27% w 2012 roku. Wśród domów wolnostojących udział wyniósł 65%, wśród domów szeregowych i dwurodzinnych 33%, a wśród mieszkań w blokach 13%. Około 35% wszystkich gospodarstw miało pompę powietrze-powietrze, a 7% inny typ, który pobiera ciepło z gruntu, wody lub skały. Ogrzewanie olejem opałowym jest zakazane od 2020 roku. Raport Norweskiego Zarządu Zasobów Wodnych i Energii z 2016 roku, na danych za 2015 rok, naliczył około 750 000 pomp ciepła w Norwegii, w większości urządzeń powietrze-powietrze o mocy poniżej 10 kW w domach.",
      "W Finlandii Fińskie Stowarzyszenie Pomp Ciepła podaje, że w 2024 roku sprzedano ponad 100 000 pomp: 85 000 powietrze-powietrze, 7000 powietrze-woda, 7000 gruntowych i 1900 na powietrzu wywiewanym. W minionych dekadach sprzedano tam ponad 1,6 miliona, a jedna trzecia dzisiejszej sprzedaży pomp powietrze-powietrze to wymiana starszych urządzeń. O Szwecji MAE w raporcie z 2022 roku pisze, że w Szwecji i Finlandii pompy ciepła były w ponad 40% budynków, a w Norwegii w 60%, oraz że co czwarty szwedzki dom ma gruntową pompę ciepła.",
    ],
    read: [
      "Różne sposoby liczenia dają różne odpowiedzi. Norweski urząd statystyczny liczy gospodarstwa domowe i znajduje 41% w 2022 roku. MAE liczy budynki i podaje dla Norwegii 60% w raporcie z 2022 roku. Te dwie liczby pochodzą z różnych lat i źródeł, więc nie przeczą sobie i nie należy ich zestawiać. Udział zależy też od rodzaju domu: 65% domów wolnostojących, ale 13% mieszkań w blokach.",
      "Oszczędność zawsze mierzy się względem czegoś. Badacze norweskiego instytutu badawczego zbadali 675 domów wolnostojących w całej Norwegii. W większości miejsc domy z pompami powietrze-powietrze zużywały zimą na metr kwadratowy od 4% do 21% mniej prądu niż domy z grzejnikami elektrycznymi, a ich szczytowe obciążenie było niższe o wartość od 10% do 12%. Porównanie dotyczy grzejników elektrycznych, a nie oleju czy gazu. Norweski urząd statystyczny podaje, że zużycie energii w gospodarstwie domowym spadło między 2012 a 2022 rokiem o około 13%, z około 20 200 do 17 500 kWh, i że prawdopodobnie ma to związek z większą liczbą pomp ciepła i innymi oszczędnościami. Dodaje, że pomogła też cieplejsza pogoda, więc spadku nie można przypisać samym pompom ciepła. Norweski Zarząd Zasobów Wodnych i Energii zauważa, że sprzedaż pomp powietrze-powietrze spadła po 2010 roku, prawdopodobnie przez spadające ceny prądu i łagodne temperatury.",
    ],
    limits: [
      "Zimno i zimowe szczyty. MAE pisze, że w zimnym klimacie odszranianie zewnętrznych części powietrznej pompy ciepła może zużywać dodatkową energię, a w bardzo zimnym klimacie następna generacja pomp musi być sprawna w szerszym zakresie temperatur. Badanie norweskiego instytutu mówi, że przydałyby się dalsze badania na większej bazie danych i w zimniejszych okresach. Zauważa też, że szczyty zapotrzebowania budynków w zimnych okresach mogą się pokrywać i obciążać sieć. Strona Norweskiego Zarządu Zasobów Wodnych i Energii z 2018 roku podaje jako rekordową wówczas godzinę zużycia prądu w Norwegii godzinę między 8 a 9 rano 21 stycznia 2016 roku, 24,49 GWh. MAE stwierdziła, że w 2024 roku pompy ciepła stanowiły od 2% do 16% rocznego szczytowego zapotrzebowania na prąd na dużych rynkach, zależnie od klimatu i poziomu rozpowszechnienia.",
      "Koszt, sprzedaż i czynniki chłodnicze. MAE pisze, że wysoki koszt początkowy oraz prąd obciążony wyższymi podatkami i opłatami niż paliwa kopalne hamują rozpowszechnienie, a światowa sprzedaż pomp ciepła do budynków osiągnęła szczyt w 2022 roku i zwolniła w 2023 i 2024 roku. Fińskie stowarzyszenie podaje, że sprzedaż w Finlandii spadła w 2024 roku o 13,7%, i tłumaczy to osłabieniem budownictwa, stopami procentowymi i ponurym klimatem inwestycyjnym. Czynniki chłodnicze to fluorowane gazy, które ogrzewają klimat, jeśli wyciekną. MAE pisze, że wycieki mogą zmniejszyć korzyść klimatyczną, ale przy dzisiejszych czynnikach pompy ciepła i tak ograniczają emisje gazów cieplarnianych o co najmniej 20% w porównaniu z kotłem gazowym, nawet gdy pracują na prądzie o wysokiej emisyjności.",
    ],
    sources: [
      { label: "Norweski urząd statystyczny: zużywamy mniej energii, zużycie energii w gospodarstwach domowych 2022 (po norwesku)", url: src("heat-pumps", 0) },
      { label: "Norweski Zarząd Zasobów Wodnych i Energii: pompy ciepła w systemie energetycznym, raport 2016 (po norwesku)", url: src("heat-pumps", 1) },
      { label: "Norweski Zarząd Zasobów Wodnych i Energii: energia i moc (2018)", url: src("heat-pumps", 2) },
      { label: "SINTEF: wpływ technologii ogrzewania pomieszczeń na zapotrzebowanie na prąd w norweskich domach wolnostojących (2025)", url: src("heat-pumps", 3) },
      { label: "Fińskie Stowarzyszenie Pomp Ciepła: sprzedaż pomp ciepła spadła o 14% w 2024 roku (22 stycznia 2025, po fińsku)", url: src("heat-pumps", 4) },
      { label: "Międzynarodowa Agencja Energetyczna: przyszłość pomp ciepła (2022)", url: src("heat-pumps", 5) },
      { label: "Międzynarodowa Agencja Energetyczna: przegląd rynku pomp ciepła 2026, główne ustalenia", url: src("heat-pumps", 6) },
    ],
  },
  "solar-microgrids": {
    title: "Mikrosieci słoneczne: minisieci Nigerii",
    hook: "Nigeria płaciła prywatnym wykonawcom dotację za każde przyłączenie do małych sieci słonecznych tam, gdzie nie dociera sieć główna. Do grudnia 2024 roku dało to 180 minisieci i 118 123 opłacone przyłączenia, znacznie mniej niż 850 minisieci planowanych kiedyś.",
    imageAlt: "Widok z góry na słoneczną minisieć w stanie Bayelsa w Nigerii: rzędy paneli słonecznych na oczyszczonej działce obok małego budynku z niebieskim dachem, wokół palmy i las, w oddali rzeka i wieś.",
    caption: "Słoneczna minisieć w stanie Bayelsa w Nigerii, widok z góry, styczeń 2020 roku. Autor zdjęcia nie podaje nazwy miejsca, więc ta strona nie wiąże zdjęcia z żadnymi liczbami.",
    credit: "Zdjęcie: Rupumped, za pośrednictwem Wikimedia Commons, licencja Creative Commons Uznanie autorstwa na tych samych warunkach 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Strona pliku: https://commons.wikimedia.org/wiki/File:Mini-Grid_Bayelsa.jpg",
    what: [
      "Mikrosieć słoneczna, w Nigerii zwana minisiecią, to mały lokalny system energetyczny: panele słoneczne, akumulatory i lokalna sieć, które obsługują jedną społeczność. Przepisy o minisieciach z 2023 roku Nigeryjskiej Komisji Regulacji Energetyki stosują ten termin do systemów wyspowych i przyłączonych o mocy do 1 MW na lokalizację, z osobnymi kategoriami pozwoleń dla systemów wyspowych do 100 kW oraz od 100 kW do 1 MW. Jednym z przykładów jest minisieć we wspólnocie Rokota w stanie Niger, którą w studium z 2020 roku opisuje Program Wspierania Zarządzania Sektorem Energii Banku Światowego. Ma 64 kW paneli słonecznych i 360 kWh akumulatorów, uruchomiono ją w grudniu 2019 roku i obejmuje 3000 osób.",
    ],
    why: [
      "Potrzeba jest duża. Według Międzynarodowej Agencji Energetycznej (MAE) w 2023 roku bez prądu żyło 750 milionów ludzi, a 80% z nich mieszka w Afryce Subsaharyjskiej, około 600 milionów osób. Program Wspierania Zarządzania Sektorem Energii oszacował w 2019 roku, że około pół miliarda ludzi można opłacalnie zasilić z minisieci, i zauważa, że prawie wszystkie systemy elektroenergetyczne w krajach o wysokich dochodach zaczynały od wyspowych minisieci, które później się połączyły.",
      "Projekt Elektryfikacji Nigerii, prowadzony przez Agencję Elektryfikacji Obszarów Wiejskich przy wsparciu Banku Światowego, płacił wykonawcom dotację za wynik za każde nowe przyłączenie do minisieci. Do 15 grudnia 2024 roku Bank Światowy naliczył 180 uruchomionych minisieci i 118 123 zweryfikowane i opłacone przyłączenia, w tym 111 290 gospodarstw domowych i 6833 mikro-, małe i średnie przedsiębiorstwa. Objęły one około 556 450 osób i dodały 19,2 MW mocy słonecznej, a wykonawcom wypłacono 75,0 miliona dolarów amerykańskich finansowania za wynik. W raporcie końcowym z czerwca 2025 roku Bank Światowy dodaje, że minisieci zasiliły też 2405 instytucji publicznych.",
    ],
    read: [
      "Cena i dotacja. Według raportu końcowego Banku Światowego klienci płacili około 150 nair za kWh z minisieci, ponad dwa razy więcej niż średnia taryfa sieciowa 70 nair, a mimo to ściągano ponad 95% rachunków. Dotacja na przyłączenie w trakcie projektu rosła z 350 do 600 i potem spadła do 450 dolarów amerykańskich, a średnią dotację kapitałową Bank Światowy szacuje na około 475 dolarów amerykańskich na przyłączenie do minisieci, przy czym na minisieci wypłacono 82,8 miliona dolarów. Program Wspierania Zarządzania Sektorem Energii zauważył w 2020 roku, że taryfy pokrywające pełny koszt są wyższe niż subsydiowane ceny detaliczne.",
      "Liczby różnią się zależnie od źródła. Bank Światowy liczy 180 minisieci w grudniu 2024 roku, a strona projektu Agencji Elektryfikacji Obszarów Wiejskich pokazuje 176. Ta strona używa liczby Banku Światowego. Cały program, domowe systemy słoneczne i minisieci razem, objął do kwietnia 2025 roku 1 228 798 gospodarstw domowych, więc liczby dotyczące minisieci są tylko jego częścią.",
    ],
    limits: [
      "Plan a wynik. Przy ocenie projektu celem było około 850 prywatnych minisieci, około 300 000 gospodarstw i 30 000 przedsiębiorstw. Do grudnia 2024 roku było 180 minisieci, 111 290 gospodarstw i 6833 przedsiębiorstwa. Wartości docelowe na zamknięcie projektu w tabeli wyników Banku Światowego były niższe niż pierwotny cel: 60 000 gospodarstw, 2300 przedsiębiorstw, 300 000 osób i 15,5 MW, i wszystkie zostały przekroczone. Raport końcowy wymienia przyczyny opóźnień: spadek wartości nairy, odległość, problemy z bezpieczeństwem i powodzie podniosły koszty i spowolniły prace. Wykonawcy sami wybierali lokalizacje i szli w miejsca dostępne i opłacalne, a do odległych obszarów i stref konfliktu docierali w ograniczonym stopniu. Większość przyłączeń trafiła do gospodarstw domowych, a zastosowaniom produkcyjnym, na przykład firmom, poświęcano mało uwagi, i raport pisze, że minisieciom bez dużych odbiorców kotwiczących trudno zarobić tyle, by przetrwać.",
      "Co czeka systemy dalej. Raport końcowy mówi, że akumulatory litowo-jonowe osiągną cykl wymiany od 2027 roku, co dodaje kosztów, oraz że wahania kursów walut nadal zagrażają przystępności cen i finansom minisieci. Przepisy z 2023 roku ustalają też zasady na dzień, gdy dotrze sieć główna: właściciel minisieci może przekazać majątek spółce dystrybucyjnej i otrzymuje odszkodowanie przed przekazaniem. Dodały opcję taryfy dla skupisk osadniczych, którą raport końcowy wiąże z danymi, że klienci są gotowi płacić 150 nair za kWh za niezawodne zasilanie.",
    ],
    sources: [
      { label: "Międzynarodowa Agencja Energetyczna: cel zrównoważonego rozwoju 7, dane i prognozy, dostęp do prądu", url: src("solar-microgrids", 0) },
      { label: "Bank Światowy, Program Wspierania Zarządzania Sektorem Energii: minisieci dla pół miliarda ludzi, streszczenie (25 czerwca 2019)", url: src("solar-microgrids", 1) },
      { label: "Bank Światowy, Program Wspierania Zarządzania Sektorem Energii: raport o stanie światowego rynku minisieci 2020, przypadek Nigerii", url: src("solar-microgrids", 2) },
      { label: "Bank Światowy: Projekt Elektryfikacji Nigerii, raport końcowy o realizacji i wynikach (30 czerwca 2025)", url: src("solar-microgrids", 3) },
      { label: "Bank Światowy: Projekt Elektryfikacji Nigerii, raport o stanie realizacji i wynikach (grudzień 2024)", url: src("solar-microgrids", 4) },
      { label: "Agencja Elektryfikacji Obszarów Wiejskich Nigerii: Program Elektryfikacji Nigerii", url: src("solar-microgrids", 5) },
      { label: "Nigeryjska Komisja Regulacji Energetyki: przepisy o minisieciach 2023", url: src("solar-microgrids", 6) },
    ],
  },
  "farm-biogas-power": {
    title: "Biogaz z farmy na prąd: biogazownie na fermach w USA i biogaz Europy",
    hook: "Obornik gnijąc wydziela metan, a fermentor zbiera ten gaz i spala go na prąd i ciepło. W czerwcu 2024 roku w Stanach Zjednoczonych działało 400 takich systemów na fermach zwierzęcych, ale od 2017 roku prawie cały wzrost dotyczy gazu dla pojazdów i gazociągów, a nie prądu.",
    imageAlt: "Dwie duże jasne kopuły biogazowni stoją za trawiastym polem i polną drogą pod pochmurnym niebem, po prawej żywopłot i drzewa.",
    caption: "Biogazownia na farmie Great Thorns Farm koło Swaffham w hrabstwie Norfolk w Anglii, październik 2017 roku. Ta strona nie ma liczb dla tej biogazowni, jej liczby pochodzą ze Stanów Zjednoczonych i Europy.",
    credit: "Zdjęcie: Colin Park, geograph.org.uk, za pośrednictwem Wikimedia Commons, licencja Creative Commons Uznanie autorstwa na tych samych warunkach 2.0 (https://creativecommons.org/licenses/by-sa/2.0/). Strona pliku: https://commons.wikimedia.org/wiki/File:Biogas_plant_at_Great_Thorns_Farm_near_Swaffham_-_geograph.org.uk_-_5621243.jpg",
    what: [
      "Obornik trzymany bez powietrza, w przykrytej lagunie lub zamkniętym zbiorniku, fermentuje na biogaz, gaz bogaty w metan. Program amerykańskiej Agencji Ochrony Środowiska dotyczący fermentorów na fermach podaje, że gaz można spalać na prąd, używać jako paliwa do kotłów i pieców, oczyszczać do jakości gazu sieciowego albo sprężać jako paliwo do pojazdów. W projektach kogeneracji ciepło odpadowe ogrzewa fermentor lub pobliskie budynki. Z 400 systemów w USA, policzonych w czerwcu 2024 roku, 174 to przykryte laguny, 107 z przepływem tłokowym, 105 z pełnym mieszaniem i 14 innych konstrukcji.",
    ],
    why: [
      "Program naliczył w czerwcu 2024 roku 400 działających fermentorów obornika w Stanach Zjednoczonych: 343 na fermach mlecznych, 50 na fermach trzody, 8 na fermach drobiu i 9 na fermach bydła mięsnego, przy czym niektóre przyjmują obornik od zwierząt kilku rodzajów. W 2000 roku było ich 25. W 2023 roku zmniejszyły emisje gazów cieplarnianych o 14,8 miliona ton w przeliczeniu na dwutlenek węgla, z czego 13,8 dzięki metanowi, który nie został uwolniony, a resztę dzięki emisjom unikniętym gdzie indziej, i wytworzyły energię równą 3,29 miliona MWh. Dla skali: Departament Energii Stanów Zjednoczonych szacuje emisje metanu z gospodarki oborniką w USA w 2022 roku na 2,31 miliona ton.",
      "Baza danych programu wymienia fermy po kolei. Fermentor fermy mlecznej w Candor w stanie Nowy Jork, z przepływem tłokowym, działa od 1998 roku, na fermie jest 520 zwierząt mlecznych, a fermentor podaje 613 000 kWh prądu rocznie przy kogeneracji. Fermentor w Bakersfield w Kalifornii, przykryta laguna uruchomiona w 2013 roku, obsługuje 15 500 zwierząt mlecznych i podaje 16 206 000 kWh prądu rocznie. W Europie Europejskie Stowarzyszenie Biogazu, organizacja branżowa, podaje 22 miliardy metrów sześciennych biogazu i biometanu wyprodukowanych w 2023 roku, co równa się 7% gazu ziemnego zużytego w Unii Europejskiej. Dotyczy to wszystkich surowców, nie tylko ferm. Na biometan przypadło 4,9 miliarda metrów sześciennych, a 15% biometanu zużytego w 2023 roku poszło na produkcję prądu.",
    ],
    read: [
      "Liczby na jedno zwierzę są przybliżone. 613 000 kWh na 520 zwierząt to około 1180 na zwierzę, a 16 206 000 na 15 500 to około 1050. Inny wpis z Bakersfield wymienia 1700 zwierząt mlecznych i 4 204 800 kWh, około 2470 na zwierzę. Agencja Ochrony Środowiska pisze, że dane pochodzą ze źródeł dobrowolnych, że nie może gwarantować ich dokładności i że baza nie jest wyczerpująca, więc wierszy nie należy porównywać wprost.",
      "Uniknięte emisje to model, a energia nie jest tym samym co prąd. 14,8 miliona ton to oszacowanie względem tego, co inaczej stałoby się z obornikiem. Departament Energii wyjaśnia, że takie liczby zależą od scenariusza kontrfaktycznego, ważonej średniej tego, jak inaczej gospodarowano by obornikiem, i że jego metoda pomija emisje, gdy pofermentat jest potem wylewany na pola. 3,29 miliona MWh to wszystkie zastosowania gazu: projekty z prądem wytworzyły w 2023 roku 952,2 miliona kWh, około 29%, według naszego własnego dzielenia, a projekty sprzedające gaz dały pozostałe 2335,5 miliona kWh w ekwiwalencie.",
    ],
    limits: [
      "Wzrost nie dotyczy prądu. Tabele programu pokazują prąd z fermentorów na mniej więcej tym samym poziomie od 2013 roku: 945,7 miliona kWh wtedy i 952,2 miliona w 2023 roku. Projektów z kogeneracją lub prądem było 200 w 2013 roku i 191 w 2024 roku, a projektów sprzedających gaz sprężony lub sieciowy przybyło: z 6 do 191. Program pisze, że kolejne 73 systemy były w budowie lub przebudowie, by przerabiać biogaz na odnawialny gaz ziemny, i że 13 projektów, około 3,2%, stale spala biogaz w pochodni. Szacuje, że systemy biogazowe są technicznie wykonalne na ponad 8000 dużych gospodarstw mlecznych i trzody, przy 400 działających, i mówi, że opłacalność systemów dla drobiu i bydła mięsnego jest zróżnicowana. W Unii Europejskiej widać ten sam podział: Międzynarodowa Agencja Energetyczna pisze, że biogaz UE, używany głównie na prąd i kogenerację, wzrósł w 2024 roku o 1%, a biometan o 14%, oraz że Niemcy mają 53% produkcji biogazu UE.",
      "Wycieki i upusty. Badacze Uniwersytetu Cornella raz na kwartał przez co najmniej rok badali dwanaście systemów zbierania biogazu na fermach mlecznych w stanie Nowy Jork za pomocą kamery podczerwieni do gazu. Na ośmiu miejscach zakończonych do marca 2025 roku fermentory częściej upuszczały biogaz, niż go traciły przez wycieki, a przykryte magazyny obornika z pochodnią częściej traciły gaz przez wycieki, niż go upuszczały. Badacze piszą, że pochodniom trudno pracować przy zmiennym przepływie i jakości gazu, więc gaz przez długie okresy roku nie jest spalany, i że potrzeba więcej danych. Tekst to materiały konferencyjne, a nie recenzowana publikacja.",
    ],
    sources: [
      { label: "Amerykańska Agencja Ochrony Środowiska, program AgSTAR: dane i trendy", url: src("farm-biogas-power", 0) },
      { label: "Amerykańska Agencja Ochrony Środowiska, program AgSTAR: baza danych fermentorów beztlenowych na fermach zwierzęcych", url: src("farm-biogas-power", 1) },
      { label: "Departament Energii Stanów Zjednoczonych: ogólny kontrfaktyczny wskaźnik emisji gazów cieplarnianych do oceny cyklu życia biogazu i odnawialnego gazu ziemnego z obornika (styczeń 2025)", url: src("farm-biogas-power", 2) },
      { label: "Społeczność Edukacji Środowiskowej w Hodowli Zwierząt i Drobiu, konferencja „Od odpadów do wartości” 2025: obrazowanie, wykrywanie i ilościowe określanie wycieków metanu z systemów zbierania biogazu na fermach mlecznych", url: src("farm-biogas-power", 3) },
      { label: "Europejskie Stowarzyszenie Biogazu: w 2023 roku w Europie wyprodukowano 22 miliardy metrów sześciennych biogazów (4 grudnia 2024)", url: src("farm-biogas-power", 4) },
      { label: "Europejskie Stowarzyszenie Biogazu: raport statystyczny 2024 (wersja przedpremierowa)", url: src("farm-biogas-power", 5) },
      { label: "Międzynarodowa Agencja Energetyczna: „Odnawialne źródła energii 2025”, biogazy", url: src("farm-biogas-power", 6) },
    ],
  },
};
