import type { MapCopy } from '../data/maps';
import { cite } from '../data/sources';

export const pl: Record<string, MapCopy> = {
  'armed-conflict-events': {
    title: 'Zdarzenia przemocy politycznej',
    hook: 'Gdzie zarejestrowano starcia zbrojne i protesty, nie wyrok, kto ma rację.',
    description:
      'Baza zdarzeń konfliktów zbrojnych zbiera geolokalizowane doniesienia o bitwach, wybuchach, przemocy wobec cywilów, zamieszkach i protestach. Publiczny pulpit i lista obserwacyjna konfliktów pokazują niedawne wzory. Ta karta jest wejściem do żywego zbioru, nie kopią każdego punktu.',
    howToRead:
      'Czytaj to jako mapę zgłoszonych zdarzeń. Gęste skupiska oznaczają więcej zarejestrowanych incydentów, nie automatycznie „najgorszy kraj” ani ranking moralny. Okres ma znaczenie: ostatni miesiąc to nie ostatnia dekada.',
    caveats:
      'Pokrycie zależy od lokalnych relacji, języka i dostępu. Niektóre wojny są niedoszacowane; niektóre protesty widać mocniej. Ta baza nie rozstrzyga, która strona jest legalna. Pinezka to nie spis wszystkich zgonów.',
    licenseNote:
      'Dane bazy zdarzeń konfliktów zbrojnych można używać z przypisaniem według ich warunków; nie hostujemy ich bazy zdarzeń. Otwórz ich mapę. Nie zgrywaj i nie publikuj ich pełnego strumienia z tej strony.',
    imageAlt:
      'Ciemna mapa świata z czerwonymi i pomarańczowymi punktami w znanych regionach raportowania konfliktów, opisana jako przegląd Fix Planet',
  },
  'battle-related-deaths': {
    title: 'Zgony związane z walką',
    hook: 'Szacunki Uppsalskiego programu danych o konfliktach liczby ludzi zabitych w zorganizowanym konflikcie zbrojnym, do porównań w czasie.',
    description:
      'Uppsala Conflict Data Program rejestruje konflikty z udziałem państwa, bez państwa i przemoc jednostronną, potem szacuje zgony związane z walką. Our World in Data publikuje szeregi jako wykresy i mapy z dokumentacją.',
    howToRead:
      'Rok dla kraju to szacunek zgonów według definicji Uppsalskiego programu danych o konfliktach, nie „wszyscy poszkodowani przez wojnę”. Porównuj trendy, nie ranking jednego roku. Strona Our World in Data o wojnie i pokoju jest czytelnym wejściem.',
    caveats:
      'Definicje pomijają wiele szkód cywilnych (przesiedlenia, głód, choroby). Wczesne lata i zamknięte środowiska są niepewne. Liczby się rewiduje. To nie mapa tego, kto wojnę zaczął.',
    licenseNote:
      'Uppsalski program danych o konfliktach zezwala na użytek niekomercyjny z cytatem. Wykresy Our World in Data zwykle są CC BY. Linkujemy zamiast przerysowywać ich choropleth.',
    imageAlt:
      'Mapa Our World in Data zgonów w konfliktach zbrojnych: blady ląd, Ukraina oraz kilka krajów Afryki i Azji na pomarańczowo i czerwono',
  },
  'global-peace-index': {
    title: 'Globalny indeks pokoju',
    hook: 'Ranking pokojowości krajów od Instytutu Ekonomii i Pokoju: złożony wynik, nie pinezki bazy zdarzeń konfliktów zbrojnych i nie werdykt «kto ma rację».',
    description: 'Globalny indeks pokoju (Instytut Ekonomii i Pokoju, serwis Vision of Humanity) porównuje kraje złożonym indeksem pokoju.',
    whyOnShelf: 'Inny obiekt niż baza zdarzeń konfliktów zbrojnych i Uppsalski program danych o konfliktach (zgony bojowe).',
    howToRead: 'Kolor: pasmo rankingu, nie wyrok sądu. Otwierać mapę i raport indeksu.',
    caveats: 'Złożony wynik, nie pinezki bazy zdarzeń konfliktów zbrojnych i nie werdykt «kto ma rację».',
    licenseNote: 'Podgląd: przegląd Fix Planet, nie oficjalna grafika wydawcy.',
    imageAlt:
      'Przegląd Fix Planet: zieleń: pasmo bardziej pokojowe, czerwień, mniej pokojowe, szara ziemia bez klasy. To nie grafika Vision of Humanity i nie wyniki indeksu.',
  },
  'fragile-states-index': {
    title: 'Indeks państw kruchych',
    hook: 'Oceny kruchości państw według nacisku i spójności, ryzyko kruchości, nie ofiary bojowe i nie ranking pokoju.',
    description: 'Indeks państw kruchych (Fundusz na rzecz Pokoju): porównawcza skala nacisku na państwo i spójności.',
    whyOnShelf: 'Nie mapa bazy zdarzeń konfliktów zbrojnych i nie Globalny indeks pokoju.',
    howToRead: 'Patrzeć methodology i global data.',
    caveats: 'Wysoki wynik to nie wyrok ani prognoza wojny na jutro.',
    licenseNote: 'Podgląd: przegląd Fix Planet, nie oficjalna grafika wydawcy.',
    imageAlt:
      'Przegląd Fix Planet: ciemniej: wyższa kruchość na tym schemacie, jaśniej, niższa, średni ton bez klasy. To nie mapa Funduszu na rzecz Pokoju i nie wyniki indeksu.',
  },
  'military-expenditure-sipri': {
    title: 'Wydatki wojskowe (Sztokholmski Międzynarodowy Instytut Badań nad Pokojem)',
    hook: 'Porównywalne serie wydatków wojskowych krajów od Sztokholmskiego Międzynarodowego Instytutu Badań nad Pokojem, budżety i obciążenie, nie pinezki zdarzeń i nie katalog uzbrojenia.',
    description: 'Milex (Sztokholmski Międzynarodowy Instytut Badań nad Pokojem): wydatki, nie «kto zaczął wojnę» i nie liczba ofiar według Uppsalskiego programu danych o konfliktach.',
    whyOnShelf: 'Nie mylić z bazą transferów broni Sztokholmskiego Międzynarodowego Instytutu Badań nad Pokojem.',
    howToRead:
      'Interaktywny milex.sipri.org w sprawdzeniu nie odpowiedział, opierać się na sipri.org/databases/milex i notę informacyjną.',
    caveats: 'Wysokie wydatki nie oznaczają agresora.',
    licenseNote: 'Podgląd: przegląd Fix Planet, nie oficjalna grafika wydawcy.',
    imageAlt:
      'Przegląd Fix Planet: ciemniejszy błękit, wyższy poziom wydatków wojskowych, jaśniejszy ląd bez klasy. To nie okładka rocznika Sztokholmskiego Międzynarodowego Instytutu Badań nad Pokojem i nie liczby Milex.',
  },
  'conflict-barometer-hiik': {
    title: 'Barometr konfliktów (Heidelberski Instytut Badań nad Konfliktami Międzynarodowymi)',
    hook: 'Roczna intensywność konfliktów według krajów i regionów od Heidelberskiego Instytutu Badań nad Konfliktami Międzynarodowymi, klasy intensywności, nie pinezki zdarzeń i nie sumy ofiar.',
    description: 'Barometr konfliktów Heidelberskiego Instytutu Badań nad Konfliktami Międzynarodowymi koduje intensywność konfliktów politycznych za rok.',
    whyOnShelf: 'Inny obiekt niż baza zdarzeń konfliktów zbrojnych i Uppsalski program danych o konfliktach.',
    howToRead: 'Otwierać aktualny PDF i mapy instytutu.',
    caveats:
      'Klasa intensywności to nie rezolucja ONZ. Zamiana na mapę misji pokojowych ONZ niepotrzebna: strona instytutu odpowiada kodem 200.',
    licenseNote: 'Podgląd: przegląd Fix Planet, nie oficjalna grafika wydawcy.',
    imageAlt:
      'Przegląd Fix Planet: głęboka czerwień: orientacja natężenia wojny, pomarańcz, inna przemoc, szara ziemia bez klasy. To nie okładka barometru konfliktów i nie pinezki bazy zdarzeń konfliktów zbrojnych.',
  },
  'language-families': {
    title: 'Rodziny językowe świata',
    hook: 'Lingwistyczna mapa spokrewnionych języków: przybliżenie geografii etnolingwistycznej, nie spis ludów.',
    description:
      'Glottolog Instytutu Maxa Plancka klasyfikuje języki świata i pokazuje je na mapie. WALS to pokrewny naukowy atlas cech strukturalnych. Oba dotyczą języków, nie politycznej etniczności.',
    howToRead:
      'Kolory i punkty oznaczają rodziny lub języki, zwykle w punkcie odniesienia. Duża plama jednego koloru nie znaczy jednej „grupy etnicznej”, jednej opinii ani jednego państwa. Wielu ludzi jest wielojęzycznych; wiele tożsamości nie jest językowych.',
    caveats:
      'Mapy etnolingwistyczne są sporne. Granice kolonialne, przymusowa asymilacja i samoidentyfikacja przecinają drzewa języków. To szkic naukowy wspólnot mowy, nigdy twierdzenie o krwi, lojalności czy terytorium.',
    licenseNote:
      'Treści Glottolog zwykle są CC BY. Interaktywna mapa jest ich: otwórz ją. Komercyjnego atlasu Ethnologue nie hostujemy.',
    imageAlt:
      'Kolorowa mapa świata rodzin językowych: turkusowy indoeuropejski, pomarańczowy afroazjatycki, zielony nigero-kongijski, magenta chińsko-tybetański, bordowy austronezyjski',
  },
  'world-religions': {
    title: 'Skład religijny według krajów',
    hook: 'Szacunki Pew, jak ludzie określają swoją religię: przynależność, nie pobożność i nie mapa „cywilizacji”.',
    description:
      'Ośrodek Badawczy Pew publikuje szacunki składu religijnego krajów (chrześcijanie, muzułmanie, hinduiści, buddyści, żydzi, religie ludowe, osoby bez afiliacji i inni), w tym opracowanie 2010-2050. To szacunki identyfikacji z ankiet i spisów.',
    howToRead:
      'Etykieta większości w kraju to szacunek statystyczny. Mniejszości i tak tam mieszkają. „Bez afiliacji” to nie jedna kultura. Granice państw słabo trzymają wiarę. Korzystaj z tabel Pew, nie z hasła.',
    caveats:
      'Mapy religii są politycznie wrażliwe. Państwa czasem karzą albo zawyżają przynależność. Ankiety gospodarstw pomijają ukrytą praktykę. Nie czytaj tego jako rankingu cnoty ani prognozy konfliktu. Kartografii Pew nie hostujemy.',
    licenseNote:
      'Pew zezwala cytować ustalenia z linkiem. Ich mapy i grafiki zostają ich. Otwórz źródłowe opracowanie zamiast kopiować szatę.',
    imageAlt:
      'Kolorowa mapa regionów większości religijnej: fiolet chrześcijański, zieleń islamu, pomarańcz hinduizmu, żółć buddyzmu, szarość niezwiązanych',
  },
  'homicide-rates': {
    title: 'Wskaźniki umyślnych zabójstw',
    cardMeta:
      'Biuro Narodów Zjednoczonych ds. Narkotyków i Przestępczości oraz Our World in Data, 2019-2023.',
    gridSource: {
      label: 'Biuro Narodów Zjednoczonych ds. Narkotyków i Przestępczości, badanie umyślnych zabójstw',
      url: 'https://www.unodc.org/unodc/en/data-and-analysis/global-study-on-homicide.html',
    },
    hook: 'Porównywalne wskaźniki umyślnych zabójstw Biura Narodów Zjednoczonych ds. Narkotyków i Przestępczości, jedna miara przemocy.',
    description:
      'Biuro Narodów Zjednoczonych ds. Narkotyków i Przestępczości zbiera statystyki umyślnych zabójstw ze źródeł wymiaru sprawiedliwości i zdrowia publicznego. Our World in Data robi z porównywalnego szeregu mapę i wykres. Zabójstwo jest spójniej definiowane niż rozbój czy przestępczość w ogóle.',
    howToRead:
      'Zwykła jednostka to umyślne zabójstwa na 100 000 osób rocznie. Wysokie wskaźniki często skupiają się w miastach lub korytarzach, nie równomiernie w kraju. Porównuj zbliżone lata; ewidencja się zmienia.',
    caveats:
      'Niedorejestrowanie, definicje prawne i braki lat różnią się. Zgony w konflikcie liczy osobno Uppsalski program danych o konfliktach. Miniatura pokazuje wskaźniki krajów.',
    licenseNote:
      'Produkty statystyczne Biura Narodów Zjednoczonych ds. Narkotyków i Przestępczości zwykle można używać z przypisaniem. Wykresy Our World in Data zwykle są na licencji Creative Commons, uznanie autorstwa. Otwórz ich mapę, żeby zobaczyć aktualną warstwę.',
    imageAlt:
      'Mapa Our World in Data wskaźników zabójstw: żółto-pomarańczowy ląd, ciemniejsza czerwień w części Ameryki Łacińskiej i południowej Afryki',
    sources: [
      {
        label:
          'Biuro Narodów Zjednoczonych ds. Narkotyków i Przestępczości: badanie umyślnych zabójstw',
        url: 'https://www.unodc.org/unodc/en/data-and-analysis/global-study-on-homicide.html',
      },
      {
        label: 'Our World in Data: wskaźniki umyślnych zabójstw (Homicides)',
        url: 'https://ourworldindata.org/homicides',
      },
    ],
  },
  'organized-crime-index': {
    title: 'Globalny indeks przestępczości zorganizowanej',
    cardMeta:
      'Globalna inicjatywa przeciwko transnarodowej przestępczości zorganizowanej, indeks 2025, ocena za 2024.',
    gridSource: {
      label: 'Globalna inicjatywa przeciwko transnarodowej przestępczości zorganizowanej, indeks 2025',
      url: 'https://ocindex.net/2025/',
    },
    hook: 'Oceny krajów dla rynków przestępczych, aktorów i odporności: ekspercka mapa cieplna przestępczości zorganizowanej.',
    description:
      'Globalna inicjatywa przeciwko transnarodowej przestępczości zorganizowanej ocenia 193 państwa członkowskie Organizacji Narodów Zjednoczonych pod względem przestępczości, rynków i aktorów, oraz odporności. Publiczne narzędzie to ocindex.net. Edycja 2025 jest trzecia; rok oceny to 2024. Ta karta prowadzi do tego eksperckiego kompozytu.',
    whyOnShelf:
      'Przestępczość zorganizowana i odporność opisują rynki, aktorów i zdolność państwa do przeciwdziałania.',
    howToRead:
      'Wynik kraju to kompozyt ekspercki. Rynki, aktorzy i odporność to osobne filary. Aktualną warstwę otwórzcie na oficjalnej mapie cieplnej ocindex.net.',
    caveats:
      'To ocena ekspercka, nie spis przestępstw. Definicje i gęstość dowodów się różnią. Wynik rynku i wskaźnik zabójstw liczy się osobno.',
    licenseNote:
      'Zdjęcie: Philippe Alès, kontenerowiec w Hawrze (licencja Creative Commons, uznanie autorstwa i na tych samych warunkach, wersja 3.0). Mapa cieplna indeksu jest na ocindex.net.',
    imageAlt:
      'Kontenerowiec i suwnice w Hawrze. Na zdjęciu jest port, a mapa cieplna Globalnego indeksu przestępczości zorganizowanej jest opublikowana osobno.',
  },
  'corruption-perceptions-index': {
    title: 'Indeks percepcji korupcji',
    cardMeta: 'Transparency International, Indeks percepcji korupcji 2025.',
    gridSource: {
      label: 'Transparency International, Indeks percepcji korupcji 2025',
      url: 'https://www.transparency.org/en/cpi/2025',
    },
    hook: 'Postrzegana korupcja w sektorze publicznym w skali od 0 do 100, z ankiet ekspertów i biznesu: miara ryzyka rządzenia.',
    description:
      'Indeks percepcji korupcji 2025 organizacji Transparency International porządkuje kraje według postrzeganej korupcji w sektorze publicznym. Skala od 0 (wysoce skorumpowany) do 100 (bardzo czysty) łączy ankiety ekspertów i biznesu. Our World in Data publikuje szereg jako otwartą mapę. To kompozyt ryzyka rządzenia.',
    whyOnShelf:
      'Postrzegana korupcja w sektorze publicznym pokazuje ryzyko rządzenia według ankiet ekspertów i biznesu.',
    howToRead:
      'Wynik to kompozyt percepcji. Etykieta roku to rok edycji indeksu (tu 2025), niekoniecznie rok kalendarzowy każdej ankiety. Wyżej znaczy czyściej. Porównujcie bliskie edycje; zmiana o jeden-dwa punkty bywa szumem. Oficjalne wyniki są na stronie Transparency International; interaktywna mapa jest u Our World in Data.',
    caveats:
      'Brak kraju oznacza, że pozostaje on poza rankingiem. Doświadczenie łapówek w gospodarstwach to inny szereg. Miniatura pokazuje wyniki indeksu.',
    licenseNote:
      'Hostujemy przyciętą mapę krajową indeksu 2025 z Wikimedia Commons (Cnscrptr i ConnerMiner, licencja Creative Commons: uznanie autorstwa i na tych samych warunkach, wersja 4.0) na podstawie danych Transparency International. Our World in Data publikuje indeks jako otwartą mapę (licencja Creative Commons, uznanie autorstwa). Edycja jest na stronie Transparency International za 2025 rok.',
    imageAlt:
      'Mapa świata według Indeksu percepcji korupcji 2025: chłodniejsza zieleń tam, gdzie postrzegana korupcja jest niższa, cieplejsza czerwień tam, gdzie wyższa',
  },
  'trafficking-in-persons': {
    title: 'Handel ludźmi',
    cardMeta:
      'Biuro Narodów Zjednoczonych ds. Narkotyków i Przestępczości, Globalny raport o handlu ludźmi, raport 2024.',
    gridSource: {
      label: 'Biuro Narodów Zjednoczonych ds. Narkotyków i Przestępczości, Globalny raport o handlu ludźmi',
      url: 'https://www.unodc.org/unodc/en/data-and-analysis/glotip.html',
    },
    hook: 'Wykryte ofiary handlu ludźmi i wzory z Globalnego raportu Biura Narodów Zjednoczonych ds. Narkotyków i Przestępczości: wyzysk i przymus.',
    description:
      'Globalny raport Biura Narodów Zjednoczonych ds. Narkotyków i Przestępczości o handlu ludźmi z 2024 roku to ósma edycja na podstawie Protokołu o handlu ludźmi do Konwencji Narodów Zjednoczonych przeciwko transnarodowej przestępczości zorganizowanej i Globalnego planu działania z 2010 roku. Podaje wykryte ofiary, formy wyzysku i wzory. Ta karta prowadzi do tej sprawozdawczości o wykrytych przypadkach.',
    whyOnShelf:
      'Handel ludźmi to odrębna rodzina czynów Międzynarodowej klasyfikacji przestępstw do celów statystycznych. Uzupełnia wynik rynku handlu ludźmi w Globalnym indeksie przestępczości zorganizowanej statystyką Biura Narodów Zjednoczonych ds. Narkotyków i Przestępczości o wykrytych ofiarach.',
    howToRead:
      'Liczby to wykryte ofiary: pokrycie zależy od policji, definicji i dostępu. Niski wynik może znaczyć mniej wykryć, nie mniej ofiar. Raport rozróżnia formy wyzysku, w tym wyzysk seksualny i pracę przymusową. Tabele są w raporcie i na portalu danych Biura Narodów Zjednoczonych ds. Narkotyków i Przestępczości.',
    caveats:
      'Wykrycie to nie spis. Przepływy transgraniczne w raporcie to wykryte wzory, nie pełny inwentarz szlaków.',
    licenseNote:
      'Zdjęcie: Vladimir Platonow / Agência Brasil (licencja Creative Commons, uznanie autorstwa, wersja 3.0, Brazylia). Chrystus Odkupiciel podświetlony na niebiesko przeciw handlowi ludźmi, 28 lipca 2014.',
    imageAlt:
      'Chrystus Odkupiciel w Rio de Janeiro podświetlony na niebiesko przeciw handlowi ludźmi.',
  },
  'air-quality-pm25': {
    title: 'Zanieczyszczenie pyłem PM2.5',
    hook: 'Drobne cząstki na zewnątrz, które szkodzą płucom i sercu: z satelitów, modeli i stacji, nie „na węch”.',
    description:
      'Światowa Organizacja Zdrowia publikuje wytyczne jakości powietrza i bazę narażenia. Our World in Data mapuje PM2.5 ważone ludnością. Instrumenty amerykańskiej agencji kosmicznej (MODIS, VIIRS i pokrewne) obserwują aerozole, z których składa się te szacunki. Karta prowadzi do tych publicznych warstw.',
    howToRead:
      'Ciemniejsze lub wyższe wartości zwykle oznaczają wyższe średnioroczne PM2.5. Miasta mogą być znacznie gorsze niż średnia kraju. Dym w pomieszczeniach i ozon to osobne problemy. Wytyczna Światowej Organizacji Zdrowia (5 µg/m³ rocznie) to punkt odniesienia zdrowotny, nie wszędzie limit prawny.',
    caveats:
      'Mieszanki satelita-model wygładzają lokalne szczyty. Stacje naziemne są nierówne. Burze pyłowe i sezony pożarów dają krótkie skoki. Nie wymyślamy tu rankingu krajów.',
    licenseNote:
      'Obrazy amerykańskiej agencji kosmicznej są w domenie publicznej. Materiały Światowej Organizacji Zdrowia i Our World in Data można cytować; Our World in Data zwykle CC BY. Interaktywną warstwę otwórz na mapie Our World in Data o zanieczyszczeniu powietrza.',
    imageAlt:
      'Choropleth Our World in Data PM2.5: blade kraje i ciemnobrązowy pas przez Afrykę Północną, Bliski Wschód oraz Azję Południową i Wschodnią',
  },
  'co2-emissions': {
    title: 'Terytorialne emisje CO₂',
    hook: 'Dwutlenek węgla z paliw kopalnych i przemysłu według kraju produkcji, szereg Global Carbon Project.',
    description:
      'Global Carbon Project szacuje terytorialne CO₂ z węgla, ropy, gazu i cementu. Our World in Data mapuje sumy i stawki na osobę, a także omawia rachunki konsumpcyjne (skorygowane o handel).',
    howToRead:
      'Duży kraj przemysłowy zdominuje mapę „łącznych emisji”. Widok na osobę i konsumpcyjny zmienia obraz. Paliwa bunkrowe i zmiana użytkowania ziemi często są osobnymi pozycjami.',
    caveats:
      'Inwentarze terytorialne nie widzą emisji wbudowanych w import. Skoki rok do roku mogą być metodyką albo recesją, nie cnotą. To nie mapa miejskiego smogu.',
    licenseNote:
      'Dane Globalnego Projektu Węglowego publikuje się do ponownego użytku z cytatem. Wykresy Our World in Data zwykle są CC BY. Linkujemy do ich mapy emisji zamiast ją przerysowywać.',
    imageAlt:
      'Choropleth Our World in Data terytorialnego CO₂: Chiny i Stany Zjednoczone najciemniejszą czerwienią, inne duże gospodarki średnią',
  },
  'consumption-co2-emissions': {
    title: 'Emisje CO₂ według konsumpcji',
    cardMeta: 'Globalny Projekt Węglowy, Our World in Data, z korektą handlu',
    hook: 'Dwutlenek węgla przypisany do kraju konsumpcji dóbr i usług, inwentarz terytorialny skorygowany o handel, nie druga mapa produkcji.',
    description:
      'Emisje konsumpcyjne CO₂ (z korektą o handel) od Globalnego Projektu Węglowego i Our World in Data. Inny obiekt niż żywa mapa emisji terytorialnych.',
    whyOnShelf: 'Inny obiekt niż żywa mapa emisji terytorialnych. Nie druga mapa produkcji.',
    howToRead:
      'Wysoki wynik to nie werdykt moralny ani PM2.5. Otwierać mapę Our World in Data; podgląd: przegląd Fix Planet.',
    caveats: 'Wysoki wynik to nie werdykt moralny ani PM2.5. To nie mapa produkcji i nie mapa PM2.5.',
    licenseNote:
      'Podgląd to przegląd Fix Planet, nie oficjalna grafika Our World in Data. Atrybucja: Globalny Projekt Węglowy / Our World in Data (CC BY). Otwierać mapę Our World in Data.',
    imageAlt:
      'Przegląd Fix Planet: choropleth emisji CO₂ według konsumpcji, nie mapa terytorialna i nie eksport Our World in Data',
  },
  'nitrogen-dioxide-no2': {
    title: 'Dwutlenek azotu (NO₂)',
    cardMeta: 'Copernicus Sentinel-5P, TROPOMI, średnia 2024',
    hook: 'Satelitarna kolumna dwutlenku azotu nad miastami, przemysłem i żeglugą: zanieczyszczenie ze spalania, nie to samo co masa PM2.5.',
    description:
      'Troposferyczny NO₂ z TROPOMI / Sentinel-5P. Płyta to średnia roczna 2024: średnia dwunastu miesięcznych siatek serwisu TEMIS Królewskiego Holenderskiego Instytutu Meteorologicznego. Inny obiekt niż żywa mapa PM2.5.',
    whyOnShelf: 'Inny obiekt niż żywa mapa PM2.5. Zanieczyszczenie ze spalania, nie masa cząstek.',
    howToRead:
      'Kolor to skala logarytmiczna kolumny za 2024 rok. Czyste tło zostaje mapą bazową; pomarańcz i głęboka czerwień to ogniska miejskie i przemysłowe. To nie roczny limit i nie mapa PM2.5.',
    caveats: 'Chmury zasłaniają powierzchnię. Jasna kolumna to nie roczny limit. To nie mapa PM2.5.',
    licenseNote:
      'Podgląd to przegląd Fix Planet średniej rocznej kolumny NO₂ za 2024, nie kadr marketingowy Europejskiej Agencji Kosmicznej ani serwisu TEMIS. Atrybucja: Copernicus Sentinel-5P / TROPOMI i serwis TEMIS Królewskiego Holenderskiego Instytutu Meteorologicznego.',
    imageAlt:
      'Przegląd Fix Planet: bursztynowe kolumny dwutlenku azotu nad miastami, przemysłem i żeglugą, nie choropleth PM2.5 i nie kadr Europejskiej Agencji Kosmicznej',
  },
  'mismanaged-plastic-waste': {
    title: 'Niekontrolowane odpady plastikowe',
    cardMeta: 'Our World in Data, Meijer et al. 2021',
    hook: 'Plastik niepoddany recyklingowi, spaleniu ani szczelnemu składowaniu: ryzyko wycieku do rzek i wybrzeży, nie zdjęcie śmieci na plaży.',
    description:
      'Niewłaściwie zagospodarowane odpady plastikowe według Our World in Data (Meijer et al. 2021, tekst w repozytorium PubMed Central). Inny obiekt niż CO₂ i PM2.5.',
    whyOnShelf: 'Inny obiekt niż CO₂ i PM2.5. To odpady, nie emisje i nie masa cząstek.',
    howToRead:
      'Duża masa często idzie za ludnością i słabą infrastrukturą, nie za «charakterem kraju». Otwierać mapę Our World in Data; podgląd: przegląd Fix Planet.',
    caveats:
      'Duża masa często idzie za ludnością i słabą infrastrukturą, nie za «charakterem kraju». Nie zdjęcie śmieci na plaży.',
    licenseNote:
      'Podgląd to przegląd Fix Planet, nie zdjęcie plastiku w oceanie i nie oficjalny kadr Our World in Data. Atrybucja: Our World in Data (CC BY) według Meijer et al. 2021; tekst artykułu jest w repozytorium PubMed Central.',
    imageAlt:
      'Przegląd Fix Planet: choropleth niekontrolowanych odpadów plastikowych, nie zdjęcie plaży i nie eksport Our World in Data',
  },
  'methane-emissions': {
    title: 'Emisje metanu (CH₄)',
    cardMeta: 'EDGAR, Wspólne Centrum Badawcze, Our World in Data, CH₄',
    hook: 'Krajowe i siatkowe mapy metanu z paliw kopalnych, rolnictwa i odpadów: inny gaz cieplarniany niż żywe mapy CO₂.',
    description: 'CH₄ według EDGAR / Our World in Data (oraz Międzynarodowe Obserwatorium Emisji Metanu dla zmierzonych pióropuszy). Nie CO₂ i nie PM2.5.',
    whyOnShelf:
      'Nie CO₂ i nie PM2.5. Inny gaz cieplarniany niż mapy dwutlenku węgla. To nie karta Climate TRACE z półki Innovations.',
    howToRead:
      'Inwentarz to nie pinezka satelitarna. Otwierać mapę Our World in Data i EDGAR_2025_GHG; podgląd, przegląd Fix Planet.',
    caveats: 'Inwentarz to nie pinezka satelitarna. Nie terytorialne i nie konsumpcyjne CO₂.',
    licenseNote:
      'Podgląd to przegląd Fix Planet, nie zdjęcie flary i nie oficjalny kadr EDGAR ani Our World in Data. Atrybucja: EDGAR (Wspólne Centrum Badawcze Komisji Europejskiej) / Our World in Data. Serwis „Oko na metan” Międzynarodowego Obserwatorium Emisji Metanu to zmierzone pióropusze, nie zamiennik inwentarza.',
    imageAlt: 'Przegląd Fix Planet: choropleth emisji metanu, nie mapa CO₂ i nie zdjęcie flary',
  },
  'oil-gas-reserves': {
    title: 'Ropa i gaz na świecie',
    cardMeta: 'Amerykańska Agencja Informacji Energetycznej, ropa i gaz ziemny, 2023-2024',
    hook: 'Złoża, rezerwy i handel ropą oraz gazem ziemnym według Amerykańskiej Agencji Informacji Energetycznej.',
    description:
      'Amerykańska Agencja Informacji Energetycznej publikuje międzynarodowe statystyki, analizy krajów oraz mapy ropy i gazu. Oceny Służby Geologicznej Stanów Zjednoczonych opisują nieodkryte zasoby, które da się wydobyć technicznie. Szeregi obejmują złoża, rezerwy i przepływy handlowe.',
    howToRead:
      'Rezerwy to ilości uznane za ekonomiczne przy dzisiejszych cenach i technice. Zasoby geologiczne są szersze, a ich szacunek mniej pewny. Kolorowy kontur na tej mapie oznacza oceniony basen gazu łupkowego. Rurociągi i skroplony gaz ziemny prowadzą gaz z kraju wydobycia do kraju, który go zużywa.',
    caveats:
      'Kraje same sporządzają raporty o rezerwach, a raporty te idą za krajowymi zasadami obok geologii. Liczby Amerykańskiej Agencji Informacji Energetycznej należą do najbardziej przejrzystych publicznych szeregów. Publiczne tabele podają sumy krajowe i ocenione baseny.',
    licenseNote:
      'Prace Amerykańskiej Agencji Informacji Energetycznej i Służby Geologicznej Stanów Zjednoczonych to dzieła rządu Stanów Zjednoczonych w domenie publicznej. Podgląd to wycinek mapy ocenionych basenów gazu łupkowego tej agencji. Aktualne mapy i tabele ropy i gazu są na jej stronach międzynarodowych.',
    imageAlt:
      'Mapa świata ocenionych basenów gazu łupkowego Amerykańskiej Agencji Informacji Energetycznej: białe i szare kraje oraz bordowe i żółte wielokąty basenów',
    caption:
      'Ocenione baseny gazu łupkowego, wycinek mapy Amerykańskiej Agencji Informacji Energetycznej w domenie publicznej.',
    legend: [
      {
        title: 'Legenda mapy',
        items: [
          { swatch: '#97272b', label: 'Ocenione baseny z szacunkiem zasobów' },
          { swatch: '#fef984', label: 'Ocenione baseny bez szacunku zasobów' },
          { swatch: '#fdfefe', label: 'Kraje objęte zakresem raportu' },
        ],
      },
    ],
    gridSource: cite(
      'Amerykańska Agencja Informacji Energetycznej, międzynarodowe dane energetyczne',
      'https://www.eia.gov/international/data/world',
    ),
    sources: [
      cite(
        'Amerykańska Agencja Informacji Energetycznej: przegląd międzynarodowy',
        'https://www.eia.gov/international/overview/world.php',
      ),
      cite(
        'Amerykańska Agencja Informacji Energetycznej: międzynarodowe dane energetyczne (International energy data)',
        'https://www.eia.gov/international/data/world',
      ),
    ],
  },
  'mineral-resources': {
    title: 'Złoża i surowce mineralne',
    cardMeta: 'Służba Geologiczna Stanów Zjednoczonych, złoża i surowce, 2024',
    hook: 'Znane złoża metali i minerałów przemysłowych, w tym złota, według Służby Geologicznej Stanów Zjednoczonych.',
    description:
      'Program zasobów mineralnych Służby Geologicznej Stanów Zjednoczonych i jej system danych o zasobach mineralnych zbierają złoża, przejawy i zestawienia surowców: złoto, miedź, żelazo, lit i inne. „Przegląd surowców mineralnych” to publiczny roczny rejestr produkcji i zasobów.',
    howToRead:
      'Każdy punkt to znane złoże albo okręg w systemie danych o zasobach mineralnych. Rezerwa to wielkość ekonomiczna. Zasób to wielkość geologiczna. Złoto często występuje z innymi metalami. Miejsca wydobycia rzemieślniczego w tej warstwie często są pominięte.',
    caveats:
      'Kompletność różni się krajem i tym, ile państwo publikuje. Puste miejsce to obszar, w którym ten przegląd nie ma zapisanego złoża. Warstwa zapisuje położenie i rodzaj surowca.',
    licenseNote:
      'Informacje Służby Geologicznej Stanów Zjednoczonych są w domenie publicznej. Podgląd to przegląd Fix Planet zapisanych okręgów złota, miedzi, żelaza, litu i metali ziem rzadkich na podstawie systemu danych o zasobach mineralnych.',
    imageAlt:
      'Beżowa mapa świata z kolorowymi punktami zapisanych okręgów mineralnych: złoto, miedź, żelazo, lit i metale ziem rzadkich',
    gridSource: cite(
      'Służba Geologiczna Stanów Zjednoczonych, system danych o zasobach mineralnych',
      'https://mrdata.usgs.gov/',
    ),
    sources: [
      cite(
        'Służba Geologiczna Stanów Zjednoczonych: program zasobów mineralnych (Mineral Resources Program)',
        'https://www.usgs.gov/programs/mineral-resources-program',
      ),
      cite(
        'Służba Geologiczna Stanów Zjednoczonych: system danych o zasobach mineralnych (Mineral Resources Data System)',
        'https://mrdata.usgs.gov/',
      ),
    ],
  },
  'world-countries': {
    title: 'Państwa i granice świata',
    hook: 'Publicznie dostępna podstawa polityczna: kto administruje którym wielokątem, ze zwykłymi zastrzeżeniami o spornych granicach.',
    description:
      'Natural Earth publikuje wektory kulturowe i fizyczne w kilku skalach, w tym kraje admin-0. Kartografowie biorą je dla jasnej licencji i generalizacji pod małoskalowe mapy świata.',
    howToRead:
      'To kontur referencyjny, nie sąd. Sporne obszary narysowano jednym sposobem, żeby mapę w ogóle dało się narysować. Przy roszczeniu prawnym czytaj traktat albo wyrok, nie shapefile 1:110 mln.',
    caveats:
      'Granice się przesuwają, nazwy zmieniają, niektóre linie są gwałtownie sporne. Natural Earth dokumentuje wybory spornych granic. Pusta mapa polityczna i tak jest aktem politycznym.',
    licenseNote:
      'Natural Earth jest w domenie publicznej. SVG podglądu to publicznie dostępna BlankMap-World z Wikimedia, podobny małoskalowy kontur państw.',
    imageAlt: 'Konturowa mapa państw świata w domenie publicznej, kremowy ląd na błękicie, bez etykiet',
  },
  'forest-cover-loss': {
    title: 'Utrata pokrywy drzewnej',
    hook: 'Hansen / Global Forest Watch: gdzie zniknęła korona drzew, karczunek, pożar i pozyskanie, nie tylko „wylesienie puszczy”.',
    description:
      'Hansen i zespół z Uniwersytetu Maryland mapują roczną utratę pokrywy drzewnej z Landsata. Global Forest Watch (Instytut Zasobów Światowych) serwuje warstwę. Obserwacje amerykańskiej agencji kosmicznej stoją za tymi samymi satelitami. Utrata to zmiana korony, nie automatycznie zamiana lasu pierwotnego.',
    howToRead:
      'Kolor to udział pikseli 30 m w komórce, w której pokrywa drzewna zniknęła od 2001 do 2024 roku. Plantacje, pożar i wiatrołom też liczą się jako utrata. Suma kraju chowa granicę wyrębu. Warstwę interaktywną serwuje Global Forest Watch.',
    caveats:
      'Pokrywa drzewna to nie las pierwotny. Część utraty to legalny wyrąb. Część nienaruszonego lasu jest już zdegradowana. Global Forest Watch dokumentuje definicje.',
    licenseNote:
      'Mapa globalnych zmian lasów Hansena jest na licencji CC BY 4.0 (Hansen, Uniwersytet Maryland, Google, Służba Geologiczna Stanów Zjednoczonych, amerykańska agencja kosmiczna). Mapa liczy piksele lossyear od 2001 do 2024 roku na siatce 0,02°. Warstwę interaktywną otwórz na mapie Global Forest Watch.',
    imageAlt:
      'Mapa świata udziału pikseli z utratą pokrywy drzewnej od 2001 do 2024 roku: ciemniej tam, gdzie utracono większą część komórki',
  },
  'protected-areas': {
    title: 'Obszary chronione',
    hook: 'WDPA / Protected Planet: parki, rezerwaty i inne wielokąty: pokrycie na papierze, nie zawsze ochrona w terenie.',
    description:
      'Światowa baza danych obszarów chronionych, prowadzona przez Światowe Centrum Monitorowania Ochrony Przyrody Programu Narodów Zjednoczonych do spraw Środowiska i Międzynarodową Unię Ochrony Przyrody i pokazywana w serwisie Protected Planet, to globalny spis lądowych i morskich obszarów chronionych. To standardowa warstwa, na którą powołują się rządy i badacze.',
    howToRead:
      'Zielony wielokąt to zgłoszona ranga (kategorie I-VI Międzynarodowej Unii Ochrony Przyrody i inne środki). Nakładki, papierowe parki i brakujące terytoria rdzenne są częste. Powierzchnia ochrony to nie to samo co nienaruszony habitat.',
    caveats:
      'Sprawozdawczość się spóźnia. Jedne kraje wpisują prawie wszystko, inne mało. Polowania, drogi i kopalnie bywają wewnątrz linii. Warstwy uzupełniające (inne skuteczne obszarowe formy ochrony, ziemie rdzenne) są niekompletne.',
    licenseNote:
      'WDPA ma własne warunki: można oglądać i cytować; pełna redystrybucja bazy jest ograniczona. Linkujemy do Protected Planet zamiast wysyłać ich wielokąty.',
    imageAlt:
      'Zielony choropleth Our World in Data udziału lądu każdego kraju zgłoszonego jako chroniony',
  },
  'water-stress': {
    title: 'Stres wodny',
    hook: 'Aqueduct Instytutu Zasobów Światowych: gdzie popyt na wodę jest wysoki względem dostępnego odpływu, model, nie dziennik studni.',
    description:
      'Atlas ryzyka wodnego Aqueduct Instytutu Zasobów Światowych modeluje bazowy stres wodny i pokrewne ryzyka (wyczerpanie, powódź, susza) w skali zlewni. Wersja 4 (2023) to aktualny publiczny atlas.',
    howToRead:
      'Wysoki stres znaczy, że pobory są duże wobec odnawialnego odpływu. Miasta mogą dowozić wodę; pola i tak wysychają. Scenariusze klimatyczne na atlasie to projekcje, nie prognoza pogody.',
    caveats:
      'Modele wygładzają lokalne prawa, nielegalne studnie i sezony. Polityczna kontrola rzek nie sprowadza się do hydrologii. Czerwona zlewnia to nie proroctwo wojny.',
    licenseNote:
      'Dane Aqueduct zwykle są CC BY z przypisaniem Instytutu Zasobów Światowych. Interaktywne zlewnie są w Water Risk Atlas.',
    imageAlt:
      'Mapa świata od turkusowych regionów zasobnych w wodę do czerwonych suchych pasów Afryki Północnej, Bliskiego Wschodu i innych suchych ziem',
  },
  'population-density': {
    title: 'Gęstość zaludnienia',
    hook: 'Gdzie ludzie mieszkają, na siatce: siatka ludności świata z centrum danych społeczno-ekonomicznych amerykańskiej agencji kosmicznej i WorldPop, modele dopasowane do spisów, nie liczenie każdej ulicy.',
    description:
      'Siatka ludności świata (centrum danych społeczno-ekonomicznych amerykańskiej agencji kosmicznej i Międzynarodowe Centrum Informacji o Naukach o Ziemi) i WorldPop rozkładają liczby ze spisów na siatkę ze zmiennymi satelitarnymi. Prognozy ludności ONZ dają krajowe sumy, do których siatki często się wyrównuje. Światła nocne (zob. Ziemia w nocy) to jasność, nie spis.',
    howToRead:
      'Jasne albo ciemne komórki to szacunek ludzi na kilometr kwadratowy. Wiejska rzadkość może ukrywać duże liczby bezwzględne. Centra miast zapychają każdą skalę barw.',
    caveats:
      'Spisy są nierówne i bywają stare. Strefy konfliktu i osiedla nieformalne trudno policzyć. Siatka to szacunek. Podgląd to nocne światła amerykańskiej agencji kosmicznej: elektryfikowane osadnictwo, nie sama ludność.',
    licenseNote:
      'Siatka ludności świata ma warunki użytku akademickiego; WorldPop zwykle CC BY. Obrazy nocnych świateł amerykańskiej agencji kosmicznej są w domenie publicznej. Siatkę ludności otwórz w przeglądarce centrum danych społeczno-ekonomicznych.',
    imageAlt:
      'Brązowy choropleth gęstości zaludnienia według krajów i wybranych regionów, najciemniejszy w Azji Południowej i Wschodniej oraz części Europy',
  },
  'earth-at-night': {
    title: 'Ziemia w nocy',
    hook: '„Czarna kulka” amerykańskiej agencji kosmicznej: światła miast i flary z orbity, obraz elektryfikowanego osadnictwa.',
    description:
      'Płaska mapa świateł nocnych VIIRS z 2012 składa bezchmurne obserwacje satelity Suomi NPP. Późniejsze produkty Black Marble ten widok doprecyzowują. Światła znaczą miasta, drogi i część flar przemysłowych; ciemny ląd i tak może być gęsto zaludniony.',
    howToRead:
      'Biel to światło w górę. Oceany zostają czarne. Porównaj z kartą gęstości: jasność idzie za prądem i zamożnością nie mniej niż za liczbą głów. Wiejska Afryka i część Azji Południowej są ciemniejsze niż ich ludność.',
    caveats:
      'Latarnie LED, algorytmy światła księżyca i flary gazowe zmieniają obraz. Ciemny piksel to nie „pustka”. Mozaika z 2012 to rocznik, nie dzisiejsza Ziemia.',
    licenseNote:
      'Obrazy Obserwatorium Ziemi amerykańskiej agencji kosmicznej są w domenie publicznej. Hostujemy JPEG płaskiej mapy z 2012. Późniejsze roczne edycje „Czarnej kulki” są w serwisie „Widoczna Ziemia” amerykańskiej agencji kosmicznej.',
    imageAlt:
      'Mapa nocnych świateł amerykańskiej agencji kosmicznej z 2012: światła miast na ciemnym lądzie i czarnych oceanach, bez granic i etykiet',
  },
  'global-river-basins': {
    title: 'Globalne zlewnie rzeczne',
    hook: 'Zagnieżdżone poligony subzlewni dla całej planety (poziomy Pfafstettera), hydrograficzna mapa bazowa, nie indeks presji.',
    description:
      'HydroBASINS z HydroSHEDS to globalny zestaw hierarchicznie zagnieżdżonych zlewni wyciągnięty z hydrografii wysokościowej HydroSHEDS w 15 sekundach łuku. Dwanaście poziomów Pfafstettera idzie od zlewni kontynentalnych do małych subzlewni (około miliona poligonów na najdrobniejszym podziale). To warstwa „kto dokąd spływa”, nie model popytu i podaży. Aqueduct Instytutu Zasobów Światowych (karta Presja na wodę) to atlas ryzyka. Hub HydroSHEDS jest na hydrosheds.org.',
    howToRead:
      'Kolorowy poligon to jednostka odpływu, nie kraj i nie wynik suszy. Zagnieżdżone poziomy pozwalają przybliżać. Zlewnie endoreiczne nie dochodzą do oceanu. Poligony do pobrania są na HydroBASINS. Podgląd to wybór zlewni świata z Commons, nie shapefile HydroBASINS.',
    caveats:
      'Działy wodne z DEM mogą ominąć kras, kanały i ludzkie przerzuty między zlewniami. Antarktyda jest wyłączona. Nie czytajcie miniatury jako praw do wody, presji ani prognozy konfliktu.',
    licenseNote:
      'HydroBASINS jest rozprowadzany do użytku naukowego, edukacyjnego i komercyjnego na licencji HydroSHEDS (cytujcie Lehner & Grill 2013). Podgląd to wybór zlewni Hidromundi Babelii (CC BY-SA 4.0), nie figura produktowa HydroSHEDS.',
    imageAlt:
      'Mapa świata z wyborem zlewni rzecznych w pastelowych poligonach na jasnoniebieskim oceanie, baza hydrograficzna, nie indeks presji na wodę',
  },
  'freshwater-aquastat': {
    title: 'Zasoby wody słodkiej (AQUASTAT)',
    hook: 'Krajowe odnawialne zasoby i pobory z globalnego systemu informacji wodnej Organizacji Narodów Zjednoczonych do spraw Wyżywienia i Rolnictwa, statystyka i profile krajów, nie jeden raster presji.',
    description:
      'Baza AQUASTAT Organizacji Narodów Zjednoczonych do spraw Wyżywienia i Rolnictwa zbiera odnawialne zasoby wodne, pobory i statystykę nawodnień oraz profile krajów i zlewni. To księga krajowych rachunków wodnych, nie basenowy model ryzyka i nie dziennik studni. Nie mylcie z Aqueduct Instytutu Zasobów Światowych (karta Presja na wodę) ani z mapą poziomu wód gruntowych. Międzynarodowe Centrum Oceny Zasobów Wód Podziemnych to inny produkt, nie ta karta.',
    howToRead:
      'Średnia krajowa ukrywa miasta, które wożą wodę, i gospodarstwa, które wysychają. Rzeki transgraniczne są wspólne; AQUASTAT zapisuje rachunki krajowe. Tabele i profile są na portalu AQUASTAT. Podgląd to mapa krajowa Our World in Data odnawialnej wody słodkiej na osobę (AQUASTAT przez Bank Światowy), nie zlewnie Aqueduct.',
    caveats:
      'Statystyka krajowa spóźnia się, definicje się różnią. „Odnawialne” to nie to samo co dostępne albo czyste. Nie wymyślajcie rankingu spragnionych krajów z miniatury.',
    licenseNote:
      'AQUASTAT to system Organizacji Narodów Zjednoczonych do spraw Wyżywienia i Rolnictwa; cytujcie tę organizację. Hostujemy przycięty eksport mapy Our World in Data (CC BY) odnawialnych zasobów słodkiej wody na osobę, z AQUASTAT przez Bank Światowy. Aktualne tabele są w bazie AQUASTAT.',
    imageAlt:
      'Choropleth Our World in Data odnawialnej wody słodkiej na osobę: blade kraje suche i ciemniejszy turkus krajów zasobnych w wodę',
  },
  'exclusive-economic-zones': {
    title: 'Wyłączne strefy ekonomiczne',
    hook: 'Morskie poligony WSE: kto zgłasza który pas oceanu. Uzupełnia granice lądowe; nie druga warstwa państw.',
    description:
      'Wyłączna strefa ekonomiczna to zwykle pas do 200 mil morskich od linii podstawowej, gdzie państwo ma suwerenne prawa do zasobów w wodzie i na dnie. Serwis Marine Regions (Flamandzki Instytut Morza) publikuje globalną bazę WSE, zwykłe publiczne odniesienie. To jurysdykcja morska, nie druga mapa państw Natural Earth admin-0. Serwis Marine Regions jest na marineregions.org.',
    howToRead:
      'Niebieski pas oceanu to roszczenie albo linia traktatu, czasem z nachodzeniem. Morze pełne leży dalej. Sporne WSE rysuje się jednym sposobem, żeby w ogóle narysować mapę. Aktualne poligony są w serwisie Marine Regions. Podgląd to schemat WSE świata z Commons, nie zrzut ich bazy.',
    caveats:
      'Traktaty, linie środkowe i reżimy wspólne się zmieniają. Miniatura to nie spór na gruncie Konwencji Narodów Zjednoczonych o prawie morza. Prawa do ryb i ropy to nie suwerenność nad każdym użyciem słupa wody.',
    licenseNote:
      'Dane WSE serwisu Marine Regions zwykle są CC BY 4.0 (cytujcie Flamandzki Instytut Morza). Podgląd to schemat światowych WSE / wód terytorialnych B1mbo na Commons (CC BY-SA 3.0 CL), na podstawie granic morskich Flamandzkiego Instytutu Morza.',
    imageAlt:
      'Kontur świata z ciemnoniebieskim pasem morskim wokół wybrzeży i wysp, wyłączne strefy ekonomiczne, nie granice lądowe',
  },
  'living-languages-count': {
    title: 'Liczba żywych języków',
    hook: 'Publiczny przegląd Ethnologue o tym, ile żywych języków się liczy: karta skali obok mapy rodzin Glottolog, nie drugi atlas rodzin.',
    description:
      'Ethnologue (organizacja SIL International) publikuje publiczny przegląd liczby żywych języków na swojej liście. Ta suma się rusza, gdy zmienia się ISO 639-3 i gdy języki są przeklasyfikowywane jako żywe albo wymarłe. Ta karta jest o rozmiarze tego inwentarza, nie o drugiej mapie rodzin językowych. Glottolog zostaje mapą rodzin na tej półce.',
    howToRead:
      'Żywa liczba jest na stronie przeglądu Ethnologue. Nie drukujemy tu liczby w nagłówku, bo strona jest źródłem ewidencji, a liczba się zmienia. Podgląd to starszy choropleth indeksu różnorodności językowej Ethnologue: ciemniej tam, gdzie wiele języków dzieli kraj, nie atlas drzewa rodzin i nie spis ludów.',
    caveats:
      '„Język” to decyzja naukowa i polityczna. Granice kolonialne tną wspólnoty mowy. Nie czytajcie odcienia jako etnosu, lojalności ani terytorium. Nie klonujcie tej karty jako drugiego Glottologu.',
    licenseNote:
      'Tekst przeglądu należy do Ethnologue. Podgląd to mapa indeksu różnorodności językowej Ethnologue 18 z Wikimedia (cmglee, CC BY-SA 3.0): krajowy choropleth różnorodności, nie rodziny Glottolog i nie grafika bieżącego wydania Ethnologue.',
    imageAlt:
      'Zielony choropleth różnorodności językowej według krajów: ciemniejsza zieleń tam, gdzie wiele języków dzieli państwo, bledsza tam, gdzie mało, nie atlas rodzin językowych',
  },
  'disputed-breakaway-areas': {
    title: 'Sporne i odłączone terytoria',
    hook: 'Poligony, które Natural Earth oznacza jako odłączone lub sporne, roboczy zestaw kartografa dla spornego lądu, nie wyrok sądu i nie druga warstwa państw świata.',
    description:
      'Warstwa poziomu 0: obszary oderwane i sporne. Ta sama rodzina public domain co karta państw, ale inny obiekt: sporne / specjalne poligony, nie zwykłe wypełnienie admin-0. Nie czytać jako uznanie państwa. WSE zostaje morskie; tu ląd.',
    howToRead: 'Nie czytać jako uznanie państwa. WSE zostaje morskie; tu ląd.',
    caveats:
      'Natural Earth oznacza te poligony jako odłączone lub sporne, żeby w ogóle narysować mapę. To wybór kartograficzny, nie uznanie państwa i nie wyrok sądu. Nie scalać tej warstwy z kartą państw jako drugiego wypełnienia admin-0.',
    licenseNote:
      'Natural Earth jest w domenie publicznej. Miniatura przekolorowuje tylko poligony warstwy poziomu 0: obszary oderwane i sporne. Miniatura to kartografia, nie wyrok sądu.',
    imageAlt:
      'Mapa świata z kremowym lądem i jasnoniebieskim oceanem; koralowe poligony zaznaczają tylko sporne i odłączone terytoria Natural Earth, nie drugie wypełnienie państw i nie wyrok sądu',
  },
  'states-provinces': {
    title: 'Stany i prowincje',
    hook: 'Wewnętrzne jednostki pierwszego rzędu (stany, prowincje, obwody…): linie administracyjne wewnątrz państw, nie drugi atlas granic suwerennych i nie WSE.',
    description:
      'Warstwa Admin 1. Uzupełnia kartę państw: wewnątrz kraju, nie suwerenność i nie morze. Uogólnienie do map małoskalowych; nie GADM. Natural Earth: ta sama licencja co żywa karta krajów.',
    howToRead: 'Uogólnienie do map małoskalowych; nie GADM. Natural Earth: ta sama licencja co żywa karta krajów.',
    caveats:
      'Nazwy i granice prowincji się zmieniają. Natural Earth uogólnia jednostki pierwszego rzędu do map małoskalowych. To nie GADM i nie spis samorządów.',
    licenseNote:
      'Natural Earth jest w domenie publicznej. Miniatura pokazuje kontury stanów i prowincji Admin 1. Miniatura to kartografia, nie wyrok sądu.',
    imageAlt:
      'Mapa świata wewnętrznych jednostek pierwszego rzędu cienkimi konturami: stany, prowincje, obwody, nie choropleth państw i nie strefy morskie',
  },
  'land-boundary-lines': {
    title: 'Linie granic lądowych',
    hook: 'Międzynarodowe granice lądowe jako linie: krawędź między poligonami, nie wypełnienie państw i nie morskie limity WSE.',
    description:
      'Liniowa warstwa granic przy admin-0. Uzupełnia wypełnienie państw; nie WSE i nie sporne poligony. Te same zastrzeżenia o spornych odcinkach, linia na małej skali to nadal wybór kartograficzny, nie kataster ONZ.',
    howToRead:
      'Te same zastrzeżenia o spornych odcinkach, linia na małej skali to nadal wybór kartograficzny, nie kataster ONZ.',
    caveats:
      'Niektóre odcinki granic lądowych są sporne; Natural Earth dokumentuje ten wybór. Linia na małej skali to nadal wybór kartograficzny, nie kataster ONZ.',
    licenseNote:
      'Natural Earth jest w domenie publicznej. Miniatura to liniowa warstwa granic lądowych Admin 0. Miniatura to kartografia, nie wyrok sądu.',
    imageAlt:
      'Mapa świata międzynarodowych granic lądowych ciemnymi liniami na jasnym lądzie, geometria liniowa, nie wypełnienie państw i nie limity morskie',
  },
  'endangered-languages-unesco': {
    title: 'Języki zagrożone (atlas Organizacji Narodów Zjednoczonych do spraw Oświaty, Nauki i Kultury)',
    hook: 'Języki, które Organizacja Narodów Zjednoczonych do spraw Oświaty, Nauki i Kultury uznała za narażone lub ginące: atlas zagrożenia, nie spis ludów i nie druga mapa rodzin.',
    description:
      'Wydanie Moseley 2010 (~2500 języków, stopnie zagrożenia według przekazu międzypokoleniowego). Obok Glottolog (pokrewieństwo) i Ethnologue (liczba żywych), inne pytanie: kogo Organizacja Narodów Zjednoczonych do spraw Oświaty, Nauki i Kultury uznała za zagrożone. Nie czytać jako mapy etnicznej ani wyroku sądu.',
    whyOnShelf:
      'Obok Glottolog (pokrewieństwo) i Ethnologue (liczba żywych), inne pytanie: kogo Organizacja Narodów Zjednoczonych do spraw Oświaty, Nauki i Kultury uznała za zagrożone.',
    howToRead: 'Nie czytać jako mapy etnicznej ani wyroku sądu.',
    caveats: 'Języki to nie ludy, a ludy to nie państwa. Nie czytać jako mapy etnicznej ani wyroku sądu.',
    licenseNote:
      'Organizacja Narodów Zjednoczonych do spraw Oświaty, Nauki i Kultury / Moseley (red.) 2010. Podgląd to schemat stopni zagrożenia Atlasu (od narażonego do wymarłego) na konturze świata w domenie publicznej, nie choropleth etniczny i nie drugie drzewo rodzin Glottolog. Cytujcie wydanie UNESDOC.',
    imageAlt:
      'Schematyczna mapa świata z pinezkami stopni zagrożenia Atlasu Organizacji Narodów Zjednoczonych do spraw Oświaty, Nauki i Kultury od narażonego (żółty) do wymarłego (czarny), nie spis ludów i nie mapa rodzin językowych',
  },
  'wals-language-structures': {
    title: 'Światowy atlas struktur językowych (WALS)',
    hook: 'Cechy strukturalne języków: fonetyka, szyk wyrazów, gramatyka, z gramatyk opisowych. Typologia, nie etniczność i nie drzewo rodzin.',
    description:
      'Baza WALS Online (Instytut Antropologii Ewolucyjnej Maxa Plancka). Glottolog pokazuje pokrewieństwo; WALS pokazuje, które cechy strukturalne gdzie występują. Kolor na mapie cechy: kod w próbie, nie «naród» i nie państwo.',
    whyOnShelf: 'Glottolog pokazuje pokrewieństwo; WALS pokazuje, które cechy strukturalne gdzie występują.',
    howToRead: 'Kolor na mapie cechy: kod w próbie, nie «naród» i nie państwo.',
    caveats: 'Języki to nie ludy, a ludy to nie państwa. Kolor: kod w próbie, nie «naród» i nie państwo.',
    licenseNote:
      'Dane WALS Online są CC BY 4.0 (Dryer & Haspelmath / Instytut Maxa Plancka). Podgląd przerysowuje cechę 1A, zasób spółgłosek (Maddieson), z wydania CLDF: mapa typologii strukturalnej, nie rodziny Glottolog i nie pinezki zagrożenia Organizacji Narodów Zjednoczonych do spraw Oświaty, Nauki i Kultury.',
    imageAlt:
      'Mapa WALS Online rozmiaru inwentarza spółgłoskowego: kolorowe punkty w miejscach odniesienia języków od małego (niebieski) do dużego (czerwony), typologia, nie etniczność i nie drzewo rodzin',
  },
  'language-areas-asher-moseley': {
    title: 'Obszary językowe (Asher & Moseley)',
    hook: 'Otwarte poligony obszarów z atlasu Asher & Moseley, powiązane z Glottocode: powierzchnie, nie punkty Glottolog, i nadal nie spis ludów.',
    description: '~6992 poligonów; punkty Glottolog to nie obszary. Czytać jako uogólnienie atlasu, nie suwerenność i nie «krew».',
    whyOnShelf: 'Punkty Glottolog to nie obszary.',
    howToRead: 'Czytać jako uogólnienie atlasu, nie suwerenność i nie «krew».',
    caveats: 'Języki to nie ludy, a ludy to nie państwa. Czytać jako uogólnienie atlasu, nie suwerenność i nie «krew».',
    licenseNote:
      'Poligony obszarów z Glottography/asher2007world (CC BY 4.0), zdigitalizowane z Asher & Moseley i powiązane z Glottocode; cytujcie Ranacher et al., Scientific Data 2025. Podgląd to próbka powierzchni z arkuszy tradycyjnych / czasu kontaktu, nie choropleth rodzin Glottolog i nie spis ludów.',
    imageAlt:
      'Próbka poligonów obszarów językowych zdigitalizowanych z atlasu Asher & Moseley i powiązanych z Glottocode, powierzchnie, nie punkty Glottolog i nie spis ludów',
  },
  'endangered-languages-project': {
    title: 'Katalog Projektu Języków Zagrożonych',
    hook: 'Żywy katalog i mapa języków zagrożonych z zasobami dla społeczności, inne spojrzenie na zagrożenie obok Atlasu Organizacji Narodów Zjednoczonych do spraw Oświaty, Nauki i Kultury 2010, nie drugi Glottolog.',
    description:
      'Niekomercyjny Projekt Języków Zagrożonych: katalog, mapa, witalność, biblioteka zasobów. Nie mylić z wydaniem Organizacji Narodów Zjednoczonych do spraw Oświaty, Nauki i Kultury 2010 i nie czytać jako mapy etnicznej/politycznej.',
    whyOnShelf: 'Nie mylić z wydaniem Organizacji Narodów Zjednoczonych do spraw Oświaty, Nauki i Kultury 2010.',
    howToRead: 'Nie mylić z wydaniem Organizacji Narodów Zjednoczonych do spraw Oświaty, Nauki i Kultury 2010 i nie czytać jako mapy etnicznej/politycznej.',
    caveats: 'Języki to nie ludy, a ludy to nie państwa. Nie czytać jako mapy etnicznej/politycznej.',
    licenseNote:
      'Projekt Języków Zagrożonych. Podgląd to schemat żywego katalogu: inny niż stopnie Atlasu Organizacji Narodów Zjednoczonych do spraw Oświaty, Nauki i Kultury i pinezki Ethnologue EGIDS, i nie mapa polityczna.',
    imageAlt:
      'Schematyczna mapa katalogu języków zagrożonych w barwach Projektu Języków Zagrożonych, pinezki witalności, nie Atlas Organizacji Narodów Zjednoczonych do spraw Oświaty, Nauki i Kultury 2010 i nie drugi Glottolog',
  },
  'groundwater-whymap': {
    title: 'Spadek zwierciadła wód podziemnych',
    hook: 'Gdzie Aqueduct 4.0 ocenia opadanie zwierciadła wód podziemnych, wynik ryzyka zlewni, nie mapa warstw wodonośnych WHYMAP i nie dziennik studni.',
    description:
      'Aqueduct 4.0 Instytutu Zasobów Światowych podaje bazowy wskaźnik spadku zwierciadła wód podziemnych dla podzlewni, w skali od 0 do 5. To modelowany spadek, nie mapa środowisk WHYMAP i nie wynik stresu wodnego z sąsiedniej karty.',
    whyOnShelf:
      'Stres wodny porównuje popyt z zasobem. Ta karta to osobny wskaźnik Aqueduct o opadaniu zwierciadła.',
    howToRead:
      'Kolor to wynik Aqueduct od 0 do 5. Szary ląd nie ma wyniku w warstwie bazowej. Wysoki wynik to modelowany spadek, nie zmierzona studnia.',
    caveats:
      'Wiele zlewni nie ma wyniku: szary to brak danych, nie „brak wody”. To model, nie mapa WHYMAP i nie system GGIS Międzynarodowego Centrum Oceny Zasobów Wód Podziemnych.',
    licenseNote:
      'Aqueduct 4.0 jest na licencji CC BY 4.0 (Instytut Zasobów Światowych). Mapa to bazowy wynik spadku zwierciadła. Cytujcie Kuzma et al. 2023. To nie jest mapa WHYMAP.',
    imageAlt:
      'Mapa świata wyników Aqueduct 4.0 dla spadku zwierciadła wód podziemnych: ciemniej tam, gdzie model pokazuje spadek, szaro tam, gdzie wyniku brak',
  },
  'global-lakes-hydrolakes': {
    title: 'Globalne jeziora (HydroLAKES)',
    hook: 'Poligony brzegów ~1,4 mln jezior i zbiorników ≥10 ha: inwentarz jezior, nie zlewnie i nie indeks stresu.',
    description:
      'Ta sama rodzina HydroSHEDS co HydroBASINS, ale obiektem jest brzeg jeziora/zbiornika. Nie mapa mokradeł (GLWD) i nie jakość wody.',
    whyOnShelf: 'Ta sama rodzina HydroSHEDS co HydroBASINS, ale obiektem jest brzeg jeziora/zbiornika.',
    howToRead: 'Nie mapa mokradeł (GLWD) i nie jakość wody.',
    caveats:
      'Nie mapa mokradeł (GLWD) i nie jakość wody. Objętość i głębokość dla większości to oceny modelowe.',
    licenseNote:
      'Podgląd to przegląd Fix Planet znanych okręgów jeziornych, nie figura produktowa HydroSHEDS i nie drugie wypełnienie zlewni. Pobranie jest na stronie HydroLAKES. Cytujcie Messager et al. 2016.',
    imageAlt:
      'Mapa świata z ciemnoniebieskimi punktami jezior i zbiorników w znanych okręgach jeziornych, inwentarz brzegów, nie zlewnie rzeczne',
  },
  'lakes-wetlands-glwd': {
    title: 'Jeziora i mokradła (GLWD v2)',
    hook: 'Śródlądowe wody świata w 33 klasach zbiorników i mokradeł, bagna, torfowiska, wody okresowe i więcej, nie druga warstwa brzegów HydroLAKES.',
    description:
      'GLWD v2 (~15″, do ~18,2 mln km²). HydroLAKES to brzegi ≥10 ha; GLWD to szersze klasy mokradeł. Nie lista Ramsar i nie stres wodny.',
    whyOnShelf: 'HydroLAKES to brzegi ≥10 ha; GLWD to szersze klasy mokradeł.',
    howToRead: 'Nie lista Ramsar i nie stres wodny.',
    caveats: 'Nie lista Ramsar i nie stres wodny. HydroLAKES zostaje inwentarzem brzegów.',
    licenseNote:
      'Podgląd to przegląd Fix Planet klas wód śródlądowych (woda otwarta, bagno, torf, woda okresowa), nie figura produktowa HydroSHEDS i nie druga warstwa brzegów HydroLAKES. GLWD v2 jest CC BY 4.0 (cytujcie Lehner et al. 2025). Strona produktu jest na HydroSHEDS.',
    imageAlt:
      'Mapa świata z turkusową wodą otwartą, zielonymi bagnami, brązowym torfem i złotą wodą okresową, klasy mokradeł, nie brzegi jezior',
  },
  'flood-hazard-aqueduct': {
    title: 'Ryzyko powodzi rzecznych',
    hook: 'Bazowe ryzyko powodzi rzecznych Aqueduct 4.0: wynik od 0 do 5, nie stres wodny i nie mapa głębokości zalania.',
    description:
      'Mapa to bazowy wynik ryzyka powodzi rzecznych Aqueduct 4.0 Instytutu Zasobów Światowych dla podzlewni, od 0 do 5. To wynik modelu, nie głębokość wody. Narzędzie Aqueduct Floods publikuje głębokość zalania według okresu powrotu dla rzek i wybrzeża; tych rastrów tu nie ma.',
    whyOnShelf: 'Stres wodny porównuje popyt z odpływem. Ta karta to osobny wynik Aqueduct dla ryzyka powodzi rzecznych.',
    howToRead:
      'Kolor to wynik od 0 do 5. Wyższy wynik to wyższe modelowane ryzyko powodzi rzecznej, nie głębokość wody i nie prognoza, że miasto zaleje jutro.',
    caveats:
      'Wynik jest modelem. To nie głębokość zalania i nie wynik stresu wodnego. Mapy głębokości i ryzyko przybrzeżne zostają w Aqueduct Floods.',
    licenseNote:
      'Aqueduct 4.0 jest na licencji CC BY 4.0 (Instytut Zasobów Światowych). Mapa to bazowy wynik ryzyka powodzi rzecznych, nie raster głębokości Aqueduct Floods i nie wynik stresu wodnego. Cytujcie Kuzma et al. 2023.',
    imageAlt:
      'Mapa świata wyników ryzyka powodzi rzecznych Aqueduct 4.0: ciemniej tam, gdzie wynik jest wyższy',
  },
  'intact-forest-landscapes': {
    title: 'Nienaruszone krajobrazy leśne (IFL)',
    hook: 'Nienaruszone krajobrazy leśne w 2020 roku: dzika mozaika leśna zespołu IFL, nie roczne piksele Hansena i nie granice parków.',
    description:
      'Nienaruszone krajobrazy leśne (IFL) to duże mozaiki lasu bez wykrytej przemysłowej infrastruktury. Ta płyta to zasięg 2020 roku od zespołu IFL (laboratorium globalnej analizy lądu Uniwersytetu Maryland i partnerzy), CC BY 4.0. Ten sam zespół publikuje też lata 2000, 2013, 2016 i 2025. Metoda: Potapov et al., Science Advances 2017.',
    howToRead:
      'Zielona łatka to poligon IFL w warstwie 2020: nie plantacja i nie granica parku. Różnica między opublikowanymi latami to fragmentacja albo przemysłowe wejście; może różnić się od sum utraty koron Hansena.',
    caveats:
      'IFL to klasa dzikiej mozaiki o minimalnej wielkości (około 500 km² bez wykrytej infrastruktury przemysłowej), nie cały las pierwotny i nie zapas węgla. Las może być pierwotny i nadal nie być IFL, jeśli drogi albo zręby go tną. Granice przesuwają się między latami aktualizacji. Drobne albo podokapowe użytkowanie satelita może pominąć.',
    licenseNote:
      'Mapa to zasięg Intact Forest Landscapes z 2020 roku (IFL Mapping Team, CC BY 4.0). Późniejsze aktualizacje sięgają 2025 roku; ta płyta to warstwa 2020. Cytujcie zespół IFL i Potapov et al. 2017. Pliki są na intactforests.org i w Zenodo.',
    imageAlt:
      'Ciemna mapa świata z jasnozielonymi blokami dzikiego lasu w Amazonii, Kotlinie Konga, borealnej Kanadzie i Syberii oraz na Nowej Gwinei, nienaruszone krajobrazy, nie roczne piksele utraty koron',
  },
  'mangrove-extent': {
    title: 'Zasięg namorzyn',
    hook: 'Global Mangrove Watch, wersja 3, zasięg 2020: las pływowy, nie śródlądowy Hansen i nie parki WDPA.',
    description:
      'Mapa to zasięg Global Mangrove Watch wersji 3 na rok 2020: udział pikseli namorzynu na siatce 0,02° (Bunting et al., CC BY 4.0). Późniejsze wersje, w tym roczny szereg v4.1 od 1985 do 2025, publikują Japońska Agencja Badań Kosmicznych i Zenodo. Ta płyta to zasięg v3 z 2020 roku, nie ten późniejszy szereg.',
    howToRead:
      'Ciemniejsza zieleń to większy udział pikseli namorzynu w 2020 roku. To las pływowy klasyfikatora GMW, nie rafa, nie solnisko i nie status ochrony. Nie mieszaj tego zasięgu z sumami Hansena.',
    caveats:
      'Mapy namorzyn słabiej radzą sobie na mulistych krawędziach, stawach akwakultury i rzadkiej frędzli. Zmiana roczna to nie to samo co prawne wylesienie. Węgiel i gatunki to osobne produkty tej samej platformy. Dokładność zależy od kraju i zmętnienia. Nasadzenia odtworzeniowe mogą spóźniać się w klasyfikatorze. Alerty to przesiew, potem lokalny obraz.',
    licenseNote:
      'Mapa to Global Mangrove Watch wersji 3, zasięg 2020 (CC BY 4.0; Bunting et al.). Późniejsze wersje GMW istnieją; ta płyta to v3 na rok 2020. Żywa platforma jest na globalmangrovewatch.org.',
    imageAlt:
      'Mapa świata zasięgu namorzyn Global Mangrove Watch v3 w 2020 roku: ciemnozielona frędzla wzdłuż tropikalnych wybrzeży',
  },
  'primary-humid-tropical-forests': {
    title: 'Pierwotne wilgotne lasy tropikalne',
    hook: 'Mapa laboratorium globalnej analizy lądu Uniwersytetu Maryland 30 m: zasięg pierwotnych wilgotnych lasów tropikalnych na 2001 (Turubanova et al.), baza pierwotności, nie roczne straty Hansena i nie reguły wielkości IFL.',
    description:
      'Warstwa bazowa 2001. Laboratorium globalnej analizy lądu Uniwersytetu Maryland zmapowało pierwotny wilgotny las tropikalny w 30 m z Landsata: las, który nie został całkowicie wycięty w zapisie użytym do tej bazy. Kontynentalne GeoTIFF-y i kolekcja Earth Engine są publiczne. Metoda: Turubanova et al., Environmental Research Letters 2018 (DOI 10.1088/1748-9326/aacd1c). Tylko wilgotne tropiki.',
    howToRead:
      'Piksel 1 to pierwotny wilgotny las tropikalny na mapie 2001; 0 to inny ląd albo woda. Straty po 2001 zwykle czyta się z Hansen / Global Forest Watch. Sama warstwa 2001 nie jest mapą zasięgu 2025.',
    caveats:
      'Tylko wilgotne tropiki, nie pierwotny las borealny i nie las suchy. Las wtórny po wycięciu jest poza klasą pierwotną 2001. Błędy klasyfikacji bywają na krawędziach i w złożonej mozaice. Plantacje założone przed logiką bazy mogą mylić lokalny odczyt, czytaj noty laboratorium.',
    licenseNote:
      'Warstwy są na stronie zbioru laboratorium i w katalogu Google Earth Engine. Podgląd to schemat Fix Planet pasa wilgotnych tropików, nie GeoTIFF 30 m. Cytuj Turubanova et al. 2018 i laboratorium globalnej analizy lądu Uniwersytetu Maryland.',
    imageAlt:
      'Mapa świata z nasyconym zielonym pasem pierwotnego wilgotnego lasu tropikalnego w Amazonii, Kongu i Azji Południowo-Wschodniej na bazie 2001: nie las borealny i nie roczna utrata koron',
  },
  'forest-landscape-integrity': {
    title: 'Wskaźnik integralności krajobrazów leśnych (FLII)',
    hook: 'Ciągła ocena integralności lasów Grantham et al. (~2019): antropogeniczna modyfikacja i łączność, nie sam Hansen i nie pokrycie WDPA.',
    description:
      'Wskaźnik integralności krajobrazów leśnych (FLII) składa zasięg lasu, zmapowane presje człowieka, wnioskowane presje towarzyszące i utratę łączności w ciągłą ocenę 0-10 dla lasów świata (Grantham et al., Nature Communications 2020). Około 40% pozostałych lasów wpadło w ilustracyjne pasmo wysokiej integralności; tylko część tego pasma leży w obszarach chronionych.',
    howToRead:
      'Wysoki wynik to niższa modelowana antropogeniczna modyfikacja w skali krajobrazu, nie „nietknięte na zawsze” i nie gęstość węgla. Niski wynik może nadal być pod koroną. FLII to nie IFL i nie data utraty koron. Cięcia niska / średnia / wysoka są ilustracją; produktem jest wynik ciągły.',
    caveats:
      'FLII to indeks modelowy około 300 m, circa początek 2019, nie roczna aktualizacja 2025 w oryginalnym artykule. To nie zastępstwo ekologii terenowej ani mapa ziem rdzennych. Lokalne wagi mogą różnić się od globalnego domyślnego. Polowania i degradację podszytu częściowo wnioskuje się z dostępności.',
    licenseNote:
      'Artykuł jest w Nature Communications. Rastry są na stronie pobierania Forest Landscape Integrity. Podgląd to schemat Fix Planet pasm integralności, nie raster autorów. Cytuj Grantham et al. 2020.',
    imageAlt:
      'Mapa świata ze skalą integralności lasu: ciemnozielone odległe masywy, złoty środek i pomarańczowy silnie zmieniony las, nie data utraty koron',
  },
  'world-population': {
    title: 'Ludność świata',
    cardMeta: '„Perspektywy ludności świata 2024” ONZ: 8,16 mld (1 lipca 2024)',
    hook: 'Ilu ludzi mieszka w każdym kraju 1 lipca 2024 r., według średniego wariantu szacunków ONZ.',
    description:
      'Każdy kraj ma kolor według liczby ludności 1 lipca 2024 r. w średnim wariancie „Perspektyw ludności świata 2024” (Departament Spraw Gospodarczych i Społecznych ONZ). Suma światowa w tej samej tabeli to 8,16 mld. Największa suma krajowa przypada Indiom, potem Chinom. Kolor to skala logarytmiczna liczby ludzi: od około 16 tysięcy (5. percentyl narysowanych krajów) do 1,45 mld w Indiach.',
    whyOnShelf:
      'Jedna rewizja ONZ stawia sumę każdego kraju na tę samą datę. Kolor to ilu ludzi, a nie ilu na kilometr kwadratowy i nie światła nocne.',
    howToRead:
      'Ciemniejszy brąz to większa suma krajowa. Na skali jest liczba ludzi, logarytmicznie. Szary ląd nie ma wiersza za 2024 r. dopasowanego do tego wielokąta. Jeziora i Morze Kaspijskie zostają wodą.',
    caveats:
      'Suma krajowa to nie siatka gęstości. Gujana Francuska, Gwadelupa, Martynika, Majotta, Reunion, Gibraltar, Bonaire, Sint Eustatius i Saba oraz Tokelau są w tabeli, ale na tej linii brzegowej Natural Earth 1:50m nie mają osobnego wielokąta. 8,16 mld to wiersz „świat” w tabeli, a nie suma pokolorowanych krajów.',
    licenseNote:
      'Departament Spraw Gospodarczych i Społecznych ONZ, „Perspektywy ludności świata 2024”, wskaźniki demograficzne, wariant średni, ludność 1 lipca 2024 r. Granice: Natural Earth 1:50m, domena publiczna.',
    imageAlt:
      'Mapa Equal Earth liczby ludności krajów 1 lipca 2024 r. według „Perspektyw ludności świata 2024”: ciemniejszy brąz to większa suma, ze skalą liczb',
  },
  'cities-and-towns': {
    title: 'Miasta i miasteczka',
    cardMeta: 'GHS-SMOD R2023A, epoka 2020, siatka 0,02°',
    hook: 'Ośrodki miejskie, miasteczka i ląd wiejski na siatce osadnictwa GHSL dla 2020 r.',
    description:
      'Plansza to epoka 2020 warstwy GHS-SMOD R2023A, klasyfikacji osadnictwa Global Human Settlement Layer: ostatni krok tego wydania oparty na obserwacjach satelitarnych. Klasy siatki 30 sekund kątowych są liczone większością do komórki 0,02°. Czerwień to ośrodek miejski (klasa 30). Pomarańcz to miasteczko lub skupisko półgęste (klasy 21, 22 i 23). Oliwkowy to komórki wiejskie (klasy 11, 12 i 13). Większość powierzchni lądu to klasa wiejska.',
    whyOnShelf:
      'Siatka pokazuje klasę osadnictwa lądu i jest rysowana tak samo w każdym kraju. To nie krajowy odsetek ludności miejskiej i nie liczba ludzi.',
    howToRead:
      'Czerwień oznacza ośrodki miejskie, pomarańcz miasteczka i obszary półgęste, oliwkowy komórki wiejskie. Nie ma skali liczbowej: trzy kolory to te grupy klas. Woda w siatce osadnictwa i jeziora Natural Earth zostają niezamalowane.',
    caveats:
      'Klasa 30 to ośrodek miejski w klasyfikacji GHSL, a nie każde miejsce, które kraj nazywa miastem. Osobno: epoki 2025 i 2030 w tym samym wydaniu są projekcją modelu i nie są tą mapą. Plansza nie pokazuje, ilu ludzi mieszka w każdej klasie.',
    licenseNote:
      'Wspólne Centrum Badawcze Komisji Europejskiej, GHSL GHS-SMOD R2023A, epoka 2020, CC BY 4.0. Klasy policzone na siatce 0,02°. Granice: Natural Earth.',
    imageAlt:
      'Mapa Equal Earth klas osadnictwa GHSL na 2020 r.: czerwone ośrodki miejskie, pomarańczowe miasteczka, oliwkowy ląd wiejski',
  },
  'built-up-surface': {
    title: 'Powierzchnia zabudowana',
    cardMeta: 'GHS-BUILT-S R2023A, epoka 2020, procent komórki',
    hook: 'Jaką część każdej komórki stanowi powierzchnia zabudowana na siatce GHSL z 2020 r.',
    description:
      'Plansza sumuje powierzchnię zabudowaną GHS-BUILT-S R2023A dla epoki 2020, ostatniego kroku tego wydania opartego na obserwacjach satelitarnych. Metry kwadratowe z siatki 30 sekund kątowych są dodawane w każdej komórce 0,02° i dzielone przez pole tej komórki. Kolor to ten procent, na skali logarytmicznej od 0,1 do około 24. Komórki poniżej 0,1 procenta zostają kolorem lądu. Góra skali to 99,5. percentyl komórek, w których jest jakakolwiek zabudowa.',
    whyOnShelf:
      'Powierzchnia zabudowana to grunt pod budynkami. To nie liczba ludzi i nie światła widoczne w nocy.',
    howToRead:
      'Od żółci do głębokiej czerwieni udział komórki jest większy. Liczba na skali to procent komórki 0,02°. Komórka może przekroczyć 0,1 procenta gęstą dzielnicą albo rzadszą zabudową.',
    caveats:
      'Wartość to powierzchnia zabudowana podzielona przez pole komórki, a nie powierzchnia pięter w wieżowcach i nie prawna granica miasta. Ocean i jeziora nie są kolorowane. Osobno: epoki 2025 i 2030 w tym samym wydaniu są projekcją modelu i nie są tą mapą.',
    licenseNote:
      'Wspólne Centrum Badawcze Komisji Europejskiej, GHSL GHS-BUILT-S R2023A, epoka 2020, CC BY 4.0. Złożone w siatkę 0,02°. Granice: Natural Earth.',
    imageAlt:
      'Mapa Equal Earth procentu powierzchni zabudowanej w komórce 0,02° w 2020 r., od żółci do czerwieni, ze skalą liczb',
  },
  'population-growth': {
    title: 'Wzrost ludności',
    cardMeta: '„Perspektywy ludności świata 2024” ONZ: tempo 2024, procent rocznie',
    hook: 'Roczne tempo zmiany ludności każdego kraju w 2024 r., z tego samego średniego wariantu ONZ.',
    description:
      'Każdy kraj ma kolor według tempa wzrostu ludności w 2024 r. w średnim wariancie „Perspektyw ludności świata 2024”, w procentach na rok. Skala biegnie od około −1,7 do 3,4 i jest wyśrodkowana na zerze. Spośród narysowanych krajów 60 ma tempo ujemne. Tempo powyżej 3 procent w tej tabeli mają między innymi Angola (3,0), Demokratyczna Republika Konga (3,2), Niger (3,3), Republika Środkowoafrykańska (3,4) i Somalia (3,4).',
    whyOnShelf:
      'Duża liczba ludności może zmieniać się powoli. W tej tabeli tempo Chin w 2024 r. wynosi −0,2 procenta, a kilka mniejszych krajów jest powyżej 3 procent. Plansza pokazuje tempo, a nie liczbę ludzi.',
    howToRead:
      'Niebieski to spadek ludności, blady środek jest blisko zera, czerwień to wzrost. Na skali są procenty na rok. Tempo łączy urodzenia, zgony i migracje. To nie sama dzietność.',
    caveats:
      'Końce skali to 2. i 98. percentyl narysowanych krajów, więc kilka szybszych i wolniejszych obszarów dzieli skrajne kolory. Te same małe obszary, których nie ma na planszy ludności, nie ma i tutaj. To nie jest mapa roku, w którym ludność osiągnęła szczyt.',
    licenseNote:
      'Departament Spraw Gospodarczych i Społecznych ONZ, „Perspektywy ludności świata 2024”, wskaźniki demograficzne, wariant średni, tempo wzrostu ludności w 2024 r. Granice: Natural Earth 1:50m, domena publiczna.',
    imageAlt:
      'Mapa Equal Earth tempa wzrostu ludności ONZ w 2024 r.: niebieski to spadek, czerwień to wzrost, ze skalą liczb',
  },
};
