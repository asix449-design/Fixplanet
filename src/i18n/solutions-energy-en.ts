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
  "utility-scale-solar": {
    title: "Utility-scale solar: Topaz Solar Farm, California",
    hook: "A 550 megawatt plant on a California plain shows what one large solar farm delivers and what its grid has to handle, while solar generation worldwide grew by 30% in 2025.",
    imageAlt: "Rows of blue solar panels on steel frames stand on bare dry ground under a blue sky with white clouds at the Topaz Solar Farm in California.",
    caption: "Solar panels being installed at the Topaz Solar Farm, California, in October 2012.",
    credit: "Photo: Sarah Swenty, United States Fish and Wildlife Service, via Wikimedia Commons, public domain as a work of the United States federal government. File page: https://commons.wikimedia.org/wiki/File:Solar_Panels_at_Topaz_Solar_2_%288159035028%29.jpg",
    what: [
      "Utility-scale solar means large photovoltaic plants: fields of panels that turn sunlight directly into electricity and feed it into the high-voltage grid through a substation. It is a different thing from panels on a roof. The Topaz Solar Farm in San Luis Obispo County, California, is a well documented example. Its operator says it was the largest solar farm in the world when it was built.",
    ],
    why: [
      "Topaz has a capacity of 550 megawatts and about 8.5 million panels, according to its operator, BHE Renewables. Construction began in 2011, and the electricity is sold to the utility Pacific Gas and Electric under a long term contract. NASA's Earth Observatory describes a site of 9.5 square miles (25.6 square kilometres) on the Carrizo Plain, with the panels held about 1.5 metres above the ground. The operator estimates that the plant supplies the equivalent of about 180,000 homes and displaces about 407,000 tonnes of carbon dioxide a year. It reserves 4,700 acres (about 1,900 hectares) for conservation and uses grazing sheep to manage vegetation. The United States Department of Energy assessed the project as a nominal 550 megawatt plant when it considered a federal loan guarantee.",
      "Across the world solar is now the main source of new power. The research group Ember reports that solar generation grew by a record 636 terawatt hours in 2025, or 30%, to reach 2,778 terawatt hours, more than ten times the 256 terawatt hours of 2015. That growth met 75% of the rise in global electricity demand. The International Energy Agency (IEA) expects solar PV to provide almost 80% of the 4,600 gigawatts of renewable capacity the world adds between 2025 and 2030, helped by module prices in China that have fallen by more than 60% since 2023.",
    ],
    read: [
      "Capacity and generation are different numbers. 550 megawatts is what Topaz can deliver in full sun. Over a year it delivers less, because panels produce nothing at night and little under cloud. The 180,000 homes are the operator's equivalent figure for that yearly energy, not a count of customers.",
      "Sources also differ on small details. The operator gives about 8.5 million panels and NASA says nine million modules. The operator gives 2015 as the year of operation, while NASA says the plant was switched on in November 2014 and construction ended in February 2015. Large plants are not the whole of solar either: the IEA expects distributed systems, such as rooftop, commercial and off-grid projects, to make up 42% of solar PV expansion to 2030.",
    ],
    limits: [
      "A plant of this size needs a grid that can take its output. In 2024 the California grid operator curtailed 3.4 million megawatt hours of wind and solar power, 29% more than in 2023, and solar made up 93% of it, according to the United States Energy Information Administration. Curtailment happens when power lines are congested or supply exceeds demand, and it is highest in spring. Battery capacity on that grid grew from 8.0 to 11.6 gigawatts in 2024, which helps move solar power into the evening, but spring curtailment can still occur.",
      "Getting connected is slow. Lawrence Berkeley National Laboratory counted about 956 gigawatts of solar capacity waiting in United States grid connection queues at the end of 2024. Most of it will not be built: of the capacity that entered queues from 2000 to 2019, only 13% had started operating by the end of 2024 and 77% had withdrawn. In regions with data, projects built from 2018 to 2024 waited a median of more than 4 years. The IEA adds that curtailment and negative power prices are rising in several markets, and that solar PV manufacturing stays concentrated in one country, with a share above 90% in key production steps expected in 2030.",
    ],
    sources: [
      {
        label: "BHE Renewables: Topaz Solar Farms",
        url: "https://www.bherenewables.com/topaz-solar-farms",
      },
      {
        label: "NASA Earth Observatory: Topaz Solar Farm, California (5 March 2015)",
        url: "https://science.nasa.gov/earth/earth-observatory/topaz-solar-farm-california-85403/",
      },
      {
        label: "United States Department of Energy: EIS-0458, proposed loan guarantee to support construction and startup of the Topaz Solar Farm",
        url: "https://www.energy.gov/nepa/eis-0458-proposed-loan-guarantee-support-construction-and-startup-topaz-solar-farm-san-luis",
      },
      {
        label: "International Energy Agency: Renewables 2025, Executive summary",
        url: "https://www.iea.org/reports/renewables-2025/executive-summary",
      },
      {
        label: "International Energy Agency: Renewables 2025, Renewable electricity",
        url: "https://www.iea.org/reports/renewables-2025/renewable-electricity",
      },
      {
        label: "Ember: Global Electricity Review 2026",
        url: "https://ember-energy.org/latest-insights/global-electricity-review-2026/",
      },
      {
        label: "United States Energy Information Administration: Solar and wind power curtailments are increasing in California (28 May 2025)",
        url: "https://www.eia.gov/TodayinEnergy/detail.php?id=65364",
      },
      {
        label: "Lawrence Berkeley National Laboratory: Queued Up, 2025 Edition (data to the end of 2024)",
        url: "https://emp.lbl.gov/publications/queued-2025-edition-characteristics",
      },
    ],
  },
  "offshore-wind": {
    title: "Offshore wind: Middelgrunden, Denmark, and the world fleet",
    hook: "Twenty turbines off Copenhagen, ten of them owned by a cooperative of local people, show what offshore wind has been since 2000, while the world fleet has reached 92.5 gigawatts and growth has slowed.",
    imageAlt: "Nine white offshore wind turbines stand in a curved row in dark blue water, with a long low bridge on the horizon and two small sailing boats in front.",
    caption: "The Middelgrunden offshore wind farm in the Øresund off Copenhagen, Denmark, in July 2009.",
    credit: "Photo: CGP Grey, via Wikimedia Commons, licence Creative Commons Attribution 2.0 (https://creativecommons.org/licenses/by/2.0/). File page: https://commons.wikimedia.org/wiki/File:DK-84_-_K%C3%B8benhavn_-_Energy_-_Copenhagen_-_Denmark_-_Wind_Farm_%284890897324%29.jpg",
    what: [
      "Offshore wind turbines stand in the sea instead of on land. They need foundations in the seabed and cables to the shore. Denmark put up the first offshore wind farm in the world in 1991, and the Danish Energy Agency still lists 17 offshore wind farms with a total of 2,627.7 megawatts. Middelgrunden, a few kilometres from the centre of Copenhagen, is one of them.",
    ],
    why: [
      "Middelgrunden has 20 turbines of 2 megawatts each, 40 megawatts in all, built in 2000 on a shoal and linked by cable to a transformer at the Amager power plant 3.5 kilometres away. Each turbine has a hub 64 metres high, a rotor 76 metres across and a total height of 102 metres, on foundations in water 4 to 8 metres deep. The Middelgrunden Wind Turbine Cooperative, formed by local people, owns ten of the turbines and a utility company owns the other ten. About 10,000 local people subscribed for shares in advance, and the investment was 48 million euros. The farm's own brochure says it supplies electricity for more than 40,000 households in Copenhagen and records 100 gigawatt hours produced in 2002.",
      "Worldwide, the Global Wind Energy Council (GWEC) counts 92.5 gigawatts of offshore wind at the end of 2025, in 19 markets, or 7.1% of all wind capacity. In 2025, 9.3 gigawatts were connected to grids: 6.6 in China and nearly 2 in Europe. China, the United Kingdom, Germany, the Netherlands and Taiwan hold 90.3% of the world total. The average turbine installed in 2025 was 10.3 megawatts, more than five times the size of the machines at Middelgrunden.",
    ],
    read: [
      "Capacity is not output. A 40 megawatt farm running at full power all year would produce 350,400 megawatt hours. The cooperative's own estimate for Middelgrunden is 99,000 megawatt hours a year, with 89,000 guaranteed, which is about 28% of the full-power figure by our arithmetic. The wind rarely blows at the strength that gives full power.",
      "GWEC says its figure of 102 million homes supplied by the world's offshore wind is its own calculation, so it depends on the household consumption it assumes. Treat it as an illustration of scale, not as a count of homes connected.",
    ],
    limits: [
      "Growth has slowed. The 9.3 gigawatts connected in 2025 were the third highest year on record, but GWEC says the industry is not breaking records, because inflation, higher interest rates, supply chain limits and policy uncertainty have held it back. In its 2025 report GWEC cut its short term forecast by 24%, citing the policy shift in the United States, auction failures in the United Kingdom and Denmark, and grid delays in Europe. The International Energy Agency's Renewables 2025 cut its offshore wind forecast to 2030 by more than 25%.",
      "Grid connections lag behind. GWEC says transmission development typically trails generation planning by years, and projects risk delay, curtailment or cancellation without grid investment. Turbines also reach the end of their lives: the first offshore wind farm in the world, Vindeby in Denmark, built in 1991 with 11 turbines and 5 megawatts, was taken down in 2017.",
    ],
    sources: [
      {
        label: "Global Wind Energy Council: Global Offshore Wind Report 2026",
        url: "https://www.gwec.net/reports/globaloffshorewindreport",
      },
      {
        label: "Global Wind Energy Council: Global Offshore Wind Report 2025 (PDF, published 25 June 2025)",
        url: "https://gwec.net/hubfs/2.%20Reports/Global%20Offshore%20Wind%20Report/GOWR25.pdf",
      },
      {
        label: "International Energy Agency: Renewables 2025, Executive summary",
        url: "https://www.iea.org/reports/renewables-2025/executive-summary",
      },
      {
        label: "Danish Energy Agency: Existing offshore wind farms (in Danish)",
        url: "https://ens.dk/energikilder/etablerede-havvindmoelleparker",
      },
      {
        label: "Middelgrunden Wind Turbine Cooperative and Copenhagen Environment and Energy Office: The Middelgrunden Offshore Wind Farm, a popular initiative (brochure, PDF)",
        url: "https://www.middelgrunden.dk/wp-content/uploads/2021/03/mg-pjece_72dpi_rgb-2.pdf",
      },
      {
        label: "Middelgrunden Wind Turbine Cooperative: Middelgrunden Wind Farm",
        url: "https://www.middelgrunden.dk/middelgrunden-wind-farm/",
      },
      {
        label: "Middelgrunden Wind Turbine Cooperative: Middelgrunden Production",
        url: "https://www.middelgrunden.dk/middelgrunden-production/",
      },
    ],
  },
  "hydropower": {
    title: "Hydropower: Three Gorges, China, and Norway",
    hook: "The biggest hydropower plant in the world stands on the Yangtze river, and in Norway hydropower is the backbone of the whole grid. Both show what water can deliver and what it costs.",
    imageAlt: "Water pours through the spillway of the Three Gorges Dam on the Yangtze river, with the long concrete dam wall and red cranes on the right and power lines in front.",
    caption: "The Three Gorges Dam on the Yangtze river, China, with water released through the spillway, in September 2008.",
    credit: "Photo: allen watkin, London, via Wikimedia Commons, licence Creative Commons Attribution Share Alike 2.0 (https://creativecommons.org/licenses/by-sa/2.0/). File page: https://commons.wikimedia.org/wiki/File:Three_Gorges_Dam_%282872397048%29.jpg",
    what: [
      "Conventional hydropower uses the flow of a river, usually held back by a dam, to turn turbines. Reservoir plants store water for months, so they can produce when power is needed, and run-of-river plants pass the flow through with little storage. The International Hydropower Association (IHA) says hydropower is the world's largest source of renewable electricity, supplying 14.3% of global power, and that global hydropower capacity grew by 28 gigawatts in 2025. Pumped storage, which stores electricity instead of harvesting a river, has its own page.",
    ],
    why: [
      "The Three Gorges plant on the Yangtze has 22.5 gigawatts of installed capacity, in 32 generators of 700 megawatts and two of 50 megawatts. Its operator, China Three Gorges Corporation, calls it the biggest hydropower plant in the world by capacity. The first generator started in 2003. The plant was designed to produce 88.2 billion kilowatt hours a year. By 15 November 2020 it had produced 103.1 billion, a world record for one hydropower plant, and in 2021 it produced 103.649 billion kilowatt hours. Its power goes to 10 provinces in central, east and south China, and the project also serves flood control and shipping.",
      "Norway runs on water. Its 1,791 hydropower plants have 33,947 megawatts of capacity and give about 88% of the country's normal yearly electricity production, according to Energy Facts Norway. About 1,100 reservoirs hold more than 87 terawatt hours, about half of the reservoir storage in Europe, and more than 75% of production capacity is flexible, so output can be raised and lowered as needed. In 2024 hydropower produced 140 terawatt hours, up from 137.3 in 2023, according to Statistics Norway.",
    ],
    read: [
      "Capacity and generation differ again. 22.5 gigawatts running all year would give about 197 terawatt hours, but the record year of Three Gorges is 103.649 billion kilowatt hours, about half of that, because river flow and demand vary. The operator says its 2021 output equals 31.758 million tonnes of standard coal and 86.858 million tonnes of carbon dioxide avoided. That is the operator's estimate against burning coal, not a measurement.",
      "Norway's \"normal\" yearly hydropower production of 137.6 terawatt hours is an average that the energy directorate calculates from observed inflow in 1991 to 2020. Real years differ from it: 137.3 terawatt hours in 2023 and 140 in 2024.",
    ],
    limits: [
      "Dams change rivers and lives. Chinese officials said in 2009 that 1.27 million people had been relocated for Three Gorges and called the task almost complete, after saying in 2007 that a total of 1.35 million would have to move, 220,000 more than first planned. The International Energy Agency (IEA) says China's share of new hydropower fell from almost 60% in 2001 to 2010 as concerns about environmental impacts grew and good sites became scarce, and that China is still expected to account for 40% of global additions to 2030.",
      "Reservoirs can release greenhouse gases as flooded plants decompose, mostly in the first 10 to 20 years. IHA, citing the Intergovernmental Panel on Climate Change, gives a median of 24 grams of carbon dioxide equivalent per kilowatt hour over the life cycle, against 490 for gas, but says emissions vary by reservoir. Output follows rain: Norway's total electricity production was 146.1 terawatt hours in the low-rain year 2022 and a record 157.2 in 2024. The IEA also notes that the average hydropower plant in North America is nearly 50 years old and in Europe 45.",
    ],
    sources: [
      {
        label: "International Hydropower Association: 2026 World Hydropower Outlook",
        url: "https://www.hydropower.org/publications/2026-world-hydropower-outlook",
      },
      {
        label: "International Hydropower Association: 2025 World Hydropower Outlook",
        url: "https://www.hydropower.org/publications/2025-world-hydropower-outlook",
      },
      {
        label: "International Hydropower Association: Hydropower's carbon footprint",
        url: "https://www.hydropower.org/factsheets/greenhouse-gas-emissions",
      },
      {
        label: "International Energy Agency: Hydropower Special Market Report, Executive summary",
        url: "https://www.iea.org/reports/hydropower-special-market-report/executive-summary",
      },
      {
        label: "China Three Gorges Corporation: Three Gorges Power Station crosses 100b kWh power generation mark in 2021",
        url: "https://www.ctg.com.cn/ctgenglish/news_media/news37/2024080621162588658/index.html",
      },
      {
        label: "State-owned Assets Supervision and Administration Commission of the State Council: Three Gorges Dam sets world record on annual power output (20 November 2020)",
        url: "http://en.sasac.gov.cn/2020/11/20/c_11888.htm",
      },
      {
        label: "Energy Facts Norway: Electricity production",
        url: "https://energifaktanorge.no/en/norsk-energiforsyning/kraftproduksjon/",
      },
      {
        label: "Statistics Norway: Record high electricity production in 2024 (in Norwegian)",
        url: "https://www.ssb.no/energi-og-industri/energi/statistikk/elektrisitet/artikler/rekordhoy-stromproduksjon-i-2024-20250530",
      },
      {
        label: "china.org.cn, Xinhua news agency: Three Gorges Project relocated 1.35 million residents (27 February 2007)",
        url: "http://www.china.org.cn/china/national/2007-02/27/content_1200961.htm",
      },
      {
        label: "china.org.cn, Xinhua news agency: Relocation for Three Gorges project almost complete (13 September 2009)",
        url: "http://www.china.org.cn/china/news/2009-09/13/content_18515435.htm",
      },
    ],
  },
  "pumped-hydro": {
    title: "Pumped-storage hydropower: Bath County, Virginia",
    hook: "Two reservoirs on a Virginia mountain make a 3,003 megawatt store that fills when power is cheap and empties when the grid needs it. Worldwide, pumped storage passed 200 gigawatts in 2025.",
    imageAlt: "The power station buildings of the Bath County Pumped Storage Station sit between wooded Virginia hills, with a steel pylon and power lines in front.",
    caption: "The Bath County Pumped Storage Station in the Allegheny Mountains, Virginia, with its power lines, in June 2023.",
    credit: "Photo: Z22, via Wikimedia Commons, licence Creative Commons Attribution Share Alike 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). File page: https://commons.wikimedia.org/wiki/File:Bath_County_Pumped_Storage_Station.jpg",
    what: [
      "Pumped-storage hydropower is two water reservoirs at different heights. When electricity is cheap or plentiful, pumps lift water to the upper reservoir. When power is needed, the water runs back down through turbines. The United States Department of Energy compares it to a giant battery. In an open-loop plant the reservoir is linked to a natural body of water, and in a closed-loop plant it is not. The idea is old: the first plants were built in Italy and Switzerland in the 1890s and the first in the United States in 1930. A conventional dam, which harvests the flow of a river, has its own page.",
    ],
    why: [
      "The Bath County Pumped Storage Station in the Allegheny Mountains of Virginia has six units with a net generating capacity of 3,003 megawatts. Its operator, Dominion Energy, calls it the largest pumped-hydro storage facility in North America and says it serves six states. The upper reservoir lies behind a dam 460 feet (about 140 metres) high, and its water level can fluctuate by 105 feet (about 32 metres). The lower dam is 135 feet (about 41 metres) high. When demand is high, water runs down at up to 13.5 million US gallons a minute. The licence was issued in January 1977 and commercial operation began in December 1985. Dominion Energy owns 60%, Bath County Energy about 24% and Allegheny Power System about 16%.",
      "Pumped storage is the biggest store of electricity on grids today. In the United States it accounts for 88% of utility-scale energy storage, with 43 plants, according to the Department of Energy citing its 2024 Hydropower Market Report. Worldwide, the International Hydropower Association (IHA) reports that pumped storage capacity passed 200 gigawatts in 2025, after a record 11.7 gigawatts were added that year. It counts 621 gigawatts of pumped-storage projects at all stages of development, says 243 gigawatts are already under construction, and puts China's pumped storage under construction at 218 gigawatts. The International Energy Agency (IEA) expects faster growth of pumped storage between 2025 and 2030 to lift hydropower additions well above the previous five years.",
    ],
    read: [
      "A store has two numbers. Power in megawatts says how much it can deliver at once, and energy in megawatt hours says how long it can keep that up. Bath County's 3,003 megawatts is a power figure. For the whole United States, the Department of Energy gave the energy that pumped storage can hold as up to 553 gigawatt hours in 2021.",
      "Storage is not generation. Pumping uses more electricity than the plant gives back. The Department of Energy puts the efficiency at 70 to 80%, and the Energy Information Administration says most pumped-storage plants need 15% to 30% more electricity to pump the water uphill than they generate on the way down. The plant moves energy in time and makes none of its own.",
    ],
    limits: [
      "Good sites are few and projects take years. The IEA says new hydropower projects often face long lead times, lengthy permitting, high costs and local opposition, and that the business case for pumped storage remains very challenging because plants are capital-intensive and are not always paid for the flexibility they give. Bath County took eight years from its licence in 1977 to commercial operation in 1985.",
      "A pumped-storage plant also reshapes water. Dominion Energy reports that the water level in its upper reservoir can move by 105 feet and in its lower reservoir by 60 feet during operation, and says the station's reservoirs add to the flow of two local streams during drought. The IEA lists environmental assessments among the risks that slow new hydropower projects.",
    ],
    sources: [
      {
        label: "United States Department of Energy: Pumped Storage Hydropower",
        url: "https://www.energy.gov/eere/water/pumped-storage-hydropower",
      },
      {
        label: "United States Department of Energy: 10 Reasons to Love Water Batteries (24 August 2021)",
        url: "https://www.energy.gov/cmei/water/articles/10-reasons-love-water-batteries-0",
      },
      {
        label: "Dominion Energy: Bath County Pumped Storage Station",
        url: "https://www.dominionenergy.com/projects-and-facilities/hydroelectric-power-facilities-and-projects/bath-county-pumped-storage-station",
      },
      {
        label: "United States Energy Information Administration: Most pumped storage electricity generators in the U.S. were built in the 1970s (31 October 2019)",
        url: "https://www.eia.gov/todayinenergy/detail.php?id=41833",
      },
      {
        label: "International Hydropower Association: 2026 World Hydropower Outlook",
        url: "https://www.hydropower.org/publications/2026-world-hydropower-outlook",
      },
      {
        label: "International Energy Agency: Hydropower Special Market Report, Executive summary",
        url: "https://www.iea.org/reports/hydropower-special-market-report/executive-summary",
      },
      {
        label: "International Energy Agency: Renewables 2025, Executive summary",
        url: "https://www.iea.org/reports/renewables-2025/executive-summary",
      },
    ],
  },
};
