import type { EnergyDetailCopy, EnergyEncyclopediaSlug } from '../data/solutions-energy';

export const detail: Record<EnergyEncyclopediaSlug, EnergyDetailCopy> = {
  "onshore-wind": {
    title: "Onshore wind: Samsø and Uruguay",
    hook: "A Danish island that owns its own wind turbines, and a country that went from almost no wind power to more than a quarter of its electricity in sixteen years.",
    imageAlt: "A tractor ploughs a brown field under three white wind turbines on the island of Samsø, Denmark.",
    caption: "Ploughing under the onshore wind turbines of Samsø, Denmark, in September 2009.",
    credit: "Photo: Laurent Chamussy, Sipa Press, for the European Union, 2009, via Wikimedia Commons, licence Creative Commons Attribution 4.0 (https://creativecommons.org/licenses/by/4.0/). File page: https://commons.wikimedia.org/wiki/File:The_island_of_Samsoe-_an_example_of_a_self-sufficient_community_in_renewable_energy_%28P-015696-00-10%29.tiff",
    what: [
      "Onshore wind turbines turn moving air into electricity on land. They produce power only when the wind blows, so a grid that relies on them also needs other sources, storage or links to its neighbours for calm hours. Two very different places show how far wind on land can go when it is planned for the long term: the Danish island of Samsø and the South American country of Uruguay.",
    ],
    why: [
      "In 1997 Samsø won a Danish national competition for the most realistic plan to supply an island entirely with renewable energy. In 2000 eleven onshore turbines of 1 megawatt each were installed to cover the island's yearly electricity use of about 29,000 megawatt hours. Nine of them belong to local farmers and two to a cooperative of 450 residents. Ten offshore turbines of 2.3 megawatts each followed, to export extra electricity to the mainland and balance the fossil fuel used in the island's transport. Five of the offshore turbines belong to the municipality, which reinvests the profit in new renewable energy projects. The European Commission's programme for island energy describes the plan begun in 1997 as a reality by 2007.",
      "Uruguay has no oil, gas or coal of its own. In 2008 the Council of Ministers approved a long term energy policy with a special emphasis on renewable energy, and in 2010 a commission of all parties in parliament endorsed it. Wind turbines produced 7 gigawatt hours in 2008. By 2024 the country had 1,516.5 megawatts of wind capacity producing 4,751 gigawatt hours, 28% of all electricity generated. That year 99% of Uruguay's electricity came from renewable sources, according to the national energy balance of the Ministry of Industry, Energy and Mining.",
    ],
    read: [
      "Samsø's 100% is a yearly balance: over a year the island produces at least as much renewable energy as it uses. It stays connected to the Danish mainland grid, which takes its surplus.",
      "Uruguay's figures are shares of national generation in one calendar year, and they move with the weather. In 2020, when hydropower gave less, wind supplied 40% of generation. In 2024 hydropower led with 43% and wind gave 28%.",
    ],
    limits: [
      "Samsø reached its heat goal only in part. A 2013 report kept in the archive of the Samsø Energy Academy found that the district heating built during the project covered 43% of the island's heating needs, against a goal of 65%, and that transport was balanced by exporting wind power rather than by cleaner fuel on the island. Samsø now aims to be free of fossil fuels by 2030.",
      "Uruguay's clean grid depends on rain as well as wind. In the drought year 2023 the renewable share fell to 92%, and the ministry said power links with Argentina and Brazil kept thermal plants from running more often. Transport still runs mostly on oil: in 2024 petroleum products made up 35% of final energy use.",
    ],
    sources: [
      {
        label: "European Commission, Clean energy for European Union islands: Profile of Samsø",
        url: "https://clean-energy-islands.ec.europa.eu/news/profile-samso-island-inspiring-energy-communities-around-world",
      },
      {
        label: "Samsø Energy Academy: Samsø, a 2.0 perspective, from the renewable energy island to the fossil fuel free island (2013, PDF)",
        url: "https://arkiv.energiakademiet.dk/wp-content/uploads/Samsoe-SED-report-23-April-FINAL.pdf",
      },
      {
        label: "Ministry of Industry, Energy and Mining of Uruguay: Energy policy",
        url: "https://www.gub.uy/ministerio-industria-energia-mineria/politicas-y-gestion/politica-energetica",
      },
      {
        label: "Ministry of Industry, Energy and Mining of Uruguay: National energy balance 2024, summary card (PDF)",
        url: "https://www.gub.uy/ministerio-industria-energia-mineria/sites/ministerio-industria-energia-mineria/files/documentos/publicaciones/BEN2024-tarjeta-%20resultados.pdf",
      },
      {
        label: "Uruguay open data catalogue: Electricity generation by source, national energy balance",
        url: "https://catalogodatos.gub.uy/es/dataset/miem-generacion-de-electricidad-por-fuente",
      },
      {
        label: "Presidency of Uruguay: Ministry of Industry presents the National Energy Balance 2024",
        url: "https://www.gub.uy/presidencia/comunicacion/noticias/industria-presento-balance-energetico-nacional-2024",
      },
      {
        label: "Ministry of Industry, Energy and Mining of Uruguay: Energy supply grew 8% in 2023",
        url: "https://www.gub.uy/ministerio-industria-energia-mineria/comunicacion/noticias/matriz-abastecimiento-energetico-crecio-8-2023",
      },
    ],
  },
  "concentrating-solar-power": {
    title: "Concentrating solar power: Noor Ouarzazate",
    hook: "Near Ouarzazate in southern Morocco, three solar thermal plants store the heat of the day in molten salt and keep their turbines running after sunset.",
    imageAlt: "The tall receiver tower of the Noor III solar thermal plant rises above rows of mirrors near Ouarzazate, Morocco.",
    caption: "The receiver tower of Noor III at the Noor Ouarzazate solar complex, Morocco, in October 2019.",
    credit: "Photo: Richard Allaway, via Wikimedia Commons, licence Creative Commons Attribution 2.0 (https://creativecommons.org/licenses/by/2.0/). File page: https://commons.wikimedia.org/wiki/File:Noor_3_-_Ouarzazate_Solar_Power_Station_%2848985145947%29.jpg",
    what: [
      "Concentrating solar power uses mirrors to focus sunlight on a receiver. The heat makes steam that drives a turbine, as in a conventional power station. Heat is easier to store than electricity, so a plant can keep part of it in tanks of hot molten salt and generate after dark. This is a different technology from ordinary solar panels, which turn light directly into electricity.",
    ],
    why: [
      "The Noor Ouarzazate complex in southern Morocco is run by the Moroccan Agency for Sustainable Energy and has four plants. Noor I, 160 megawatts, uses long curved trough mirrors with about 3 hours of heat storage and was commissioned in February 2016. Noor II, 200 megawatts, also uses troughs, with more than 7 hours of storage. Noor III, 150 megawatts, is a tower surrounded by a field of mirrors, also with more than 7 hours of storage. Noor II and Noor III are cooled by air rather than water. Noor IV is a 72 megawatt solar panel plant.",
      "The World Bank puts the whole complex at 580 megawatts, enough to supply more than 1.1 million Moroccans, and expects it to avoid about 690,000 tonnes of carbon dioxide equivalent a year. Development banks and funds provided about 1.6 billion dollars in loans and grants for Noor II and Noor III, which cost about 1.1 billion and 900 million dollars to build.",
    ],
    read: [
      "580 megawatts is the peak power of all four plants together, not their average output. What matters for a solar thermal plant is how much it actually delivers, including after sunset. The World Bank tracks this: all three solar thermal plants were in full operation from October 2018, and in 2019 the complex sold 1,229 gigawatt hours of electricity.",
      "Estimates of avoided emissions differ between documents of the World Bank and its partners, from about 690,000 to 760,000 tonnes a year, because they were made at different stages of the project.",
    ],
    limits: [
      "Output fell short of plan at first: in the first half of 2020 the complex delivered 71% of the energy expected, according to the World Bank's project report. Solar thermal plants need strong direct sunshine and a lot of land: the four Noor Ouarzazate plants cover about 1,800 hectares.",
    ],
    sources: [
      {
        label: "World Bank, Public Private Partnership resource centre: Morocco, Noor Ouarzazate Concentrated Solar Power Complex",
        url: "https://ppp.worldbank.org/library/morocco-noor-ouarzazate-concentrated-solar-power-complex",
      },
      {
        label: "World Bank, African Development Bank and European Investment Bank: Noor Ouarzazate project brief (2017, PDF)",
        url: "https://ppp.worldbank.org/sites/default/files/2022-02/MoroccoNoorQuarzazateSolar_WBG_AfDB_EIB.pdf",
      },
      {
        label: "World Bank: Morocco Noor Solar Power Project, implementation status report, November 2020 (PDF)",
        url: "https://documents1.worldbank.org/curated/en/984741604349808855/pdf/Disclosable-Version-of-the-ISR-Morocco-Noor-Solar-Power-Project-P131256-Sequence-No-11.pdf",
      },
      {
        label: "Moroccan Agency for Sustainable Energy: Noor Ouarzazate I",
        url: "https://www.masen.ma/en/projects/noor-ouarzazate-i",
      },
      {
        label: "Moroccan Agency for Sustainable Energy: Noor Ouarzazate II",
        url: "https://www.masen.ma/en/projects/noor-ouarzazate-ii",
      },
      {
        label: "Moroccan Agency for Sustainable Energy: Noor Ouarzazate III",
        url: "https://www.masen.ma/en/projects/noor-ouarzazate-iii",
      },
      {
        label: "Moroccan Agency for Sustainable Energy: Noor Ouarzazate IV",
        url: "https://www.masen.ma/en/projects/noor-ouarzazate-iv",
      },
      {
        label: "World Bank: Beyond electricity, how Morocco's solar plant is benefiting communities (2018)",
        url: "https://documents.worldbank.org/curated/en/249291523256309851/Beyond-Electricity-How-Morocco-s-Solar-Plant-Is-Benefiting-Communities-and-Women-and-Shaping-the-Region-s-Future",
      },
    ],
  },
  "grid-scale-batteries": {
    title: "Grid-scale batteries: Hornsdale Power Reserve",
    hook: "In 2017 a lithium-ion battery beside a wind farm in South Australia showed how quickly a battery can steady a grid, and how much that can save.",
    imageAlt: "Rows of white battery containers on bare desert ground at a battery plant near Moapa, Nevada, seen from above.",
    caption: "A battery plant of the same kind at Reid Gardner near Moapa, Nevada, United States, in March 2025. The Hornsdale battery stands in South Australia.",
    credit: "Photo: Sig. Chiocciola, via Wikimedia Commons, dedicated to the public domain under Creative Commons Zero 1.0 (https://creativecommons.org/publicdomain/zero/1.0/). File page: https://commons.wikimedia.org/wiki/File:Reid_Gardner_BESS.jpg",
    what: [
      "A grid battery stores electricity in large banks of cells and can return it within a fraction of a second. Besides moving energy from cheap hours to expensive ones, it can keep the grid's frequency steady when a power station or a line suddenly drops out. That fast response is what made the Hornsdale battery known around the world.",
    ],
    why: [
      "The Hornsdale Power Reserve stands next to the Hornsdale Wind Farm, about 15 kilometres north of Jamestown in South Australia. It is owned and operated by the company Neoen and was supplied by Tesla. The first 100 megawatts and 129 megawatt hours were completed in November 2017. Under a contract with the state government, 70 megawatts of that power were reserved for grid security. In September 2020 an expansion, supported by the Australian Renewable Energy Agency, brought it to 150 megawatts and 193.5 megawatt hours.",
      "South Australia used to buy 35 megawatts of frequency control from local generators whenever its link to the neighbouring state of Victoria was at risk. The engineering firm Aurecon estimated that this rule added nearly 40 million Australian dollars of costs in each of 2016 and 2017. Once the battery entered the market, average regulation prices from South Australian generators fell from 470 to under 40 Australian dollars per megawatt hour, and in October 2018 the Australian Energy Market Operator said it no longer needed the local requirement.",
    ],
    read: [
      "Megawatts and megawatt hours measure different things. 150 megawatts is how much power the battery can deliver at once. 193.5 megawatt hours is how much energy it holds, so at full power it runs for about 1.3 hours. Its value lies in speed, not in long storage.",
      "The savings figures are estimates from Aurecon's studies, not market accounts. For 2019 Aurecon modelled about 116 million Australian dollars of lower frequency control costs across the national electricity market.",
    ],
    limits: [
      "A battery of this size does not carry a grid through a windless week. It also has to deliver exactly what it offers. In 2022 the Federal Court of Australia ordered the operator of Hornsdale to pay a penalty of 900,000 Australian dollars, after a software update in July 2019 reduced the battery's response, so that until November 2019 it offered frequency services it could not fully provide.",
    ],
    sources: [
      {
        label: "Hornsdale Power Reserve: official project site",
        url: "https://hornsdalepowerreserve.com.au/",
      },
      {
        label: "Australian Renewable Energy Agency: South Australian battery grows bigger and better (2020)",
        url: "https://arena.gov.au/blog/south-australian-battery-grows-bigger-and-better/",
      },
      {
        label: "Aurecon: Hornsdale Power Reserve, year 1 technical and market impact case study (2018, PDF)",
        url: "https://www.aurecongroup.com/-/media/files/downloads-library/thought-leadership/aurecon-hornsdale-power-reserve-impact-study-2018.pdf",
      },
      {
        label: "Aurecon: Hornsdale Power Reserve, year 2 technical and market impact case study (2020, PDF)",
        url: "https://www.aurecongroup.com/-/media/files/downloads-library/thought-leadership/aurecon-hornsdale-power-reserve-impact-study-2020.pdf",
      },
      {
        label: "Federal Court of Australia: Australian Energy Regulator v Hornsdale Power Reserve Pty Ltd, judgment of 28 June 2022",
        url: "https://www.judgments.fedcourt.gov.au/judgments/Judgments/fca/single/2022/2022fca0738",
      },
    ],
  },
  geothermal: {
    title: "Geothermal heat and power: Iceland and Kenya",
    hook: "Iceland heats nearly nine tenths of its heated building space with hot water from the ground. Kenya gets about two fifths of its electricity from steam in the Rift Valley.",
    imageAlt: "Steam rises from the Olkaria V geothermal power station on a green plain under a cloudy sky in Kenya.",
    caption: "The Olkaria V geothermal power station in Kenya's Rift Valley, in October 2019.",
    credit: "Photo: Macabe5387, via Wikimedia Commons, licence Creative Commons Attribution Share Alike 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). File page: https://commons.wikimedia.org/wiki/File:Olkaria_V_Geothermal_Power_Station.jpg",
    what: [
      "Geothermal energy uses heat from inside the Earth. Hot water can be piped straight into radiators through district heating networks, and steam from deep wells can drive turbines. Where hot rock lies close to the surface, it gives heat and power around the clock, whatever the weather.",
    ],
    why: [
      "In 1970 geothermal water heated 49.6% of the heated space in Iceland's buildings, and oil 46%. By 2020 the geothermal share had reached 89.6%, according to the National Energy Authority of Iceland. The same year geothermal power stations with 799 megawatts of capacity produced 31.16% of the country's electricity. Almost all of the rest came from hydropower.",
      "In Kenya, exploration at Olkaria in the Rift Valley began in the 1950s and gained pace in the 1960s. Africa's first geothermal power station, Olkaria I, started its first 15 megawatt unit in June 1981. By June 2024 Kenya had 943.7 megawatts of geothermal capacity. In the year to June 2024 geothermal stations produced 5,707.71 gigawatt hours, 41.7% of the country's electricity and more than any other source, according to the Energy and Petroleum Regulatory Authority.",
    ],
    read: [
      "Iceland's 89.6% is a share of heated building space, measured by volume. It counts heat, not electricity, and not all energy used in the country. Kenya's 41.7% is a share of electricity generated in one financial year, from July to June.",
      "Kenya's share moves when other sources change. The year before, geothermal gave 45.4%. It fell partly because the oldest plant, Olkaria I with 45 megawatts, was taken out of service, and because heavy rain raised hydropower output.",
    ],
    limits: [
      "Easy geothermal heat is found mainly in volcanic regions such as Iceland and the East African Rift. Even in Iceland, the 10% of heated space that is not on geothermal water still relies mostly on direct electric heating, or on district networks heated by electricity or oil.",
      "In Kenya the Olkaria fields lie inside a national park next to Lake Naivasha, and growth had a human cost. Four Maasai villages were moved in 2014 for the Olkaria IV plant. In 2015 the World Bank's Inspection Panel found that the most vulnerable people were harmed and impoverished during the resettlement, and that the village elders were not involved in planning.",
    ],
    sources: [
      {
        label: "National Energy Authority of Iceland: Space heating in Iceland by energy source 1952 to 2020 (data file, PDF)",
        url: "https://gogn.orkustofnun.is/Talnaefni/OS-2021-T012-01.pdf",
      },
      {
        label: "National Energy Authority of Iceland: Energy statistics in Iceland 2020 (PDF)",
        url: "https://gogn.orkustofnun.is/os-onnur-rit/Orkutolur-2020-enska.pdf",
      },
      {
        label: "Energy and Petroleum Regulatory Authority of Kenya: Energy and petroleum statistics report for the financial year ended 30 June 2024 (PDF)",
        url: "https://epra.go.ke/sites/default/files/2024-10/EPRA%20Energy%20and%20Petroleum%20Statistics%20Report%20FY%202023-2024_2.pdf",
      },
      {
        label: "Kenya Electricity Generating Company: Geothermal",
        url: "https://www.kengen.co.ke/our-business/energy-generation/geothermal/",
      },
      {
        label: "World Bank Inspection Panel: Kenya Electricity Expansion Project",
        url: "https://www.inspectionpanel.org/panel-cases/electricity-expansion-project",
      },
    ],
  },
};
