// Federal HVAC market data for the Highmark HVAC industry page.
// All dollar amounts are contract obligations in millions (nominal) unless a key says otherwise.
// Pulled from the USAspending.gov API on 2026-12-11 unless noted.
// FY2026 is preliminary: DoD reports to FPDS on a 90-day delay, so FY2026 totals will rise.
// Never add the "core" series to the "trade" series. They overlap.

export const hvacIntelligence = {
  retrieved: "2026-12-11",

  sources: {
    usaspending: "https://www.usaspending.gov/search",
    gao: "https://www.gao.gov/products/gao-26-108785",
    crs: "https://www.everycrsreport.com/reports/IN12731.html",
  },

  // HVAC-specific services: PSCs J041 (HVAC/refrigeration maintenance and repair),
  // N041 (installation), Z1NB and Z2NB (heating/cooling plant maintenance and repair).
  // A floor, not the whole market: much HVAC work is coded by building type or bundled
  // into base operations contracts.
  annual: [
    { year: 2016, amount: 244.0 },
    { year: 2017, amount: 301.9 },
    { year: 2018, amount: 298.8 },
    { year: 2019, amount: 290.7 },
    { year: 2020, amount: 320.3 },
    { year: 2021, amount: 350.3 },
    { year: 2022, amount: 423.6 },
    { year: 2023, amount: 544.7 },
    { year: 2024, amount: 483.2 },
    { year: 2025, amount: 543.6 },
    { year: 2026, amount: 548.8, preliminary: true },
  ],

  // NAICS 238220, Plumbing, Heating and Air-Conditioning Contractors. Includes plumbing.
  trade: {
    fy2025: 1018.2,
    fy2025SmallBusiness: 897.6,
    fy2025SmallShare: 88.2,
    fy2026SmallSharePrelim: 90.6,
    annual: [
      { year: 2016, amount: 764.1 },
      { year: 2017, amount: 704.3 },
      { year: 2018, amount: 899.2 },
      { year: 2019, amount: 777.5 },
      { year: 2020, amount: 868.3 },
      { year: 2021, amount: 797.0 },
      { year: 2022, amount: 998.7 },
      { year: 2023, amount: 1016.2 },
      { year: 2024, amount: 1131.4 },
      { year: 2025, amount: 1018.2 },
      { year: 2026, amount: 1094.2, preliminary: true },
    ],
  },

  // NAICS 238220 new-award obligations, FY2025 to FY2026, by effective set-aside
  // (orders inherit the set-aside of their parent contract). $M.
  setAsides: [
    ["Total small business", 630.2],
    ["SDVOSB", 417.6],
    ["No set-aside", 354.3],
    ["8(a) sole source", 285.1],
    ["8(a) competitive", 114.4],
    ["HUBZone", 59.7],
    ["WOSB / EDWOSB", 14.2],
  ],
  setAsideShareOfNewAwardDollars: 81.1,

  // NAICS 238220 FY2025 obligations by service-code group, percent of $1,018.2M.
  // Z = real property maintenance/repair, J = equipment maintenance/repair,
  // Y = new construction, N = equipment installation. Verified 2026-12-11.
  workMix: [
    ["Building maintenance and repair (Z)", 46.3],
    ["Equipment maintenance and repair (J)", 29.7],
    ["New construction (Y)", 10.5],
    ["Equipment installation (N)", 6.0],
  ],
  maintenanceRepairShare: 76.0,

  // HVAC-specific services, FY2025 new awards: share of new-award dollars by award size.
  brackets: [
    ["Under $25K", 2.2],
    ["$25K to $100K", 6.2],
    ["$100K to $250K", 8.4],
    ["$250K to $500K", 11.4],
    ["$500K to $1M", 13.1],
    ["$1M to $5M", 31.8],
    ["Over $5M", 26.9],
  ],
  midBand: { shareOfAwards: 28.1, shareOfDollars: 64.7 },

  // Competed new awards, J041 and NAICS 238220 combined, FY2025 to FY2026,
  // awards with a reported offer count (n = 3,766). Sole-source awards excluded.
  competition: {
    n: 3766,
    medianOffers: 3,
    singleOfferShare: 20.1,
    threeOrFewerShare: 58.6,
    fiveOrFewerShare: 73.5,
    distinctJ041Winners: 954,
    top10J041Share: 31.2,
  },

  // BACKLOG figures: estimated cost of unmet maintenance, not funding, not HVAC-only.
  backlog: {
    governmentwideFY2017B: 170,
    governmentwideFY2024B: 370,
    dod: [
      ["FY2022", 127.5],
      ["FY2023", 181.2],
      ["FY2024", 259.4],
      ["FY2025", 278.4],
    ],
  },

  // NAICS 238220 FY2025 obligations by awarding agency, $M.
  agencies: [
    ["Defense", 531.03],
    ["Veterans Affairs", 244.19],
    ["Agriculture", 68.45],
    ["Interior", 26.41],
    ["Justice", 21.57],
    ["Health and Human Services", 21.12],
    ["GSA", 14.07],
    ["Homeland Security", 12.48],
  ],

  // Smaller buyers, FY2026 preliminary, small-business share of obligations.
  secondTier: [
    ["Agricultural Research Service (HVAC repair)", 93.5],
    ["Customs and Border Protection (HVAC repair)", 99.4],
    ["GSA Public Buildings Service (HVAC repair)", 98.2],
    ["Bureau of Prisons (trade contractors)", 95.4],
    ["National Park Service (trade contractors)", 97.5],
  ],

  // NAICS 238220 obligations, FY2025 plus FY2026 (preliminary), place of performance, $M.
  // Southern California = 10 counties including San Luis Obispo.
  regions: [
    ["Southern California", 192.25, 96],
    ["Arizona", 37.62, 93],
    ["Nevada", 12.66, 99],
    ["Utah", 2.87, 96],
  ],

  // Industries page and homepage HVAC card: small firms winning set-aside
  // work under NAICS 238220 (plumbing, heating and air-conditioning).
  // Small-business set-aside types counted: small business (total and partial),
  // 8(a) competed and sole source, HUBZone, SDVOSB, WOSB/EDWOSB, veteran and
  // related small-business set-asides. Method: USAspending API,
  // spending_by_category/recipient, contract award types A-D, FY2025-FY2026
  // (Oct. 1, 2024 to Sept. 30, 2026), all obligations in the period, totaled
  // per firm. Retrieved Dec. 19, 2026. FY2026 is preliminary.
  setAsideFirms: {
    firms: 1403,
    bottomHalfSharePct: 2.2,
    medianPerFirm: 93190,
  },

  // "Same certification. Same program. Different results." section:
  // firms winning new SDVOSB set-aside awards (set-aside codes SDVOSBC and
  // SDVOSBS) under NAICS 238220. Method: USAspending API, spending_by_award,
  // contract award types A-D, awards with a start date in FY2025-FY2026,
  // each award's obligations to date, totaled per firm (by UEI). Retrieved
  // Dec. 19, 2026.
  sdvosb: {
    firms: 239,
    top5LowM: 16.1,
    top5HighM: 36.1,
    medianPerFirm: 312000,
  },
};
