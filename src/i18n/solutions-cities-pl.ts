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
    problemTitle: 'Autobusy stoją w tych samych korkach co samochody',
    fixTitle: 'Szybki transport autobusowy',
    problem: 'Autobusy stoją w tych samych korkach co samochody',
    fix: 'Szybki transport autobusowy daje autobusom własne pasy, wejście na poziomie peronu i częste kursy. Zwykła linia działa wtedy prawie jak metro, a kosztuje znacznie mniej niż kolej. Międzynarodowy standard oceny przyznaje każdemu korytarzowi poziom podstawowy, brązowy, srebrny lub złoty.',
    imageAlt:
      'Stacja Posta na linii szybkiego transportu autobusowego w Dar es Salaam, perony przy pasach zostawionych autobusom',
    sourceLabel: 'Instytut Polityki Transportowej i Rozwoju',
  },
  'walking-and-cycling-networks': {
    problemTitle: 'Miasta, w których pieszym i rowerzystom zostaje tylko miejsce po samochodach',
    fixTitle: 'Sieci piesze i rowerowe',
    problem: 'Miasta, w których pieszym i rowerzystom zostaje tylko miejsce po samochodach',
    fix: 'Ciągłe, bezpieczne trasy dla pieszych i rowerzystów, połączone na każdym skrzyżowaniu, dzięki którym krótkie podróże nie wymagają samochodu. Zalecenia Międzynarodowego Forum Transportu stawiają na pierwszym miejscu jakość i bezpieczeństwo chodzenia i jazdy na rowerze, przed samą liczbą podróży.',
    imageAlt:
      'Rowerzyści przejeżdżają przez skrzyżowanie przy Holmens Kanal w Kopenhadze po niebieskim przejeździe',
    sourceLabel: 'Organizacja Współpracy Gospodarczej i Rozwoju oraz Międzynarodowe Forum Transportu',
  },
  'congestion-charging': {
    problemTitle: 'Darmowy wjazd w zakorkowane ulice spowalnia każdą podróż',
    fixTitle: 'Opłaty kongestyjne',
    problem: 'Darmowy wjazd w zakorkowane ulice spowalnia każdą podróż',
    fix: 'Kierowcy płacą za korzystanie z najbardziej zatłoczonych ulic w godzinach największego ruchu. Kolejki się skracają, a pieniądze trafiają do transportu publicznego. Londyn, Sztokholm i Singapur stosują takie opłaty od lat. Przegląd Banku Światowego traktuje je jako sposób zarządzania tym, jak ludzie podróżują, a zarazem jako źródło dochodów.',
    imageAlt:
      'Wykres słupkowy procentowej zmiany sześciu zanieczyszczeń w Sztokholmie w czasie testu opłaty, trzy obszary, tabela 4.7 Banku Światowego',
    sourceLabel: 'Bank Światowy',
  },
  'low-emission-zones': {
    problemTitle: 'Najbardziej zanieczyszczające pojazdy swobodnie wjeżdżają w najgęstsze ulice',
    fixTitle: 'Strefy niskiej emisji',
    problem: 'Najbardziej zanieczyszczające pojazdy swobodnie wjeżdżają w najgęstsze ulice',
    fix: 'Wyznaczone na mapie strefy miejskie, do których najbardziej zanieczyszczające pojazdy nie mogą wjechać albo muszą za wjazd zapłacić. Dzięki temu spada poziom dwutlenku azotu i drobnych pyłów tam, gdzie ludzie mieszkają i chodzą. W miastach europejskich działa już ponad 320 takich stref, a miasta w innych częściach świata wprowadzają te same zasady, by zachęcić do czystszych pojazdów, transportu publicznego, chodzenia i jazdy na rowerze.',
    imageAlt:
      'Mapa stacji pomiarowych w Europie: średni roczny dwutlenek azotu w 2022 i w 2023 roku',
    sourceLabel: 'Międzynarodowa Rada ds. Czystego Transportu',
  },
  'electric-buses': {
    problemTitle: 'Autobusy z silnikiem diesla cały dzień krążą po najbardziej zatłoczonych trasach',
    fixTitle: 'Autobusy elektryczne',
    problem: 'Autobusy z silnikiem diesla cały dzień krążą po najbardziej zatłoczonych trasach',
    fix: 'Autobusy bateryjne na liniach miejskich usuwają spaliny z przystanków i ruchliwych ulic, a miasta kupują je już na dużą skalę. Międzynarodowa Agencja Energetyczna naliczyła prawie 70 tys. autobusów elektrycznych sprzedanych na świecie w 2025 r., o 12% więcej niż rok wcześniej, a Program Narodów Zjednoczonych ds. Środowiska pomaga krajom i miastom planować czystsze floty autobusowe.',
    imageAlt:
      'Skumulowane słupki sprzedaży autobusów elektrycznych według regionów, w tysiącach pojazdów, za każdy rok od 2020 do 2025',
    sourceLabel: 'Międzynarodowa Agencja Energetyczna, „Globalne perspektywy pojazdów elektrycznych 2026”',
  },
  'district-heating': {
    problemTitle: 'Budynki ogrzewane kotłem po kotle',
    fixTitle: 'Ciepło sieciowe',
    problem:
      'Osobne kotły spalają paliwo w każdym budynku, a elektrownie, spalarnie i przemysł wciąż oddają ciepło, którym można ogrzać sąsiednie ulice.',
    fix: 'Izolowane rury niosą gorącą wodę z centralnej ciepłowni do wielu budynków. Międzynarodowa Agencja Energetyczna podaje, że ciepło sieciowe obsługuje ponad 600 milionów ludzi, a światowe sieci mają ponad milion kilometrów długości.',
    imageAlt:
      'Spalarnia Amager Bakke w Kopenhadze ze stokiem narciarskim na dachu i parą z komina',
    sourceLabel: 'IEA, Renewables in District Energy',
  },
  'district-cooling': {
    problemTitle: 'Każda wieża z własną chłodziarką',
    fixTitle: 'Chłód sieciowy',
    problem:
      'W gorących, gęstych dzielnicach każdy budynek często utrzymuje własną instalację chłodniczą, która zajmuje dach i zwiększa szczytowe zapotrzebowanie na prąd.',
    fix: 'Centralna instalacja przygotowuje schłodzoną wodę i przesyła ją rurami do wielu budynków. SP Group nazywa Marina Bay w Singapurze największą na świecie podziemną siecią chłodu sieciowego: obsługuje 28 budynków i od 2006 roku nie miała przerw w dostawie.',
    imageAlt:
      'Zakład chłodu sieciowego KLCC w Kuala Lumpur nocą, z białym budynkiem na tle wież Petronas',
    sourceLabel: 'SP Group, District Cooling and Heating',
  },
  'sponge-cities': {
    problemTitle: 'Uszczelnione ulice, które zamieniają deszcz w powódź',
    fixTitle: 'Miasta gąbki',
    problem:
      'Gdy dachy, drogi i parkingi są uszczelnione, deszcz pędzi do rur, zalewa ulice i niesie brud do rzek.',
    fix: 'Miasto gąbka wchłania deszcz tam, gdzie spadł: przepuszczalne nawierzchnie, biokoryta, ogrody deszczowe, mokradła i parki, a potem powoli oddaje wodę. Bank Światowy opisuje chiński program miast gąbek jako połączenie tych środków ze zwykłymi kanałami i stawia cel, by do 2030 roku tak działało 80 procent terenów miejskich.',
    imageAlt:
      'Obsadzone uliczne biokoryto i poszerzenie krawężnika z wycięciami, które zbierają spływ przy zaparkowanych samochodach',
    sourceLabel: 'World Bank, The Gray, Green, Blue Continuum',
  },
  'street-cooling': {
    problemTitle: 'Gorące ulice z małą ilością cienia i ciemnymi powierzchniami',
    fixTitle: 'Chłodzenie ulic',
    problem:
      'Ciemne dachy, asfalt i brak drzew magazynują ciepło dnia i utrzymują powietrze w mieście cieplejsze niż na wsi, zwłaszcza nocą.',
    fix: 'Chłodzenie ulic łączy koronę drzew, konstrukcje cienia, odbijające dachy i nawierzchnie oraz korytarze chłodu z parków i wody. Światowa Organizacja Zdrowia podaje, że miasta śródlądowe mogą być od 3 do 5 °C gorętsze niż otaczające tereny wiejskie z powodu dużych połaci betonu i braku zieleni.',
    imageAlt:
      'Ulica mieszkaniowa całkowicie zacieniona przez gęstą, splatającą się koronę dojrzałych drzew',
    sourceLabel: 'World Health Organization, Urban health',
  },
};

export const detail: Record<CitiesEncyclopediaSlug, CitiesDetailCopy> = {
  'bus-rapid-transit': {
    title: 'Szybki transport autobusowy',
    hook: grid['bus-rapid-transit'].fix,
    imageAlt: grid['bus-rapid-transit'].imageAlt,
    caption:
      'Stacja Posta na linii szybkiego transportu autobusowego w Dar es Salaam w Tanzanii. Z jej buspasów korzystają tylko szybkie autobusy i pojazdy służb ratunkowych.',
    credit: 'Zdjęcie: Grahamcole, Wikimedia Commons',
    what: [
      'Szybki transport autobusowy to system autobusowy o dużej przepustowości, zaprojektowany tak, by jeździć szybko i punktualnie. Standard oceny opracowany przez Instytut Polityki Transportowej i Rozwoju wymienia pięć podstaw: pas tylko dla autobusów, buspas prowadzony w miarę możliwości środkiem jezdni, opłatę za przejazd przed wejściem do pojazdu, pierwszeństwo autobusów na skrzyżowaniach oraz perony na poziomie podłogi autobusu. Aby korytarz w ogóle uznać za szybki transport autobusowy, musi mieć co najmniej 3 kilometry wydzielonych pasów.',
    ],
    why: [
      'Szybki transport autobusowy daje miastu masowy szybki transport szybciej i taniej niż kolej. Kurytyba w Brazylii uruchomiła swój system w 1974 r., a TransMilenio w Bogocie w 2000 r. Według wydania standardu z 2024 r. w ciągu dziesięciu lat od jego pierwszej publikacji w 2012 r. otwarto ponad 153 korytarze w 91 miastach w 24 krajach.',
    ],
    read: [
      'Standard ocenia korytarz w skali do 100 punktów. Poziom złoty oznacza co najmniej 85 punktów, srebrny od 70 do 84,9, a brązowy od 55 do 69,9. Poziom „podstawowy” spełnia tylko wymagania minimalne. Ocenę końcową przyznaje się sześć miesięcy po otwarciu, po odjęciu punktów za problemy w codziennej eksploatacji, takie jak przepełnienie, długie czekanie na światłach i autobusy jadące jeden za drugim w grupach.',
    ],
    limits: [
      'Pasy tylko wymalowane na jezdni, bez porządnych przystanków, egzekwowania przepisów i częstych kursów, dają niewiele. Autobus nazwany szybkim transportem autobusowym bez tych podstaw nadal stoi w korku.',
    ],
    sources: [
      {
        label: 'Instytut Polityki Transportowej i Rozwoju: standard oceny szybkiego transportu autobusowego',
        url: 'https://itdp.org/publication/the-brt-standard/',
      },
      {
        label:
          'Instytut Polityki Transportowej i Rozwoju: standard oceny szybkiego transportu autobusowego, wydanie z 2024 r.',
        url: brtPdf,
      },
    ],
  },
  'walking-and-cycling-networks': {
    title: 'Sieci piesze i rowerowe',
    hook: grid['walking-and-cycling-networks'].fix,
    imageAlt: grid['walking-and-cycling-networks'].imageAlt,
    caption:
      'Rowerzyści przejeżdżają przez skrzyżowanie przy Holmens Kanal w Kopenhadze po niebieskim przejeździe, który prowadzi drogę rowerową przez skrzyżowanie.',
    credit: 'Zdjęcie: Tony Webster, Wikimedia Commons',
    what: [
      'Sieć piesza i rowerowa to połączone chodniki, przejścia i trasy rowerowe, którymi ludzie mogą bezpiecznie i o własnych siłach dotrzeć do codziennych celów. Raport z okrągłego stołu opublikowany w grudniu 2023 r. przez Międzynarodowe Forum Transportu, międzyrządową organizację transportową działającą przy Organizacji Współpracy Gospodarczej i Rozwoju, wzywa miasta do poprawy jakości takich podróży: niższych prędkości ruchu, bezpiecznych przejść i dobrych połączeń z autobusami, tramwajami i pociągami.',
    ],
    why: [
      'Chodzenie i jazda na rowerze wspierają cztery cele wymienione w raporcie: sprawne przemieszczanie się, czystsze środowisko, większą radość z codziennego życia i sprawiedliwszy podział korzyści. W wielu miastach ludzie poruszają się o własnych siłach przede wszystkim pieszo, zwłaszcza na globalnym Południu i w krajach, w których jest mało samochodów. Raport ostrzega też, że dziesięciolecia planowania wokół samochodu zepchnęły pieszych i rowerzystów na skraj ulicy.',
    ],
    read: [
      'Raport ocenia postęp według jakości, którą stawia wyżej niż ilość. Pyta, czy ci, którzy już chodzą i jeżdżą na rowerze, mogą to robić godnie, bezpiecznie i wygodnie oraz czy czują się chronieni przed niebezpiecznym ruchem i nękaniem. Piesi i rowerzyści mają różne potrzeby, dlatego dobra sieć planuje dla każdej z tych grup osobno.',
    ],
    limits: [
      'Sama infrastruktura to za mało, jeśli ulice są niebezpieczne albo odcięte od częstego transportu publicznego. Sieci potrzebują ciągłości, niższych prędkości ruchu i prawdziwych przejść.',
    ],
    sources: [
      {
        label:
          'Organizacja Współpracy Gospodarczej i Rozwoju oraz Międzynarodowe Forum Transportu: „Poprawa jakości ruchu pieszego i rowerowego w miastach”, seria raportów okrągłego stołu, nr 193',
        url: 'https://www.oecd.org/en/publications/improving-the-quality-of-walking-and-cycling-in-cities_cdeb3fe8-en.html',
      },
      {
        label:
          'Organizacja Współpracy Gospodarczej i Rozwoju oraz Międzynarodowe Forum Transportu: „Poprawa jakości ruchu pieszego i rowerowego w miastach”, podsumowanie i wnioski',
        url: walkPdf,
      },
    ],
  },
  'congestion-charging': {
    title: 'Opłaty kongestyjne',
    hook: grid['congestion-charging'].fix,
    imageAlt: grid['congestion-charging'].imageAlt,
    caption:
      'Procentowa zmiana emisji w Sztokholmie w czasie testu opłaty, według tabeli 4.7. Liczby poniżej zera oznaczają spadek. W każdej grupie słupki idą od ciemnego do jasnego: centrum miasta, gmina Sztokholm i obszar 35 kilometrów kwadratowych. Grupa 1 to tlenki azotu (−8,5, −2,7, −1,3), 2 tlenek węgla (−14, −5,1, −2,9), 3 pył do 10 mikrometrów (−13, −3,4, −1,5), 4 lotne związki organiczne (−14, −5,2, −2,9), 5 benzen (−14, −5,3, −3,0), 6 dwutlenek węgla (−13, −5,4, −2,7). W raporcie przy tabeli podano źródło: Hugosson i Sjöberg, 2006.',
    credit:
      'Wykres przerysowany z tabeli 4.7 raportu Banku Światowego „Opłaty drogowe w miastach i między miastami: zarządzanie mobilnością i finansowanie infrastruktury w zmieniających się warunkach” (sierpień 2023 r.). To adaptacja oryginalnej pracy Banku Światowego. Poglądy i opinie wyrażone w adaptacji należą wyłącznie do jej autora i nie są popierane przez Bank Światowy. Tego tłumaczenia nie przygotował Bank Światowy i nie jest ono oficjalnym tłumaczeniem Banku Światowego. Bank Światowy nie odpowiada za treść ani błędy tego tłumaczenia.',
    legend: ['Centrum miasta', 'Gmina Sztokholm', 'Obszar 35 kilometrów kwadratowych'],
    categories: [
      'Tlenki azotu',
      'Tlenek węgla',
      'Pył do 10 mikrometrów',
      'Lotne związki organiczne',
      'Benzen',
      'Dwutlenek węgla',
    ],
    what: [
      'Opłata kongestyjna to należność za wjazd samochodem do zatłoczonej strefy lub przez pierścień wokół niej w określonych godzinach. Kamery odczytują tablice rejestracyjne, więc kierowcy nie muszą się zatrzymywać, żeby zapłacić. Londyn wprowadził opłatę 17 lutego 2003 r.: 5 funtów dziennie w dni robocze. Sztokholm od stycznia do lipca 2006 r. testował opłatę zależną od pory dnia i wprowadził ją na stałe w sierpniu 2007 r.',
    ],
    why: [
      'Według przeglądu opłat drogowych Banku Światowego w Londynie w pierwszym roku liczba samochodów na ulicach spadła o około jedną trzecią, a opóźnienia spowodowane korkami zmalały o 30%. W czasie sztokholmskiego testu ruch do centrum miasta i z centrum zmniejszył się o 20%, a korzystanie z transportu publicznego wzrosło o 7%; w późniejszym referendum opłatę poparło 53% głosujących. Singapurski system licencji na wjazd do strefy, wprowadzony w 1975 r., zmniejszył ruch w tej strefie o 45%.',
    ],
    read: [
      'Wynik zależy od tego, na co idą pieniądze i jaki wybór mają kierowcy. W roku budżetowym 2007/2008 ze 137 mln funtów dochodu netto z opłaty w Londynie 112 mln przeznaczono na lepszą komunikację autobusową. Pierwsze efekty mogą słabnąć: średnia prędkość w centrum Londynu wzrosła po wprowadzeniu opłaty z 14,6 do 17,6 km/h, a do 2006 r. spadła z powrotem do około 15 km/h. Według szacunku z przeglądu bez opłaty wynosiłaby około 11 km/h.',
    ],
    limits: [
      'Potrzebne są jasne zwolnienia, działająca kontrola i widoczne inwestycje w transport publiczny. Opłata bez alternatyw tylko przesuwa problem na granicę strefy.',
    ],
    sources: [
      {
        label:
          'Bank Światowy: „Opłaty drogowe w miastach i między miastami: zarządzanie mobilnością i finansowanie infrastruktury w zmieniających się warunkach”, sierpień 2023 r.',
        url: roadPdf,
      },
      {
        label:
          'Bank Światowy, katalog „Dokumenty i raporty”: strona raportu „Opłaty drogowe w miastach i między miastami”',
        url: 'https://documents.worldbank.org/en/publication/documents-reports/documentdetail/099031724120560318',
      },
    ],
  },
  'low-emission-zones': {
    title: 'Strefy niskiej emisji',
    hook: grid['low-emission-zones'].fix,
    imageAlt: grid['low-emission-zones'].imageAlt,
    caption:
      'Średnie roczne stężenie dwutlenku azotu na stacjach, które weszły do raportu. To dane mapy 4 w opracowaniu „Stan jakości powietrza w Europie w 2024 r.”. Panel oznaczony 2022 ma 3 597 stacji: 833 o stężeniu nie wyższym niż 10 mikrogramów na metr sześcienny, 2 659 powyżej 10 i do 40 włącznie oraz 105 powyżej 40. Panel oznaczony 2023 ma 3 477 stacji: 952, 2 440 i 85 w tych samych klasach. Ramka biegnie od 25 stopni długości zachodniej do 45 stopni długości wschodniej i od 34 do 72 stopni szerokości północnej, więc stacje poza tą ramką nie są narysowane. Linia brzegowa pochodzi z Natural Earth.',
    credit:
      'Mapa przerysowana z rocznych statystyk sprawozdawczości o jakości powietrza Europejskiej Agencji Środowiska, czyli z pomiarów stojących za mapą 4 w opracowaniu „Stan jakości powietrza w Europie w 2024 r.”. Linia brzegowa: Natural Earth, domena publiczna.',
    legend: [
      'Nie wyżej niż 10 mikrogramów na metr sześcienny',
      'Powyżej 10 i do 40 włącznie',
      'Powyżej 40',
    ],
    what: [
      'W strefie niskiej emisji obowiązują ograniczenia dla najbardziej zanieczyszczających pojazdów. Zwykle pojazdy o wyższej emisji nie mogą do niej wjechać, a w niektórych strefach płacą za wjazd więcej. W Europie o wjeździe decyduje norma emisji spalin Euro, którą spełnia pojazd. Większość stref obejmuje autobusy miejskie, autokary i ciężarówki, niektóre także furgonetki, samochody osobowe i motocykle, a większość działa całą dobę przez cały rok.',
    ],
    why: [
      'Według Europejskiej Agencji Środowiska głównym źródłem dwutlenku azotu jest transport drogowy, który emituje go nisko nad ziemią w gęsto zaludnionych miejscach, a 96% mieszkańców miast w Unii Europejskiej jest narażonych na stężenia drobnych pyłów do 2,5 mikrometra powyżej wytycznych Światowej Organizacji Zdrowia. Międzynarodowa Rada ds. Czystego Transportu liczy w miastach europejskich ponad 320 stref niskiej emisji i przytacza badania, według których takie strefy ograniczyły emisję dwutlenku azotu z ruchu drogowego nawet o 46%.',
    ],
    read: [
      'Strefa działa tak dobrze, jak jej zasady i kontrole. Miasta potrzebują danych o tym, jakie pojazdy naprawdę jeżdżą po ich ulicach, oraz kamer odczytujących tablice rejestracyjne, by egzekwować zasady wjazdu. Międzynarodowa Rada ds. Czystego Transportu podkreśla też, że dobry transport publiczny, chodzenie i jazda na rowerze pomagają ludziom zrezygnować z zanieczyszczających pojazdów. Coraz więcej miast zaostrza zasady do stref zeroemisyjnych, do których mogą wjeżdżać tylko pojazdy elektryczne na baterie lub z wodorowymi ogniwami paliwowymi.',
    ],
    limits: [
      'Potrzebne są dane o pojazdach, sprawiedliwe zwolnienia oraz kamery lub kontrole. Strefa istniejąca tylko na papierze, bez kontroli, niewiele zmienia w powietrzu przy drodze.',
    ],
    sources: [
      {
        label:
          'Międzynarodowa Rada ds. Czystego Transportu: „Strefy niskiej emisji jako katalizator rozwoju infrastruktury transportu publicznego w miastach”, blog, 10 lipca 2024 r.',
        url: 'https://theicct.org/lez-a-catalyst-for-improving-transit-infrastructure-in-cities-jul24/',
      },
      {
        label: 'Europejska Agencja Środowiska: „Stan jakości powietrza w Europie w 2024 r.”',
        url: 'https://www.eea.europa.eu/en/analysis/publications/europes-air-quality-status-2024',
      },
    ],
    findZone: {
      label: 'Znajdź strefę',
      url: 'https://urbanaccessregulations.eu/low-emission-zones-main',
    },
  },
  'electric-buses': {
    title: 'Autobusy elektryczne',
    hook: grid['electric-buses'].fix,
    imageAlt: grid['electric-buses'].imageAlt,
    caption:
      'Sprzedaż autobusów elektrycznych według regionów w latach 2020-2025. Chiny wciąż sprzedają najwięcej, ale ich udział w słupku maleje, bo inne regiony rosną szybciej. Segmenty od dołu to Chiny, Europa, Stany Zjednoczone, Indie, Ameryka Łacińska i reszta świata. W 2025 r. jest to 40,1, 12,5, 1,8, 4,3, 3,1 i 6,1 tysiąca autobusów (razem 67,9 tysiąca). Udział Chin w słupku wynosi 86,3 procent w 2020 r. i 59,1 procent w 2025 r. Skala pionowa to tysiące autobusów.',
    credit:
      'Wykres przerysowany z danych Międzynarodowej Agencji Energetycznej (2026), „Sprzedaż autobusów elektrycznych według regionów, 2020-2025”. Kolorowy klucz na tej stronie jest adaptacją tamtego wykresu.',
    legend: ['Chiny', 'Europa', 'Stany Zjednoczone', 'Indie', 'Ameryka Łacińska', 'Reszta świata'],
    what: [
      'Autobusy elektryczne jeżdżą na bateriach ładowanych z sieci, głównie w zajezdniach. Według raportu Międzynarodowej Agencji Energetycznej „Globalne perspektywy pojazdów elektrycznych 2026” w 2025 r. modele bateryjne stanowiły 98% autobusów elektrycznych sprzedanych na świecie. Średni zasięg bateryjnych modeli osiągnął 360 km, co wystarcza autobusom miejskim, które zwykle pokonują 150-300 km dziennie.',
    ],
    why: [
      'Autobusy miejskie cały dzień jeżdżą tymi samymi zatłoczonymi trasami, więc zastąpienie silników diesla usuwa spaliny dokładnie tam, gdzie wiele osób czeka i chodzi. W 2025 r. sprzedaż sięgnęła prawie 70 tys., o 12% więcej niż w 2024 r. Na Chiny przypadło około 60% z nich, wobec prawie 100% w 2018 r., a niemal wszystkie nowe autobusy miejskie sprzedawane w tym kraju są elektryczne. W Europie sprzedano ponad 12 tys. autobusów elektrycznych, a w Unii Europejskiej modele bateryjne miały ponad 55% sprzedaży nowych autobusów miejskich. Santiago w Chile ma dziś największą flotę autobusów elektrycznych wśród miast poza Chinami.',
    ],
    read: [
      'Sprzedaż pokazuje, ile nowych autobusów kupiono w danym roku, łącznie z autobusami miejskimi i międzymiastowymi mającymi co najmniej 10 miejsc, więc różni się od liczby autobusów elektrycznych, które już jeżdżą. Autokary międzymiastowe trudniej zelektryfikować: w Chinach modele zeroemisyjne stanowiły w 2025 r. tylko około 10% ich sprzedaży. Program Narodów Zjednoczonych ds. Środowiska pomaga 16 krajom i miastom w Afryce, Azji, Ameryce Łacińskiej i na Karaibach przygotować się do niskoemisyjnego transportu publicznego, w tym autobusów elektrycznych.',
    ],
    limits: [
      'Potrzebne są ładowanie w zajezdniach, niezawodne dzienne rozkłady i sfinansowany plan wymiany floty. Kilka pilotażowych autobusów bez planu ładowania w zajezdniach utyka, gdy miasto próbuje zwiększyć skalę.',
    ],
    sources: [
      {
        label:
          'Międzynarodowa Agencja Energetyczna: „Globalne perspektywy pojazdów elektrycznych 2026”, rozdział „Trendy w innych rodzajach pojazdów elektrycznych”',
        url: 'https://www.iea.org/reports/global-ev-outlook-2026/trends-in-other-ev-modes',
      },
      {
        label: 'Program Narodów Zjednoczonych ds. Środowiska: „Autobusy elektryczne”',
        url: 'https://www.unep.org/topics/transport/electric-mobility/electric-buses',
      },
      {
        label: 'Międzynarodowa Agencja Energetyczna: „Globalne perspektywy pojazdów elektrycznych 2026”',
        url: 'https://www.iea.org/reports/global-ev-outlook-2026',
      },
    ],
  },
  'cool-and-green-roofs': {
    title: 'Jasne i zielone dachy',
    hook: 'Dach można pokryć jasną powłoką, która odbija słońce, albo obsadzić roślinami. W Nowym Jorku biały dach był latem 2011 roku w najgorętszych godzinach średnio o około 24 °C chłodniejszy od czarnego, a Toronto liczy ponad 1200 zielonych dachów zbudowanych na mocy miejskiej uchwały w latach od 2010 do 2025.',
    imageAlt: 'Obsadzony dach podium ratusza w Toronto: wysokie trawy, fioletowe jeżówki i biała ścieżka obok wysokiej betonowej wieży',
    caption: 'Obsadzony dach podium ratusza w Toronto w lipcu 2010 roku. Ukończono go w 2009 roku podczas przebudowy budynku i był wtedy największym ogólnodostępnym zielonym dachem w mieście.',
    credit: 'Zdjęcie: GreenRoofGardener, Wikimedia Commons, zmniejszenie: Fix Planet',
    licenseLabel: 'Creative Commons Uznanie autorstwa, na tych samych warunkach, 3.0 (wersja ogólna, bez dostosowania do prawa krajowego)',
    what: [
      'Większość dachów w miastach jest ciemna. Smoła, papa i ciemne gonty pochłaniają światło słoneczne, więc w letnie popołudnie sam dach staje się jedną z najgorętszych powierzchni w mieście. Można to zmienić na dwa sposoby. Jasny, czyli chłodny dach odbija więcej słońca z powrotem w niebo dzięki białej lub jasnej powłoce, odblaskowej membranie, jasnym dachówkom albo specjalnym gontom. Zielony dach to warstwa hydroizolacji, warstwa drenażowa, podłoże i rośliny na budynku, dzięki którym dach sam się ocienia i chłodzi, gdy rośliny parują wodę.',
      'Jasne dachy są tanie i szybkie: powłokę można nałożyć wałkiem na płaski dach w jeden dzień. Zielone dachy są droższe i cięższe, ale zatrzymują deszcz, dają miejsce owadom i ptakom i chronią hydroizolację pod spodem przed słońcem i mrozem. Lekkie zielone dachy mają kilka centymetrów podłoża i wytrzymałe niskie rośliny. Głębsze mogą unieść trawę, krzewy, a nawet małe drzewa, ale potrzebują mocniejszej konstrukcji i stałej pielęgnacji.',
    ],
    why: [
      'Nowy Jork pokazuje, co potrafi powłoka. 22 lipca 2011 roku, w dniu rekordowego zużycia prądu podczas fali upałów, niektóre ciemne dachy w mieście nagrzały się do około 77 °C. Na dachu doświadczalnym tania biała powłoka, którą promuje miasto, była o około 23 °C chłodniejsza od tradycyjnego czarnego dachu, a przez całe lato obniżała szczytową temperaturę dachu średnio o około 24 °C. Wykazało to badanie Uniwersytetu Columbia i naukowców z Instytutu Badań Kosmicznych imienia Goddarda amerykańskiej agencji kosmicznej. Miejski program „Chłodne dachy” w Nowym Jorku, rozpoczęty we wrześniu 2009 roku, do kwietnia 2019 roku pokrył ponad 10 milionów stóp kwadratowych dachów, około 930 000 metrów kwadratowych. Dla organizacji pozarządowych, mieszkań przystępnych cenowo i budynków społecznych jest bezpłatny, a pracę wykonują szkoleni do niej miejscowi bezrobotni.',
      'Ahmadabad w zachodnich Indiach przygotował pierwszy plan działania na wypadek upałów w 2013 roku, po tym jak fala upałów w 2010 roku spowodowała 1344 dodatkowe zgony. W latach 2017 i 2018 miasto pomalowało białym mlekiem wapiennym dachy 3000 domów ubogich rodzin, po 500 w każdej z sześciu stref, prawie 2% takich gospodarstw domowych w mieście. Farba wapienna kosztowała około pół rupii za stopę kwadratową, około 5,4 rupii za metr kwadratowy. Plan podaje, że jasne dachy mogą obniżyć temperaturę w domach o wartość od 2 do 5 °C, zależnie od warunków. Niewielkie badanie Indyjskiego Instytutu Zdrowia Publicznego w Gandhinagarze objęło w październiku 2017 roku 16 domów i wykazało mniejszy zysk: pod blaszanym dachem z odblaskową białą farbą powietrze w domu było średnio o 1 °C chłodniejsze niż pod gołą blachą.',
      'Zielone dachy chłodzą powierzchnię dachu jeszcze mocniej. Chicago zaczęło obsadzać dach ratusza w kwietniu 2000 roku: 20 000 roślin 156 rodzajów i odmian na około 1860 metrach kwadratowych. W gorące sierpniowe popołudnie obsadzony dach miał od 33 do 48 °C, a ciemny, smołowany dach sąsiedniego budynku władz hrabstwa 76 °C, zaś powietrze tuż nad zielonym dachem było o około 4 °C chłodniejsze. Takie dane podaje Agencja Ochrony Środowiska Stanów Zjednoczonych.',
      'Niektóre miasta wymagają dziś obsadzonych dachów. Uchwała Toronto o zielonych dachach nakazywała nowym budynkom mieszkalnym, biurowym i publicznym obsadzić od 20 do 60% dostępnej powierzchni dachu, tym więcej, im większy budynek, a według miasta dzięki niej w latach od 2010 do 2025 powstało ponad 1200 zielonych dachów. W 2025 roku prowincja Ontario zniosła ten obowiązek. Dekretem Rady Wykonawczej 1374/2025, zatwierdzonym 23 października 2025 roku, wyznaczyła 3 listopada 2025 roku jako dzień, w którym uchylony zostaje artykuł 108 ustawy o mieście Toronto z 2006 roku, ten, który pozwalał miastu wymagać zielonych dachów. Miasto podaje, że uchwała o dachach dlatego już nie obowiązuje. Od 2010 roku Kopenhaga wpisuje zielone dachy do większości nowych miejscowych planów zagospodarowania dla dachów o nachyleniu 30 stopni lub mniejszym. Według miejskich wytycznych taki dach powinien spełniać co najmniej dwa z kilku zadań, na przykład wchłaniać od 50 do 80% padającego na niego deszczu, a zatwierdzone dotąd plany dają razem około 200 000 metrów kwadratowych zielonych dachów.',
      'Chodzi nie tylko o wygodę, ale i o zdrowie. Badanie modelowe w Wielkiej Brytanii, na które powołuje się amerykańska agencja, wykazało, że jasne dachy w całym mieście mogłyby zapobiec 18% zgonów z powodu upału związanych z miejską wyspą ciepła.',
    ],
    read: [
      'Dane o dachach mierzą trzy różne rzeczy i łatwo je pomylić. Najbardziej zmienia się temperatura powierzchni dachu: o wartość od 23 do 24 °C w Nowym Jorku i o wartość od 28 do 43 °C w Chicago. Temperatura w pomieszczeniach zmienia się znacznie mniej: o wartość od 1,2 do 3,3 °C w domach bez klimatyzacji według przeglądu agencji i o 1 °C w zmierzonych domach w Ahmadabadzie. Najmniej zmienia się powietrze na ulicy poniżej. Agencja przytacza model dla Nowego Jorku, według którego zazielenienie wszystkich odpowiednich dachów obniżyłoby temperaturę powietrza w mieście średnio tylko o około 0,2 °C.',
      'Jasny lub zielony dach chroni więc przede wszystkim ludzi pod nim i zmniejsza zużycie prądu na klimatyzację: według agencji odblaskowy dach może obniżyć szczytowe zapotrzebowanie na chłodzenie w domach z klimatyzacją o wartość od 11 do 27%. Aby zmienić powietrze całego miasta, dachy musiałyby się zmienić na bardzo dużą skalę, razem z drzewami i jaśniejszymi ulicami.',
    ],
    limits: [
      'Biały dach działa tylko dopóty, dopóki pozostaje biały. Brud i pogoda go matowią, a nowojorskie badanie wykazało, że membrany ułożone przez fachowców przez kilka lat lepiej zachowały zdolność odbijania światła niż tańsza farba. Agencja zwraca też uwagę na niewielki dodatkowy koszt ogrzewania w zimnym klimacie, bo odblaskowy dach zimą przyjmuje mniej słońca. Jak podaje, letnie oszczędności zwykle go przewyższają.',
      'Zielony dach wymaga budynku, który uniesie mokre podłoże, sprawdzonej hydroizolacji oraz podlewania i pielenia, zwłaszcza w pierwszych latach. Lekki deszcz zatrzymuje niemal w całości, a długą ulewę znacznie słabiej, więc najlepiej działa razem z innymi sposobami gospodarowania deszczówką. Kopenhaga dopuszcza wyjątki, gdy zielony dach jest technicznie niemożliwy albo zbyt mocno podraża budowę, a w 2010 roku miasto szacowało, że zielony dach kosztuje co najmniej 600 koron duńskich za metr kwadratowy więcej niż zwykły. Żaden z tych dachów nie zastąpi cienia na poziomie ulicy, gdzie upał odczuwa większość ludzi.',
    ],
    sources: [
      {
        label: 'Instytut Badań Kosmicznych imienia Goddarda, amerykańska agencja kosmiczna: „Jasne zamiast czarnego”, dachy Nowego Jorku stają się chłodniejsze (7 marca 2012 roku, po angielsku)',
        url: 'https://www.giss.nasa.gov/research/news/20120307/',
      },
      {
        label: 'Miasto Nowy Jork, Departament Usług dla Małych Firm: miasto ogłasza pokrycie ponad 10 milionów stóp kwadratowych energooszczędnych dachów (22 kwietnia 2019 roku, po angielsku)',
        url: 'https://www.nyc.gov/site/sbs/about/pr20190422_NYCCoolRoofs.page',
      },
      {
        label: 'Korporacja Miejska Ahmadabadu: plan działania na wypadek upałów, aktualizacja z 2019 roku, wersja uproszczona (po angielsku)',
        url: 'https://www.nrdc.org/sites/default/files/ahmedabad-heat-action-plan-2019.pdf',
      },
      {
        label: 'Rada Obrony Zasobów Naturalnych: „Zachować chłód”, modele miejskich programów jasnych dachów (10 maja 2018 roku, po angielsku)',
        url: 'https://www.nrdc.org/bio/anjali-jaiswal/keeping-it-cool-models-city-cool-roof-programs',
      },
      {
        label: 'Vellingiri i współautorzy, Indyjski Instytut Zdrowia Publicznego w Gandhinagarze: ocena jasnych dachów i ich wpływu na temperaturę w domach w slumsach Ahmadabadu (Centralne Archiwum Publikacji Medycznych, po angielsku)',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7227734/',
      },
      {
        label: 'Agencja Ochrony Środowiska Stanów Zjednoczonych: „Jak ograniczać miejskie wyspy ciepła”, zbiór strategii, rozdział o zielonych dachach (po angielsku)',
        url: 'https://www.epa.gov/sites/default/files/2014-06/documents/greenroofscompendium.pdf',
      },
      {
        label: 'Agencja Ochrony Środowiska Stanów Zjednoczonych: pilotażowy projekt o miejskich wyspach ciepła, profil Chicago (archiwum, po angielsku)',
        url: 'https://www.epa.gov/sites/default/files/2014-08/documents/chicago.pdf',
      },
      {
        label: 'Agencja Ochrony Środowiska Stanów Zjednoczonych: jasne dachy przeciw wyspom ciepła (po angielsku)',
        url: 'https://www.epa.gov/heatislands/using-cool-roofs-reduce-heat-islands',
      },
      {
        label: 'Miasto Toronto: uchwała o zielonych dachach (po angielsku)',
        url: 'https://www.toronto.ca/city-government/planning-development/official-plan-guidelines/green-roofs/green-roof-bylaw/',
      },
      {
        label: 'Rząd Ontario: dekret Rady Wykonawczej 1374/2025 (po angielsku)',
        url: 'https://www.ontario.ca/orders-in-council/oc-13742025',
      },
      {
        label: 'Rząd Ontario: załącznik do dekretu Rady Wykonawczej 1374/2025 (po angielsku)',
        url: 'https://www.ontario.ca/page/schedule-order-council-13742025',
      },
      {
        label: 'Miasto Toronto: zielony dach na nowym lub istniejącym budynku (po angielsku)',
        url: 'https://www.toronto.ca/services-payments/building-construction/building-permit/before-you-apply-for-a-building-permit/building-permit-application-guides/guides-for-structures/green-roof-on-a-new-or-existing-building/',
      },
      {
        label: 'Miasto Toronto: jak zmieniły się przepisy planistyczne Ontario (po angielsku)',
        url: 'https://www.toronto.ca/wp-content/uploads/2026/07/96d1-how-ontarios-planning-rules-have-changed.pdf',
      },
      {
        label: 'Gmina Kopenhaga: wytyczne dla zielonych dachów, sprawa 2010-5899 (po duńsku)',
        url: 'https://www.kk.dk/sites/default/files/agenda/24e52d13ccd7ce89a01ce15cf07ff6d2840fdc4e/13-bilag-1.PDF',
      },
      {
        label: 'Partnerstwo „Państwo Zieleni”: zielone dachy Kopenhagi (po angielsku)',
        url: 'https://stateofgreen.com/en/news/green-roofing-copenhagen/',
      },
    ],
  },
  'cool-and-permeable-pavements': {
    title: 'Chłodne i przepuszczalne nawierzchnie',
    hook: 'Ulice i parkingi można układać tak, by na słońcu pozostawały chłodniejsze albo przepuszczały deszcz w głąb ziemi. W Phoenix odblaskowa powłoka sprawiła, że ulice osiedlowe były w południe średnio o 6,7 °C chłodniejsze, a porowaty parking w New Hampshire zmniejszył szczytowy odpływ podczas ulew o 90%.',
    imageAlt: 'Uliczka w Chicago na nowo wyłożona przepuszczalną kostką betonową, między garażami i pojemnikami na śmieci',
    caption: 'Uliczka w Chicago na nowo wyłożona przepuszczalną kostką, na zdjęciu Agencji Ochrony Środowiska Stanów Zjednoczonych z grudnia 2008 roku. Deszcz wsiąka w szczeliny i w kamienną podbudowę, a nie spływa do kanalizacji.',
    credit: 'Zdjęcie: Agencja Ochrony Środowiska Stanów Zjednoczonych, Wikimedia Commons',
    licenseLabel: 'domena publiczna (praca rządu federalnego Stanów Zjednoczonych)',
    what: [
      'Na tej stronie są dwa różne rozwiązania, bo oba zmieniają grunt pod naszymi stopami. Chłodna nawierzchnia nagrzewa się mniej niż zwykły ciemny asfalt, najczęściej dlatego, że jest jaśniejsza i odbija więcej słońca, czasem dlatego, że zatrzymuje wodę, która paruje. Nawierzchnia przepuszczalna przepuszcza deszcz. Porowaty asfalt, porowaty beton i kostka betonowa ze szczelinami wypełnionymi żwirem leżą na grubej podbudowie z tłucznia, która magazynuje wodę, dopóki nie wsiąknie w grunt albo powoli nie odpłynie.',
      'Utwardzone powierzchnie zajmują dużą część każdego miasta. W Phoenix drogi, chodniki i parkingi stanowią około 40% terenów miejskich. Ciemna nawierzchnia gromadzi ciepło dnia i oddaje je wieczorem i nocą, a uszczelniony grunt kieruje każdą ulewę do kanalizacji, która może się przepełnić i wynieść brud, olej i metale do rzek.',
    ],
    why: [
      'W 2020 roku Phoenix na pustyni w Arizonie pokryło jasną odblaskową powłoką 36 mil ulic osiedlowych, około 58 kilometrów, oraz jeden publiczny parking. Naukowcy z Uniwersytetu Stanowego Arizony zmierzyli trzy pokryte osiedla w bardzo gorące dni sierpnia i września 2020 roku. Ulice z powłoką były w południe średnio o 6,7 °C chłodniejsze od zwykłego asfaltu, po południu o 5,8 °C, a miejscami nawet o 8,9 °C. Powietrze dwa metry nad ulicą zmieniło się znacznie mniej: tuż po zachodzie słońca było średnio o 0,3 °C chłodniejsze.',
      'To samo badanie wykazało ciemną stronę. W środku dnia człowiek idący po ulicy z powłoką przyjmował więcej ciepła, bo jasna powierzchnia odbijała słońce z powrotem w górę, prosto na niego. Średnia temperatura promieniowania, miara ciepła, które ciało otrzymuje od słońca i otaczających powierzchni, była w południe i po południu wyższa o około 3,1 °C. O wschodzie i zachodzie słońca różnica znikała.',
      'Nawierzchnie przepuszczalne działają też w zimnym klimacie. Uniwersytet New Hampshire w latach od 2004 do 2008 obserwował parking z porowatego asfaltu w pobliżu wybrzeża stanu, gdzie mrozy trwają zwykle około sześciu miesięcy w roku. W porównaniu ze zwykłą nawierzchnią szczytowy odpływ wody z parkingu spadł o 90%. Mróz sięgał 71 centymetrów w głąb gruntu, ale nie pogorszył odwodnienia ani nie wypchnął nawierzchni. Według Agencji Ochrony Środowiska Stanów Zjednoczonych parking potrzebował też o 75% mniej środków przeciwoblodzeniowych niż inne parkingi, bo woda odpływa, zanim zdąży zamarznąć.',
      'Chicago ma około 1900 mil publicznych uliczek, około 3060 kilometrów, a wiele z nich nie jest podłączonych do kanalizacji deszczowej i zalewa je po ulewach. Od 2007 roku miejski wydział transportu przebudował ponad 400 z nich na zielone uliczki: z nawierzchnią przepuszczalną, podziemnymi zbiornikami na deszczówkę, jasnym betonem odbijającym słońce i materiałami z recyklingu. Każdy okręg miasta wybiera teraz jedną zieloną uliczkę rocznie.',
      'Na podstawie wielu badań amerykańska agencja stwierdza, że nawierzchnie przepuszczalne zmniejszają odpływ wód opadowych o wartość od 25 do 100%, zależnie od konstrukcji, grubości podbudowy z tłucznia i tego, jak dobrze odprowadza wodę grunt pod spodem.',
    ],
    read: [
      'Dane o nawierzchniach zwykle opisują powierzchnię, a nie powietrze, którym oddychamy, ani upał, który czujemy. Powierzchnia chłodniejsza o kilka stopni ma znaczenie dla ciepła oddawanego nocą i dla trwałości nawierzchni, ale powietrze nad nią zmienia się o dziesiąte części stopnia, jak w Phoenix. Gdy miasto podaje wynik chłodnej nawierzchni, warto zapytać, co z trojga zmierzono: powierzchnię, powietrze czy ciepło docierające do człowieka.',
      'W przypadku nawierzchni przepuszczalnych odpływ szczytowy i objętość odpływu to różne miary. Spadek odpływu szczytowego o 90% oznacza, że woda odpływa powoli, a nie falą, co chroni kanalizację i strumienie podczas ulewy. Natomiast to, jaka część deszczu w ogóle nie opuszcza terenu, zależy od gruntu: piasek może przyjąć prawie całą wodę, glina znacznie mniej. Dlatego wyniki wahają się od 25 do 100%.',
    ],
    limits: [
      'Drobny brud z czasem zatyka nawierzchnię przepuszczalną, więc trzeba ją czyścić odkurzaczami ulicznymi, i nie należy jej układać tam, gdzie może się rozlać paliwo lub chemikalia, ani tam, gdzie ciężki ruch ściera powierzchnię. Nie wolno zostawiać na niej pryzm śniegu, bo woda z topniejącego śniegu niesie piasek w szczeliny. Jak zauważa agencja, zatkanie rzadko uszczelnia nawierzchnię całkowicie, a czyszczenie odkurzaczami pomaga ją przywrócić.',
      'Odblaskowa powłoka może sprawić, że w południe ulica jest mniej przyjemna dla pieszych, jak przekonało się Phoenix, nawet jeśli sama jezdnia pozostaje chłodniejsza. Dlatego w gorących miastach naturalnym partnerem jaśniejszej ulicy jest cień drzew i budynków, tak by ulica była chłodniejsza i przy ziemi, i dla ludzi, którzy z niej korzystają.',
    ],
    sources: [
      {
        label: 'Uniwersytet Stanowy Arizony i miasto Phoenix: pilotażowy program chłodnych nawierzchni, wspólne badanie (wrzesień 2021 roku, po angielsku)',
        url: 'https://globalfutures.asu.edu/sustainabilitysolutions/wp-content/uploads/sites/37/2025/03/COPE-Report_FULLFINAL.pdf',
      },
      {
        label: 'Roseen i współautorzy, Centrum Wód Opadowych Uniwersytetu New Hampshire: jakość wody i działanie hydrologiczne porowatego asfaltu do oczyszczania wód opadowych w zimnym klimacie (czasopismo inżynierii środowiska, 2012 rok, po angielsku)',
        url: 'https://scholars.unh.edu/stormwater/6/',
      },
      {
        label: 'Agencja Ochrony Środowiska Stanów Zjednoczonych: najlepsze praktyki dla wód opadowych, nawierzchnie przepuszczalne (grudzień 2021 roku, po angielsku)',
        url: 'https://www.epa.gov/system/files/documents/2021-11/bmp-permeable-pavements.pdf',
      },
      {
        label: 'Miasto Chicago, Wydział Transportu: zielone uliczki (po angielsku)',
        url: 'https://www.chicago.gov/city/en/depts/cdot/provdrs/street/svcs/green_alleys.html',
      },
    ],
  },
  'street-trees': {
    title: 'Drzewa przy ulicach',
    hook: 'Drzewa ocieniają ulice i chłodzą powietrze, parując wodę. W 93 miastach Europy zwiększenie udziału drzew do 30% zapobiegłoby latem 2015 roku, według szacunków, 2644 przedwczesnym zgonom, a Melbourne do 2040 roku niemal podwaja zasięg koron swoich drzew.',
    imageAlt: 'Duże drzewa zwierające korony nad ulicą Collinsa w centrum Melbourne, pod nimi tramwaj, samochody i piesi',
    caption: 'Ulica Collinsa w centrum Melbourne w Australii, luty 2023 roku. Miasto planuje swoje drzewa uliczne jako jeden miejski las i śledzi, jaką część ziemi przykrywają ich korony.',
    credit: 'Zdjęcie: -wuppertaler, Wikimedia Commons, zmniejszenie: Fix Planet',
    licenseLabel: 'Creative Commons Uznanie autorstwa 4.0 Międzynarodowa',
    what: [
      'Drzewa uliczne rosną wzdłuż dróg i na placach, w chodnikach, na trawnikach i w pasach zieleni. Razem z drzewami w parkach i ogrodach tworzą okap koron miasta, czyli tę część ziemi, którą przykrywają korony, gdy patrzy się z góry. Drzewa chłodzą ulicę na dwa sposoby. Ich cień osłania przed słońcem ludzi, chodniki i ściany, a liście parują wodę, która parując, odbiera ciepło powietrzu.',
      'Drzewa zatrzymują też deszcz na liściach i wchłaniają go w glebę przy korzeniach, więc mniej wody trafia do kanalizacji, jak pokazuje skala deszczu powyżej. Drzewo potrzebuje lat, by urosnąć, i najwięcej cienia daje duże i zdrowe, dlatego to, jak długo drzewa żyją, jest równie ważne jak to, ile się ich sadzi.',
    ],
    why: [
      'Badanie 93 miast Europy, opublikowane w 2023 roku w czasopiśmie Lancet, oszacowało, ile życia kosztuje dodatkowe ciepło miast. Latem 2015 roku, od czerwca do sierpnia, miasta były średnio o 1,5 °C cieplejsze od otaczających je terenów wiejskich, licząc tam, gdzie mieszkają ludzie, a około 6700 przedwczesnych zgonów można było przypisać temu dodatkowemu ciepłu, 4,3% wszystkich letnich zgonów. Zwiększenie udziału drzew do 30% w każdej części każdego miasta ochłodziłoby miasta średnio o 0,4 °C, a niektóre nawet o 1,3 °C, i według szacunków zapobiegłoby 2644 z tych zgonów, mniej więcej dwóm na każde pięć.',
      'Pomiary ulica po ulicy pokazują, jak wiele znaczą korony. W Madison w stanie Wisconsin w Stanach Zjednoczonych badacze jeździli rowerami z czujnikami po dziesięciu trasach o długości około siedmiu kilometrów każda i latem zapisywali temperaturę powietrza co pięć metrów. Ich praca ukazała się w 2019 roku w czasopiśmie Narodowej Akademii Nauk Stanów Zjednoczonych. W dzień powietrze na jednej trasie różniło się średnio o 3,5 °C. Najchłodniejsze były miejsca, gdzie korony przykrywały ponad 40% ziemi dookoła, na obszarze mniej więcej wielkości kwartału ulic. Na przykład na terenie trawiastym przejście od braku drzew do 40% pokrycia chłodziło powietrze o około 0,3 °C, a przejście od 40 do 80% o kolejne około 0,8 °C.',
      'Melbourne w Australii jako jedno z pierwszych miast zaczęło planować swoje drzewa jako jeden miejski las. Jego strategia z 2012 roku zakłada zwiększenie pokrycia koronami z 22 do 40% do 2040 roku. Ogranicza też każdy gatunek drzew do 5% wszystkich drzew, każdy rodzaj do 10% i każdą rodzinę do 20%, aby jeden szkodnik czy jedna choroba nie mogły ogołocić ulic. Do marca 2023 roku miasto posadziło w ciągu dziesięciu lat ponad 47 000 drzew, opiekowało się ponad 78 000 drzew publicznych i osiągnęło pokrycie koronami 25,22%.',
      'Miasta Europy startują z bardzo różnych pozycji. Europejska Agencja Środowiska ustaliła, że w 2018 roku korony drzew przykrywały średnio 30% powierzchni miast w 38 krajach, które obejmuje, ponad połowę powierzchni miast w Finlandii i Norwegii i mniej niż 10% na Cyprze, w Islandii i na Malcie. Wśród stolic udział drzew wahał się od 4% w Nikozji do 72% w Oslo. Agencja wspomina prostą regułę „3-30-300”: każdy powinien widzieć z domu co najmniej trzy drzewa, każda okolica powinna mieć co najmniej 30% pokrycia drzewami, a każdy powinien mieszkać nie dalej niż 300 metrów od terenu zielonego o powierzchni co najmniej jednego hektara.',
    ],
    read: [
      'Udział drzew zależy od sposobu liczenia. Europejska Agencja Środowiska liczy korony na całej powierzchni miasta, łącznie z lasami na obrzeżach. Badanie w czasopiśmie Lancet patrzyło na drzewa tam, gdzie mieszkają ludzie, w kwadratach po 250 metrów, i znalazło średnio tylko 14,9% w swoich 93 miastach. Obie liczby są prawdziwe, tylko odpowiadają na różne pytania. Dla ludzi na rozgrzanej ulicy liczą się drzewa blisko domu.',
      'Z danymi o chłodzeniu też trzeba uważać. 1,6 °C na skali chłodzenia powyżej to średnia z przeglądu 308 badań, które porównywały lasy miejskie z częściami miasta bez zieleni. Pojedyncza ulica z młodymi drzewami ochłodzi się znacznie mniej, a duży park bardziej. Drzewa chłodzą najmocniej za dnia. Nocą ich wpływ jest niewielki i więcej znaczy ilość utwardzonej powierzchni, jak wykazało badanie w Madison.',
    ],
    limits: [
      'Wiele drzew ulicznych ginie młodo. Przegląd 16 wcześniejszych badań, opublikowany w 2011 roku, oszacował, że każdego roku ginie od 3,5 do 5,1% posadzonych drzew ulicznych, co daje posadzonemu drzewu średnio tylko od 19 do 28 lat życia przy ulicy. Drzewa potrzebują dość gleby dla korzeni, wody w suche lata i ochrony przed samochodami, solą drogową i rozkopami pod kable i rury.',
      'Cele sadzenia łatwo ogłosić, a trudno osiągnąć. Melbourne w ciągu mniej więcej dziesięciu lat zyskało nieco ponad trzy punkty procentowe pokrycia koronami, a do 2040 roku potrzebuje jeszcze prawie piętnastu. Drzewa potrzebują też miejsca, które ulice często oddają parkowaniu lub ruchowi. Agencja Ochrony Środowiska Stanów Zjednoczonych zauważa, że części miast z mniejszą ilością zieleni są gorętsze i mieszka w nich więcej ludzi o niskich dochodach, więc to, gdzie sadzi się drzewa, jest kwestią nie tylko klimatu, ale i sprawiedliwości.',
    ],
    sources: [
      {
        label: 'Iungman i współautorzy: chłodzenie miast dzięki zielonej infrastrukturze, ocena wpływu na zdrowie w miastach Europy (czasopismo Lancet, 2023 rok), repozytorium Londyńskiej Szkoły Higieny i Medycyny Tropikalnej (po angielsku)',
        url: 'https://researchonline.lshtm.ac.uk/id/eprint/4668939/',
      },
      {
        label: 'Ziter i współautorzy: zależne od skali oddziaływanie koron drzew i powierzchni uszczelnionych zmniejsza dzienne ciepło w mieście latem (czasopismo Narodowej Akademii Nauk Stanów Zjednoczonych, 2019 rok, kopia autorska, po angielsku)',
        url: 'https://www.carlyziter.com/uploads/5/3/4/6/53462323/ziter_etalpnas2019_urbanheat.pdf',
      },
      {
        label: 'Miasto Melbourne: strategia miejskiego lasu (po angielsku)',
        url: 'https://www.melbourne.vic.gov.au/urban-forest-strategy',
      },
      {
        label: 'Miasto Melbourne: „Nasze wielkie zielone miasto” (24 marca 2023 roku, po angielsku)',
        url: 'https://www.melbourne.vic.gov.au/news/our-big-green-city',
      },
      {
        label: 'Europejska Agencja Środowiska: komu służy przyroda w miastach? Nierówności społeczne w dostępie do terenów zielonych i niebieskich w Europie (po angielsku)',
        url: 'https://www.eea.europa.eu/en/analysis/publications/who-benefits-from-nature-in-cities-social-inequalities-in-access-to-urban-green-and-blue-spaces-across-europe',
      },
      {
        label: 'Roman i Scatena: przeżywalność drzew ulicznych, metaanaliza wcześniejszych badań i badanie terenowe w Filadelfii (czasopismo o leśnictwie i zieleni miejskiej, 2011 rok), Uniwersytet Pensylwanii (po angielsku)',
        url: 'https://earth.sas.upenn.edu/content/street-tree-survival-rates-meta-analysis-previous-studies-and-application-field-survey',
      },
      {
        label: 'Agencja Ochrony Środowiska Stanów Zjednoczonych: korzyści z drzew i roślinności (po angielsku)',
        url: 'https://www.epa.gov/heatislands/benefits-trees-and-vegetation',
      },
    ],
  },
  'rain-gardens': {
    title: 'Ogrody deszczowe',
    hook: 'Płytkie obsadzone rabaty przy ulicach i dachach zbierają deszcz i pozwalają mu wsiąknąć. Na przedmieściu w Minnesocie 17 ogrodów deszczowych zmniejszyło odpływ z ulicy o około 90%, a przebudowana ulica w Seattle niemal całkiem przestała odprowadzać deszczówkę do kanalizacji.',
    imageAlt: 'Mały zagłębiony ogród deszczowy ze żwirem, niskimi roślinami, młodymi drzewkami i kopulastą kratką przelewową w kamiennym obramowaniu przy miejskim chodniku w Sheffield',
    caption: 'Mały ogród deszczowy przy ulicy w Sheffield w Anglii, marzec 2024 roku. Kopulasta kratka pośrodku to przelew dla wody, której rabata nie może zatrzymać.',
    credit: 'Zdjęcie: Gbgiinfras, Wikimedia Commons, kadrowanie i zmniejszenie: Fix Planet',
    licenseLabel: 'domena publiczna (zrzeczenie się praw Creative Commons Zero 1.0 Uniwersalne)',
    what: [
      'Ogród deszczowy to płytkie, obsadzone zagłębienie, które zbiera deszczówkę spływającą z dachów, chodników i ulic. Woda stoi w nim kilka godzin, a potem przesiąka w dół przez glebę, piasek lub żwir, gdzie korzenie i życie glebowe zatrzymują większość brudu, oleju, metali i składników odżywczych, które niesie. Tam, gdzie grunt pod spodem dobrze przepuszcza wodę, woda w niego wsiąka. Tam, gdzie nie, perforowana rura na dnie odprowadza oczyszczoną wodę do kanału albo do rzeki. Długie, wąskie odmiany wzdłuż dróg nazywa się niecką bioretencyjną lub rowem chłonnym.',
      'Według Agencji Ochrony Środowiska Stanów Zjednoczonych ogród deszczowy potrzebuje zwykle powierzchni równej od 5 do 10% twardej powierzchni, z której spływa do niego woda. Każdy jest projektowany na określoną ilość deszczu. Stan Maryland projektuje na przykład na odpływ z deszczu o wysokości jednego cala, około 25 milimetrów. Silniejsze ulewy zdarzają się rzadziej i dają niewielką część rocznych opadów, zauważa agencja, a gdy przychodzą, nadmiar wody przelewa się do kanalizacji.',
    ],
    why: [
      'W 2004 roku miasto Burnsville w stanie Minnesota w Stanach Zjednoczonych urządziło na osiedlu z 25 domami z lat osiemdziesiątych, na około 2,1 hektara, 17 ogrodów deszczowych. Woda trafiała do nich przez wycięcia w krawężniku, a każdy był obliczony na przyjęcie co najmniej pierwszych 23 milimetrów odpływu z każdej ulewy. Badacze porównali to osiedle z podobnym sąsiednim. Z pewnością ponad 95% ogrody zmniejszyły objętość odpływu o około 90%, a w ponad trzech czwartych ulew woda w ogóle nie odpływała. Ponad 80% właścicieli domów z ogrodem pomagało go pielęgnować.',
      'Seattle poszło dalej na jednej ulicy. Wiosną 2001 roku miejskie przedsiębiorstwo komunalne przebudowało 2. Aleję Północno-Zachodnią między 117. a 120. Ulicą Północno-Zachodnią: w miejsce krawężników i rynsztoków pojawiły się obsadzone rowy, ponad 100 zimozielonych drzew i 1100 krzewów. Ulica miała o 11% mniej twardej nawierzchni niż zwykła. W pierwszych dwóch latach objętość deszczówki odpływającej z ulicy spadła o 99%. Pomiary Uniwersytetu Waszyngtońskiego wykazały, że woda odpływała tylko podczas 11 ze 162 ulew, a po 14 grudnia 2002 roku wcale, aż do końca pomiarów w czerwcu 2007 roku. Obejmuje to najsilniejszy dobowy deszcz w historii pomiarów na lotnisku w Seattle w październiku 2003 roku.',
      'Filadelfia stosuje w całym mieście ogrody deszczowe, rowy z drzewami, obsadzone dachy i porowate nawierzchnie w ramach programu „Zielone miasto, czyste wody”, rozpoczętego w 2011 roku, by ograniczyć przelewy kanalizacji. W około 60% miasta deszczówka i ścieki płyną tymi samymi rurami, które podczas silnego deszczu przelewają się do rzek i potoków. Wydział wodny liczy postępy w „zazielenionych akrach”: to akr twardej powierzchni, z którego pierwszy cal deszczu, około 25 milimetrów, przyjmuje teraz zielona infrastruktura. Jego raport za rok budżetowy 2026 wykazuje 3903 zazielenione akry, około 1580 hektarów, z 1208 projektów, więcej niż piętnastoletni cel 3812. Razem ze zbiornikami retencyjnymi, modernizacją kanalizacji i innymi pracami przelewy zmniejszyły się średnio o ponad 3,08 miliarda galonów rocznie, około 11,7 miliona metrów sześciennych.',
      'W Cardiff w Walii projekt „Bardziej zielony Grangetown” przebudował 12 wiktoriańskich ulic z 550 domami. Wcześniej deszcz z tych ulic trafiał do kanalizacji ogólnospławnej i był przepompowywany około 13 kilometrów do oczyszczalni. Teraz 108 ogrodów deszczowych i 127 nowych drzew przyjmuje wodę z około 4,4 hektara ulic, oczyszcza ją i kieruje do rzeki Taff czterema nowymi wylotami. Partnerzy, rada miasta Cardiff, walijskie przedsiębiorstwo wodociągowe i agencja Zasoby Naturalne Walii, podają, że dzięki temu do kanalizacji nie trafia około 40 000 metrów sześciennych deszczówki rocznie.',
    ],
    read: [
      'Wyniki ogrodów deszczowych podaje się na różne sposoby. Procenty, takie jak od 56 do 89% na skali deszczu powyżej czy 90% w Burnsville, porównują odpływ z ogrodami i bez nich w ciągu wielu ulew. Ogrody z rurą na dnie oddają do kanałów więcej wody niż te, które pozwalają jej całkiem wsiąknąć w ziemię: agencja podaje średnie zmniejszenie o 56% z rurą i o 89% bez niej. Miasta z dużymi programami liczą zamiast tego powierzchnię lub objętość, na przykład zazielenione akry w Filadelfii czy metry sześcienne rocznie w Cardiff.',
      'Nie każda liczba to bezpośredni pomiar samych ogrodów deszczowych. W Burnsville i Seattle mierzono wodę odpływającą z ulic. Liczba przelewów w Filadelfii to średnia roczna z raportu dla organu nadzoru i obejmuje duże prace inżynieryjne obok zielonej infrastruktury, więc nie można jej w całości przypisać ogrodom deszczowym. 40 000 metrów sześciennych w Cardiff to średnia roczna podana przez projekt, a nie opublikowana seria pomiarów.',
    ],
    limits: [
      'Ogrody deszczowe zależą od gruntu. W Burnsville była piaszczysta gleba i łagodne zbocza, które dobrze im służyły. W Grangetown grunt był skażony i słabo przepuszczał wodę, więc każdy ogród trzeba było uszczelnić od spodu i odwadniać rurą. W ciężkiej glinie woda może stać zbyt długo, a na stromych lub wąskich ulicach może zabraknąć dla nich miejsca.',
      'Potrzebują też opieki. Agencja zauważa, że w pierwszym roku może obumrzeć do 10% roślin i że wloty trzeba sprawdzać i oczyszczać z mułu, zwłaszcza w porze deszczowej. Ogród wypełniony osadem lub liśćmi przestaje działać. Ogrody deszczowe radzą sobie z częstymi, zwykłymi deszczami. Na rzadką nawałnicę miasto wciąż potrzebuje kanalizacji, zbiorników i bezpiecznych dróg dla wody powodziowej.',
    ],
    sources: [
      {
        label: 'Agencja Ochrony Środowiska Stanów Zjednoczonych: najlepsze praktyki dla wód opadowych, bioretencja (ogrody deszczowe) (grudzień 2021 roku, po angielsku)',
        url: 'https://www.epa.gov/system/files/documents/2021-11/bmp-bioretention-rain-gardens.pdf',
      },
      {
        label: 'Agencja Ochrony Środowiska Stanów Zjednoczonych: przebudowa odwodnienia w Burnsville w Minnesocie (archiwum, po angielsku)',
        url: 'https://19january2021snapshot.epa.gov/sites/static/files/documents/Burnsville_MN.pdf',
      },
      {
        label: 'Przedsiębiorstwo komunalne Seattle: projekt „Alternatywy dla krawędzi ulicy” (po angielsku)',
        url: 'https://www.seattle.gov/utilities/neighborhood-projects/street-edge-alternatives',
      },
      {
        label: 'Horner i Chapman, Uniwersytet Waszyngtoński: pomiary naturalnego systemu odwodnienia przy 110. Ulicy, z podsumowaniem pomiarów w Viewlands i przy 2. Alei Północno-Zachodniej (raport dla przedsiębiorstwa komunalnego Seattle, wrzesień 2007 roku, po angielsku)',
        url: 'https://waterboards.ca.gov/losangeles/water_issues/programs/stormwater/municipal/ventura_ms4/CommentLetters/AttachNRC/Chapman%20and%20Horner%20-%20110th%20monitoring%20report.pdf',
      },
      {
        label: 'Wydział Wodny Filadelfii: roczny raport o kanalizacji ogólnospławnej i wodach opadowych za rok budżetowy 2026 (po angielsku)',
        url: 'https://water.phila.gov/wp-content/uploads/files/fy26-npdes-annual-report.pdf',
      },
      {
        label: 'Wydział Wodny Filadelfii: 15 lat programu „Zielone miasto, czyste wody” (po angielsku)',
        url: 'https://water.phila.gov/drops/15-years-of-green-city-clean-waters/',
      },
      {
        label: 'Susdrain, brytyjska sieć zrównoważonego odwodnienia: „Bardziej zielony Grangetown”, Cardiff, studium przypadku (po angielsku)',
        url: 'https://www.susdrain.org/case-studies/pdfs/greener_grangetown_case_study_lightv2.pdf',
      },
    ],
  },
  'district-heating': {
    title: 'Ciepło sieciowe',
    hook: grid['district-heating'].fix,
    imageAlt: grid['district-heating'].imageAlt,
    caption:
      'Spalarnia Amager Bakke w Kopenhadze. Sieci ciepła sieciowego mogą odbierać ciepło z takich zakładów i przesyłać je do budynków izolowanymi rurami.',
    credit: 'Zdjęcie: Kritzolina, Wikimedia Commons',
    licenseLabel: 'Creative Commons Uznanie autorstwa na tych samych warunkach 4.0 Międzynarodowa',
    what: [
      'Ciepło sieciowe powstaje w jednej lub kilku centralnych ciepłowniach i trafia jako gorąca woda izolowanymi rurami zasilającymi i powrotnymi do wielu budynków. Wymiennik ciepła w każdym budynku przekazuje ciepło do miejscowych grzejników albo ogrzewania podłogowego. Pierwszy komercyjny system tego rodzaju uruchomiono w Nowym Jorku w 1877 roku. Nowoczesne sieci mogą też łączyć magazyny, pompy ciepła i kilka źródeł ciepła na tych samych rurach.',
      'Ciepło może pochodzić z elektrociepłowni, spalarni odpadów, przemysłu, centrów danych, odwiertów geotermalnych, pól kolektorów słonecznych albo dużych pomp ciepła. Wynik klimatyczny zależy od tego źródła. Sieć zasilana ciepłem odpadowym albo czystą energią zmniejsza zużycie paliwa; sieć zasilana węglem nadal spala węgiel.',
    ],
    why: [
      'Raport Międzynarodowej Agencji Energetycznej Renewables in District Energy, opublikowany 10 czerwca 2026 roku, podaje, że energia sieciowa pokrywa około 10% światowego końcowego zużycia energii na ciepło. Ciepło sieciowe obsługuje ponad 600 milionów ludzi, a światowe sieci mają ponad milion kilometrów długości. Ilość ciepła dostarczonego przez ciepło sieciowe wzrosła o około 35% od 2010 roku.',
      'Ten sam raport stwierdza, że ciepło sieciowe nadal w dużej mierze opiera się na paliwach kopalnych. Węgiel daje około połowy światowej produkcji ciepła sieciowego, a gaz ziemny blisko jedną trzecią. Odnawialne źródła dostarczają obecnie tylko 7% światowego ciepła sieciowego. We wcześniejszej nocie Międzynarodowej Agencji Energetycznej podano, że w Danii ciepło sieciowe pokrywa 65% zapotrzebowania na ciepło w budynkach.',
      'Komentarz Międzynarodowej Agencji Energetycznej z 2025 roku dodaje, że ciepło odpadowe z centrów danych, przemysłu albo ścieków może ogrzewać mieszkania i biura, jeśli sieć przebiega wystarczająco blisko. W Sztokholmie ponad 20 centrów danych już pokrywa 1,5% zapotrzebowania na ciepło sieciowe.',
    ],
    read: [
      'Wartość 10% to udział w światowym zużyciu ciepła, a nie udział w każdym mieście. Udziały są znacznie wyższe w Europie Północnej i Wschodniej, w Rosji i w Chinach. Milion kilometrów to długość światowych rur ciepła sieciowego, a nie długość sieci jednego miasta.',
      'Dostawy ciepła od 2010 roku wzrosły o około 35%, a liczba obsługiwanych osób nadal rośnie. Przy obecnej polityce Międzynarodowa Agencja Energetyczna oczekuje około 650 milionów odbiorców ciepła sieciowego do 2030 roku.',
    ],
    limits: [
      'Sieci są drogie w wykopie i najlepiej działają tam, gdzie zapotrzebowanie na ciepło jest gęste. Wysoka temperatura zasilania i starzejące się rury utrudniają przyłączanie niskotemperaturowych źródeł odnawialnych i ciepła odpadowego. Moce kopalne prawdopodobnie pozostaną do pokrycia szczytu i rezerwy w czasie przejścia. Sieć rur nie zastępuje ocieplenia budynków, które obsługuje.',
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
    title: 'Chłód sieciowy',
    hook: grid['district-cooling'].fix,
    imageAlt: grid['district-cooling'].imageAlt,
    caption:
      'Zakład chłodu sieciowego KLCC w Kuala Lumpur w 2013 roku. Takie zakłady przygotowują schłodzoną wodę w jednym miejscu i przesyłają ją izolowanymi rurami do pobliskich budynków.',
    credit: 'Zdjęcie: naim fadil, Wikimedia Commons',
    licenseLabel: 'Creative Commons Uznanie autorstwa na tych samych warunkach 2.0 Ogólna',
    what: [
      'Chłód sieciowy przygotowuje schłodzoną wodę w centralnym zakładzie i przesyła ją rurami do wielu budynków, gdzie chłodzi powietrze w pomieszczeniach. Właściciele budynków nie potrzebują wtedy pełnej instalacji chłodniczej na każdym dachu. Kopenhaskie Centrum Efektywności Energetycznej Programu Narodów Zjednoczonych ds. Środowiska opisuje energię sieciową jako wspólną sieć, która może dostarczać ciepło, chłód albo ciepłą wodę kilku budynkom jednej dzielnicy.',
      'Międzynarodowa Agencja Energetyczna podaje, że chłód sieciowy jest słabiej rozwinięty niż ciepło sieciowe, ale rozszerza się poza Bliski Wschód. Jest najbardziej opłacalny tam, gdzie zapotrzebowanie na chłód jest gęste, duże budynki stoją blisko siebie, a miasto może zaplanować wspólne rury.',
    ],
    why: [
      'SP Group, największy operator chłodu sieciowego w Singapurze, nazywa sieć Marina Bay największą na świecie podziemną siecią chłodu sieciowego. Firma podaje, że od 2006 roku sieć nie miała przerw w dostawie, obecnie obsługuje 28 budynków i rozszerza się do 50 budynków do 2030 roku. Podaje też, że sieć zmniejsza emisje dwutlenku węgla o prawie 22 000 ton rocznie.',
      'Program Narodów Zjednoczonych ds. Środowiska informuje, że nowoczesne systemy energii sieciowej mogą dawać nawet o 50% mniejsze zużycie energii pierwotnej na ogrzewanie i chłodzenie. W Radźkocie w Indiach projekt chłodu sieciowego w planie inteligentnego miasta wyceniono na 49 milionów dolarów amerykańskich i oczekuje się, że zaoszczędzi do 50% dwutlenku węgla i energii elektrycznej oraz obniży szczytowe zapotrzebowanie nawet o 30 megawatów.',
    ],
    read: [
      'Liczby 28 budynków i rozszerzenia do 50 budynków do 2030 roku to dane SP Group dla Marina Bay, a nie suma światowa. Liczba 22 000 ton to szacunek operatora dotyczący emisji dwutlenku węgla unikniętych co roku w tej sieci.',
      'Wartość 50% energii pierwotnej to górna ocena dla nowoczesnych systemów energii sieciowej jako klasy, a nie zmierzony wynik każdego zakładu. Oszczędności w Radźkocie to oczekiwania projektu, a nie zakończony audyt.',
    ],
    limits: [
      'Chłód sieciowy nadal potrzebuje energii elektrycznej do napędu chłodziarek, więc wynik klimatyczny zależy od tego, jak ten prąd powstaje. Rury są drogie w układaniu w już zbudowanym mieście. Sieć schłodzonej wody nie naprawia nieszczelnej przegrody budynku i jest mniej użyteczna tam, gdzie obciążenia chłodnicze są małe i rozproszone.',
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
    title: 'Miasta gąbki',
    hook: grid['sponge-cities'].fix,
    imageAlt: grid['sponge-cities'].imageAlt,
    caption:
      'Obsadzone biokoryto i wycięcia w krawężniku przy miejskiej ulicy. Deszcz z jezdni wchodzi do niecki, zwalnia i wsiąka w glebę i żwir, zamiast od razu pędzić do kanału.',
    credit: 'Zdjęcie: Eric Fischer, Wikimedia Commons',
    licenseLabel: 'Creative Commons Uznanie autorstwa 2.0 Ogólna',
    what: [
      'Miasto gąbkę planuje się tak, by deszcz był zatrzymany, wchłonięty i oczyszczony blisko miejsca opadu, a potem powoli odprowadzony. Bank Światowy opisuje to podejście jako środki przyrodnicze, które naśladują naturalny obieg wody: przepuszczalne drogi i parkingi, obsadzone ogrody deszczowe, zielone dachy i sztuczne mokradła, używane razem ze zwykłymi rurami i kanałami. Biokoryta to długie obsadzone rynny wzdłuż ulic, które wykonują tę samą pracę w wąskim pasie.',
      'Agencja Ochrony Środowiska Stanów Zjednoczonych nazywa zieloną infrastrukturą systemy roślin i gleby, przepuszczalne nawierzchnie, zbieranie deszczówki i zieleń, które magazynują, wchłaniają albo odparowują wody opadowe i zmniejszają dopływ do kanalizacji. Sztuczne mokradła utrzymują płytką warstwę wody, osadzają brud i pobierają składniki odżywcze, zanim woda popłynie dalej. Parki i mokradła retencyjne dają miastu miejsce na burzę, której jeden ogród deszczowy nie utrzyma.',
    ],
    why: [
      'Chiny rozpoczęły program miast gąbek w 2014 roku po ciężkich powodziach. Bank Światowy podaje, że powodzie już regularnie występują w 641 z 654 największych miast Chin. Szesnaście miast pilotażowych wybrano w 2015 roku i kolejne 14 w 2016 roku. Celem krajowym jest, by do 2030 roku 80 procent terenów miejskich działało jak gąbka, po wcześniejszym celu 20 procent do 2020 roku. Koszty jednostkowe szacowano na od 15 do 22 milionów dolarów amerykańskich za kilometr kwadratowy, a w miastach takich jak Pekin i Szanghaj wyżej. Rozszerzenie programu szacowano na 1 bilion dolarów amerykańskich do 2030 roku.',
      'Ten sam przegląd Banku Światowego podaje, że podczas ulewy 25 maja 2018 roku w Szanghaju kałuże zniknęły w pilotażowych osiedlach, które łączyły przepuszczalne nawierzchnie i parkingi, zielone dachy i sztuczne mokradła. W Shenzhen prace na rzece Futian podniosły standard ochrony przeciwpowodziowej z okresu powtarzalności 20 lat do okresu 100 lat. To zgłoszone wyniki projektów, a nie twierdzenie, że każdy środek gąbki zatrzymuje każdą powódź.',
      'Kopenhaskie Centrum Klimatyczne Programu Narodów Zjednoczonych ds. Środowiska opisuje Zhenjiang nad Jangcy w prowincji Jiangsu jako przykład miasta gąbki. Po październiku 2015 roku miasto wymagało, by odpowiednie nowe projekty spełniały standardy miasta gąbki. Centrum podaje projekty o powierzchni około 19 kilometrów kwadratowych wokół jednego jeziora i trzech rzek oraz około 200 milionów dolarów amerykańskich zebranych w partnerstwie publiczno-prywatnym na planowany okres 23 lat. Przepuszczalne nawierzchnie i tereny naturalne opisano jako środki, które wchłaniają wodę, zasilają wody podziemne i pomagają chłodzić miasto podczas fal upałów.',
    ],
    read: [
      'Liczba 80 procent to zgłoszony cel Chin na 2030 rok, a nie zmierzony udział już przebudowanych ulic. Liczba 20 procent była wcześniejszym celem na 2020 rok. Powierzchnia 19 kilometrów kwadratowych w Zhenjiang to powierzchnia projektów, o których mówi centrum klimatyczne, a nie całe miasto.',
      'Środki gąbki działają przy zwykłym i silnym deszczu, zmniejszając szczytowy spływ i brudny odpływ. Standard ochrony przed powodzią na 20 albo 100 lat opisuje, jak rzadką powódź rzeczną mają wytrzymać budowle. Zniknięcie kałuż w pilotażowej dzielnicy to wynik lokalny. Nie oznacza, że całe miasto zostało suche.',
    ],
    limits: [
      'Miasto gąbka nadal potrzebuje rur, pomp i bezpiecznych dróg dla skrajnych powodzi. Ogrody deszczowe i przepuszczalne nawierzchnie zatykają się, jeśli nie są zamiatane i pielone, i słabo działają na stromej glinie albo tam, gdzie grunt jest już mokry. Bank Światowy zauważa, że finansowanie pozostaje głównym ograniczeniem, bo po centralnych grantach pilotażowych większość kosztów spada na władze lokalne i partnerów. Zielone ulice potrzebują też ziemi, którą gęste miasta często oddają ruchowi i parkingom.',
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
    title: 'Chłodzenie ulic',
    hook: grid['street-cooling'].fix,
    imageAlt: grid['street-cooling'].imageAlt,
    caption:
      'Ulica mieszkaniowa pod zwartą koroną dojrzałych drzew w Sacramento w Kalifornii. Cień zasłania słońce przed nawierzchnią i przed ludźmi idącymi poniżej.',
    credit: 'Zdjęcie: Treefan86, Wikimedia Commons',
    licenseLabel: 'Creative Commons Uznanie autorstwa na tych samych warunkach 4.0 Międzynarodowa',
    what: [
      'Chłodzenie ulic to zestaw zmian, które utrzymują otwarte przestrzenie miasta zdatne do życia w upale: korona drzew, konstrukcje cienia takie jak markizy i zadaszenia, chłodne albo odbijające dachy i nawierzchnie oraz korytarze chłodu, które łączą parki, drzewa i wodę, by cień i ruch powietrza przechodziły przez dzielnicę. Światowa Organizacja Meteorologiczna wymienia zacienione miejsca publiczne, drzewa miejskie oraz odbijające dachy i powierzchnie wśród praktycznych kroków, które czynią miasta bezpieczniejszymi w skrajnym upale.',
      'Drzewa chłodzą cieniem i oddawaniem wody. Agencja Ochrony Środowiska Stanów Zjednoczonych podaje, że jeden przegląd 308 badań wykazał, iż lasy miejskie były średnio o 1,6 °C chłodniejsze niż miejskie tereny bez zieleni, a drzewa miejskie mogą pochłaniać od 15 do 27 procent rocznych opadów. Chłodne dachy i nawierzchnie zostają chłodniejsze, bo odbijają więcej światła słonecznego albo, w niektórych nawierzchniach, zatrzymują wodę, która paruje.',
    ],
    why: [
      'Światowa Organizacja Zdrowia podaje, że miasta śródlądowe mogą być od 3 do 5 °C gorętsze niż otaczające tereny wiejskie z powodu dużych połaci betonu i braku zieleni. Przewodnik z 2021 roku Kopenhaskiego Centrum Klimatycznego Programu Narodów Zjednoczonych ds. Środowiska mówi, że miejska wyspa ciepła może czynić duże miasta od 3 do 12 °C cieplejszymi niż wieś, a różnica często jest większa nocą. Raport Międzynarodowej Agencji Energetycznej o emisjach z chłodzenia przytacza wartości około 3 °C i więcej w gorące dni oraz do 12 °C wieczorem i zauważa, że do 10 procent miejskiego zapotrzebowania na prąd może iść na wyrównanie wyspy ciepła.',
      'Ten sam raport Międzynarodowej Agencji Energetycznej mówi, że czysty biały dach, który odbija 80 procent światła słonecznego, zostaje około 30 °C chłodniejszy niż szary dach, który odbija tylko 20 procent, w typowe słoneczne letnie popołudnie. Raport Międzynarodowej Agencji Energetycznej The Future of Cooling dodaje, że klimatyzacja może podnosić temperaturę nocną o ponad 1 °C w niektórych miastach, bo urządzenia wyrzucają ciepło z wnętrz na ulicę. Parki, ogrody i bardziej odbijające powierzchnie są wymienione wśród odpowiedzi.',
      'Organizacja RMI, pisząc o podręczniku Programu Narodów Zjednoczonych ds. Środowiska Beating the Heat, podaje, że miasta nagrzewają się dwa razy szybciej niż średnie tempo światowe z powodu wyspy ciepła i że zapotrzebowanie na energię do chłodzenia pomieszczeń ma się potroić od 2016 do 2050 roku. Światowa Organizacja Zdrowia podaje około 489 000 zgonów związanych z upałem rocznie od 2000 do 2019 roku. Badanie 93 miast europejskich w czasopiśmie The Lancet oszacowało, że podniesienie pokrycia drzewami do 30 procent zapobiegłoby 2 644 przedwczesnym zgonom latem 2015 roku.',
    ],
    read: [
      'Liczby wyspy ciepła opisują różnicę między miastem a wsią, a nie obietnicę, że jedna obróbka ulicy zamknie tę różnicę. Zakres Światowej Organizacji Zdrowia od 3 do 5 °C dotyczy miast śródlądowych średnio. Zakres od 3 do 12 °C w przewodniku centrum klimatycznego dotyczy dużych miast i obejmuje noc. Temperatura powierzchni białego dachu może spaść o dziesiątki stopni, podczas gdy powietrze na ulicy zmienia się znacznie mniej.',
      'Liczba 2 644 zgonów z badania The Lancet to modelowany zysk zdrowotny dla 93 miast europejskich w jedno lato, a nie liczba już uratowanych istnień. Liczba 1,6 °C to średnia z wielu badań lasów miejskich, a nie wynik posadzenia jednego rzędu młodych drzew.',
    ],
    limits: [
      'Drzewa potrzebują lat, gleby, wody i opieki, a wiele drzew ulicznych wcześnie ginie. Konstrukcje cienia pomagają szybciej, ale nie chłodzą powietrza tak jak duży park. Odbijające nawierzchnie mogą czynić ulicę gorętszą dla człowieka w południe, nawet gdy powierzchnia zostaje chłodniejsza, więc cień nadal jest potrzebny. Chłodzenie ulicy nie zastępuje wody pitnej, chłodnych pomieszczeń i ostrzeżeń przed upałem podczas groźnej fali ciepła. Dzielnice o niższych dochodach często mają mniej drzew i więcej ciemnych powierzchni, więc miejsce, gdzie dodaje się chłodzenie, jest pytaniem o sprawiedliwość, a nie tylko o temperaturę.',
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
