// Curated UK datasets + the news events that explain their turns.
// Values are approximate, transcribed from the named official sources.
// To add a topic: push an object with the same shape. Dates are "YYYY-MM".
window.TOPICS = [
{
  id: "immigration",
  name: "Net migration",
  finding: "Net migration more than tripled after Brexit, then fell faster than it rose",
  keywords: ["immigration","immigrant","immigrants","migration","migrants","net migration","visa","visas","asylum","border","borders","foreign workers","brexit","small boats"],
  unit: "k", label: "Net migration, year ending (thousands)",
  source: "ONS Long-term international migration (provisional & revised estimates). Series break in 2020: IPS-based before, admin-data-based after.",
  sourceUrl: "https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration",
  points: [["2010-12",256],["2011-12",205],["2012-12",177],["2013-12",209],["2014-12",313],["2015-06",336],["2015-12",332],["2016-12",248],["2017-12",282],["2018-12",277],["2019-12",271],["2020-12",90],["2021-12",484],["2022-06",634],["2022-12",872],["2023-06",906],["2023-12",860],["2024-06",649],["2024-12",345],["2025-06",204]],
  events: [
    ["2010-05","down","Cameron pledges 'tens of thousands'","The new coalition government sets a target to cut net migration below 100,000 and caps non-EU skilled visas."],
    ["2014-01","up","Romania & Bulgaria controls lifted","Seven-year transitional limits on EU workers from Romania and Bulgaria expire, adding to strong EU inflows as the UK jobs market outpaces the eurozone."],
    ["2016-06","down","Brexit referendum","The vote to leave the EU and a weaker pound make the UK less attractive to EU workers; EU net migration falls steadily from here."],
    ["2020-03","down","COVID-19 lockdown","Borders, universities and hiring all freeze. Net migration collapses to its lowest level in decades."],
    ["2021-01","up","Points-based system & BN(O) visa","Free movement ends and a new points-based system lowers skill and salary bars for non-EU workers. A new route opens for Hong Kong BN(O) holders."],
    ["2021-07","up","Graduate route opens","International students can stay two years after graduating, boosting student and dependant numbers."],
    ["2022-02","up","Care workers added to visa list","Care workers become eligible for the Health & Care visa amid staff shortages; arrivals and their dependants surge."],
    ["2022-03","up","Ukraine schemes launch","Homes for Ukraine and the Ukraine Family Scheme bring in well over 100,000 people within a year."],
    ["2024-01","down","Student dependants banned","Most overseas students can no longer bring family members. Study visa applications drop sharply."],
    ["2024-04","down","Skilled worker threshold raised","The salary threshold for skilled worker visas rises from £26,200 to £38,700; care workers lose the right to bring dependants."],
    ["2025-05","down","Immigration white paper","The government pledges to close overseas recruitment for care workers and tighten skilled, graduate and settlement routes. Emigration also rises as earlier arrivals leave."]
  ]
},
{
  id: "inflation",
  name: "Inflation",
  finding: "Inflation hit a 41-year high of 11.1% after the 2022 energy shock",
  keywords: ["inflation","cpi","prices","price rises","cost of living","cost-of-living","food prices","expensive","rpi"],
  unit: "%", label: "CPI inflation, 12-month rate (%)",
  source: "ONS Consumer Price Inflation (CPI), selected months.",
  sourceUrl: "https://www.ons.gov.uk/economy/inflationandpriceindices",
  points: [["2008-09",5.2],["2009-09",1.1],["2010-04",3.7],["2011-09",5.2],["2012-09",2.2],["2013-06",2.9],["2014-09",1.2],["2015-04",-0.1],["2015-10",-0.1],["2016-06",0.5],["2016-12",1.6],["2017-10",3.0],["2018-12",2.1],["2019-12",1.3],["2020-08",0.2],["2020-12",0.6],["2021-06",2.5],["2021-12",5.4],["2022-04",9.0],["2022-10",11.1],["2023-03",10.1],["2023-06",7.9],["2023-10",4.6],["2024-03",3.2],["2024-06",2.0],["2024-09",1.7],["2024-12",2.5],["2025-04",3.5],["2025-07",3.8],["2025-09",3.8]],
  events: [
    ["2008-09","down","Global financial crisis","Lehman Brothers collapses; demand and commodity prices crash and inflation falls fast."],
    ["2011-01","up","VAT rises to 20%","The austerity budget's VAT rise, plus high oil and food prices, pushes inflation above 5%."],
    ["2015-01","down","Oil price collapse","Crude halves in value; petrol and energy get cheaper and CPI briefly turns negative."],
    ["2016-06","up","Brexit vote sinks the pound","Sterling falls around 15%, making imports dearer; inflation climbs to 3% by late 2017."],
    ["2020-03","down","COVID-19 lockdown","Demand collapses and a VAT cut for hospitality drags inflation close to zero."],
    ["2021-10","up","Reopening & supply chains","Pent-up demand, shipping bottlenecks and rising gas prices start pushing inflation up."],
    ["2022-02","up","Russia invades Ukraine","Gas, oil and grain prices spike. The energy price cap jumps 54% in April 2022."],
    ["2022-10","down","Energy Price Guarantee","The government caps typical bills at £2,500, which stops inflation climbing further; it peaks at 11.1%."],
    ["2024-04","down","Energy bills fall","Ofgem's cap drops as wholesale gas eases; inflation reaches the 2% target in May 2024."],
    ["2025-04","up","'Awful April' rises","Energy, water, council tax and other bills rise together, and firms pass on higher employer National Insurance."]
  ]
},
{
  id: "interest",
  name: "Interest rates",
  finding: "Fourteen rate rises in a row took Bank Rate from 0.1% to 5.25%",
  keywords: ["interest","interest rate","interest rates","bank rate","base rate","bank of england","boe","mortgage","mortgages","mortgage rates","borrowing"],
  unit: "%", label: "Bank of England Bank Rate (%)", step: true,
  source: "Bank of England, official Bank Rate history.",
  sourceUrl: "https://www.bankofengland.co.uk/boeapps/database/Bank-Rate.asp",
  points: [["2008-01",5.5],["2008-02",5.25],["2008-04",5.0],["2008-10",4.5],["2008-11",3.0],["2008-12",2.0],["2009-01",1.5],["2009-02",1.0],["2009-03",0.5],["2016-08",0.25],["2017-11",0.5],["2018-08",0.75],["2020-03",0.1],["2021-12",0.25],["2022-02",0.5],["2022-03",0.75],["2022-05",1.0],["2022-06",1.25],["2022-08",1.75],["2022-09",2.25],["2022-11",3.0],["2022-12",3.5],["2023-02",4.0],["2023-03",4.25],["2023-05",4.5],["2023-06",5.0],["2023-08",5.25],["2024-08",5.0],["2024-11",4.75],["2025-02",4.5],["2025-05",4.25],["2025-08",4.0],["2025-12",3.75]],
  events: [
    ["2008-10","down","Financial crisis emergency cuts","Coordinated global cuts as banks fail; Bank Rate falls 5 points in six months."],
    ["2009-03","down","Rates hit 0.5% & QE begins","The Bank starts buying government bonds; rates stay at a record low for seven years."],
    ["2016-08","down","Post-referendum cut","After the Brexit vote the Bank cuts to 0.25% and restarts QE to support the economy."],
    ["2020-03","down","COVID-19 emergency cuts","Two emergency cuts in March take Bank Rate to an all-time low of 0.1%."],
    ["2021-12","up","First rise to fight inflation","With inflation above 5%, the Bank begins the steepest tightening cycle in decades."],
    ["2022-09","up","Mini-budget turmoil","Unfunded tax cuts crash gilts and the pound; mortgage rates leap and lenders pull deals."],
    ["2023-08","up","Peak at 5.25%","Rates reach a 15-year high as inflation proves sticky."],
    ["2024-08","down","First cut since 2020","Inflation back near 2% lets the Bank begin gradual cuts."]
  ]
},
{
  id: "housing",
  name: "House prices",
  finding: "The average UK home costs nearly double its 2009 low",
  keywords: ["house","houses","house prices","housing","home","homes","property","rent","rents","first-time buyer","stamp duty","housing crisis"],
  unit: "£k", label: "Average UK house price (£ thousands)",
  source: "HM Land Registry / ONS UK House Price Index, selected months.",
  sourceUrl: "https://www.gov.uk/government/collections/uk-house-price-index-reports",
  points: [["2007-11",190],["2009-03",155],["2010-12",168],["2012-12",166],["2014-12",189],["2016-06",212],["2018-06",228],["2019-12",233],["2020-05",233],["2021-06",266],["2022-11",294],["2023-09",286],["2024-12",290],["2025-06",297]],
  events: [
    ["2008-09","down","Credit crunch","Mortgage lending dries up after the financial crisis; prices fall about 18% from the peak."],
    ["2013-04","up","Help to Buy launches","Government-backed equity loans and guarantees boost demand, especially for new builds."],
    ["2016-04","up","Buy-to-let stamp duty surcharge","A 3% surcharge on second homes triggers a rush of purchases before April 2016."],
    ["2016-06","down","Brexit vote","Uncertainty slows the market, especially in London."],
    ["2020-07","up","Stamp duty holiday","No stamp duty on the first £500k plus a race for space after lockdown drives a boom."],
    ["2022-09","down","Mini-budget mortgage shock","Mortgage rates jump above 6%; prices fall through 2023."],
    ["2025-04","up","Stamp duty thresholds revert","Buyers rush to complete before relief ends in April 2025."]
  ]
},
{
  id: "unemployment",
  name: "Unemployment",
  finding: "Unemployment is creeping back up after a near 50-year low",
  keywords: ["unemployment","unemployed","jobs","job","employment","jobless","work","labour market","layoffs","redundancies"],
  unit: "%", label: "Unemployment rate, 16+ (%)",
  source: "ONS Labour Force Survey, autumn quarter of each year (approximate).",
  sourceUrl: "https://www.ons.gov.uk/employmentandlabourmarket/peoplenotinwork/unemployment",
  points: [["2008-11",6.4],["2009-11",7.8],["2010-11",7.9],["2011-11",8.4],["2012-11",7.8],["2013-11",7.2],["2014-11",5.7],["2015-11",5.1],["2016-11",4.8],["2017-11",4.4],["2018-11",4.0],["2019-11",3.8],["2020-11",5.2],["2021-11",4.0],["2022-11",3.7],["2023-11",3.9],["2024-11",4.4],["2025-09",5.0]],
  events: [
    ["2008-09","up","Financial crisis & recession","The economy shrinks 6%; unemployment climbs past 2.5 million."],
    ["2010-06","up","Austerity begins","Public-sector job cuts keep unemployment high through 2011."],
    ["2013-06","down","Recovery takes hold","Strong private-sector hiring, much of it self-employment, brings unemployment down steadily."],
    ["2020-03","up","COVID-19 & furlough","The furlough scheme protects up to 9 million jobs, limiting the rise in unemployment."],
    ["2021-09","down","Furlough ends, labour shortages","Feared job losses don't happen; vacancies hit record highs as people leave the workforce."],
    ["2025-04","up","Employer NICs & wage floor rise","Higher employer National Insurance and minimum wage costs slow hiring, especially in hospitality and retail."]
  ]
},
{
  id: "nhs",
  name: "NHS waiting lists",
  finding: "The NHS waiting list tripled in a decade before levelling off",
  keywords: ["nhs","waiting list","waiting lists","waiting times","hospital","hospitals","health","healthcare","doctors","operations","a&e","gp"],
  unit: "m", label: "NHS England waiting list, referral to treatment (millions)",
  source: "NHS England Referral to Treatment (RTT) statistics, selected months.",
  sourceUrl: "https://www.england.nhs.uk/statistics/statistical-work-areas/rtt-waiting-times/",
  points: [["2010-03",2.5],["2012-03",2.6],["2014-03",2.9],["2016-03",3.5],["2018-03",3.9],["2020-02",4.4],["2020-05",3.9],["2021-03",4.7],["2022-03",6.2],["2023-03",7.4],["2023-09",7.77],["2024-03",7.54],["2024-09",7.57],["2025-03",7.42],["2025-09",7.39]],
  events: [
    ["2010-06","up","Funding squeeze begins","NHS budgets grow about 1% a year in real terms through the 2010s, far below the long-run 3.6%."],
    ["2012-03","up","Health and Social Care Act","A major reorganisation of NHS England; the 18-week target begins to slip."],
    ["2016-02","up","18-week target last met","The constitutional standard that 92% wait under 18 weeks is missed every month from here."],
    ["2020-03","down","Elective care paused for COVID","Planned operations stop; the list briefly shrinks as referrals collapse, storing up hidden demand."],
    ["2022-02","up","Elective recovery plan","Hidden demand returns faster than capacity; the list climbs past 7 million."],
    ["2023-01","up","Strikes by nurses and doctors","Industrial action cancels over a million appointments across 2023."],
    ["2024-09","down","Darzi review & new funding","An independent review finds the NHS 'in critical condition'; extra funding and validation work start trimming the list."]
  ]
},
{
  id: "energy",
  name: "Energy bills",
  finding: "Typical energy bills nearly quadrupled in two years",
  keywords: ["energy","energy bills","energy prices","gas","electricity","bills","heating","price cap","ofgem","fuel poverty"],
  unit: "£", label: "Ofgem price cap, typical annual dual-fuel bill (£)", step: true,
  source: "Ofgem default tariff cap levels (typical consumption, direct debit). Oct–Dec 2022 shows the cap level, before the £2,500 Energy Price Guarantee.",
  sourceUrl: "https://www.ofgem.gov.uk/energy-price-cap",
  points: [["2019-01",1137],["2019-04",1254],["2019-10",1179],["2020-04",1126],["2020-10",1042],["2021-04",1138],["2021-10",1277],["2022-04",1971],["2022-10",3549],["2023-01",4279],["2023-04",3280],["2023-07",2074],["2023-10",1834],["2024-01",1928],["2024-04",1690],["2024-07",1568],["2024-10",1717],["2025-01",1738],["2025-04",1849],["2025-07",1720],["2025-10",1755],["2026-01",1758]],
  events: [
    ["2019-01","down","Price cap introduced","Ofgem's cap on default tariffs starts, limiting what suppliers charge loyal customers."],
    ["2020-04","down","COVID-19 demand slump","Wholesale gas prices hit record lows as industry shuts down."],
    ["2021-09","up","Gas crunch, suppliers collapse","Global gas prices surge after reopening; nearly 30 suppliers fail, including Bulb."],
    ["2022-02","up","Russia invades Ukraine","European gas prices spike to records as Russian supply is cut."],
    ["2022-10","down","Energy Price Guarantee","The government limits typical bills to £2,500, paying the difference to suppliers."],
    ["2023-07","down","Wholesale prices ease","Mild winters and full gas storage bring the cap back below the guarantee."]
  ]
}
];
