// Federal IT services contract data, pulled from the USAspending API on Dec. 16, 2026.
// IT services = NAICS 541511, 541512, 541513 and 541519 with IT service codes (PSC "D");
// hardware and other products excluded. Dollar figures are in millions unless noted.
// "New awards" = base awards first signed in FY2025 or FY2026 (22,751 awards),
// with obligations to date. Orders with no set-aside of their own inherit their
// parent contract's set-aside, the same method used on the HVAC page.

export const itMarket = {
  sources: {
    usaspending: "https://www.usaspending.gov/search",
  },

  // All FY2025 obligations on IT services contracts, and the small-business share.
  fy2025: 45572,
  fy2025SmallShare: 41.2,

  // FY2025 to FY2026 new awards.
  newAwards: 38307,
  setAsideShareOfNewAwardDollars: 30.0,
  smallBusinessShareOfNewAwardDollars: 43.3,
  setAsides: [
    ["Total small business", 4947.1],
    ["SDVOSB", 3289.8],
    ["8(a)", 2680.9],
    ["HUBZone", 276.3],
    ["WOSB / EDWOSB", 259.5],
  ],

  // How new-award dollars were awarded. Delivery orders and BPA calls are orders
  // placed under contracts a firm already holds.
  awardTypes: [
    ["Delivery orders", 27113.4],
    ["BPA calls", 6906.5],
    ["Definitive contracts", 3826.8],
    ["Purchase orders", 460.5],
  ],
  ordersUnderExistingContractsShare: 88.8,
  multiYearShareOfDollars: 35.0, // awards with a potential period of 4+ years

  // Competed new awards with a reported offer count.
  competition: {
    n: 8623,
    medianOffers: 3,
    oneOfferShare: 27.1,
    threeOrFewerShare: 55.2,
    fiveOrFewerShare: 72.7,
    distinctWinners: 2811,
    top10Share: 34.9,
  },

  // SDVOSB set-aside IT services awards, FY2025 to FY2026, totaled by firm.
  sdvosb: {
    firms: 136,
    top5Low: 131.7,
    top5High: 604.0,
    top5Share: 53.8,
    medianPerFirm: 4.0,
    bottomHalfShare: 2.1,
  },

  // FY2025 IT services obligations by agency.
  agencies: [
    ["Defense", 14692],
    ["Veterans Affairs", 5772],
    ["General Services Administration", 5281],
    ["Health and Human Services", 4724],
    ["Homeland Security", 3514],
    ["Treasury", 2074],
  ],

  // New IT services awards by place of performance, FY2025 to FY2026,
  // with the share of those dollars won by small businesses.
  regions: [
    ["Southern California", 386.4],
    ["Arizona", 262.1],
    ["Utah", 160.5],
    ["Nevada", 21.8],
  ],
  regionSmallShare: {
    "Southern California": 62.5,
    Arizona: 33.0,
    Utah: 95.7,
    Nevada: 97.1,
  },

  // Example: Army task order W912DY26FA040, network maintenance at MCAS Miramar.
  example: {
    obligated: 0.755,
    potential: 5.49,
    end: 2030,
  },

  // Industries page and homepage IT card: small firms winning set-aside IT
  // services work (NAICS 541511, 541512, 541513, 541519).
  // Small-business set-aside types counted: small business (total and partial),
  // 8(a) competed and sole source, HUBZone, SDVOSB, WOSB/EDWOSB, veteran and
  // related small-business set-asides. Method: USAspending API,
  // spending_by_category/recipient, contract award types A-D, FY2025-FY2026
  // (Oct. 1, 2024 to Sept. 30, 2026), all obligations in the period, totaled
  // per firm. Retrieved Dec. 19, 2026. FY2026 is preliminary.
  setAsideFirms: {
    firms: 2593,
    bottomHalfSharePct: 1.9,
    medianPerFirm: 1732301,
  },
};
