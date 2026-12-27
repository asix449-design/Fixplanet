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
const findZone = {
  label: 'Find a zone',
  url: 'https://urbanaccessregulations.eu/low-emission-zones-main',
};

export const grid: Record<CitiesGridSlug, SolutionCopy> = {
  'bus-rapid-transit': {
    problemTitle: 'Buses stuck in the same traffic as cars',
    fixTitle: 'Bus rapid transit',
    problem: 'Buses stuck in the same traffic as cars',
    fix: 'Bus rapid transit (BRT) gives buses their own lanes, level boarding and frequent service, so an ordinary route runs almost like a metro line at a fraction of the cost of rail. An international scoring guide rates each corridor as basic, bronze, silver or gold.',
    imageAlt:
      'Posta station on the bus rapid transit line in Dar es Salaam, with platforms beside lanes reserved for the buses',
    sourceLabel: 'ITDP, The BRT Standard',
  },
  'walking-and-cycling-networks': {
    problemTitle: 'Cities that treat walking and cycling as leftover space',
    fixTitle: 'Walking and cycling networks',
    problem: 'Cities that treat walking and cycling as leftover space',
    fix: 'Continuous, safe routes for people on foot and by bike, joined up at every junction, so short trips stop needing a car. Advice from the International Transport Forum puts the quality and safety of walking and cycling first, ahead of raw trip counts.',
    imageAlt:
      'Cyclists crossing the junction at Holmens Kanal in Copenhagen on a blue-painted cycle crossing',
    sourceLabel: 'OECD / ITF, Improving the Quality of Walking and Cycling in Cities',
  },
  'congestion-charging': {
    problemTitle: 'Free entry into jammed streets slows every trip',
    fixTitle: 'Congestion charging',
    problem: 'Free entry into jammed streets slows every trip',
    fix: 'Drivers pay to use the busiest streets at the busiest times, which shortens queues and raises money for public transport. London, Stockholm and Singapore have run such charges for years. A World Bank review treats them as a way to manage how people travel as well as a source of revenue.',
    imageAlt:
      'Bar chart of percent changes in six Stockholm pollutants during the congestion-charge trial, three areas, from World Bank Table 4.7',
    sourceLabel: 'World Bank, Urban and Interurban Road Pricing',
  },
  'low-emission-zones': {
    problemTitle: 'High-polluting vehicles free to enter the densest streets',
    fixTitle: 'Low-emission zones',
    problem: 'High-polluting vehicles free to enter the densest streets',
    fix: 'Mapped city areas where the most polluting vehicles are banned or must pay to enter, so nitrogen dioxide and fine particles fall where people live and walk. European cities already run more than 320 such zones, and cities elsewhere are adopting the same rules to encourage cleaner vehicles and more public transport, walking and cycling.',
    imageAlt:
      'Map of monitoring stations in Europe coloured by annual mean nitrogen dioxide in 2022 and in 2023',
    sourceLabel: 'ICCT, Low-emission zones',
  },
  'electric-buses': {
    problemTitle: 'Diesel fleets looping the densest routes all day',
    fixTitle: 'Electric buses',
    problem: 'Diesel fleets looping the densest routes all day',
    fix: 'Battery buses on city routes remove tailpipe exhaust at stops and along busy streets, and cities already buy them at scale. The International Energy Agency (IEA) counted almost 70,000 electric bus sales worldwide in 2025, up 12% on the year before, and the UN Environment Programme (UNEP) helps countries and cities plan cleaner bus fleets.',
    imageAlt:
      'Stacked columns of electric bus sales by region, in thousands of buses, for each year from 2020 to 2025',
    sourceLabel: 'IEA, Global EV Outlook 2026',
  },
  'district-heating': {
    problemTitle: 'Buildings heated one boiler at a time',
    fixTitle: 'District heating',
    problem:
      'Individual boilers burn fuel in each building, while power plants, waste plants and industry still release heat that could warm nearby streets.',
    fix: 'Insulated pipes carry hot water from a central plant to many buildings. The International Energy Agency says district heating serves more than 600 million people and that global networks extend over more than one million kilometres.',
    imageAlt:
      'The Amager Bakke waste to energy plant in Copenhagen, with a ski slope on the roof and steam from the stack',
    sourceLabel: 'IEA, Renewables in District Energy',
  },
  'district-cooling': {
    problemTitle: 'Every tower running its own chillers',
    fixTitle: 'District cooling',
    problem:
      'In hot, dense districts each building often keeps its own chiller plant, which takes roof space and adds to peak electricity demand.',
    fix: 'A central plant makes chilled water and pipes it to many buildings. SP Group describes Marina Bay in Singapore as the world’s largest underground district cooling network, serving 28 buildings with no supply disruptions since 2006.',
    imageAlt:
      'The KLCC District Cooling plant in Kuala Lumpur at night, with the Petronas Towers behind a white plant hall',
    sourceLabel: 'SP Group, District Cooling and Heating',
  },
  'sponge-cities': {
    problemTitle: 'Sealed streets that turn rain into a flood',
    fixTitle: 'Sponge cities',
    problem:
      'When roofs, roads and car parks are sealed, rain races into pipes, floods streets and carries dirt into rivers.',
    fix: 'A sponge city soaks rain up where it falls, with permeable pavements, bioswales, rain gardens, wetlands and parks, then releases it slowly. The World Bank describes China’s sponge city programme as a mix of these measures with ordinary drains, aiming for 80 percent of urban areas to work this way by 2030.',
    imageAlt:
      'A planted street bioswale and kerb extension with cutouts catching runoff beside parked cars',
    sourceLabel: 'World Bank, The Gray, Green, Blue Continuum',
  },
  'street-cooling': {
    problemTitle: 'Hot streets with little shade and dark surfaces',
    fixTitle: 'Street cooling',
    problem:
      'Dark roofs, asphalt and missing trees store the heat of the day and keep city air warmer than the countryside, especially at night.',
    fix: 'Street cooling joins tree canopy, shade structures, reflective roofs and pavements, and cool corridors of parks and water. The World Health Organization says inland cities may be 3 to 5 °C hotter than surrounding rural areas because of large concrete expanses and a lack of green cover.',
    imageAlt:
      'A residential street fully shaded by a dense interlocking canopy of mature trees',
    sourceLabel: 'World Health Organization, Urban health',
  },
};

export const detail: Record<CitiesEncyclopediaSlug, CitiesDetailCopy> = {
  'bus-rapid-transit': {
    title: 'Bus rapid transit',
    hook: grid['bus-rapid-transit'].fix,
    imageAlt: grid['bus-rapid-transit'].imageAlt,
    caption:
      'Posta station on the bus rapid transit line in Dar es Salaam, Tanzania. Only the rapid-transit buses and emergency vehicles may use its bus lanes.',
    credit: 'Photo: Grahamcole, Wikimedia Commons',
    what: [
      'Bus rapid transit (BRT) is a high-capacity bus system built to run fast and on time. The BRT Standard published by the Institute for Transportation and Development Policy (ITDP) names five essentials: a lane reserved for buses, a busway placed in the middle of the road where possible, fares paid before boarding, priority for buses at junctions, and platforms level with the bus floor. A corridor needs at least 3 kilometres of dedicated lanes to count as BRT at all.',
    ],
    why: [
      'BRT gives a city mass rapid transit sooner and for less money than rail. Curitiba in Brazil opened its system in 1974, and Bogotá\'s TransMilenio followed in 2000. According to the 2024 edition of the standard, more than 153 corridors opened in 91 cities in 24 countries in the ten years after the scoring guide first appeared in 2012.',
    ],
    read: [
      'The standard scores a corridor out of 100 points. Gold means 85 points or more, silver 70 to 84.9 and bronze 55 to 69.9. "Basic BRT" meets only the minimum requirements. The final score is given six months after opening, once points are taken off for problems in daily operation such as overcrowding, long waits at traffic lights and buses bunching together.',
    ],
    limits: [
      'Lanes that are only painted, without proper stations, enforcement and frequent service, deliver little. A bus called BRT that lacks the basics is still a bus stuck in traffic.',
    ],
    sources: [
      {
        label: 'Institute for Transportation and Development Policy (ITDP): The BRT Standard',
        url: 'https://itdp.org/publication/the-brt-standard/',
      },
      {
        label: 'ITDP: The BRT Standard, 2024 Edition (PDF)',
        url: brtPdf,
      },
    ],
  },
  'walking-and-cycling-networks': {
    title: 'Walking and cycling networks',
    hook: grid['walking-and-cycling-networks'].fix,
    imageAlt: grid['walking-and-cycling-networks'].imageAlt,
    caption:
      'Cyclists cross the junction at Holmens Kanal in Copenhagen on a blue-painted cycle crossing that carries the bike route through the intersection.',
    credit: 'Photo: Tony Webster, Wikimedia Commons',
    what: [
      'A walking and cycling network is a connected set of footways, crossings and cycle routes that lets people reach everyday places safely under their own power. A roundtable report published in December 2023 by the International Transport Forum (ITF), the intergovernmental transport body linked to the OECD (Organisation for Economic Co-operation and Development), urges cities to raise the quality of these trips with lower traffic speeds, safe crossings and good links to buses, trams and trains.',
    ],
    why: [
      'Walking and cycling serve four goals the report names: moving people efficiently, a cleaner environment, more enjoyment of daily life and a fairer share of benefits. In many cities walking is the main way people travel under their own power, especially in the Global South and in countries with few cars. The report also warns that decades of car-centred planning have pushed people on foot and on bikes to the edges of the street.',
    ],
    read: [
      'The report judges progress by quality rather than quantity. It asks whether people who already walk and cycle can do so with dignity, safety and comfort, and whether they feel protected from dangerous traffic and harassment. Walking and cycling also have different needs, so a good network plans for each of them separately.',
    ],
    limits: [
      'Infrastructure alone falls short if streets feel unsafe or are cut off from frequent public transport. Networks need continuity, lower traffic speeds and real crossings.',
    ],
    sources: [
      {
        label:
          'OECD / International Transport Forum: Improving the Quality of Walking and Cycling in Cities (ITF Roundtable Reports, No. 193)',
        url: 'https://www.oecd.org/en/publications/improving-the-quality-of-walking-and-cycling-in-cities_cdeb3fe8-en.html',
      },
      {
        label:
          'OECD / International Transport Forum: Improving the Quality of Walking and Cycling in Cities, Summary and Conclusions (PDF)',
        url: walkPdf,
      },
    ],
  },
  'congestion-charging': {
    title: 'Congestion charging',
    hook: grid['congestion-charging'].fix,
    imageAlt: grid['congestion-charging'].imageAlt,
    caption:
      'Percent change in emissions in Stockholm during the pricing trial, from Table 4.7. Numbers below zero are a fall. In each group the bars run from dark to light: the city centre, the municipality of Stockholm, and the 35 square kilometre area. Group 1 is nitrogen oxides (−8.5, −2.7, −1.3), 2 carbon monoxide (−14, −5.1, −2.9), 3 particles under 10 micrometres (−13, −3.4, −1.5), 4 volatile organic compounds (−14, −5.2, −2.9), 5 benzene (−14, −5.3, −3.0), and 6 carbon dioxide (−13, −5.4, −2.7). The table in the report credits Hugosson and Sjöberg (2006).',
    credit:
      'Chart redrawn from Table 4.7 of World Bank, Urban and Interurban Road Pricing: Navigating the Changing Landscape of Mobility Management and Infrastructure Financing (August 2023). This is an adaptation of an original work by the World Bank. Views and opinions expressed in the adaptation are the sole responsibility of the author of the adaptation and are not endorsed by the World Bank.',
    legend: ['City centre', 'Municipality of Stockholm', '35 km² area'],
    categories: [
      'Nitrogen oxides',
      'Carbon monoxide',
      'Particles under 10 micrometres',
      'Volatile organic compounds',
      'Benzene',
      'Carbon dioxide',
    ],
    what: [
      'A congestion charge is a fee for driving into a crowded zone, or across a ring around it, at set times. Cameras read number plates, so drivers do not have to stop to pay. London began charging on 17 February 2003, at £5 a day on weekdays. Stockholm tested a charge that varies by time of day from January to July 2006 and made it permanent in August 2007.',
    ],
    why: [
      'A World Bank review of road pricing reports that in London the number of cars on the streets fell by about a third in the first year, and delays caused by congestion fell by 30%. During the Stockholm trial, traffic into and out of the city centre fell by 20% and public transport use rose by 7%; in the referendum that followed, 53% of voters backed the charge. Singapore\'s area licence scheme of 1975 cut traffic in the charged zone by 45%.',
    ],
    read: [
      'Results depend on what the money pays for and on the choices drivers have. In London\'s 2007-08 financial year, £112 million of the £137 million net revenue from the charge went to better bus services. Early gains can fade: average speeds in central London rose from 14.6 to 17.6 km/h after the charge began, then fell back to about 15 km/h by 2006. The review estimates that without the charge they would have been around 11 km/h.',
    ],
    limits: [
      'It needs clear exemptions, working enforcement and visible reinvestment in public transport. A charge with no alternatives only pushes the problem to the edge of the zone.',
    ],
    sources: [
      {
        label:
          'World Bank: Urban and Interurban Road Pricing: Navigating the Changing Landscape of Mobility Management and Infrastructure Financing (August 2023, PDF)',
        url: roadPdf,
      },
      {
        label: 'World Bank Documents and Reports: Urban and Interurban Road Pricing (catalogue page)',
        url: 'https://documents.worldbank.org/en/publication/documents-reports/documentdetail/099031724120560318',
      },
    ],
  },
  'low-emission-zones': {
    title: 'Low-emission zones',
    hook: grid['low-emission-zones'].fix,
    imageAlt: grid['low-emission-zones'].imageAlt,
    caption:
      'Annual mean nitrogen dioxide at reporting monitoring stations, from the data behind Map 4 of Europe’s air quality status 2024. The panel marked 2022 has 3,597 stations: 833 at or below 10 micrograms per cubic metre, 2,659 above 10 and up to 40, and 105 above 40. The panel marked 2023 has 3,477 stations: 952, 2,440 and 85 in those same classes. The frame runs from 25 degrees west to 45 degrees east and from 34 to 72 degrees north, so stations outside that frame are not drawn. Coastlines are Natural Earth.',
    credit:
      'Map redrawn from European Environment Agency air-quality e-reporting annual statistics, the measurements behind Map 4 in Europe’s air quality status 2024. Coastlines: Natural Earth, public domain.',
    legend: [
      'At or below 10 micrograms per cubic metre',
      'Above 10 and up to 40',
      'Above 40',
    ],
    what: [
      'A low-emission zone is an area where the most polluting vehicles are regulated. Usually vehicles with higher emissions may not enter, and in some zones they pay more to enter. In Europe, entry depends on the Euro emission standard a vehicle meets. Most zones cover buses, coaches and heavy lorries, some also cover vans, cars and motorcycles, and most operate 24 hours a day, every day of the year.',
    ],
    why: [
      'According to the European Environment Agency (EEA), road transport is the leading source of nitrogen dioxide and releases it close to the ground in densely populated areas, while 96% of the EU\'s urban population is exposed to fine-particle (PM2.5) levels above the World Health Organization guideline. The International Council on Clean Transportation (ICCT) counts more than 320 low-emission zones in European cities and points to studies finding that such zones have cut nitrogen dioxide emissions from road traffic by up to 46%.',
    ],
    read: [
      'A zone works only as well as its rules and checks. Cities need data on which vehicles actually drive on their streets, and cameras that read number plates to enforce the entry rules. The ICCT also stresses that good public transport, walking and cycling help people leave polluting vehicles behind. More and more cities are tightening zones into zero-emission zones, which only battery-electric or hydrogen fuel-cell vehicles may enter.',
    ],
    limits: [
      'It needs vehicle data, fair exemptions and enforcement cameras or checks. A zone that exists only on paper, without controls, does little for the air beside the road.',
    ],
    sources: [
      {
        label:
          'International Council on Clean Transportation (ICCT): Low-emission zones: a catalyst for improving transit infrastructure in cities (blog, 10 July 2024)',
        url: 'https://theicct.org/lez-a-catalyst-for-improving-transit-infrastructure-in-cities-jul24/',
      },
      {
        label: 'European Environment Agency (EEA): Europe’s air quality status 2024',
        url: 'https://www.eea.europa.eu/en/analysis/publications/europes-air-quality-status-2024',
      },
    ],
    findZone,
  },
  'electric-buses': {
    title: 'Electric buses',
    hook: grid['electric-buses'].fix,
    imageAlt: grid['electric-buses'].imageAlt,
    caption:
      'Electric bus sales by region, 2020-2025. China still sells the most, but its share of the column shrinks as other regions grow. Segments from the bottom are China, Europe, the United States, India, Latin America and the rest of the world. In 2025 they are 40.1, 12.5, 1.8, 4.3, 3.1 and 6.1 thousand buses (67.9 thousand in all). China’s share of the column is 86.3 percent in 2020 and 59.1 percent in 2025. The upright scale is thousands of buses.',
    credit:
      'Chart redrawn from IEA (2026), Electric bus sales by region, 2020-2025. The colour key on this page is an adaptation of that chart.',
    legend: ['China', 'Europe', 'United States', 'India', 'Latin America', 'Rest of world'],
    what: [
      'Electric buses run on batteries charged from the grid, largely at bus depots. According to the IEA\'s Global EV Outlook 2026, battery-electric models made up 98% of the electric buses sold worldwide in 2025. The average range of battery bus models has reached 360 km, enough for city buses, which typically travel 150-300 km a day.',
    ],
    why: [
      'City buses run the same crowded routes all day, so replacing diesel engines removes exhaust exactly where many people wait and walk. Sales reached almost 70,000 in 2025, up 12% on 2024. China accounted for about 60% of them, down from nearly 100% in 2018, and almost all new city buses sold there are electric. Europe sold more than 12,000, and in the European Union battery-electric models took over 55% of new city-bus sales. Santiago in Chile now has the largest electric bus fleet of any city outside China.',
    ],
    read: [
      'Sales count the new buses bought in a year, including city and intercity buses with 10 or more seats, so they differ from the number of electric buses already on the road. Intercity coaches are harder to electrify: in China, zero-emission models made up only about 10% of coach sales in 2025. UNEP supports 16 countries and cities in Africa, Asia, Latin America and the Caribbean as they prepare for low-emission public transport, including electric buses.',
    ],
    limits: [
      'It needs depot charging, reliable daily schedules and a financed fleet plan. A few pilot buses without a depot strategy stall when a city tries to scale up.',
    ],
    sources: [
      {
        label: 'International Energy Agency (IEA): Global EV Outlook 2026, Trends in other EV modes',
        url: 'https://www.iea.org/reports/global-ev-outlook-2026/trends-in-other-ev-modes',
      },
      {
        label: 'UN Environment Programme (UNEP): Electric buses',
        url: 'https://www.unep.org/topics/transport/electric-mobility/electric-buses',
      },
      {
        label: 'International Energy Agency (IEA): Global EV Outlook 2026',
        url: 'https://www.iea.org/reports/global-ev-outlook-2026',
      },
    ],
  },
  'cool-and-green-roofs': {
    title: 'Cool and green roofs',
    hook: 'A roof can be made to reflect sunlight with a light coating, or covered with soil and plants. In New York a white roof stayed about 24 °C cooler than a black one at the hottest time of day through the summer of 2011, and Toronto counts more than 1,200 green roofs built under its bylaw between 2010 and 2025.',
    imageAlt: 'Planted roof on the podium of Toronto City Hall, with tall grasses, purple coneflowers and a white path beside a high concrete tower',
    caption: 'The planted podium roof of Toronto City Hall in July 2010. It was finished in 2009 as part of a renovation and was then the largest green roof in the city open to the public.',
    credit: 'Photo: GreenRoofGardener, Wikimedia Commons, resized by Fix Planet',
    licenseLabel: 'Creative Commons Attribution-ShareAlike 3.0 Unported',
    what: [
      'Most city roofs are dark. Tar, bitumen and dark shingles soak up sunlight, so on a summer afternoon the roof itself becomes one of the hottest surfaces in the city. There are two ways to change that. A cool roof reflects more of the sun back to the sky, through a white or light coating, a reflective membrane, light tiles or special shingles. A green roof puts a waterproof layer, a drainage layer, growing soil and plants on top of the building, so the roof shades itself and cools as the plants give off water.',
      'Cool roofs are cheap and quick: a coating can be rolled onto a flat roof in a day. Green roofs cost more and weigh more, but they also hold rain, give insects and birds a place to live and protect the waterproof layer underneath from sun and frost. Light green roofs have a few centimetres of soil and hardy low plants. Deeper ones can carry grass, shrubs and even small trees, and need a stronger structure and regular care.',
    ],
    why: [
      'New York shows what a coating can do. On 22 July 2011, a day of record electricity use during a heat wave, some dark roofs in the city reached about 77 °C. On a test roof, a low-cost white coating promoted by the city was about 23 °C cooler than a traditional black roof, and across that summer it lowered the peak roof temperature by about 24 °C on average, according to a study by Columbia University and scientists from the NASA Goddard Institute for Space Studies. The city programme NYC °CoolRoofs, started in September 2009, had coated more than 10 million square feet of roofs, about 930,000 square metres, by April 2019. It is free for nonprofits, affordable housing and community buildings, and local jobseekers are trained to do the work.',
      'Ahmedabad in western India prepared its first heat action plan in 2013, after a heat wave in 2010 caused 1,344 extra deaths. In 2017 and 2018 the city painted white lime wash on 3,000 low-income homes, 500 in each of its six zones, almost 2% of its low-income households. The lime paint cost about half a rupee per square foot, about 5.4 rupees per square metre. The plan says that cool roofs can keep homes 2 to 5 °C cooler, depending on the setting. A small study by the Indian Institute of Public Health Gandhinagar measured 16 homes in October 2017 and found a smaller gain: under a tin roof with reflective white paint, the indoor air was on average 1 °C cooler than under bare tin.',
      'Green roofs cool the roof surface even more. Chicago began planting the roof of its City Hall in April 2000, with 20,000 plants of 156 kinds on about 1,860 square metres. On a hot August afternoon the planted roof measured 33 to 48 °C, while the dark tar roof of the county building next door reached 76 °C, and the air just above the green roof was about 4 °C cooler, according to the United States Environmental Protection Agency.',
      'Some cities now require planted roofs. Toronto\'s green roof bylaw asked new homes, offices and public buildings to plant 20 to 60% of the available roof space, a larger share for larger buildings, and the city says it led to more than 1,200 green roofs between 2010 and 2025. In 2025 the province of Ontario ended that requirement. By Order in Council 1374/2025, approved on 23 October 2025, it named 3 November 2025 as the day on which section 108 of the City of Toronto Act, 2006, the section that had allowed the city to require green roofs, was repealed. The city says the bylaw is therefore no longer in effect. Since 2010 Copenhagen has written green roofs into most new local plans for roofs with a slope of 30 degrees or less. Under the city\'s guidelines such a roof should do at least two of several jobs, for example soak up 50 to 80% of the rain that falls on it, and the plans approved so far add up to about 200,000 square metres of green roofs.',
      'The stakes are about health as well as comfort. A modelling study in the United Kingdom, cited by the American agency, found that cool roofs across a whole city could offset 18% of the deaths from heat linked to the heat island effect.',
    ],
    read: [
      'Roof figures measure three different things, and they are easy to mix up. Roof surface temperature changes the most: 23 to 24 °C in New York, 28 to 43 °C in Chicago. Indoor temperature changes much less: 1.2 to 3.3 °C in homes without air conditioning in the agency\'s review, and 1 °C in the Ahmedabad homes that were measured. The air in the street below changes least of all. The agency cites a model for New York in which turning every available roof green would lower the air temperature across the city by only about 0.2 °C on average.',
      'So a cool or green roof mainly protects the people under it and cuts the power needed for air conditioning: the agency reports that a reflective roof can cut peak cooling demand by 11 to 27% in air-conditioned homes. To change the air of a whole city, roofs have to change on a very large scale, together with trees and lighter streets.',
    ],
    limits: [
      'A white roof works only while it stays white. Dirt and weather dull it, and the New York study found that professionally installed membranes kept their reflectivity better over several years than the cheaper paint. The agency also notes a small heating penalty in cold climates, because a reflective roof takes in less of the winter sun. It says that summer savings usually outweigh it.',
      'Green roofs need a building that can carry wet soil, a waterproof layer that is checked, and some watering and weeding, especially in the first years. They hold a light shower almost completely but much less of a long storm, so they work best together with other ways of managing rain. Copenhagen allows exceptions where a green roof is technically impossible or would add too much to the cost of a building, and in 2010 it estimated that a green roof costs from 600 Danish kroner more per square metre than a standard roof. Neither kind of roof replaces shade at street level, where most people feel the heat.',
    ],
    sources: [
      {
        label: 'NASA Goddard Institute for Space Studies: Bright is the new black, New York roofs go cool (7 March 2012)',
        url: 'https://www.giss.nasa.gov/research/news/20120307/',
      },
      {
        label: 'City of New York, Department of Small Business Services: City announces installation of over 10 million square feet of energy-saving rooftops (22 April 2019)',
        url: 'https://www.nyc.gov/site/sbs/about/pr20190422_NYCCoolRoofs.page',
      },
      {
        label: 'Ahmedabad Municipal Corporation: Ahmedabad Heat Action Plan, 2019 update, easy read version (PDF)',
        url: 'https://www.nrdc.org/sites/default/files/ahmedabad-heat-action-plan-2019.pdf',
      },
      {
        label: 'Natural Resources Defense Council: Keeping it cool, models for city cool roof programs (10 May 2018)',
        url: 'https://www.nrdc.org/bio/anjali-jaiswal/keeping-it-cool-models-city-cool-roof-programs',
      },
      {
        label: 'Vellingiri and others, Indian Institute of Public Health Gandhinagar: Assessing cool roofs and their impact on the indoor temperature of households in the urban slums of Ahmedabad (PubMed Central)',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7227734/',
      },
      {
        label: 'United States Environmental Protection Agency: Reducing Urban Heat Islands, Compendium of Strategies, Green Roofs (PDF)',
        url: 'https://www.epa.gov/sites/default/files/2014-06/documents/greenroofscompendium.pdf',
      },
      {
        label: 'United States Environmental Protection Agency: Urban Heat Island Pilot Project, City Profile Chicago (archived, PDF)',
        url: 'https://www.epa.gov/sites/default/files/2014-08/documents/chicago.pdf',
      },
      {
        label: 'United States Environmental Protection Agency: Using Cool Roofs to Reduce Heat Islands',
        url: 'https://www.epa.gov/heatislands/using-cool-roofs-reduce-heat-islands',
      },
      {
        label: 'City of Toronto: Green Roof Bylaw',
        url: 'https://www.toronto.ca/city-government/planning-development/official-plan-guidelines/green-roofs/green-roof-bylaw/',
      },
      {
        label: 'Government of Ontario: Order in Council 1374/2025',
        url: 'https://www.ontario.ca/orders-in-council/oc-13742025',
      },
      {
        label: 'Government of Ontario: Schedule to Order in Council 1374/2025',
        url: 'https://www.ontario.ca/page/schedule-order-council-13742025',
      },
      {
        label: 'City of Toronto: Green Roof on a New or Existing Building',
        url: 'https://www.toronto.ca/services-payments/building-construction/building-permit/before-you-apply-for-a-building-permit/building-permit-application-guides/guides-for-structures/green-roof-on-a-new-or-existing-building/',
      },
      {
        label: 'City of Toronto: How Ontario\'s Planning Rules Have Changed (PDF)',
        url: 'https://www.toronto.ca/wp-content/uploads/2026/07/96d1-how-ontarios-planning-rules-have-changed.pdf',
      },
      {
        label: 'City of Copenhagen: Guidelines for green roofs, case 2010-5899 (in Danish, PDF)',
        url: 'https://www.kk.dk/sites/default/files/agenda/24e52d13ccd7ce89a01ce15cf07ff6d2840fdc4e/13-bilag-1.PDF',
      },
      {
        label: 'State of Green: Green roofing Copenhagen',
        url: 'https://stateofgreen.com/en/news/green-roofing-copenhagen/',
      },
    ],
  },
  'cool-and-permeable-pavements': {
    title: 'Cool and permeable pavements',
    hook: 'Streets and car parks can be laid so that they stay cooler in the sun or let rain soak through. In Phoenix a reflective coating kept residential streets 6.7 °C cooler on average at noon, and a porous car park in New Hampshire cut peak storm flows by 90%.',
    imageAlt: 'A Chicago alley rebuilt with permeable concrete pavers, between garages and rubbish bins',
    caption: 'An alley in Chicago rebuilt with permeable pavers, in a photograph by the United States Environmental Protection Agency from December 2008. Rain runs into the joints and the stone bed below instead of into the sewer.',
    credit: 'Photo: United States Environmental Protection Agency, Wikimedia Commons',
    licenseLabel: 'public domain (work of the United States federal government)',
    what: [
      'Two different fixes share this page, because both change the ground under our feet. A cool pavement stays cooler than ordinary dark asphalt, usually because it is lighter and reflects more sunlight, sometimes because it holds water that evaporates. A permeable pavement lets rain pass through it. Porous asphalt, porous concrete and concrete pavers with gravel joints sit on a deep bed of crushed stone, which stores the water until it soaks into the soil or drains away slowly.',
      'Paved surfaces cover a large part of every city. In Phoenix, roads, pavements and car parks make up about 40% of the urban land. Dark paving stores the heat of the day and gives it back in the evening and at night, and sealed ground sends every shower into the drains, which can overflow and carry dirt, oil and metals into rivers.',
    ],
    why: [
      'In 2020 Phoenix, in the Arizona desert, applied a light reflective coating to 36 miles of residential streets, about 58 kilometres, and to one public car park. Researchers from Arizona State University measured three of the treated neighbourhoods on very hot days in August and September 2020. The coated streets were on average 6.7 °C cooler than ordinary asphalt at noon and 5.8 °C cooler in the afternoon, and up to 8.9 °C cooler in places. The air two metres above the street changed much less: just after sunset it was on average 0.3 °C cooler.',
      'The same study found a trade-off. In the middle of the day a person walking over a coated street took in more heat, because the lighter surface reflected sunlight back up at them. The mean radiant temperature, a measure of the heat a body receives from the sun and from the surfaces around it, was about 3.1 °C higher at noon and in the afternoon. At sunrise and sunset the difference disappeared.',
      'Permeable paving also works in cold climates. The University of New Hampshire monitored a porous asphalt car park near the coast of New Hampshire, where freezing weather usually lasts about six months a year, from 2004 to 2008. Compared with ordinary paving, peak flows of water leaving the car park fell by 90%. Frost reached 71 centimetres into the ground without harming the drainage or lifting the surface. According to the United States Environmental Protection Agency, the car park also needed 75% less de-icing material than other car parks, because the water drains away before it can freeze into ice.',
      'Chicago has about 1,900 miles of public alleys, about 3,060 kilometres, and many of them are not connected to the storm sewers and flood after heavy rain. Since 2007 the city transport department has rebuilt more than 400 of them as green alleys, with permeable paving, underground storage for rainwater, light concrete that reflects the sun and recycled materials. Each city ward now chooses one green alley a year.',
      'Across many studies, the American agency finds that permeable pavements reduce stormwater by 25 to 100%, depending on the design, the depth of the stone bed and how well the soil below drains.',
    ],
    read: [
      'Pavement figures usually describe the surface, not the air people breathe or the heat they feel. A surface several degrees cooler matters for the heat it gives off at night and for the life of the pavement, but the air above it changes by tenths of a degree, as in Phoenix. When a city reports a cool pavement result, it helps to ask which of the three it measured: the surface, the air or the heat on a person.',
      'For permeable paving, peak flow and volume are different measures. A 90% cut in peak flow means the water leaves slowly instead of in a rush, which protects sewers and streams during a storm. The share of rain that never leaves the site at all depends on the soil: sandy ground can take almost all of it, clay much less. That is why results range from 25 to 100%.',
    ],
    limits: [
      'Fine dirt clogs permeable paving over time, so it needs vacuum sweeping, and it should not be laid where fuel or chemicals may be spilled or where heavy traffic grinds the surface. Snow piles should not be left on it, because the meltwater carries grit into the joints. Clogging rarely seals it completely, the agency notes, and vacuum sweeping helps to restore it.',
      'A reflective coating can make a street less comfortable at midday for the people walking on it, as Phoenix found, even while the road surface stays cooler. In hot cities this makes shade from trees and buildings the natural partner of a lighter street, so that the street is cooler both on the ground and for the people using it.',
    ],
    sources: [
      {
        label: 'Arizona State University and City of Phoenix: Cool Pavement Pilot Program, joint study (September 2021, PDF)',
        url: 'https://globalfutures.asu.edu/sustainabilitysolutions/wp-content/uploads/sites/37/2025/03/COPE-Report_FULLFINAL.pdf',
      },
      {
        label: 'Roseen and others, University of New Hampshire Stormwater Center: Water quality and hydrologic performance of a porous asphalt pavement as a stormwater treatment strategy in a cold climate (Journal of Environmental Engineering, 2012)',
        url: 'https://scholars.unh.edu/stormwater/6/',
      },
      {
        label: 'United States Environmental Protection Agency: Stormwater Best Management Practice, Permeable Pavements (December 2021, PDF)',
        url: 'https://www.epa.gov/system/files/documents/2021-11/bmp-permeable-pavements.pdf',
      },
      {
        label: 'City of Chicago, Department of Transportation: Green Alleys',
        url: 'https://www.chicago.gov/city/en/depts/cdot/provdrs/street/svcs/green_alleys.html',
      },
    ],
  },
  'street-trees': {
    title: 'Street trees',
    hook: 'Trees shade streets and cool the air by giving off water. Across 93 European cities, raising tree cover to 30% would have prevented an estimated 2,644 early deaths in the summer of 2015, and Melbourne is working to almost double its canopy by 2040.',
    imageAlt: 'Large trees meeting over Collins Street in central Melbourne, with a tram, cars and people crossing below',
    caption: 'Collins Street in the centre of Melbourne, Australia, in February 2023. The city plans its street trees as one urban forest and tracks how much of the ground their crowns cover.',
    credit: 'Photo: -wuppertaler, Wikimedia Commons, resized by Fix Planet',
    licenseLabel: 'Creative Commons Attribution 4.0 International',
    what: [
      'Street trees are the trees planted along roads and squares, in pavements, verges and planting strips. Together with the trees in parks and gardens they form the canopy of a city, the share of the ground that tree crowns cover when seen from above. Trees cool a street in two ways. Their shade keeps the sun off people, pavements and walls, and their leaves give off water, which takes heat from the air as it evaporates.',
      'Trees also catch rain on their leaves and soak it into the soil around their roots, so less of it runs into the drains, as the rain scale above shows. A tree needs years to reach full size, and it gives the most shade when it is large and healthy, so how long trees live matters as much as how many are planted.',
    ],
    why: [
      'A study of 93 European cities, published in The Lancet in 2023, estimated what the extra heat of cities costs in lives. In the summer of 2015, from June to August, the cities were on average 1.5 °C warmer than the countryside around them, counted where people live, and about 6,700 early deaths could be put down to that extra heat, 4.3% of all summer deaths. Raising tree cover to 30% in every part of each city would have cooled the cities by 0.4 °C on average, and by up to 1.3 °C in some of them, and would have prevented an estimated 2,644 of those deaths, about two in every five.',
      'Measurements street by street show how much the canopy matters. In Madison, Wisconsin, in the United States, researchers rode bicycles fitted with sensors along ten routes of about seven kilometres each and recorded the air temperature every five metres in summer. Their study appeared in 2019 in the Proceedings of the National Academy of Sciences of the United States of America. During the day the air along a single route varied by 3.5 °C on average. The coolest places were those where tree crowns covered more than 40% of the ground around them, over an area about the size of a city block. In a grassy area, for example, going from no trees to 40% cover cooled the air by about 0.3 °C, while going from 40% to 80% cooled it by about 0.8 °C more.',
      'Melbourne in Australia was one of the first cities to plan its trees as one urban forest. Its strategy of 2012 aims to raise canopy cover from 22% to 40% by 2040. It also limits any one tree species to 5% of the trees, any one genus to 10% and any one family to 20%, so that a single pest or disease cannot strip the streets. By March 2023 the city had planted more than 47,000 trees in ten years, looked after more than 78,000 public trees and reached a canopy cover of 25.22%.',
      'European cities start from very different places. The European Environment Agency found that tree crowns covered 30% of the area of cities in the 38 countries it covers on average in 2018, more than half of the city area in Finland and Norway and less than 10% in Cyprus, Iceland and Malta. Among capitals, tree cover ranged from 4% in Nicosia to 72% in Oslo. A rule of thumb that the agency mentions, called 3-30-300, says that everyone should see at least three trees from home, every neighbourhood should have at least 30% tree cover, and everyone should live within 300 metres of a green area of at least one hectare.',
    ],
    read: [
      'Tree cover figures depend on how they are measured. The European Environment Agency counts tree crowns across the whole city area, including woods at the edge. The Lancet study looked at tree cover where people live, in squares of 250 metres, and found an average of only 14.9% across its 93 cities. Both figures are correct, because they answer different questions. For people on hot streets, the cover close to home is what counts.',
      'Cooling figures also need care. The 1.6 °C on the cooling scale above is an average from a review of 308 studies that compared urban forests with parts of the city without green cover. A single street with young trees will cool much less, and a large park more. Trees cool most during the day. At night their effect is small and the amount of paving matters more, as the Madison study found.',
    ],
    limits: [
      'Many street trees die young. A review of 16 earlier studies, published in 2011, estimated that 3.5 to 5.1% of planted street trees die each year, which gives a planted tree an average life of only 19 to 28 years in the street. Trees need enough soil for their roots, water in dry summers and protection from cars, road salt and digging for cables and pipes.',
      'Planting targets are easy to announce and slow to reach. Melbourne gained a little over three percentage points of canopy in about ten years and needs almost fifteen more by 2040. Trees also need space that streets often give to parking or traffic. The United States Environmental Protection Agency notes that parts of cities with less greenery are hotter and home to more people on low incomes, so where trees are planted is a question of fairness as well as of climate.',
    ],
    sources: [
      {
        label: 'Iungman and others: Cooling cities through urban green infrastructure, a health impact assessment of European cities (The Lancet, 2023), London School of Hygiene and Tropical Medicine repository',
        url: 'https://researchonline.lshtm.ac.uk/id/eprint/4668939/',
      },
      {
        label: 'Ziter and others: Scale-dependent interactions between tree canopy cover and impervious surfaces reduce daytime urban heat during summer (Proceedings of the National Academy of Sciences, 2019, author copy, PDF)',
        url: 'https://www.carlyziter.com/uploads/5/3/4/6/53462323/ziter_etalpnas2019_urbanheat.pdf',
      },
      {
        label: 'City of Melbourne: Urban Forest Strategy',
        url: 'https://www.melbourne.vic.gov.au/urban-forest-strategy',
      },
      {
        label: 'City of Melbourne: Our big green city (24 March 2023)',
        url: 'https://www.melbourne.vic.gov.au/news/our-big-green-city',
      },
      {
        label: 'European Environment Agency: Who benefits from nature in cities? Social inequalities in access to urban green and blue spaces across Europe',
        url: 'https://www.eea.europa.eu/en/analysis/publications/who-benefits-from-nature-in-cities-social-inequalities-in-access-to-urban-green-and-blue-spaces-across-europe',
      },
      {
        label: 'Roman and Scatena: Street tree survival rates, meta-analysis of previous studies and application to a field survey in Philadelphia (Urban Forestry and Urban Greening, 2011), University of Pennsylvania',
        url: 'https://earth.sas.upenn.edu/content/street-tree-survival-rates-meta-analysis-previous-studies-and-application-field-survey',
      },
      {
        label: 'United States Environmental Protection Agency: Benefits of Trees and Vegetation',
        url: 'https://www.epa.gov/heatislands/benefits-trees-and-vegetation',
      },
    ],
  },
  'rain-gardens': {
    title: 'Rain gardens',
    hook: 'Shallow planted beds beside streets and roofs catch rain and let it soak away. In a Minnesota suburb 17 rain gardens cut street runoff by about 90%, and a rebuilt street in Seattle stopped sending stormwater to the drains almost entirely.',
    imageAlt: 'A small sunken rain garden with gravel, low plants, young trees and a domed overflow grate, framed by stone kerbs beside a city pavement in Sheffield',
    caption: 'A small rain garden beside a street in Sheffield, England, in March 2024. The domed grate in the middle is an overflow for water the bed cannot hold.',
    credit: 'Photo: Gbgiinfras, Wikimedia Commons, cropped and resized by Fix Planet',
    licenseLabel: 'public domain (Creative Commons Zero 1.0 Universal dedication)',
    what: [
      'A rain garden is a shallow, planted hollow that collects the rain running off roofs, pavements and streets. The water stands in it for a few hours, then soaks down through soil, sand or gravel, where roots and soil life hold back much of the dirt, oil, metals and nutrients it carries. Where the ground below drains well, the water seeps into it. Where it does not, a perforated pipe at the bottom takes the cleaned water to a drain or a river. Long, narrow versions along roads are called bioswales.',
      'According to the United States Environmental Protection Agency, a rain garden usually needs a footprint of 5 to 10% of the hard surface that drains into it. Each one is designed for a set amount of rain. The state of Maryland, for example, designs for the runoff from a storm of one inch, about 25 millimetres. Bigger storms are rarer and make up a small share of the rain in a year, the agency notes, and when they come the extra water overflows into the sewer.',
    ],
    why: [
      'In 2004 Burnsville in Minnesota, in the United States, fitted a neighbourhood of 25 homes from the 1980s, on about 2.1 hectares, with 17 rain gardens. Water reached them through cuts in the kerb, and each was sized to take at least the first 23 millimetres of runoff from every storm. Researchers compared the neighbourhood with a similar one next to it. With more than 95% confidence, the gardens cut the volume of runoff by about 90%, and in more than three quarters of storms no water ran off at all. More than 80% of the homeowners with a garden helped to look after it.',
      'Seattle went further on one street. In spring 2001 the city utility rebuilt 2nd Avenue Northwest, between Northwest 117th and 120th Streets, with planted swales in place of kerbs and gutters, more than 100 evergreen trees and 1,100 shrubs. The street had 11% less hard surface than a conventional one. Over the first two years the volume of stormwater leaving the street fell by 99%. Monitoring by the University of Washington found that water ran off in only 11 of 162 storms, and not at all after 14 December 2002, up to the end of monitoring in June 2007. That included the heaviest 24-hour rain ever recorded at Seattle airport, in October 2003.',
      'Philadelphia uses rain gardens, tree trenches, planted roofs and porous paving across the city under Green City, Clean Waters, a plan begun in 2011 to cut sewer overflows. In about 60% of the city rain and sewage share the same pipes, which overflow into rivers and creeks in heavy rain. The water department counts its progress in greened acres: an acre of hard surface whose first inch of rain, about 25 millimetres, is now handled by green infrastructure. Its report for the 2026 financial year counts 3,903 greened acres, about 1,580 hectares, from 1,208 projects, ahead of the fifteen-year target of 3,812. Together with storage tanks, sewer upgrades and other work, overflows have fallen by more than 3.08 billion gallons a year on average, about 11.7 million cubic metres.',
      'In Cardiff, in Wales, the Greener Grangetown project rebuilt 12 Victorian streets with 550 homes. Before, rain from these streets ran into the combined sewer and was pumped about 13 kilometres to be treated. Now 108 rain gardens and 127 new trees take the water from about 4.4 hectares of streets, clean it and send it to the River Taff through four new outlets. The partners, Cardiff Council, the Welsh water company and the environment body Natural Resources Wales, report that this keeps about 40,000 cubic metres of rainwater a year out of the sewer.',
    ],
    read: [
      'Rain garden results are given in different ways. Percent figures, like the 56 to 89% on the rain scale above or the 90% in Burnsville, compare the runoff with and without the gardens over many storms. Gardens with a pipe at the bottom return more water to the drains than those that let it all soak into the ground: the agency reports average cuts of 56% with a pipe and 89% without one. Cities with large programmes count area or volume instead, such as greened acres in Philadelphia or cubic metres a year in Cardiff.',
      'Not every figure is a direct measurement of rain gardens alone. Burnsville and Seattle measured the water leaving the streets. Philadelphia\'s overflow figure is an annual average reported to its regulator, and it covers large engineering works as well as green infrastructure, so it cannot all be credited to rain gardens. Cardiff\'s 40,000 cubic metres is an annual average reported by the project, not a published series of measurements.',
    ],
    limits: [
      'Rain gardens depend on the ground. Burnsville had sandy soil and gentle slopes, which suited them well. In Grangetown the ground was contaminated and let little water through, so every garden had to be lined and drained by pipe. In heavy clay the water may stand too long, and on steep or narrow streets there may be no room for them.',
      'They also need care. The agency notes that up to 10% of the plants can die in the first year and that inlets have to be checked and cleared of silt, especially in the rainy season. A garden that fills with sediment or leaves stops working. Rain gardens deal with frequent, ordinary rain. For the rare cloudburst a city still needs sewers, storage and safe paths for floodwater.',
    ],
    sources: [
      {
        label: 'United States Environmental Protection Agency: Stormwater Best Management Practice, Bioretention (Rain Gardens) (December 2021, PDF)',
        url: 'https://www.epa.gov/system/files/documents/2021-11/bmp-bioretention-rain-gardens.pdf',
      },
      {
        label: 'United States Environmental Protection Agency: Burnsville Stormwater Retrofit, Burnsville, Minnesota (archived, PDF)',
        url: 'https://19january2021snapshot.epa.gov/sites/static/files/documents/Burnsville_MN.pdf',
      },
      {
        label: 'Seattle Public Utilities: Street Edge Alternatives Project',
        url: 'https://www.seattle.gov/utilities/neighborhood-projects/street-edge-alternatives',
      },
      {
        label: 'Horner and Chapman, University of Washington: NW 110th Street natural drainage system performance monitoring, with summary of Viewlands and 2nd Avenue NW monitoring (report for Seattle Public Utilities, September 2007, PDF)',
        url: 'https://waterboards.ca.gov/losangeles/water_issues/programs/stormwater/municipal/ventura_ms4/CommentLetters/AttachNRC/Chapman%20and%20Horner%20-%20110th%20monitoring%20report.pdf',
      },
      {
        label: 'Philadelphia Water Department: Combined Sewer and Stormwater Annual Report, Fiscal Year 2026 (PDF)',
        url: 'https://water.phila.gov/wp-content/uploads/files/fy26-npdes-annual-report.pdf',
      },
      {
        label: 'Philadelphia Water Department: 15 Years of Green City, Clean Waters',
        url: 'https://water.phila.gov/drops/15-years-of-green-city-clean-waters/',
      },
      {
        label: 'Susdrain: Greener Grangetown, Cardiff, case study (PDF)',
        url: 'https://www.susdrain.org/case-studies/pdfs/greener_grangetown_case_study_lightv2.pdf',
      },
    ],
  },
  'district-heating': {
    title: 'District heating',
    hook: grid['district-heating'].fix,
    imageAlt: grid['district-heating'].imageAlt,
    caption:
      'The Amager Bakke waste to energy plant in Copenhagen. District heating networks can take heat from such plants and carry it to buildings through insulated pipes.',
    credit: 'Photo: Kritzolina, Wikimedia Commons',
    licenseLabel: 'Creative Commons Attribution-ShareAlike 4.0 International',
    what: [
      'District heating produces heat in one or more central plants and sends it as hot water through insulated supply and return pipes to many buildings. A heat exchanger in each building takes the heat into the local radiators or underfloor system. The first commercial system of this kind was installed in New York in 1877. Modern networks can also connect storage, heat pumps and several heat sources on the same pipes.',
      'The heat can come from combined heat and power plants, waste to energy plants, industry, data centres, geothermal wells, solar thermal fields or large heat pumps. The climate result depends on that source. A network fed by waste heat or clean power cuts fuel use; a network fed by coal still burns coal.',
    ],
    why: [
      'The International Energy Agency report Renewables in District Energy, published on 10 June 2026, says district energy supplies around 10% of global final energy consumption for heat. District heating serves more than 600 million people worldwide, and global networks extend over more than one million kilometres. The amount of heat delivered through district heating has increased by about 35% since 2010.',
      'The same report says district heating remains largely fossil fuel based. Coal accounts for around half of global district heat production, and natural gas contributes close to one third. Renewables currently supply just 7% of global district heat. In Denmark, an earlier International Energy Agency briefing noted that district heating covers 65% of heat demand in buildings.',
      'A 2025 commentary from the International Energy Agency adds that waste heat from data centres, industry or wastewater can heat homes and offices if the network runs close enough. In Stockholm, more than 20 data centres already provide 1.5% of district heating needs.',
    ],
    read: [
      'The 10% figure is a share of global heat use, not a share of every city. Shares are much higher in Northern and Eastern Europe, Russia and China. The one million kilometre figure is the length of the world’s district heating pipes, not the length of one city network.',
      'Heat delivered since 2010 rose by about 35%, while the number of people served is still growing. Under existing policies the International Energy Agency expects about 650 million district heating consumers by 2030.',
    ],
    limits: [
      'Networks are expensive to dig, and they work best where heat demand is dense. High supply temperatures and ageing pipes make it harder to add low temperature renewables and waste heat. Fossil capacity is likely to remain for peak and backup supply during the transition. A pipe network is not a substitute for insulating the buildings it serves.',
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
    title: 'District cooling',
    hook: grid['district-cooling'].fix,
    imageAlt: grid['district-cooling'].imageAlt,
    caption:
      'The KLCC District Cooling plant in Kuala Lumpur in 2013. District cooling plants make chilled water in one place and send it through insulated pipes to nearby buildings.',
    credit: 'Photo: naim fadil, Wikimedia Commons',
    licenseLabel: 'Creative Commons Attribution-ShareAlike 2.0 Generic',
    what: [
      'District cooling makes chilled water in a central plant and pipes it to many buildings, where it cools the indoor air. Building owners then do not need a full chiller plant on every roof. The UNEP Copenhagen Climate Centre describes district energy as a central network that can supply heating, cooling or hot water to several buildings in one urban area.',
      'The International Energy Agency says district cooling is less developed than district heating but is expanding beyond the Middle East. It is most competitive where cooling demand is dense, large buildings sit close together, and the city can plan shared pipes.',
    ],
    why: [
      'SP Group, Singapore’s largest district cooling operator, calls the Marina Bay network the world’s largest underground district cooling network. The company says the network has had zero supply disruptions since 2006, currently serves 28 buildings, and is expanding to 50 buildings by 2030. It also says the network reduces carbon emissions by nearly 22,000 tonnes annually.',
      'The United Nations Environment Programme reports that modern district energy systems can deliver up to 50% less primary energy consumption for heating and cooling. In Rajkot, India, a district cooling project in the Smart City Plan is costed at 49 million US dollars and is expected to save up to 50% of carbon dioxide and electricity, and to cut peak demand by up to 30 megawatts.',
    ],
    read: [
      'The 28 buildings and the 2030 expansion to 50 buildings are SP Group figures for Marina Bay, not a world total. The 22,000 tonne figure is the operator’s estimate of carbon emissions avoided each year on that network.',
      'The 50% primary energy figure is an upper value for modern district energy systems as a class, not a measured result for every plant. Rajkot’s savings are project expectations, not a completed audit.',
    ],
    limits: [
      'District cooling still needs electricity to run the chillers, so the climate result depends on how that power is made. Pipes are costly to lay in an existing city. A chilled water network does not repair a leaky building envelope, and it is less useful where cooling loads are small and scattered.',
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
    title: 'Sponge cities',
    hook: grid['sponge-cities'].fix,
    imageAlt: grid['sponge-cities'].imageAlt,
    caption:
      'A planted bioswale and kerb cutouts beside a city street. Rain from the road enters the bed, slows down and soaks into soil and gravel instead of rushing straight to the drain.',
    credit: 'Photo: Eric Fischer, Wikimedia Commons',
    licenseLabel: 'Creative Commons Attribution 2.0 Generic',
    what: [
      'A sponge city is planned so that rain is held, soaked up and cleaned close to where it falls, then released slowly. The World Bank describes the approach as nature based measures that copy a natural water cycle: permeable roads and parking lots, vegetated rain gardens, green roofs and constructed wetlands, used together with ordinary pipes and drains. Bioswales are the long planted channels along streets that do the same job in a narrow strip.',
      'The United States Environmental Protection Agency uses the term green infrastructure for plant and soil systems, permeable pavement, rainwater harvest and landscaping that store, soak up or evaporate stormwater and reduce flows to sewers. Constructed wetlands hold a shallow pool, settle dirt and take up nutrients before water moves on. Retention parks and wetlands give a city room to store a storm that a single rain garden cannot hold.',
    ],
    why: [
      'China introduced its Sponge City Initiative in 2014, after heavy floods. The World Bank reports that flooding is already a regular occurrence in 641 of China’s 654 largest cities. Sixteen pilot cities were chosen in 2015 and 14 more in 2016. The national aim is for 80 percent of urban areas to be sponge like by 2030, after an earlier target of 20 percent by 2020. Unit costs have been estimated at US$15 million to US$22 million per square kilometre, and higher in cities such as Beijing and Shanghai. Scaling the programme up has been estimated at US$1 trillion by 2030.',
      'The same World Bank review reports that during a rainstorm on 25 May 2018 in Shanghai, ponding was eliminated in residential pilot areas that combined permeable pavements and parking lots, green roofs and constructed wetlands. In Shenzhen, work on the Futian River raised the flood protection standard from a 20 year return period to a 100 year return period. These are reported project results, not a claim that every sponge measure stops every flood.',
      'The UNEP Copenhagen Climate Centre describes Zhenjiang, on the Yangtze in Jiangsu, as a sponge city case. After October 2015 the city required relevant new projects to meet sponge city standards. It reports projects covering about 19 square kilometres, focused on one lake and three rivers, and about 200 million US dollars raised through public and private partnership over a planned 23 year life. Permeable pavements and naturalised areas are described as soaking up water, recharging groundwater and helping to cool the city in heat waves.',
    ],
    read: [
      'The 80 percent figure is China’s stated aim for 2030, not a measured share of streets already rebuilt. The 20 percent figure was the earlier 2020 target. The 19 square kilometres in Zhenjiang is the area of projects the climate centre reports, not the whole city.',
      'Sponge measures work on ordinary and heavy rain by cutting peak flow and dirty runoff. A 20 year or 100 year flood standard describes how rare a river flood the works are built to hold. Ponding in a pilot neighbourhood is a local result. It does not mean a whole city stayed dry.',
    ],
    limits: [
      'A sponge city still needs pipes, pumps and safe paths for extreme floods. Rain gardens and permeable paving clog if they are not swept and weeded, and they work poorly on steep clay or where the ground is already wet. The World Bank notes that finance is a main constraint, because most of the cost sits with local government and partners after the central pilot grants. Green streets also need land that dense cities often give to traffic and parking.',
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
    title: 'Street cooling',
    hook: grid['street-cooling'].fix,
    imageAlt: grid['street-cooling'].imageAlt,
    caption:
      'A residential street under a closed canopy of mature trees in Sacramento, California. Shade keeps sun off the pavement and off the people walking below.',
    credit: 'Photo: Treefan86, Wikimedia Commons',
    licenseLabel: 'Creative Commons Attribution-ShareAlike 4.0 International',
    what: [
      'Street cooling is the set of changes that keep outdoor city spaces liveable in heat: tree canopy, shade structures such as awnings and canopies, cool or reflective roofs and pavements, and cool corridors that join parks, trees and water so that shade and moving air run through a neighbourhood. The World Meteorological Organization lists shaded public spaces, urban trees, and reflective roofs and surfaces among the practical steps that make cities safer in extreme heat.',
      'Trees cool by shade and by giving off water. The United States Environmental Protection Agency reports that one review of 308 studies found urban forests on average 1.6 °C cooler than urban areas without green cover, and that urban trees can absorb 15 to 27 percent of annual rainfall. Cool roofs and pavements stay cooler because they reflect more sunlight or, in some pavements, hold water that evaporates.',
    ],
    why: [
      'The World Health Organization says inland cities may be 3 to 5 °C hotter than surrounding rural areas because of large concrete expanses and a lack of green cover. A 2021 guidebook from the UNEP Copenhagen Climate Centre says the urban heat island can make large cities 3 to 12 °C warmer than the countryside, with the gap often larger at night. The International Energy Agency Cooling Emissions and Policy Synthesis Report cites figures of around 3 °C or more on hot days and up to 12 °C more in the evenings, and notes that up to 10 percent of urban electricity demand may be used to compensate for the heat island.',
      'The same IEA report says a clean white roof that reflects 80 percent of sunlight will stay about 30 °C cooler than a grey roof that reflects only 20 percent, on a typical sunny summer afternoon. The IEA Future of Cooling report adds that air conditioning can raise night temperatures by more than 1 °C in some cities, because the machines dump indoor heat into the street. Parks, gardens and more reflective surfaces are among the responses it names.',
      'RMI, writing with the United Nations Environment Programme handbook Beating the Heat, says cities are heating at twice the global average rate because of the heat island, and that energy needs for space cooling are predicted to triple from 2016 to 2050. The World Health Organization reports about 489,000 heat related deaths a year between 2000 and 2019. A Lancet study of 93 European cities estimated that raising tree cover to 30 percent would have prevented 2,644 premature deaths in the summer of 2015.',
    ],
    read: [
      'Heat island figures describe a gap between city and countryside, not a promise that one street treatment will close that gap. The WHO range of 3 to 5 °C is for inland cities on average. The 3 to 12 °C range in the climate centre guidebook is for large cities and includes night. Surface temperatures on a white roof can fall by tens of degrees while the air in the street changes by much less.',
      'The Lancet figure of 2,644 deaths is a modelled health gain for 93 European cities in one summer, not a count of lives already saved. The 1.6 °C figure is an average across many studies of urban forests, not the result of planting a single row of young trees.',
    ],
    limits: [
      'Trees need years, soil, water and care, and many street trees die young. Shade structures help sooner but do not cool the air the way a large park can. Reflective pavements can make a street feel hotter for a person at midday even while the surface stays cooler, so shade remains necessary. Cooling a street does not replace drinking water, cool rooms and heat warnings during a dangerous heat wave. Lower income neighbourhoods often have fewer trees and more dark surfaces, so where cooling is added is a question of fairness as well as of temperature.',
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
