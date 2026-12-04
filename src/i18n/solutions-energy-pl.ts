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
};
