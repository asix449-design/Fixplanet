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
    problemTitle: 'Puste opakowania po napojach trafiają do śmieci i zmieszanych odpadów',
    fixTitle: 'Systemy kaucyjne',
    problem: 'Puste opakowania po napojach trafiają do śmieci i zmieszanych odpadów',
    fix: 'Niewielka kaucja za butelkę lub puszkę wraca do klienta, gdy puste opakowanie trafi do punktu zbiórki. Niektóre systemy zbierają ponad 90 procent objętych nimi opakowań, a badania odpadów pokazują, że takich opakowań na ziemi jest mniej.',
    imageAlt: 'Wlot automatu do zwrotu butelek i puszek z kaucją w supermarkecie w Krefeldzie w Niemczech.',
    sourceLabel: 'Organizacja Współpracy Gospodarczej i Rozwoju, systemy kaucyjne',
  },
  'extended-producer-responsibility-packaging': {
    problemTitle: 'Odpadów opakowaniowych przybywa, a koszt ich zbiórki ponoszą gminy',
    fixTitle: 'Rozszerzona odpowiedzialność producenta za opakowania',
    problem: 'Odpadów opakowaniowych przybywa, a koszt ich zbiórki ponoszą gminy',
    fix: 'Rozszerzona odpowiedzialność producenta sprawia, że firmy wprowadzające opakowania na rynek odpowiadają za nie także po użyciu: płacą za zbiórkę i recykling albo same je organizują. W Unii Europejskiej odpady opakowaniowe w 2022 roku osiągnęły 186,5 kg na mieszkańca.',
    imageAlt:
      'Pojemniki do selektywnej zbiórki w Almeríi w Hiszpanii: na papier i tekturę, szkło, odpady organiczne i opakowania oraz tworzywa sztuczne i metale.',
    sourceLabel: 'Komisja Europejska, odpady opakowaniowe',
  },
  'e-waste-recycling': {
    problemTitle: 'Zużytej elektroniki przybywa szybciej, niż rośnie formalny recykling',
    fixTitle: 'Zbiórka i recykling elektroodpadów',
    problem: 'Zużytej elektroniki przybywa szybciej, niż rośnie formalny recykling',
    fix: 'Udokumentowana zbiórka i recykling zużytej elektroniki odzyskują miedź, złoto i inne metale. W 2022 roku na świecie wytworzono 62 miliardy kg elektroodpadów, a 22,3 procent z nich udokumentowano jako formalnie zebrane i poddane recyklingowi.',
    imageAlt:
      'Rozdrobnione płytki drukowane i elementy elektroniczne posortowane do odzysku materiałów, eksponat w Tsukubie w Japonii.',
    sourceLabel: 'Międzynarodowy Związek Telekomunikacyjny, Globalny monitor elektroodpadów 2024',
  },
  'lithium-ion-battery-recycling': {
    problemTitle:
      'Surowce krytyczne tkwią w akumulatorach, które trafią do recyklerów w dużej liczbie dopiero mniej więcej od 2035 roku',
    fixTitle: 'Recykling akumulatorów litowo-jonowych',
    problem:
      'Surowce krytyczne tkwią w akumulatorach, które trafią do recyklerów w dużej liczbie dopiero mniej więcej od 2035 roku',
    fix: 'Recykling akumulatorów litowo-jonowych odzyskuje lit, nikiel, kobalt i miedź: najpierw z odpadów produkcyjnych, a później z pakietów wycofywanych z pojazdów i magazynów energii. Według Międzynarodowej Agencji Energetycznej moce recyklingowe są dziś większe niż dostępny surowiec.',
    imageAlt:
      'Otwarty akumulator litowo-jonowy samochodu elektrycznego na targach w Monachium, z widocznymi modułami i elektroniką sterującą.',
    sourceLabel: 'Międzynarodowa Agencja Energetyczna, akumulatory pojazdów elektrycznych',
  },
  'food-waste-reduction': {
    problemTitle: 'Jadalną żywność wyrzuca się w sklepach, kuchniach i domach',
    fixTitle: 'Ograniczanie marnowania żywności',
    problem: 'Jadalną żywność wyrzuca się w sklepach, kuchniach i domach',
    fix: 'Ograniczanie marnowania żywności zostawia jedzenie w łańcuchu żywieniowym ludzi i oszczędza zasoby gospodarstw, które już zużyto na jego wytworzenie. W 2022 roku świat zmarnował 1,05 miliarda ton żywności, czyli 19 procent żywności dostępnej dla konsumentów.',
    imageAlt: 'Świeże warzywa i owoce wyrzucone z hipermarketu po jednym lub dwóch dniach na półkach.',
    sourceLabel: 'Program Narodów Zjednoczonych ds. Środowiska, Indeks marnowania żywności 2024',
  },
  'anaerobic-digesters': {
    problemTitle: 'Odpady spożywcze gniją na składowiskach i uwalniają metan',
    fixTitle: 'Fermentatory beztlenowe',
    problem: 'Odpady spożywcze gniją na składowiskach i uwalniają metan',
    fix: 'Fermentatory beztlenowe rozkładają odpady spożywcze i inną materię organiczną bez tlenu, dając biogaz i bogaty w składniki odżywcze poferment. Agencja Ochrony Środowiska Stanów Zjednoczonych szacuje, że w ten sposób zagospodarowuje się już 43 procent z 40 milionów ton zmarnowanej żywności od producentów i przetwórców.',
    imageAlt:
      'Widok z lotu ptaka na okrągłe zbiorniki fermentatorów beztlenowych i budynki technologiczne oczyszczalni Szafdan',
    sourceLabel: 'Agencja Ochrony Środowiska Stanów Zjednoczonych, fermentacja beztlenowa',
  },
  'pet-bottle-recycling': {
    problemTitle: 'Przezroczyste butelki po napojach używa się raz i traci',
    fixTitle: 'Recykling butelka w butelkę',
    problem: 'Przezroczyste butelki po napojach używa się raz i traci',
    fix: 'Recykling mechaniczny sortuje, myje i przetapia zużyte butelki z politereftalanu etylenu, aby tworzywo znów stało się butelkami. W Unii Europejskiej butelki na napoje z tego tworzywa od 2025 roku muszą zawierać co najmniej 25 procent tworzywa z recyklingu, a wszystkie plastikowe butelki na napoje od 2030 roku co najmniej 30 procent.',
    imageAlt:
      'Stosy sprasowanych bel plastikowych butelek na placu zakładu recyklingu we Frauenfeld w Szwajcarii',
    sourceLabel: 'Komisja Europejska, tworzywa sztuczne jednorazowego użytku',
  },
  'municipal-composting': {
    problemTitle: 'Resztki jedzenia i odpady ogrodowe zakopywane na składowiskach',
    fixTitle: 'Kompostowanie organiki komunalnej',
    problem: 'Resztki jedzenia i odpady ogrodowe zakopywane na składowiskach',
    fix: 'Kompostowanie komunalne zbiera resztki jedzenia albo odpady ogrodowe i zamienia je w kompost w kontrolowanym procesie z dostępem powietrza. W 2019 roku Stany Zjednoczone wytworzyły 66,2 miliona ton zmarnowanej żywności w handlu, gastronomii i domach, a tylko 5 procent tej żywności skompostowano.',
    imageAlt:
      'Wielka pryzma gotowego ciemnego kompostu w zakładzie komunalnym, maszyny i druga pryzma w tle',
    sourceLabel: 'Agencja Ochrony Środowiska Stanów Zjednoczonych, kompostowanie',
  },
  'landfill-gas-capture': {
    problemTitle: 'Metan uchodzący ze składowisk komunalnych',
    fixTitle: 'Ujęcie i wykorzystanie gazu składowiskowego',
    problem: 'Metan uchodzący ze składowisk komunalnych',
    fix: 'Studnie i rury odprowadzają gaz składowiskowy do pochodni albo do instalacji energetycznej. We wrześniu 2024 roku w Stanach Zjednoczonych działały 542 projekty energetyczne na gazie składowiskowym. Ujęcie jest częściowe, a żywność na składowiskach nadal odpowiada za większość metanu, który trafia do powietrza.',
    imageAlt: 'Rury i węże ujęcia gazu wystające przez szarą geomembranę na zamkniętej kwaterze składowiska',
    sourceLabel: 'Agencja Ochrony Środowiska Stanów Zjednoczonych, program metanu składowiskowego',
  },
};

export const detail: Record<WasteEncyclopediaSlug, WasteDetailCopy> = {
  'deposit-return-systems': {
    title: grid['deposit-return-systems'].fixTitle,
    hook: grid['deposit-return-systems'].fix,
    imageAlt: grid['deposit-return-systems'].imageAlt,
    caption: 'Wlot automatu do zwrotu butelek i puszek z kaucją w supermarkecie w Krefeldzie w Niemczech.',
    credit: `Zdjęcie: Alexis Jazz, za pośrednictwem Wikimedia Commons, przycięte, licencja Creative Commons Uznanie autorstwa 4.0 (${ccBy}). Strona pliku: ${krefeld}`,
    what: [
      'W systemie kaucyjnym klient płaci kaucję przy zakupie napoju i dostaje pieniądze z powrotem, gdy zwróci puste opakowanie do punktu zbiórki. Organizacja Współpracy Gospodarczej i Rozwoju uznaje taki system za jedną z form rozszerzonej odpowiedzialności producenta, jeśli producenci sami go finansują i prowadzą. Punkty zbiórki są obsługiwane przez personel albo wyposażone w automaty, które przyjmują puste opakowania automatycznie.',
    ],
    why: [
      'Według Organizacji Współpracy Gospodarczej i Rozwoju w niektórych krajach i regionach z systemem kaucyjnym zbiera się ponad 90 procent objętych nim opakowań, a w badaniach odpadów odnotowano spadek liczby opakowań z kaucją od 40 do 90 procent. W Niemczech, na Litwie i w Norwegii system kaucyjny działa obok obowiązku przyjmowania opakowań z powrotem przez producentów. Komisja Europejska podaje cel selektywnej zbiórki 77 procent jednorazowych butelek plastikowych do 2025 roku i 90 procent do 2029 roku.',
    ],
    read: [
      'Wskaźnik zwrotu to udział sprzedanych opakowań z kaucją, które klienci zwrócili, odzyskując kaucję. W tej samej analizie czytamy, że wysokość kaucji wpływa na zachętę do udziału w systemie i wiąże się z wyższym wskaźnikiem zwrotu, a na wykresie rynki z wyższą minimalną kaucją mają wyższy wskaźnik zwrotu. Niewykorzystane kaucje mogą częściowo pokryć koszty działania systemu, a analiza proponuje rozważyć cele zbiórki lub podatek powiązany ze wskaźnikiem zbiórki, aby operatorzy dążyli do wysokiego wskaźnika zwrotu i tylko częściowo opierali się na niewykorzystanych kaucjach.',
    ],
    limits: [
      'W porównaniu ze zbiórką przy posesji zebranie każdego dodatkowego opakowania w systemie kaucyjnym zwykle kosztuje więcej, a przychody ze sprzedaży surowca w większości przypadków pokrywają tylko część kosztów, więc takie systemy zwykle potrzebują opłat od producentów albo wsparcia publicznego. Automaty do zwrotu opakowań wymagają dużych nakładów inwestycyjnych. Tam, gdzie działa już zbiórka opakowań przy posesji, system kaucyjny odbiera jej cenny surowiec, dlatego przepisy powinny określać, które produkty należą do którego systemu, a każdy produkt powinien podlegać tylko jednemu z nich.',
    ],
    sources: [
      {
        label:
          'Organizacja Współpracy Gospodarczej i Rozwoju: systemy kaucyjne i ich współdziałanie z dodatkowymi obowiązkowymi politykami rozszerzonej odpowiedzialności producenta (Organisation for Economic Co-operation and Development (OECD): Deposit-refund systems and the interplay with additional mandatory extended producer responsibility policies)',
        url: src('deposit-return-systems', 0),
      },
      {
        label:
          'Organizacja Współpracy Gospodarczej i Rozwoju: systemy kaucyjne i ich współdziałanie z dodatkowymi obowiązkowymi politykami rozszerzonej odpowiedzialności producenta, dokument roboczy o środowisku nr 208, dokument (Organisation for Economic Co-operation and Development (OECD): Deposit-refund systems and the interplay with additional mandatory extended producer responsibility policies, OECD Environment Working Papers No. 208 (PDF))',
        url: src('deposit-return-systems', 1),
      },
      {
        label:
          'Komisja Europejska: tworzywa sztuczne jednorazowego użytku (European Commission: Single-use plastics)',
        url: src('deposit-return-systems', 2),
      },
    ],
  },
  'extended-producer-responsibility-packaging': {
    title: grid['extended-producer-responsibility-packaging'].fixTitle,
    hook: grid['extended-producer-responsibility-packaging'].fix,
    imageAlt: grid['extended-producer-responsibility-packaging'].imageAlt,
    caption:
      'Pojemniki do selektywnej zbiórki w Almeríi w Hiszpanii: na papier i tekturę, szkło, odpady organiczne i opakowania oraz tworzywa sztuczne i metale.',
    credit: `Zdjęcie: Schumi4ever, za pośrednictwem Wikimedia Commons, licencja Creative Commons Uznanie autorstwa na tych samych warunkach 4.0 (${ccBySa4}). Strona pliku: ${almeria}`,
    what: [
      'Rozszerzona odpowiedzialność producenta to podejście w polityce, w którym producenci odpowiadają za swoje wyroby przez cały cykl życia, także po tym, jak konsumenci je wyrzucą. Organizacja Współpracy Gospodarczej i Rozwoju opisuje je jako przeniesienie odpowiedzialności za produkty z gmin i konsumentów na producentów. Producent może wypełniać ten obowiązek, zapewniając pieniądze, przejmując od gmin organizację zbiórki i sortowania, jak często dzieje się w przypadku opakowań, albo robiąc jedno i drugie. Najczęściej producenci działają wspólnie w organizacjach odpowiedzialności producentów.',
    ],
    why: [
      'Według Komisji Europejskiej odpady opakowaniowe w Unii Europejskiej osiągnęły w 2022 roku rekordowe 186,5 kg na mieszkańca, a opakowania stanowią prawie połowę wszystkich odpadów morskich. Rozporządzenie w sprawie opakowań i odpadów opakowaniowych, które weszło w życie 11 lutego 2025 roku i obowiązuje od 12 sierpnia 2026 roku, zastępuje dyrektywę z 1994 roku wspólnymi przepisami o projektowaniu, zawartości materiału z recyklingu, zapobieganiu odpadom, ponownym użyciu, zbiórce i recyklingu. Przegląd, który Organizacja Współpracy Gospodarczej i Rozwoju podsumowała w 2016 roku, naliczył około 400 działających systemów rozszerzonej odpowiedzialności producenta: największą grupą jest elektronika (35 procent), a opakowania i opony stanowią po 17 procent. W niektórych krajach, na przykład we Francji, dowody wskazują, że takie systemy przeniosły część finansowego ciężaru gospodarowania odpadami z gmin i podatników na producentów.',
    ],
    read: [
      'Rozszerzona odpowiedzialność producenta może być dobrowolna albo wymagana prawem i może opierać się na obowiązku przyjmowania produktów z powrotem, systemach kaucyjnych lub opłatach z góry na zagospodarowanie odpadów. Obowiązek przyjmowania produktów z powrotem jest najczęściej stosowanym narzędziem: dotyczy prawie trzech czwartych zbadanych systemów. Zasady przewodnie tej organizacji z 2001 roku mówią, że takie systemy powinny dawać producentom bodźce do zmiany projektu wyrobów.',
    ],
    limits: [
      'Ocena skutków takich systemów jest trudna: brakuje danych, ich wpływu trudno oddzielić od innych czynników, a same systemy są zbyt różnorodne, by je porównywać. Organizacja zaznacza, że w niektórych krajach i sektorach przyczyniły się do zapobiegania odpadom, na przykład przez ekoprojektowanie, ale rzadko wystarczają, by samodzielnie to wywołać. Liczba około 400 systemów pochodzi z przeglądu podsumowanego w 2016 roku.',
    ],
    sources: [
      {
        label: 'Komisja Europejska: odpady opakowaniowe (European Commission: Packaging waste)',
        url: src('extended-producer-responsibility-packaging', 0),
      },
      {
        label:
          'Organizacja Współpracy Gospodarczej i Rozwoju: rozszerzona odpowiedzialność producenta i instrumenty ekonomiczne (Organisation for Economic Co-operation and Development (OECD): Extended producer responsibility and economic instruments)',
        url: src('extended-producer-responsibility-packaging', 1),
      },
      {
        label:
          'Organizacja Współpracy Gospodarczej i Rozwoju: rozszerzona odpowiedzialność producenta, podstawowe fakty i kluczowe zasady, dokument o polityce środowiskowej nr 41 (2024) (Organisation for Economic Co-operation and Development (OECD): Extended Producer Responsibility: Basic facts and key principles, OECD Environment Policy Papers No. 41 (2024))',
        url: src('extended-producer-responsibility-packaging', 2),
      },
      {
        label:
          'Organizacja Współpracy Gospodarczej i Rozwoju: rozszerzona odpowiedzialność producenta, najważniejsze wnioski (2016, dokument) (Organisation for Economic Co-operation and Development (OECD): Extended Producer Responsibility: Policy Highlights (2016, PDF))',
        url: src('extended-producer-responsibility-packaging', 3),
      },
    ],
  },
  'e-waste-recycling': {
    title: grid['e-waste-recycling'].fixTitle,
    hook: grid['e-waste-recycling'].fix,
    imageAlt: grid['e-waste-recycling'].imageAlt,
    caption:
      'Rozdrobnione płytki drukowane i elementy elektroniczne posortowane do odzysku materiałów, eksponat w Tsukubie w Japonii.',
    credit: `Zdjęcie: Syced, za pośrednictwem Wikimedia Commons, przekazanie do domeny publicznej Creative Commons Zero (${cc0}). Strona pliku: ${tsukuba}`,
    what: [
      'Elektroodpady to wyrzucony sprzęt elektryczny i elektroniczny, od telefonów i laptopów po duże urządzenia domowe. Monitor uznaje elektroodpady za poddane recyklingowi tylko wtedy, gdy są udokumentowane jako formalnie zebrane i poddane recyklingowi w sposób bezpieczny dla środowiska. Raport „Globalny monitor elektroodpadów” przygotowują Międzynarodowy Związek Telekomunikacyjny oraz Instytut Narodów Zjednoczonych ds. Szkoleń i Badań, a jego wydanie z 2024 roku obejmuje rok 2022.',
    ],
    why: [
      'W 2022 roku na świecie wytworzono rekordowe 62 miliardy kg elektroodpadów, średnio 7,8 kg na osobę. Tylko 22,3 procent z nich (13,8 miliarda kg) udokumentowano jako formalnie zebrane i poddane recyklingowi. Od 2010 roku, gdy wytworzono 34 miliardy kg, ta ilość rośnie średnio o 2,3 miliarda kg rocznie, a udokumentowana formalna zbiórka i recykling wzrosły z 8 miliardów kg średnio o 0,5 miliarda kg rocznie. Wzrost ilości odpadów wyprzedza więc wzrost formalnego recyklingu prawie 5 razy. Metale zawarte w elektroodpadach z 2022 roku wyceniono na 91 miliardów dolarów amerykańskich, w tym miedź (19 miliardów), złoto (15 miliardów) i żelazo (16 miliardów).',
    ],
    read: [
      'Wartość 22,3 procent obejmuje tylko te elektroodpady, które udokumentowano jako formalnie zebrane i poddane recyklingowi; resztę, według szacunków Monitora, wyrzucono razem z odpadami zmieszanymi, zebrano i przetworzono poza systemami formalnymi albo zagospodarował ją głównie sektor nieformalny. Wskaźniki zbiórki i recyklingu są zwykle najwyższe dla cięższego i większego sprzętu, takiego jak duże urządzenia, sprzęt wymiany ciepła i ekrany, natomiast recykling małego sprzętu, takiego jak zabawki, kuchenki mikrofalowe, odkurzacze i papierosy elektroniczne, pozostaje bardzo niski i wynosi na świecie tylko 12 procent. Spośród regionów najwyższą udokumentowaną zbiórkę i recykling ma Europa: 7,53 kg na osobę.',
    ],
    limits: [
      'W rozdziale o Azji Monitor zauważa, że pracownicy nieformalni często działają przy ograniczonych zasobach i bez odpowiedniego sprzętu ochronnego, przez co są narażeni na niebezpieczne substancje chemiczne, a postępowanie z elektroodpadami niezgodne z wymogami uwalnia do środowiska co roku 58 tysięcy kg rtęci i 45 milionów kg tworzyw sztucznych z bromowanymi środkami zmniejszającymi palność. Międzynarodowe kody handlowe traktują sprzęt nowy i używany jednakowo, co otwiera drogę do błędnej klasyfikacji nielegalnych transportów. Ponieważ wartość 22,3 procent obejmuje tylko udokumentowaną formalną zbiórkę i recykling, przepływy poza systemem formalnym są szacunkami.',
    ],
    sources: [
      {
        label:
          'Międzynarodowy Związek Telekomunikacyjny: Globalny monitor elektroodpadów 2024 (International Telecommunication Union (ITU): The Global E-waste Monitor 2024)',
        url: src('e-waste-recycling', 0),
      },
      {
        label:
          'Międzynarodowy Związek Telekomunikacyjny oraz Instytut Narodów Zjednoczonych ds. Szkoleń i Badań: Globalny monitor elektroodpadów 2024, dokument (International Telecommunication Union (ITU) and United Nations Institute for Training and Research (UNITAR): Global E-waste Monitor 2024 (PDF))',
        url: src('e-waste-recycling', 1),
      },
      {
        label:
          'Międzynarodowy Związek Telekomunikacyjny: Globalny monitor elektroodpadów 2024, strona publikacji (International Telecommunication Union (ITU): Global E-waste Monitor 2024 (publication page))',
        url: src('e-waste-recycling', 2),
      },
    ],
  },
  'lithium-ion-battery-recycling': {
    title: grid['lithium-ion-battery-recycling'].fixTitle,
    hook: grid['lithium-ion-battery-recycling'].fix,
    imageAlt: grid['lithium-ion-battery-recycling'].imageAlt,
    caption:
      'Otwarty akumulator litowo-jonowy samochodu elektrycznego na targach w Monachium, z widocznymi modułami i elektroniką sterującą.',
    credit: `Zdjęcie: RudolfSimon, za pośrednictwem Wikimedia Commons, licencja Creative Commons Uznanie autorstwa na tych samych warunkach 3.0 (${ccBySa3}). Strona pliku: ${munich}`,
    what: [
      'Recykling akumulatorów litowo-jonowych przetwarza zużyte ogniwa i pakiety, aby odzyskać metale do nowych akumulatorów i innych zastosowań. Dziś opiera się głównie na odpadach produkcyjnych powstających przy wytwarzaniu ogniw i komponentów. Akumulatory z pojazdów elektrycznych i magazynów energii staną się głównym surowcem dopiero około 2035 roku, ponieważ prawie wszystkie wdrożone w ostatnich latach nadal pracują, co tworzy opóźnienie około 15 lat.',
    ],
    why: [
      'Międzynarodowa Agencja Energetyczna podaje, że w Chinach znajduje się ponad 85 procent światowych mocy recyklingowych, a moce na świecie są w dużej mierze większe niż dostępny surowiec. Odpady produkcyjne w 2030 roku nadal stanowią dwie trzecie dostępnego surowca do recyklingu. Od 2035 roku zużyte akumulatory z pojazdów elektrycznych i magazynów energii stają się największym źródłem i do 2050 roku stanowią ponad 90 procent dostępnego surowca. W scenariuszu, w którym spełnione są krajowe cele klimatyczne, szeroko zakrojony recykling może obniżyć popyt na lit i nikiel o 25 procent, a popyt na kobalt o 40 procent w 2050 roku. Komisja Europejska podaje, że światowy popyt na akumulatory wzrośnie do 2030 roku 14 razy, a Unia Europejska może odpowiadać za 17 procent tego popytu.',
    ],
    read: [
      'Te liczby opisują przepływy materiału: dziś surowiec pochodzi głównie z fabryk w postaci odpadów produkcyjnych, a dopiero później będzie pochodził z akumulatorów po zakończeniu użytkowania. Rozporządzenie Unii Europejskiej w sprawie baterii weszło w życie 17 sierpnia 2023 roku i obowiązuje od 18 lutego 2024 roku, a kolejne wymogi wchodzą etapami do 2031 roku; ma ono sprawić, by baterie były zrównoważone przez cały cykl życia, od pozyskania surowców po zbiórkę i recykling. Dla chemii o niższej wartości materiałowej, na przykład litowo-żelazowo-fosforanowej, mogą być potrzebne inne modele biznesowe i dedykowane przepisy, aby zużyte akumulatory były prawidłowo zbierane i przetwarzane. W modelach opartych na opłacie za usługę recykler dostaje zapłatę za usługę, a klient zachowuje własność odzyskanych materiałów; szczególnie skuteczne jest to w połączeniu z politykami, które przypisują odpowiedzialność za zużyte akumulatory producentom samochodów lub akumulatorów.',
    ],
    limits: [
      'Międzynarodowa Agencja Energetyczna nazywa wkład recyklingu w zaspokojenie potrzeb surowcowych branży akumulatorów dziś ograniczonym, a liczby scenariuszowe na 2050 rok zależą od rozbudowy zakładów recyklingu i podniesienia wskaźników zbiórki zużytych akumulatorów. Do sierpnia 2025 roku import czarnej masy, bogatego w metale proszku z recyklingu akumulatorów, był w Chinach zakazany; od tego czasu dozwolony jest import czarnej masy wysokiej jakości, a przepisy w innych krajach mogą ograniczać ten przepływ. Używane samochody elektryczne potrzebują odpowiednich strategii zagospodarowania po zakończeniu eksploatacji, gdy przemieszczają się między krajami.',
    ],
    sources: [
      {
        label:
          'Międzynarodowa Agencja Energetyczna: akumulatory pojazdów elektrycznych, „Globalny przegląd rynku pojazdów elektrycznych 2026” (International Energy Agency (IEA): Electric vehicle batteries, Global EV Outlook 2026)',
        url: src('lithium-ion-battery-recycling', 0),
      },
      {
        label:
          'Międzynarodowa Agencja Energetyczna: recykling surowców krytycznych, streszczenie (International Energy Agency (IEA): Recycling of Critical Minerals, executive summary)',
        url: src('lithium-ion-battery-recycling', 1),
      },
      {
        label:
          'Międzynarodowa Agencja Energetyczna: zrównoważenie łańcucha dostaw akumulatorów do pojazdów elektrycznych (International Energy Agency (IEA): EV Battery Supply Chain Sustainability)',
        url: src('lithium-ion-battery-recycling', 2),
      },
      {
        label: 'Komisja Europejska: baterie (European Commission: Batteries)',
        url: src('lithium-ion-battery-recycling', 3),
      },
    ],
  },
  'food-waste-reduction': {
    title: grid['food-waste-reduction'].fixTitle,
    hook: grid['food-waste-reduction'].fix,
    imageAlt: grid['food-waste-reduction'].imageAlt,
    caption: 'Świeże warzywa i owoce wyrzucone z hipermarketu po jednym lub dwóch dniach na półkach.',
    credit: `Zdjęcie: Foerster, za pośrednictwem Wikimedia Commons, przekazanie do domeny publicznej Creative Commons Zero (${cc0}). Strona pliku: ${produce}`,
    what: [
      'Ograniczanie marnowania żywności oznacza, że jadalna żywność jest wykorzystywana zgodnie z przeznaczeniem w sklepach, restauracjach i domach, a do innych zastosowań trafiają tylko nieuniknione resztki. Program Narodów Zjednoczonych ds. Środowiska śledzi marnowanie żywności w handlu detalicznym, gastronomii i gospodarstwach domowych w swoim Indeksie marnowania żywności. Jedno z zadań Celów Zrównoważonego Rozwoju zakłada, że do 2030 roku świat zmniejszy o połowę ilość marnowanej żywności w przeliczeniu na mieszkańca na poziomie handlu detalicznego i konsumentów. Agencja Ochrony Środowiska Stanów Zjednoczonych porządkuje możliwości na swojej skali zmarnowanej żywności: zapobieganie marnowaniu, przekazywanie żywności potrzebującym i przetwarzanie jej na nowe produkty są najbardziej preferowane, a składowanie na wysypiskach, spalanie i spuszczanie do kanalizacji najmniej preferowane.',
    ],
    why: [
      'W 2022 roku świat zmarnował według szacunków 1,05 miliarda ton żywności w handlu detalicznym, gastronomii i gospodarstwach domowych, czyli 19 procent żywności dostępnej dla konsumentów. Gospodarstwa domowe zmarnowały 631 milionów ton (60 procent), gastronomia 290 milionów ton, a handel detaliczny 131 milionów ton. W przeliczeniu na osobę daje to 132 kg rocznie, z czego 79 kg marnuje się w gospodarstwach domowych. Gdyby choć jedna czwarta żywności marnowanej w gospodarstwach domowych była jadalna, co raport nazywa bardzo ostrożną oceną, odpowiadałoby to równowartości 1 miliarda posiłków wyrzucanych każdego dnia. Marnowanie żywności powoduje według szacunków od 8 do 10 procent światowych emisji gazów cieplarnianych, jeśli liczyć zarówno straty, jak i marnotrawstwo. W Stanach Zjednoczonych od 30 do 40 procent zaopatrzenia w żywność pozostaje niezjedzone, a krajowy cel to zmniejszenie strat i marnowania żywności o połowę do 2030 roku.',
    ],
    read: [
      'Skala zmarnowanej żywności układa możliwości od najbardziej do najmniej preferowanych: zapobieganie, przekazywanie potrzebującym i przetwarzanie na nowe produkty zachowują żywność jako żywność, a kompostowanie i fermentacja beztlenowa odzyskują składniki odżywcze i energię z resztek. W 1,05 miliarda ton wchodzą także niejadalne części towarzyszące żywności, a uwzględniono tylko handel detaliczny, gastronomię i gospodarstwa domowe. Te tony dochodzą do szacowanych 13 procent światowej żywności, które giną w łańcuchu dostaw przed dotarciem do handlu detalicznego.',
    ],
    limits: [
      'Dane o gospodarstwach domowych poprawiły się najbardziej: 194 punkty danych z 93 krajów, a 85 procent ludności świata mieszka w kraju, w którym są przynajmniej jakieś dane o marnowaniu żywności w gospodarstwach domowych. Dane dla handlu detalicznego i gastronomii zmieniły się niewiele, a dokładnych danych ogólnokrajowych spoza krajów o wysokim dochodzie nadal jest mało, więc wartość globalna pozostaje szacunkiem. To zadanie obejmuje handel detaliczny i konsumentów, a 13 procent tracone wcześniej w łańcuchu dostaw śledzi się osobno.',
    ],
    sources: [
      {
        label:
          'Program Narodów Zjednoczonych ds. Środowiska: raport Indeksu marnowania żywności 2024 (United Nations Environment Programme (UNEP): Food Waste Index Report 2024)',
        url: src('food-waste-reduction', 0),
      },
      {
        label:
          'Program Narodów Zjednoczonych ds. Środowiska: raport Indeksu marnowania żywności 2024, dokument (United Nations Environment Programme (UNEP): Food Waste Index Report 2024 (PDF))',
        url: src('food-waste-reduction', 1),
      },
      {
        label:
          'Program Narodów Zjednoczonych ds. Środowiska: raport Indeksu marnowania żywności 2024, kluczowe wnioski, dokument (United Nations Environment Programme (UNEP): Food Waste Index Report 2024, Key messages (PDF))',
        url: src('food-waste-reduction', 2),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: skala zmarnowanej żywności (United States Environmental Protection Agency (EPA): Wasted Food Scale)',
        url: src('food-waste-reduction', 3),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: cel Stanów Zjednoczonych na 2030 rok dotyczący ograniczenia strat i marnowania żywności (United States Environmental Protection Agency (EPA): United States 2030 Food Loss and Waste Reduction Goal)',
        url: src('food-waste-reduction', 4),
      },
    ],
  },
  'anaerobic-digesters': {
    title: grid['anaerobic-digesters'].fixTitle,
    hook: grid['anaerobic-digesters'].fix,
    imageAlt: grid['anaerobic-digesters'].imageAlt,
    caption:
      'Fermentatory beztlenowe na oczyszczalni Szafdan w Izraelu, czerwiec 2017 roku. Ta strona nie podaje wskaźników pracy tej instalacji: liczby pochodzą z ankiet Stanów Zjednoczonych o fermentatorach przyjmujących odpady spożywcze.',
    credit: `Zdjęcie: Shosh27, za pośrednictwem Wikimedia Commons, zmniejszone, licencja Creative Commons Uznanie autorstwa 4.0 (${ccBy}). Strona pliku: ${shafdan}`,
    what: [
      'Fermentacja beztlenowa to proces, w którym mikroorganizmy rozkładają materiały organiczne, takie jak odpady spożywcze, tłuszcz, obornik i osady ściekowe, bez dostępu tlenu. Zbudowany zbiornik albo przykryta laguna, w której to zachodzi, nazywa się fermentatorem. Proces daje dwa produkty: biogaz, złożony głównie z metanu i dwutlenku węgla, oraz poferment, wilgotną pozostałość, którą zwykle dzieli się na część stałą i ciekłą. Kofermentacja oznacza przetwarzanie więcej niż jednego surowca w tym samym fermentatorze, na przykład odpadów spożywczych razem z obornikiem albo osadem ściekowym. Agencja Ochrony Środowiska Stanów Zjednoczonych pisze, że podstawowy proces jest ten sam, gdy instalacja przyjmuje głównie odpady spożywcze, obornik z gospodarstw albo osady ściekowe.',
    ],
    why: [
      'Agencja Ochrony Środowiska Stanów Zjednoczonych stawia fermentację beztlenową z pożytecznym wykorzystaniem pofermentu wyżej niż kompostowanie na swojej skali zmarnowanej żywności i znacznie wyżej niż składowanie, spalanie i spuszczanie jedzenia do kanalizacji. W Stanach Zjednoczonych agencja szacuje, że z 40 milionów ton zmarnowanej żywności od producentów i przetwórców 43 procent zagospodarowuje się fermentacją beztlenową. Z 66 milionów ton powstających w handlu detalicznym, gastronomii i gospodarstwach domowych w ten sposób trafia tylko około 1 procenta, podczas gdy 75 procent składuje się albo spala, a 24 procent idzie innymi drogami. Agencja szacuje też, że żywność stanowi 24 procent materiału na składowiskach komunalnych i odpowiada za 58 procent emisji metanu ze składowisk do atmosfery, bo szybko się rozkłada i duża część tego metanu uchodzi, zanim zdążą go zebrać studnie gazowe.',
      'W 2024 roku agencja naliczyła 313 fermentatorów w Stanach Zjednoczonych, które przyjmują odpady spożywcze: 96 samodzielnych instalacji, 89 gospodarskich instalacji kofermentacji i 128 systemów przy oczyszczalniach ścieków. Ta liczba wzrosła ze 154 w 2017 roku. W ostatniej ankiecie 65 działających instalacji w 29 stanach podało, że przetworzyło 16 021 588 ton odpadów spożywczych w 2022 roku i 7 681 322 tony w 2023 roku. Bez odpadów z produkcji napojów sumy wyniosły 1 357 046 ton i 1 428 154 tony. Instalacje, które odpowiedziały, wytworzyły biogaz równoważny 49 megawatom w 2022 roku i 51 megawatom w 2023 roku, co według przeliczenia agencji wystarcza, by przez rok zasilić 30 087 i 31 336 domów.',
    ],
    read: [
      'Sumy z ankiety zaniżają krajowy strumień, bo odpowiedziało tylko 21 procent działających instalacji. Niemal połowa samodzielnych instalacji, które odpowiedziały, stoi przy browarach i przyjmuje odpady browarnicze, które są ciężkie, bo składają się głównie z wody, więc spadek tonażu browarów w dużej mierze wyjaśnia spadek z 2022 roku do 2023 roku. Większość instalacji kofermentuje odpady spożywcze z inną materią organiczną: oczyszczalnie przyjmują głównie osad ściekowy, a instalacje gospodarskie głównie obornik. Spośród 44 respondentów 55 procent podało, że ma wolną moc na surowiec z zewnątrz. Spośród 60 respondentów 80 procent pobierało opłatę za przyjęcie; w 2023 roku mediana opłaty wśród instalacji, które podały liczby, wyniosła 22,23 dolara amerykańskiego za tonę, a średnia 32,27 dolara. Spośród 55 instalacji 84 procent oczyszczało biogaz, najczęściej usuwając siarkowodór, siarkę i wilgoć. Spośród 62 instalacji 84 procent spalało na pochodni część albo cały gaz. Większość systemów w ankiecie, 52 z 60, była mokra i mezofilna.',
    ],
    limits: [
      'Zapobieganie marnotrawstwu, przekazywanie żywności potrzebującym i przetwarzanie jej na nowe produkty nadal stoją wyżej niż fermentacja, bo zostawiają jedzenie jedzeniem. Fermentacja pomaga tylko wtedy, gdy pozostały poferment jest wykorzystywany, na przykład jako nawóz albo dodatek do gleby; jeśli trafia na składowisko, składniki odżywcze giną. Odsetek odpowiedzi w ankietach spadł, a agencja pisze, że sum z kolejnych lat nie należy czytać jako trendu. Fermentatory gospodarskie, które głównie dają prąd albo gaz do sieci, należą do strony o biogazie rolniczym. Opakowania, piasek i zła mieszanka surowców nadal ograniczają, ile odpadów spożywczych może przyjąć instalacja.',
    ],
    sources: [
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: fermentacja beztlenowa (United States Environmental Protection Agency (EPA): Anaerobic Digestion (AD))',
        url: src('anaerobic-digesters', 0),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: podstawowe informacje o fermentacji beztlenowej (United States Environmental Protection Agency (EPA): Basic Information about Anaerobic Digestion)',
        url: src('anaerobic-digesters', 1),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: projekt zbierania danych o fermentacji beztlenowej (United States Environmental Protection Agency (EPA): Anaerobic Digestion Data Collection Project)',
        url: src('anaerobic-digesters', 2),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: instalacje fermentacji beztlenowej przetwarzające odpady spożywcze w Stanach Zjednoczonych w latach 2022 i 2023 (United States Environmental Protection Agency (EPA): Anaerobic Digestion Facilities Processing Food Waste in the U.S. (2022 and 2023))',
        url: src('anaerobic-digesters', 3),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: skala zmarnowanej żywności (United States Environmental Protection Agency (EPA): Wasted Food Scale)',
        url: src('anaerobic-digesters', 4),
      },
    ],
  },
  'pet-bottle-recycling': {
    title: grid['pet-bottle-recycling'].fixTitle,
    hook: grid['pet-bottle-recycling'].fix,
    imageAlt: grid['pet-bottle-recycling'].imageAlt,
    caption:
      'Bele sprasowanych butelek z politereftalanu etylenu w zakładzie recyklingu we Frauenfeld w Szwajcarii w 2021 roku.',
    credit: `Zdjęcie: JoachimKohler-HB, za pośrednictwem Wikimedia Commons, licencja Creative Commons Uznanie autorstwa na tych samych warunkach 4.0 (${ccBySa4}). Strona pliku: ${frauenfeld}`,
    what: [
      'Recykling butelka w butelkę bierze zużyte butelki z politereftalanu etylenu, przezroczystego tworzywa oznaczonego kodem żywicy 1, i znów robi z nich butelki nadające się do kontaktu z żywnością. Recykling mechaniczny, nadal główna metoda, oddziela butelki, myje je, miele na płatki i przetapia płatki na granulat. Agencja Ochrony Środowiska Stanów Zjednoczonych pisze, że sortery bliskiej podczerwieni mogą oddzielić to tworzywo od innych tworzyw, ale etykieta na całej powierzchni może je zmylić, a czarnego tworzywa nie potrafią sortować. W Unii Europejskiej tworzywo z recyklingu przeznaczone do kontaktu z żywnością musi powstawać w procesie objętym zezwoleniem. Recykling mechaniczny politereftalanu etylenu należy do dwóch technologii recyklingu już uznanych za odpowiednie, a każdy proces musi odkazić tworzywo do poziomu bezpieczeństwa ustalonego razem z Europejskim Urzędem ds. Bezpieczeństwa Żywności.',
    ],
    why: [
      'Komisja Europejska pisze, że jednorazowe wyroby z tworzyw sztucznych stanowią połowę odpadów morskich na plażach Europy. Od 2025 roku państwa członkowskie muszą selektywnie zbierać 77 procent butelek plastikowych, a do 2029 roku 90 procent; butelki na napoje wykonane głównie z politereftalanu etylenu muszą zawierać co najmniej 25 procent tworzywa z recyklingu, a od 2030 roku wszystkie plastikowe butelki na napoje co najmniej 30 procent. Eurostat podaje, że w 2022 roku Unia Europejska poddała recyklingowi 41 procent odpadów opakowań z tworzyw sztucznych, podczas gdy w 2012 roku ten udział wynosił 38 procent. W tamtym roku na mieszkańca przypadło 36,1 kilograma odpadów opakowań z tworzyw, z czego poddano recyklingowi 14,7 kilograma. Na stronie Komisji o opakowaniach później zapisano, że w 2024 roku poddano recyklingowi 42,4 procent odpadów opakowań z tworzyw. W Stanach Zjednoczonych Agencja Ochrony Środowiska podaje, że w 2018 roku poddano recyklingowi 29,1 procent butelek i słoików z politereftalanu etylenu, podczas gdy ze wszystkich tworzyw w odpadach komunalnych poddano recyklingowi tylko 8,7 procent.',
    ],
    read: [
      'Wskaźnik recyklingu to nie to samo co zawartość materiału z recyklingu w nowej butelce. Zbiórka i sortowanie decydują, ile czystego tworzywa trafia do recyklera. Systemy kaucyjne, które mają własną stronę, są jednym ze sposobów podniesienia jakości zbiórki. Politereftalan etylenu z recyklingu idzie też na włókno, taśmę i tacki, więc nie każda przetworzona butelka staje się nową butelką. Przepisy o kontakcie z żywnością skupiają się na zakładzie recyklingu: kontrolerzy sprawdzają, czy surowiec, urządzenia i warunki pracy odpowiadają procesowi objętemu zezwoleniem, bo z góry nie da się znać wszystkich możliwych zanieczyszczeń w zebranym tworzywie.',
    ],
    limits: [
      'Recykling mechaniczny nie przyjmie każdej butelki. Mieszane kolory, etykiety, zakrętki z innych tworzyw i resztki jedzenia obniżają uzysk. Tworzywo zużywa się też od ciepła, światła i użytkowania, więc można je przetworzyć tylko ograniczoną liczbę razy, zanim żywica się rozłoży. Agencja Ochrony Środowiska Stanów Zjednoczonych pisze, że recykling chemiczny i termiczny nie jest jeszcze powszechnie stosowany. Wyższe cele zbiórki i przepisy o zawartości materiału z recyklingu same nie zmniejszają liczby nowych butelek na rynku. Fundacja Ellen MacArthur traktuje recykling jako jedną część systemu obiegu zamkniętego, który musi też eliminować zbędne opakowania i rozwijać ponowne użycie.',
    ],
    sources: [
      {
        label:
          'Komisja Europejska: tworzywa sztuczne jednorazowego użytku (European Commission: Single-use plastics)',
        url: src('pet-bottle-recycling', 0),
      },
      {
        label: 'Komisja Europejska: odpady opakowaniowe (European Commission: Packaging waste)',
        url: src('pet-bottle-recycling', 1),
      },
      {
        label:
          'Eurostat: w 2022 roku poddano recyklingowi 41 procent odpadów opakowań z tworzyw sztucznych (Eurostat: 41% of plastic packaging waste recycled in 2022)',
        url: src('pet-bottle-recycling', 2),
      },
      {
        label:
          'Komisja Europejska: recykling tworzyw do kontaktu z żywnością (European Commission: Plastic recycling for food contact)',
        url: src('pet-bottle-recycling', 3),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: tworzywa sztuczne, dane według materiału (United States Environmental Protection Agency (EPA): Plastics, material-specific data)',
        url: src('pet-bottle-recycling', 4),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: zaawansowany recykling tworzyw sztucznych (United States Environmental Protection Agency (EPA): Advanced recycling of plastics)',
        url: src('pet-bottle-recycling', 5),
      },
      {
        label:
          'Fundacja Ellen MacArthur: projektowanie bez zanieczyszczenia tworzywami dzięki gospodarce o obiegu zamkniętym (Ellen MacArthur Foundation: Designing out plastic pollution with the circular economy)',
        url: src('pet-bottle-recycling', 6),
      },
    ],
  },
  'municipal-composting': {
    title: grid['municipal-composting'].fixTitle,
    hook: grid['municipal-composting'].fix,
    imageAlt: grid['municipal-composting'].imageAlt,
    caption:
      'Komunalna pryzma kompostu z resztek jedzenia i odpadów ogrodowych w San Francisco. Zdjęcie pokazuje gotowy kompost w zakładzie miejskim; liczby na tej stronie pochodzą ze źródeł Stanów Zjednoczonych i Unii Europejskiej, nie z tego obiektu.',
    credit: `Zdjęcie: Ckgurney, za pośrednictwem Wikimedia Commons, licencja Creative Commons Uznanie autorstwa na tych samych warunkach 3.0 (${ccBySa3}). Strona pliku: ${recology}`,
    what: [
      'Kompostowanie to kontrolowany rozkład materiałów organicznych przez mikroorganizmy przy dostępie powietrza. Agencja Ochrony Środowiska Stanów Zjednoczonych określa kompost jako biologicznie stabilny dodatek do gleby powstały w ten sposób. Kompostowanie komunalne to program samorządu, który zbiera odpady ogrodowe albo resztki jedzenia z domów i firm albo w punktach odbioru. Może je prowadzić miasto, hrabstwo albo związek odpadów stałych, czasem na podstawie umowy z prywatnymi przewoźnikami. Gmina może kompostować materiał sama albo wysłać go do większego zakładu. Pryzmy, długie rzędy mniej więcej dwa razy szersze niż wyższe, to najczęstsza metoda kompostowania w Stanach Zjednoczonych. Systemy zamknięte podają materiał do bębna, silosu albo podobnego zamkniętego urządzenia. Kompostowanie wymaga równowagi materiału bogatego w węgiel i w azot, wilgoci i powietrza. Agencja podaje idealną mieszankę mniej więcej trzech części materiału „brązowego” na jedną część „zielonego” objętościowo, około 30 do 1 w przeliczeniu na pierwiastkowy węgiel i azot. Materiał z fermentacji beztlenowej nie jest kompostem.',
    ],
    why: [
      'W 2019 roku Stany Zjednoczone wytworzyły 66,2 miliona ton zmarnowanej żywności w handlu, gastronomii i domach, a tylko 5 procent tej żywności skompostowano. Tabela agencji dotycząca żywności podaje kompostowanie na poziomie 3 304 764 ton, czyli 4,99 procent z 66 216 242 ton, podczas gdy 39 621 902 tony, czyli 59,84 procent, trafiły na składowisko. Wcześniejsza karta materiałowa, do której odsyła strona o kompostowaniu, podaje, że w 2018 roku żywność stanowiła 24,1 procent odpadów komunalnych kierowanych na składowiska; razem z odpadami ogrodowymi, drewnem i papierem było to 51,4 procent. Żywność na składowiskach odpowiada za 58 procent emisji metanu ze składowisk do atmosfery. Składowiska odpadów komunalnych były trzecim co do wielkości źródłem metanu związanego z działalnością człowieka w Stanach Zjednoczonych i dały około 14 procent tych emisji w 2022 roku. Kompostowanie zajmuje czwarty szczebel skali zmarnowanej żywności, poniżej zapobiegania, przekazywania żywności, przetwarzania na nowe produkty, paszy dla zwierząt oraz fermentacji beztlenowej z pożytecznym użyciem pofermentu. W Unii Europejskiej w 2018 roku na składowiska trafiło 24 procent odpadów komunalnych, a dyrektywa składowiskowa ogranicza ten udział do 10 procent do 2035 roku. Komunikat Komisji Europejskiej zapisuje, że od 31 grudnia 2023 roku bioodpady muszą być zbierane selektywnie albo przetwarzane u źródła.',
    ],
    read: [
      'Wskaźnik kompostowania to nie to samo co wskaźnik recyklingu opakowań. Liczba 5 procent dotyczy zmarnowanej żywności z handlu, gastronomii i domów, a nie odpadów ogrodowych. Gotowy kompost może trafić na pola, do parków, na pobocza i do innych zastosowań glebowych, które wymienia agencja. Temperatura pryzmy od 131 do 160 stopni Fahrenheita sprzyja szybkiemu rozkładowi i niszczy patogeny oraz nasiona chwastów; kompost handlowy zwykle przechodzi ten gorący, termofilny etap. Selektywna zbiórka ma znaczenie, bo plastik, szkło i naklejki z owoców psują pryzmę. Zapobieganie, przekazywanie żywności i przetwarzanie na nowe produkty nadal stoją wyżej niż kompostowanie, bo zostawiają żywność jako żywność.',
    ],
    limits: [
      'Kompostowanie pomaga tylko wtedy, gdy gotowy kompost jest używany. Herbicydy, opakowania i naklejki muszą pozostać poza surowcem. Pryzmy przydomowe zwykle nie nagrzewają się na tyle, by rozłożyć mięso, kości i nabiał. Szacunek kompostowania za 2019 rok korzystał z danych zgłoszonych przez stany i nie uzupełniał luk tam, gdzie raportów nie było, więc udział krajowy jest szacunkiem. Kompostowanie nie zastępuje ograniczania marnowania żywności. Ujęcie gazu składowiskowego, które ma własną stronę, dotyczy metanu z odpadów już zakopanych.',
    ],
    sources: [
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: kompostowanie (United States Environmental Protection Agency (EPA): Composting)',
        url: src('municipal-composting', 0),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: podejścia do kompostowania (United States Environmental Protection Agency (EPA): Approaches to Composting)',
        url: src('municipal-composting', 1),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: żywność, dane o materiale (United States Environmental Protection Agency (EPA): Food, material-specific data)',
        url: src('municipal-composting', 2),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: raport o zmarnowanej żywności za 2019 rok, dokument (United States Environmental Protection Agency (EPA): 2019 Wasted Food Report (PDF))',
        url: src('municipal-composting', 3),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: skala zmarnowanej żywności (United States Environmental Protection Agency (EPA): Wasted Food Scale)',
        url: src('municipal-composting', 4),
      },
      {
        label: 'Komisja Europejska: odpady składowane (European Commission: Landfill waste)',
        url: src('municipal-composting', 5),
      },
      {
        label:
          'Komisja Europejska: unijne ramy polityki dotyczące tworzyw biopochodnych, biodegradowalnych i kompostowalnych, COM(2022) 682 final, dokument (European Commission: EU policy framework on biobased, biodegradable and compostable plastics, COM(2022) 682 final (PDF))',
        url: src('municipal-composting', 6),
      },
    ],
  },
  'landfill-gas-capture': {
    title: grid['landfill-gas-capture'].fixTitle,
    hook: grid['landfill-gas-capture'].fix,
    imageAlt: grid['landfill-gas-capture'].imageAlt,
    caption:
      'Rury i głowice studni ujęcia gazu składowiskowego na zamkniętej kwaterze, zdjęcie z 30 marca 2015 roku. Ta strona nie podaje liczb pracy tego obiektu; jej liczby pochodzą z programu Agencji Ochrony Środowiska Stanów Zjednoczonych dotyczącego gazu składowiskowego.',
    credit: `Zdjęcie: Z22, za pośrednictwem Wikimedia Commons, licencja Creative Commons Uznanie autorstwa na tych samych warunkach 4.0 (${ccBySa4}). Strona pliku: ${cappedLandfill}`,
    what: [
      'Gaz składowiskowy powstaje przy rozkładzie odpadów organicznych na składowisku. Agencja Ochrony Środowiska Stanów Zjednoczonych podaje, że składa się mniej więcej w 50 procentach z metanu, w 50 procentach z dwutlenku węgla i z niewielkiej ilości innych związków organicznych. Gdy odpady dopiero trafiają na składowisko, rozkładają się przy dostępie powietrza i metanu prawie nie ma. Zwykle w czasie krótszym niż jeden rok ustalają się warunki bez powietrza i zaczynają działać bakterie wytwarzające metan. Ujęcie zwykle zaczyna się po zamknięciu kwatery na nowe odpady. Najczęstszy układ wierci pionowe studnie w masie odpadów i łączy głowice rurami, które dmuchawa albo podciśnienie ciągną do jednego punktu. Poziome rowy stosuje się tam, gdzie składowanie jeszcze trwa. Dalej gaz można spalić w pochodni albo skierować do projektu energetycznego. Wytwarzanie energii elektrycznej, bezpośrednie użycie gazu o średniej wartości opałowej i podniesienie jakości do gazu odnawialnego to trzy główne typy projektów.',
    ],
    why: [
      'Składowiska odpadów komunalnych są trzecim co do wielkości źródłem metanu związanego z działalnością człowieka w Stanach Zjednoczonych i dały około 14,4 procent tych emisji w 2022 roku. Agencja przyrównuje metan ze składowisk w 2022 roku do rocznych emisji gazów cieplarnianych ponad 24,0 miliona benzynowych samochodów osobowych albo do dwutlenku węgla z rocznego zużycia energii ponad 13,1 miliona domów. Metan zatrzymuje ciepło co najmniej 28 razy skuteczniej niż dwutlenek węgla w okresie 100 lat, według piątego raportu oceniającego Międzyrządowego Zespołu do spraw Zmian Klimatu. We wrześniu 2024 roku w Stanach Zjednoczonych działały 542 projekty energetyczne na gazie składowiskowym i było 444 składowiska będące dobrymi kandydatami do takich projektów. Około 63 procent działających projektów wytwarza energię elektryczną, około 17 procent używa gazu bezpośrednio, a około 20 procent wytwarza gaz odnawialny. Program metanu składowiskowego, uruchomiony w grudniu 1994 roku z 25 partnerami, jest dobrowolny i zachęca do ujęcia oraz wykorzystania tego gazu.',
    ],
    read: [
      'Wartość opałowa gazu składowiskowego wynosi od 350 do 600 brytyjskich jednostek cieplnych na stopę sześcienną, mniej więcej połowę wartości gazu ziemnego. Oczyszczanie wstępne usuwa wilgoć; dalsze oczyszczanie może usunąć siloksany i siarkę; oczyszczanie zaawansowane może podnieść udział metanu do gazu sieciowego albo paliwa do pojazdów. Baza programu nie jest pełnym spisem wszystkich składowisk komunalnych. Żywność to osobne ograniczenie: skala zmarnowanej żywności zauważa, że żywność rozkłada się szybko, więc duża część powstającego z niej metanu może ujść, zanim system ujęcia go złapie. Kompostowanie i fermentacja beztlenowa, które mają własne strony, zatrzymują organikę poza składowiskiem.',
    ],
    limits: [
      'Ujęcie jest częściowe. Studnie i przykrycia nie zbierają każdej stopy sześciennej gazu, a operatorzy muszą stroić pole studni. Pochodnia niszczy metan bez wykorzystania energii. Projekt gazowy nie zatrzymuje napływu nowych odpadów i nie odzyskuje składników odżywczych zakopanej żywności. Liczba projektów z września 2024 roku to migawka bazy programu, która według agencji nie jest wyczerpująca. Ograniczanie marnowania żywności i niewyrzucanie organiki na składowiska nadal stoją wyżej w hierarchii odpadów niż ujęcie gazu z odpadów już zakopanych.',
    ],
    sources: [
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: program metanu składowiskowego (United States Environmental Protection Agency (EPA): Landfill Methane Outreach Program (LMOP))',
        url: src('landfill-gas-capture', 0),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: podstawowe informacje o gazie składowiskowym (United States Environmental Protection Agency (EPA): Basic Information about Landfill Gas)',
        url: src('landfill-gas-capture', 1),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: częste pytania o gaz składowiskowy (United States Environmental Protection Agency (EPA): Frequent Questions about Landfill Gas)',
        url: src('landfill-gas-capture', 2),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: o programie metanu składowiskowego (United States Environmental Protection Agency (EPA): About the Landfill Methane Outreach Program)',
        url: src('landfill-gas-capture', 3),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: dane projektów energetycznych na gazie składowiskowym (United States Environmental Protection Agency (EPA): Landfill Gas Energy Project Data)',
        url: src('landfill-gas-capture', 4),
      },
      {
        label:
          'Agencja Ochrony Środowiska Stanów Zjednoczonych: skala zmarnowanej żywności (United States Environmental Protection Agency (EPA): Wasted Food Scale)',
        url: src('landfill-gas-capture', 5),
      },
    ],
  },
};
