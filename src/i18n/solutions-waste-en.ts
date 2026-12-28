import type { WasteDetailCopy, WasteEncyclopediaSlug } from '../data/solutions-waste';
import type { SolutionCopy } from '../data/solutions';

const depositHtml =
  'https://www.oecd.org/en/publications/deposit-refund-systems-and-the-interplay-with-additional-mandatory-extended-producer-responsibility-policies_a80f4b26-en.html';
const depositPdf =
  'https://www.oecd.org/content/dam/oecd/en/publications/reports/2022/12/deposit-refund-systems-and-the-interplay-with-additional-mandatory-extended-producer-responsibility-policies_c92a063b/a80f4b26-en.pdf';
const singleUse =
  'https://environment.ec.europa.eu/topics/plastics/single-use-plastics_en';
const packaging =
  'https://environment.ec.europa.eu/topics/waste-and-recycling/packaging-waste_en';
const eprTopic =
  'https://www.oecd.org/en/topics/extended-producer-responsibility-and-economic-instruments.html';
const eprFacts =
  'https://www.oecd.org/en/publications/extended-producer-responsibility_67587b0b-en.html';
const eprHighlights =
  'https://www.oecd.org/content/dam/oecd/en/topics/policy-sub-issues/extended-producer-responsibility-and-economic-instruments/Extended-producer-responsibility-Policy-Highlights-2016-web.pdf';
const gemPage =
  'https://www.itu.int/en/ITU-D/Environment/Pages/Publications/The-Global-E-waste-Monitor-2024.aspx';
const gemPdf = 'https://ewastemonitor.info/wp-content/uploads/2024/12/GEM_2024_EN_11_NOV-web.pdf';
const gemPub = 'https://www.itu.int/pub/D-GEN-E_WASTE.01-2024';
const ieaOutlook =
  'https://www.iea.org/reports/global-ev-outlook-2026/electric-vehicle-batteries';
const ieaMinerals =
  'https://www.iea.org/reports/recycling-of-critical-minerals/executive-summary';
const ieaSupply = 'https://www.iea.org/reports/ev-battery-supply-chain-sustainability';
const batteries = 'https://environment.ec.europa.eu/topics/waste-and-recycling/batteries_en';
const fwIndex = 'https://www.unep.org/resources/publication/food-waste-index-report-2024';
const fwPdf =
  'https://wedocs.unep.org/bitstream/handle/20.500.11822/45230/food_waste_index_report_2024.pdf?sequence=1&isAllowed=y';
const fwKey =
  'https://wedocs.unep.org/bitstream/handle/20.500.11822/45275/Food-Waste-Index-2024-key-messages.pdf?sequence=8&isAllowed=y';
const fwScale = 'https://www.epa.gov/sustainable-management-food/wasted-food-scale';
const fwGoal =
  'https://www.epa.gov/sustainable-management-food/united-states-2030-food-loss-and-waste-reduction-goal';

const krefeld =
  'https://commons.wikimedia.org/wiki/File:Krefeld,_Germany_-_Bottle_reverse_vending_machine_in_Rewe.jpg';
const almeria =
  'https://commons.wikimedia.org/wiki/File:Contenedores_de_reciclaje_Almer%C3%ADa.jpg';
const tsukuba =
  'https://commons.wikimedia.org/wiki/File:Electronic_junk_separation_in_view_of_recycling_3.jpg';
const munich =
  'https://commons.wikimedia.org/wiki/File:Lithium-Ion_Battery_for_BMW_i3_-_Battery_Pack.JPG';
const produce =
  'https://commons.wikimedia.org/wiki/File:Treasure_trove_of_wasted_food.JPG';
const shafdan =
  'https://commons.wikimedia.org/wiki/File:%D7%9E%D7%A2%D7%9B%D7%9C%D7%99%D7%9D_%D7%90%D7%A0%D7%90%D7%99%D7%A8%D7%95%D7%91%D7%99%D7%99%D7%9D_%D7%91%D7%9E%D7%9B%D7%95%D7%9F_%D7%94%D7%A9%D7%A4%D7%93%22%D7%9F.jpg';
const frauenfeld =
  'https://commons.wikimedia.org/wiki/File:PET-Flaschen-Recycling_in_Frauenfeld_(2021).jpg';
const adHub = 'https://www.epa.gov/anaerobic-digestion';
const adBasic =
  'https://www.epa.gov/anaerobic-digestion/basic-information-about-anaerobic-digestion';
const adData =
  'https://www.epa.gov/anaerobic-digestion/anaerobic-digestion-data-collection-project';
const adSurvey =
  'https://www.epa.gov/anaerobic-digestion/anaerobic-digestion-facilities-processing-food-waste-us-2022-2023';
const petSup = 'https://environment.ec.europa.eu/topics/plastics/single-use-plastics_en';
const petPack = 'https://environment.ec.europa.eu/topics/waste-and-recycling/packaging-waste_en';
const petEurostat =
  'https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20241024-3';
const petFood =
  'https://food.ec.europa.eu/food-safety/chemical-safety/food-contact-materials/plastic-recycling_en';
const petEpa =
  'https://www.epa.gov/facts-and-figures-about-materials-waste-and-recycling/plastics-material-specific-data';
const petMech = 'https://www.epa.gov/plastics/advanced-recycling-plastics';
const compostPage = 'https://www.epa.gov/sustainable-management-food/composting';
const compostApproaches = 'https://www.epa.gov/sustainable-management-food/approaches-composting';
const foodData =
  'https://www.epa.gov/facts-and-figures-about-materials-waste-and-recycling/food-material-specific-data';
const wastedFoodPdf =
  'https://www.epa.gov/system/files/documents/2024-04/2019-wasted-food-report_508_opt_ec_4.23correction.pdf';
const landfillEu = 'https://environment.ec.europa.eu/topics/waste-and-recycling/landfill-waste_en';
const biowastePdf =
  'https://environment.ec.europa.eu/system/files/2022-12/COM_2022_682_1_EN_ACT_part1_v4.pdf';
const lmopHub = 'https://www.epa.gov/lmop';
const lfgBasics = 'https://www.epa.gov/lmop/basic-information-about-landfill-gas';
const lfgFaq = 'https://www.epa.gov/lmop/frequent-questions-about-landfill-gas';
const lmopAbout = 'https://www.epa.gov/lmop/about-landfill-methane-outreach-program';
const lmopData = 'https://www.epa.gov/lmop/landfill-gas-energy-project-data';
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
    problemTitle: 'Empty drinks packaging lost to litter and mixed bins',
    fixTitle: 'Deposit-return systems',
    problem: 'Empty drinks packaging lost to litter and mixed bins',
    fix: 'A small deposit on a bottle or can is refunded when the empty container comes back to a collection point. Some schemes collect more than 90 percent of the containers they cover, and litter surveys record fewer of those containers on the ground.',
    imageAlt:
      'The loading opening of a reverse vending machine for deposit bottles and cans in a supermarket in Krefeld, Germany.',
    sourceLabel: 'OECD, Deposit-refund systems',
  },
  'extended-producer-responsibility-packaging': {
    problemTitle: 'Packaging waste keeps growing while municipalities carry the cost of collecting it',
    fixTitle: 'Extended producer responsibility for packaging',
    problem: 'Packaging waste keeps growing while municipalities carry the cost of collecting it',
    fix: 'Extended producer responsibility makes the companies that put packaging on the market responsible for it after use, by paying for collection and recycling or by organising them. In the European Union, packaging waste reached 186.5 kg per person in 2022.',
    imageAlt:
      'Recycling containers in Almería, Spain, for paper and cardboard, glass, organic waste and packaging, and plastic and metal.',
    sourceLabel: 'European Commission, Packaging waste',
  },
  'e-waste-recycling': {
    problemTitle: 'Discarded electronics pile up faster than formal recycling grows',
    fixTitle: 'E-waste collection and recycling',
    problem: 'Discarded electronics pile up faster than formal recycling grows',
    fix: 'Documented collection and recycling of discarded electronics recovers copper, gold and other metals. In 2022 the world generated 62 billion kg of e-waste, and 22.3 percent of it was documented as formally collected and recycled.',
    imageAlt:
      'Shredded circuit boards and electronic components sorted for material recovery, shown as an exhibit in Tsukuba, Japan.',
    sourceLabel: 'ITU, The Global E-waste Monitor 2024',
  },
  'lithium-ion-battery-recycling': {
    problemTitle:
      'Critical minerals sit in batteries that will reach recyclers in volume only from about 2035',
    fixTitle: 'Lithium-ion battery recycling',
    problem:
      'Critical minerals sit in batteries that will reach recyclers in volume only from about 2035',
    fix: 'Recycling lithium-ion batteries recovers lithium, nickel, cobalt and copper, first from manufacturing scrap and later from packs that leave vehicles and storage systems. The International Energy Agency finds that recycling capacity today exceeds the feedstock available.',
    imageAlt:
      'An open lithium-ion battery pack for an electric car on show at a trade fair in Munich, with its modules and control electronics exposed.',
    sourceLabel: 'IEA, Electric vehicle batteries',
  },
  'food-waste-reduction': {
    problemTitle: 'Edible food is thrown away in shops, kitchens and homes',
    fixTitle: 'Food-waste reduction',
    problem: 'Edible food is thrown away in shops, kitchens and homes',
    fix: 'Cutting food waste keeps meals in the human food chain and saves the farm resources already spent on them. In 2022 the world wasted 1.05 billion tonnes of food, which is 19 percent of the food available to consumers.',
    imageAlt: 'Fresh vegetables and fruit discarded from a hypermarket after one or two days on the shelves.',
    sourceLabel: 'UNEP, Food Waste Index Report 2024',
  },
  'anaerobic-digesters': {
    problemTitle: 'Food waste rotting in landfills and releasing methane',
    fixTitle: 'Anaerobic digesters',
    problem: 'Food waste rotting in landfills and releasing methane',
    fix: 'Anaerobic digesters break down food waste and other organic material without oxygen, producing biogas and a nutrient-rich digestate. The United States Environmental Protection Agency estimates that 43 percent of the 40 million tons of wasted food from manufacturers and processors is already managed this way.',
    imageAlt:
      'Aerial view of circular anaerobic digester tanks and process buildings at the Shafdan wastewater plant',
    sourceLabel: 'EPA, Anaerobic digestion',
  },
  'pet-bottle-recycling': {
    problemTitle: 'Clear drink bottles used once and then lost',
    fixTitle: 'Bottle-to-bottle recycling',
    problem: 'Clear drink bottles used once and then lost',
    fix: 'Mechanical recycling sorts, washes and remelts used polyethylene terephthalate bottles so the plastic can become new bottles. In the European Union, PET drink bottles must contain at least 25 percent recycled plastic from 2025, and all plastic drink bottles at least 30 percent from 2030.',
    imageAlt:
      'Stacked bales of compressed plastic drink bottles in the yard of a recycling plant in Frauenfeld, Switzerland',
    sourceLabel: 'European Commission, Single-use plastics',
  },
  'municipal-composting': {
    problemTitle: 'Food scraps and garden waste buried in landfills',
    fixTitle: 'Municipal organics composting',
    problem: 'Food scraps and garden waste buried in landfills',
    fix: 'Municipal composting collects food scraps or yard trimmings and turns them into compost in a managed aerobic process. In 2019 the United States generated 66.2 million tons of wasted food in retail, food service and homes, and only 5 percent of that wasted food was composted.',
    imageAlt:
      'A large pile of finished dark compost at a municipal organics facility, with machinery and a second pile behind it',
    sourceLabel: 'EPA, Composting',
  },
  'landfill-gas-capture': {
    problemTitle: 'Methane escaping from municipal landfills',
    fixTitle: 'Landfill gas capture and use',
    problem: 'Methane escaping from municipal landfills',
    fix: 'Wells and pipes pull landfill gas to a flare or an energy plant. As of September 2024 the United States had 542 operational landfill-gas energy projects. Capture is partial, and food waste in landfills still accounts for most of the methane that reaches the air.',
    imageAlt: 'Gas-collection pipes and hoses rising through a gray geomembrane cap on a landfill cell',
    sourceLabel: 'EPA, Landfill Methane Outreach Program',
  },
};

export const detail: Record<WasteEncyclopediaSlug, WasteDetailCopy> = {
  'deposit-return-systems': {
    title: 'Deposit-return systems',
    hook: grid['deposit-return-systems'].fix,
    imageAlt: grid['deposit-return-systems'].imageAlt,
    caption:
      'The loading opening of a reverse vending machine for deposit bottles and cans in a supermarket in Krefeld, Germany.',
    credit: `Photo: Alexis Jazz, via Wikimedia Commons, cropped, licence Creative Commons Attribution 4.0 (${ccBy}). File page: ${krefeld}`,
    what: [
      'In a deposit-return system a customer pays a deposit when buying a drink and gets that money back when the empty container is returned to a collection point. The Organisation for Economic Co-operation and Development describes such a system as one form of extended producer responsibility when producers finance and operate it. Collection points are staffed or use reverse vending machines, which take the empty containers automatically.',
    ],
    why: [
      'According to the Organisation for Economic Co-operation and Development, some jurisdictions with a deposit-return system collect more than 90 percent of the targeted containers, and litter surveys show items under deposit reduced by 40 to 90 percent. Germany, Lithuania and Norway run a deposit-return system alongside a take-back requirement for packaging. The European Commission lists a separate collection target of 77 percent for single-use plastic bottles by 2025, rising to 90 percent by 2029.',
    ],
    read: [
      'The return rate is the share of deposit containers sold that come back for a refund. The same analysis says the size of the deposit drives consumers\' incentive to take part and correlates with higher return rates, and a chart shows markets with higher minimum deposits and higher return rates. Unredeemed deposits can partly offset the running costs, and the analysis suggests considering collection targets or a tax tied to the collection rate, so that operators aim for high return rates while relying only partly on unclaimed deposits.',
    ],
    limits: [
      'Compared with kerbside collection, the extra cost of collecting each additional container is usually higher in a deposit-return system, and revenue from selling the material in most cases covers only part of it, so such systems typically need producer fees or public support. Reverse vending machines require significant capital investment. Where a kerbside packaging scheme already exists, a deposit-return system takes valuable material away from it, so the rules need to define which products belong to which scheme, and each product should fall under only one of them.',
    ],
    sources: [
      {
        label:
          'Organisation for Economic Co-operation and Development (OECD): Deposit-refund systems and the interplay with additional mandatory extended producer responsibility policies',
        url: depositHtml,
      },
      {
        label:
          'Organisation for Economic Co-operation and Development (OECD): Deposit-refund systems and the interplay with additional mandatory extended producer responsibility policies, OECD Environment Working Papers No. 208 (PDF)',
        url: depositPdf,
      },
      {
        label: 'European Commission: Single-use plastics',
        url: singleUse,
      },
    ],
  },
  'extended-producer-responsibility-packaging': {
    title: 'Extended producer responsibility for packaging',
    hook: grid['extended-producer-responsibility-packaging'].fix,
    imageAlt: grid['extended-producer-responsibility-packaging'].imageAlt,
    caption:
      'Recycling containers in Almería, Spain, for paper and cardboard, glass, organic waste and packaging, and plastic and metal.',
    credit: `Photo: Schumi4ever, via Wikimedia Commons, licence Creative Commons Attribution-ShareAlike 4.0 (${ccBySa4}). File page: ${almeria}`,
    what: [
      'Extended producer responsibility is a policy approach that makes producers responsible for their products along the entire lifecycle, including after consumers discard them. The Organisation for Economic Co-operation and Development describes it as shifting responsibility for products from municipalities and consumers to producers. A producer can meet the duty by providing the money, by taking over the organisation of collection and sorting from municipalities, as often happens with packaging, or by doing both. Most often producers act together through producer responsibility organisations.',
    ],
    why: [
      'According to the European Commission, packaging waste in the European Union reached a record 186.5 kg per person in 2022, and packaging accounts for nearly half of all marine litter. The Packaging and Packaging Waste Regulation, in force since 11 February 2025 and applying from 12 August 2026, replaces the 1994 packaging directive with common rules on design, recycled content, waste prevention, reuse, collection and recycling. A survey that the Organisation for Economic Co-operation and Development summarised in 2016 counted about 400 extended producer responsibility systems in operation, with electronics the largest group at 35 percent and packaging and tyres at 17 percent each. In some countries, such as France, the evidence shows that these systems shifted part of the financial burden of waste management from municipalities and taxpayers to producers.',
    ],
    read: [
      'Extended producer responsibility can be voluntary or required by law, and it can use take-back requirements, deposit-refund systems or advance disposal fees. Take-back requirements are the most commonly used instrument, accounting for nearly three quarters of the systems surveyed. The Organisation\'s 2001 guiding principles say that these systems should give producers incentives to change product designs.',
    ],
    limits: [
      'Assessing the impact of these systems is difficult: data are lacking, their effect is hard to separate from other factors, and the systems vary too much to compare. The Organisation notes that they have contributed to waste prevention, such as eco-design, in some countries and sectors, but that they are seldom sufficient to trigger it on their own. The count of about 400 systems comes from a survey summarised in 2016.',
    ],
    sources: [
      { label: 'European Commission: Packaging waste', url: packaging },
      {
        label:
          'Organisation for Economic Co-operation and Development (OECD): Extended producer responsibility and economic instruments',
        url: eprTopic,
      },
      {
        label:
          'Organisation for Economic Co-operation and Development (OECD): Extended Producer Responsibility: Basic facts and key principles, OECD Environment Policy Papers No. 41 (2024)',
        url: eprFacts,
      },
      {
        label:
          'Organisation for Economic Co-operation and Development (OECD): Extended Producer Responsibility: Policy Highlights (2016, PDF)',
        url: eprHighlights,
      },
    ],
  },
  'e-waste-recycling': {
    title: 'E-waste collection and recycling',
    hook: grid['e-waste-recycling'].fix,
    imageAlt: grid['e-waste-recycling'].imageAlt,
    caption:
      'Shredded circuit boards and electronic components sorted for material recovery, shown as an exhibit in Tsukuba, Japan.',
    credit: `Photo: Syced, via Wikimedia Commons, Creative Commons Zero public domain dedication (${cc0}). File page: ${tsukuba}`,
    what: [
      'E-waste is discarded electrical and electronic equipment, from phones and laptops to large appliances. The Monitor counts e-waste as recycled only when it is documented as formally collected and recycled in an environmentally sound manner. The Global E-waste Monitor is prepared by the International Telecommunication Union and the United Nations Institute for Training and Research, and its 2024 edition covers the year 2022.',
    ],
    why: [
      'In 2022 the world generated a record 62 billion kg of e-waste, an average of 7.8 kg per person. Only 22.3 percent of it (13.8 billion kg) was documented as formally collected and recycled. Since 2010, when 34 billion kg were generated, the amount has grown by an average of 2.3 billion kg a year, while the documented formal collection and recycling rose from 8 billion kg at an average of 0.5 billion kg a year. The rise in generation therefore outpaces the rise in formal recycling by a factor of almost 5. The metals in the e-waste of 2022 were worth an estimated 91 billion United States dollars, including copper (19 billion), gold (15 billion) and iron (16 billion).',
    ],
    read: [
      'The 22.3 percent counts only e-waste documented as formally collected and recycled; the Monitor estimates that the rest was disposed of with residual waste, collected and recycled outside formal systems, or handled mostly by the informal sector. Collection and recycling rates are typically highest for heavier and bulkier equipment, such as large equipment, temperature exchange equipment and screens, while recycling of small equipment such as toys, microwave ovens, vacuum cleaners and e-cigarettes remains very low, at only 12 percent globally. Among regions, Europe has the highest documented collection and recycling at 7.53 kg per person.',
    ],
    limits: [
      'The Monitor\'s chapter on Asia notes that informal workers often work with limited resources and inadequate protective equipment, which exposes them to hazardous chemicals, and non-compliant e-waste management releases 58 thousand kg of mercury and 45 million kg of plastics containing brominated flame retardants into the environment every year. International trade codes treat new and used equipment alike, which opens the door to misclassification of illegal shipments. Because the 22.3 percent counts only documented formal collection and recycling, the flows outside the formal system are estimates.',
    ],
    sources: [
      {
        label: 'International Telecommunication Union (ITU): The Global E-waste Monitor 2024',
        url: gemPage,
      },
      {
        label:
          'International Telecommunication Union (ITU) and United Nations Institute for Training and Research (UNITAR): Global E-waste Monitor 2024 (PDF)',
        url: gemPdf,
      },
      {
        label: 'International Telecommunication Union (ITU): Global E-waste Monitor 2024 (publication page)',
        url: gemPub,
      },
    ],
  },
  'lithium-ion-battery-recycling': {
    title: 'Lithium-ion battery recycling',
    hook: grid['lithium-ion-battery-recycling'].fix,
    imageAlt: grid['lithium-ion-battery-recycling'].imageAlt,
    caption:
      'An open lithium-ion battery pack for an electric car on show at a trade fair in Munich, with its modules and control electronics exposed.',
    credit: `Photo: RudolfSimon, via Wikimedia Commons, licence Creative Commons Attribution-ShareAlike 3.0 (${ccBySa3}). File page: ${munich}`,
    what: [
      'Lithium-ion battery recycling processes used cells and packs to recover metals for new batteries and other uses. Today recycling relies mainly on production scrap generated while making battery cells and components. Batteries from electric vehicles and storage systems will take the lead only around 2035, because nearly all those deployed in recent years remain in use, which creates a time lag of roughly 15 years.',
    ],
    why: [
      'The International Energy Agency reports that China hosts over 85 percent of global recycling capacity, and that capacity globally is largely in excess of the feedstock available. Manufacturing scrap still accounts for two-thirds of available recycling feedstock in 2030. From 2035 onwards, end-of-life electric vehicle and storage batteries take over as the largest source and represent over 90 percent of available feedstock by 2050. In a scenario that meets national climate targets, scaled recycling can reduce lithium and nickel demand by 25 percent and cobalt demand by 40 percent in 2050. The European Commission says global demand for batteries is set to increase 14 times by 2030, and that the European Union could account for 17 percent of it.',
    ],
    read: [
      'These figures describe flows of material: today most feedstock is scrap from factories, and only later does it come from batteries that have reached the end of their life. The European Union\'s Batteries Regulation entered into force on 17 August 2023 and applies from 18 February 2024, with phased requirements rolling out through 2031; it aims to make batteries sustainable throughout their life cycle, from sourcing to collection and recycling. Chemistries with lower material value, such as lithium iron phosphate, may need different business models and dedicated regulations to ensure that used batteries are properly collected and processed. In toll-based models the recycler is paid for the service and the customer keeps ownership of the recovered materials, which can be particularly effective together with policies that make automakers or battery makers responsible for end-of-life batteries.',
    ],
    limits: [
      'The International Energy Agency calls the contribution of recycling to meeting battery mineral needs limited today, and the scenario figures for 2050 depend on scaling up recycling facilities and raising collection rates of end-of-life batteries. Until August 2025 imports of black mass, the metal-rich powder from battery recycling, were banned in China; since then high-grade black mass has been allowed, and regulations elsewhere may limit how much of it flows there. Second-hand electric vehicles need adequate end-of-life strategies as they move between countries.',
    ],
    sources: [
      {
        label: 'International Energy Agency (IEA): Electric vehicle batteries, Global EV Outlook 2026',
        url: ieaOutlook,
      },
      {
        label: 'International Energy Agency (IEA): Recycling of Critical Minerals, executive summary',
        url: ieaMinerals,
      },
      {
        label: 'International Energy Agency (IEA): EV Battery Supply Chain Sustainability',
        url: ieaSupply,
      },
      { label: 'European Commission: Batteries', url: batteries },
    ],
  },
  'food-waste-reduction': {
    title: 'Food-waste reduction',
    hook: grid['food-waste-reduction'].fix,
    imageAlt: grid['food-waste-reduction'].imageAlt,
    caption: 'Fresh vegetables and fruit discarded from a hypermarket after one or two days on the shelves.',
    credit: `Photo: Foerster, via Wikimedia Commons, Creative Commons Zero public domain dedication (${cc0}). File page: ${produce}`,
    what: [
      'Food-waste reduction means keeping edible food from being thrown away in shops, restaurants and homes, and sending only unavoidable scraps to other uses. The United Nations Environment Programme tracks food waste at retail, food service and household level in its Food Waste Index. The target of the Sustainable Development Goals is to halve per capita global food waste at the retail and consumer levels by 2030. The United States Environmental Protection Agency ranks the options on its Wasted Food Scale: preventing wasted food, donating it and upcycling it are the most preferred, and landfilling, incineration and sending food down the drain are the least preferred.',
    ],
    why: [
      'In 2022 the world wasted an estimated 1.05 billion tonnes of food at retail, food service and household level, which is 19 percent of the food available to consumers. Households wasted 631 million tonnes (60 percent), food service 290 million tonnes and retail 131 million tonnes. Per person this amounts to 132 kg a year, of which 79 kg is wasted in households. If even a quarter of household food waste was edible, which the report calls a very conservative assessment, that is the equivalent of 1 billion meals thrown away every day. Food waste generates an estimated 8 to 10 percent of global greenhouse gas emissions, counting both loss and waste. In the United States, 30 to 40 percent of the food supply goes uneaten, and the national goal is to cut food loss and waste in half by 2030.',
    ],
    read: [
      'The Wasted Food Scale arranges the options from most to least preferred: prevention, donation and upcycling keep food as food, while composting and anaerobic digestion recover nutrients and energy from leftover scraps. The 1.05 billion tonnes include the inedible parts that go with food, and cover only retail, food service and households. They come on top of the estimated 13 percent of the world\'s food lost in the supply chain before it reaches retail.',
    ],
    limits: [
      'Household data have improved the most: 194 data points from 93 countries, and 85 percent of the world\'s population lives in a country with at least some household data. Data for retail and food service have changed little, and accurate nationwide data outside high-income countries are still lacking, so the global figure is an estimate. The Sustainable Development Goal target covers retail and consumers, while the 13 percent lost earlier in the supply chain is tracked separately.',
    ],
    sources: [
      { label: 'United Nations Environment Programme (UNEP): Food Waste Index Report 2024', url: fwIndex },
      { label: 'United Nations Environment Programme (UNEP): Food Waste Index Report 2024 (PDF)', url: fwPdf },
      {
        label: 'United Nations Environment Programme (UNEP): Food Waste Index Report 2024, Key messages (PDF)',
        url: fwKey,
      },
      { label: 'United States Environmental Protection Agency (EPA): Wasted Food Scale', url: fwScale },
      {
        label:
          'United States Environmental Protection Agency (EPA): United States 2030 Food Loss and Waste Reduction Goal',
        url: fwGoal,
      },
    ],
  },
  'anaerobic-digesters': {
    title: 'Anaerobic digesters',
    hook: grid['anaerobic-digesters'].fix,
    imageAlt: grid['anaerobic-digesters'].imageAlt,
    caption:
      'Anaerobic digesters at the Shafdan wastewater plant in Israel, June 2017. This page has no operating figures for this plant; its numbers come from United States surveys of digesters that process food waste.',
    credit: `Photo: Shosh27, via Wikimedia Commons, resized, licence Creative Commons Attribution 4.0 (${ccBy}). File page: ${shafdan}`,
    what: [
      'Anaerobic digestion is the process in which microorganisms break down organic materials such as food waste, grease, manure and wastewater solids in the absence of oxygen. The built tank or covered lagoon where this happens is called a digester. The process produces two outputs: biogas, which is mostly methane and carbon dioxide, and digestate, a wet leftover that is usually split into solid and liquid portions. Co-digestion means treating more than one feedstock in the same digester, for example food waste with manure or sewage sludge. The United States Environmental Protection Agency says the same basic process is used whether the plant mainly treats food waste, farm manure or wastewater solids.',
    ],
    why: [
      'The Environmental Protection Agency ranks anaerobic digestion with beneficial use of the digestate above composting on its Wasted Food Scale, and well above landfill, incineration and sending food down the drain. In the United States the agency estimates that of 40 million tons of wasted food from manufacturers and processors, 43 percent is managed by anaerobic digestion. Of the 66 million tons generated in food retail, food service and households, only an estimated 1 percent is managed this way, while 75 percent is landfilled or incinerated and 24 percent follows other paths. The agency also estimates that food is 24 percent of material in municipal landfills and is responsible for 58 percent of landfill methane emissions to the atmosphere, because it decays quickly and much of that methane escapes before gas wells can catch it.',
      'The agency identified 313 United States digesters that process food waste in 2024: 96 stand-alone plants, 89 on-farm co-digesters and 128 systems at water resource recovery facilities. That count rose from 154 in 2017. In the final survey, 65 operating plants in 29 states reported processing 16,021,588 tons of food waste in 2022 and 7,681,322 tons in 2023. Without beverage-processing waste the totals were 1,357,046 tons and 1,428,154 tons. Respondents produced biogas equivalent to 49 megawatts in 2022 and 51 megawatts in 2023, enough in the agency conversion to power 30,087 and 31,336 homes for a year.',
    ],
    read: [
      'The survey totals undercount the national flow, because only 21 percent of operating plants replied. Nearly half of responding stand-alone plants sit at breweries and treat brewery waste, which is heavy because it is mostly water, so a drop in brewery tonnage largely explains the fall from 2022 to 2023. Most plants co-digest food waste with other organics: wastewater plants mainly treat sewage sludge, and farm plants mainly treat manure. Of 44 respondents, 55 percent said they had spare capacity for off-site feedstock. Of 60 respondents, 80 percent charged a tipping fee; in 2023 the median fee among plants that shared figures was 22.23 United States dollars per ton and the average was 32.27 dollars. Of 55 plants, 84 percent cleaned the biogas, most often removing hydrogen sulfide, sulfur and moisture. Of 62 plants, 84 percent flared some or all of the gas. Most systems in the survey, 52 of 60, were wet and mesophilic.',
    ],
    limits: [
      'Prevention, donation and upcycling still rank above digestion, because they keep food as food. Digestion helps only when the leftover digestate is used, for example as fertiliser or soil amendment; if it is landfilled, the nutrients are lost. Survey response rates have fallen, and the agency says year to year totals should not be treated as a trend. Farm digesters that mainly make electricity or pipeline gas belong with farm biogas power. Packaging, grit and the wrong mix of feedstocks still limit how much food waste a plant can take.',
    ],
    sources: [
      { label: 'United States Environmental Protection Agency (EPA): Anaerobic Digestion (AD)', url: adHub },
      {
        label: 'United States Environmental Protection Agency (EPA): Basic Information about Anaerobic Digestion',
        url: adBasic,
      },
      {
        label: 'United States Environmental Protection Agency (EPA): Anaerobic Digestion Data Collection Project',
        url: adData,
      },
      {
        label:
          'United States Environmental Protection Agency (EPA): Anaerobic Digestion Facilities Processing Food Waste in the U.S. (2022 and 2023)',
        url: adSurvey,
      },
      { label: 'United States Environmental Protection Agency (EPA): Wasted Food Scale', url: fwScale },
    ],
  },
  'pet-bottle-recycling': {
    title: 'Bottle-to-bottle recycling',
    hook: grid['pet-bottle-recycling'].fix,
    imageAlt: grid['pet-bottle-recycling'].imageAlt,
    caption:
      'Bales of crushed PET drink bottles at a recycling facility in Frauenfeld, Switzerland, in 2021.',
    credit: `Photo: JoachimKohler-HB, via Wikimedia Commons, licence Creative Commons Attribution-ShareAlike 4.0 (${ccBySa4}). File page: ${frauenfeld}`,
    what: [
      'Bottle-to-bottle recycling takes used drink bottles made of polyethylene terephthalate, the clear plastic marked with resin identification code 1, and turns them back into food-grade bottles. Mechanical recycling, still the main method, separates the bottles, washes them, grinds them into flake and remelts the flake into pellets. The United States Environmental Protection Agency says near-infrared sorters can pick this plastic from other plastics, but a full-wrap label can confuse them and they cannot sort black plastic. In the European Union, recycled plastic meant for food contact must be made by an authorised process. Mechanical recycling of polyethylene terephthalate is one of two recycling technologies already recognised as suitable, and each process must decontaminate the plastic to the safety level set with the European Food Safety Authority.',
    ],
    why: [
      'The European Commission says single-use plastic items account for half of marine litter on European beaches. From 2025, Member States must separately collect 77 percent of plastic bottles, rising to 90 percent by 2029, and drink bottles made mainly of polyethylene terephthalate must contain at least 25 percent recycled plastic, rising to 30 percent for all plastic drink bottles from 2030. Eurostat reports that the European Union recycled 41 percent of plastic packaging waste in 2022, up from 38 percent in 2012. In that year each person generated 36.1 kilograms of plastic packaging waste and 14.7 kilograms were recycled. The Commission packaging page later records 42.4 percent of plastic packaging waste recycled in 2024. In the United States, the Environmental Protection Agency reports that 29.1 percent of polyethylene terephthalate bottles and jars were recycled in 2018, while only 8.7 percent of all plastics in municipal waste were recycled.',
    ],
    read: [
      'A recycling rate is not the same as recycled content in a new bottle. Collection and sorting decide how much clean plastic reaches a recycler. Deposit-return systems, which have their own page, are one way to raise collection quality. Recycled polyethylene terephthalate is also used for fibre, strapping and trays, so not every recycled bottle becomes a new bottle. Food-contact rules focus on the recycling plant: officials audit whether the input, equipment and operating conditions match the authorised process, because the identity of every possible contaminant in collected plastic cannot be known in advance.',
    ],
    limits: [
      'Mechanical recycling cannot handle every bottle. Mixed colours, labels, caps of other plastics and food residue lower the yield. Plastic also wears with heat, light and use, so it can be recycled only a limited number of times before the resin degrades. The Environmental Protection Agency says chemical and thermal recycling are not yet in widespread use. Higher collection targets and recycled-content rules do not by themselves cut the number of new bottles placed on the market. The Ellen MacArthur Foundation treats recycling as one part of a circular system that also has to eliminate unnecessary packaging and scale reuse.',
    ],
    sources: [
      { label: 'European Commission: Single-use plastics', url: petSup },
      { label: 'European Commission: Packaging waste', url: petPack },
      { label: 'Eurostat: 41% of plastic packaging waste recycled in 2022', url: petEurostat },
      { label: 'European Commission: Plastic recycling for food contact', url: petFood },
      {
        label: 'United States Environmental Protection Agency (EPA): Plastics, material-specific data',
        url: petEpa,
      },
      {
        label: 'United States Environmental Protection Agency (EPA): Advanced recycling of plastics',
        url: petMech,
      },
      {
        label: 'Ellen MacArthur Foundation: Designing out plastic pollution with the circular economy',
        url: 'https://ellenmacarthurfoundation.org/topics/plastics/overview',
      },
    ],
  },
  'municipal-composting': {
    title: 'Municipal organics composting',
    hook: grid['municipal-composting'].fix,
    imageAlt: grid['municipal-composting'].imageAlt,
    caption:
      'A municipal compost pile made from food scraps and yard debris in San Francisco. The photograph shows finished compost at a city organics facility; the figures on this page come from United States and European Union sources, not from this plant.',
    credit: `Photo: Ckgurney, via Wikimedia Commons, licence Creative Commons Attribution-ShareAlike 3.0 (${ccBySa3}). File page: ${recology}`,
    what: [
      'Composting is the managed, aerobic decomposition of organic materials by microorganisms. The United States Environmental Protection Agency defines compost as a biologically stable soil amendment produced that way. Municipal composting is a local government programme that collects yard trimmings or food scraps from homes and businesses, or at drop-off sites. A town, city, county or solid-waste district may run it, sometimes under contract with private haulers. The municipality may compost the material itself or send it to a larger plant. Windrows, long rows roughly twice as wide as they are high, are the most common composting method in the United States. In-vessel systems feed material into a drum, silo or similar enclosed unit. Composting needs a balance of carbon-rich and nitrogen-rich material, moisture and oxygen. The agency gives an ideal mix of roughly three parts browns to one part greens by volume, about 30 to 1 as elemental carbon to nitrogen. Material produced by anaerobic digestion is not compost.',
    ],
    why: [
      'In 2019 the United States generated 66.2 million tons of wasted food in food retail, food service and homes, and only 5 percent of that wasted food was composted. The agency food table puts composting at 3,304,764 tons, 4.99 percent of 66,216,242 tons, while 39,621,902 tons, 59.84 percent, went to landfill. An earlier materials fact sheet cited on the composting page says food was 24.1 percent of municipal solid waste sent to landfills in 2018; with yard trimmings, wood and paper it was 51.4 percent. Food in landfills is responsible for 58 percent of landfill methane emissions to the atmosphere. Municipal solid waste landfills were the third largest source of human-related methane in the United States, accounting for about 14 percent of those emissions in 2022. Composting sits in the fourth tier of the Wasted Food Scale, below prevention, donation, upcycling, animal feed, and anaerobic digestion with beneficial use of the digestate. In the European Union, 24 percent of municipal waste was landfilled in 2018, and the Landfill Directive limits that share to 10 percent by 2035. A European Commission communication records that, as of 31 December 2023, biowaste must be separately collected or recycled at source.',
    ],
    read: [
      'A composting rate is not the same as a recycling rate for packaging. The 5 percent figure covers wasted food from retail, food service and homes, not yard trimmings. Finished compost can go to farms, parks, roadside work and other soil uses listed by the agency. Pile temperatures of 131 to 160 degrees Fahrenheit support rapid decomposition and destroy pathogens and weed seeds; commercial compost typically goes through that hot, thermophilic stage. Separate collection matters because plastic, glass and produce stickers spoil a pile. Prevention, donation and upcycling still rank above composting, because they keep food as food.',
    ],
    limits: [
      'Composting helps only when the finished compost is used. Contaminants such as herbicides, packaging and stickers have to stay out of the feedstock. Home piles usually do not get hot enough to break down meat, bones and dairy. The 2019 composting estimate used state-reported data and did not fill gaps for states without reports, so the national share is an estimate. Composting does not replace cutting wasted food in the first place. Landfill-gas capture, which has its own page, treats methane from waste that has already been buried.',
    ],
    sources: [
      { label: 'United States Environmental Protection Agency (EPA): Composting', url: compostPage },
      {
        label: 'United States Environmental Protection Agency (EPA): Approaches to Composting',
        url: compostApproaches,
      },
      {
        label: 'United States Environmental Protection Agency (EPA): Food, material-specific data',
        url: foodData,
      },
      {
        label: 'United States Environmental Protection Agency (EPA): 2019 Wasted Food Report (PDF)',
        url: wastedFoodPdf,
      },
      { label: 'United States Environmental Protection Agency (EPA): Wasted Food Scale', url: fwScale },
      { label: 'European Commission: Landfill waste', url: landfillEu },
      {
        label:
          'European Commission: EU policy framework on biobased, biodegradable and compostable plastics, COM(2022) 682 final (PDF)',
        url: biowastePdf,
      },
    ],
  },
  'landfill-gas-capture': {
    title: 'Landfill gas capture and use',
    hook: grid['landfill-gas-capture'].fix,
    imageAlt: grid['landfill-gas-capture'].imageAlt,
    caption:
      'Landfill-gas collection pipes and wellheads on a capped landfill cell, photographed on 30 March 2015. This page has no operating figures for this site; its numbers come from the United States Environmental Protection Agency landfill-gas programme.',
    credit: `Photo: Z22, via Wikimedia Commons, licence Creative Commons Attribution-ShareAlike 4.0 (${ccBySa4}). File page: ${cappedLandfill}`,
    what: [
      'Landfill gas is a natural product of organic waste decomposing in a landfill. The United States Environmental Protection Agency says it is roughly 50 percent methane, 50 percent carbon dioxide and a small amount of other organic compounds. When waste is first buried it decays with oxygen and little methane forms. Typically within less than one year, conditions without oxygen take over and methane-producing bacteria begin to work. Collection usually starts after a cell is closed to new waste. The most common system drills vertical wells into the waste and connects the wellheads to pipes that a blower or vacuum draws toward a central point. Horizontal trenches are used where filling is still active. From there the gas can be flared or sent to an energy project. Electricity generation, direct use of the medium-heating-value gas, and upgrading to renewable natural gas are the three main project types.',
    ],
    why: [
      'Municipal solid waste landfills are the third-largest source of human-related methane emissions in the United States, accounting for about 14.4 percent of those emissions in 2022. The agency equates the 2022 landfill methane with the yearly greenhouse-gas emissions of more than 24.0 million gasoline passenger vehicles, or the carbon dioxide from the yearly energy use of more than 13.1 million homes. Methane is at least 28 times more effective than carbon dioxide at trapping heat over 100 years, citing the fifth assessment report of the Intergovernmental Panel on Climate Change. As of September 2024 there were 542 operational landfill-gas energy projects in the United States and 444 landfills that were good candidates for projects. About 63 percent of operational projects generate electricity, about 17 percent use the gas directly, and about 20 percent make renewable natural gas. The Landfill Methane Outreach Program, launched in December 1994 with 25 partners, is a voluntary programme that encourages recovery and use of this gas.',
    ],
    read: [
      'Landfill gas has a heating value of 350 to 600 British thermal units per cubic foot, about half that of natural gas. Primary treatment removes moisture; further cleaning can take out siloxanes and sulfur; advanced treatment can raise the methane share for pipeline gas or vehicle fuel. The programme database is not a full census of every municipal landfill. Food waste is a separate limit: the Wasted Food Scale notes that food decays quickly, so much of the methane it produces can escape before a collection system captures it. Composting and anaerobic digestion, which have their own pages, keep organics out of the landfill in the first place.',
    ],
    limits: [
      'Capture is partial. Wells and covers do not collect every cubic foot of gas, and operators have to tune the wellfield. Flaring destroys methane without using the energy. A gas project does not stop new waste from arriving, and it does not recover the nutrients in buried food. The September 2024 project count is a snapshot of the programme database, which the agency says is not exhaustive. Cutting wasted food and keeping organics out of landfills still sit higher on the waste hierarchy than capturing gas from waste that has already been buried.',
    ],
    sources: [
      {
        label: 'United States Environmental Protection Agency (EPA): Landfill Methane Outreach Program (LMOP)',
        url: lmopHub,
      },
      {
        label: 'United States Environmental Protection Agency (EPA): Basic Information about Landfill Gas',
        url: lfgBasics,
      },
      {
        label: 'United States Environmental Protection Agency (EPA): Frequent Questions about Landfill Gas',
        url: lfgFaq,
      },
      {
        label:
          'United States Environmental Protection Agency (EPA): About the Landfill Methane Outreach Program',
        url: lmopAbout,
      },
      {
        label: 'United States Environmental Protection Agency (EPA): Landfill Gas Energy Project Data',
        url: lmopData,
      },
      { label: 'United States Environmental Protection Agency (EPA): Wasted Food Scale', url: fwScale },
    ],
  },
};
