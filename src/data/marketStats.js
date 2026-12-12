/**
 * Putnam County market statistics — the only file to edit each month.
 *
 * The public page says the figures are updated around the 10th of each month
 * with the previous month's data. That sentence is `updateNote`. It is shared
 * by every property type. Paste the new month, then leave `isExampleData` false
 * so the preview banner stays off.
 *
 * Property types
 * - `defaultType` is the selection when the page opens with no ?type= in the URL.
 * - `propertyTypes` is one set per selector choice. Hide a type with `visible: false`.
 * - `id` is the URL value, for example ?type=manufactured
 * - `name` is the label on the selector
 * - `scope` is the sentence under the intro and under every source line
 * - `county` is the countywide block for a single series
 * - `groups` is used when one selector choice contains more than one series
 *   (Manufactured Home and Mobile Home). Each group has its own `metrics`.
 * - `areas` is the single-family area table. Manufactured and mobile do not
 *   have an area breakdown; leave `areas` off those types.
 *
 * County metrics are objects:
 * - current: November figure
 * - prior: October figure, or omit it
 * - yearOverYear: percent versus November of the previous year, so -0.2 means -0.2%
 * - monthOverMonth: percent versus October, used for median price
 *
 * Area rows use plain numbers. Use null for median price, days on market,
 * percent of list, price per sq ft, and months supply when there were no sales.
 * The page prints "No sales" for the median and a dash for months supply.
 * Omit an area with no activity at all (for example area 584).
 *
 * The page always prints this line on each data section:
 * Source: Northeast Florida Association of REALTORS
 */

const marketStats = {
  isExampleData: false,

  defaultType: "single-family",

  period: {
    month: "November",
    year: 2026,
    priorMonth: "October",
    priorYear: 2026,
    yearAgoMonth: "November",
    yearAgoYear: 2025,
  },

  updateNote: "Updated around the 10th of each month with the previous month’s data.",

  propertyTypes: [
    {
      id: "single-family",
      name: "Single-family homes",
      visible: true,
      scope:
        "Single-family homes only; manufactured homes, mobile homes, and vacant land not included.",
      county: {
        name: "Putnam County",
        metrics: {
          medianSalesPrice: { current: 234500, prior: 276450, yearOverYear: -0.2, monthOverMonth: -15.2 },
          closedSales: { current: 34, prior: 32, yearOverYear: -10.5 },
          medianDaysOnMarket: { current: 86, prior: 84, yearOverYear: 65.4 },
          percentOfListPriceReceived: { current: 92.3, prior: 97.6, yearOverYear: -2.3 },
          medianPricePerSqFt: { current: 184, prior: 193, yearOverYear: 4.0 },
          pendingSales: { current: 36, prior: 34, yearOverYear: 20.0 },
          newListings: { current: 61, prior: 61, yearOverYear: 52.5 },
          activeInventory: { current: 253, prior: 238, yearOverYear: 1.2 },
          monthsSupply: { current: 7.4, prior: 7.4, yearOverYear: 13.1 },
          housingAffordabilityIndex: { current: 89.5, prior: 75.0, yearOverYear: -8.2 },
        },
      },
      areas: [
        { code: "561", name: "Greater Palatka", medianSalesPrice: 239000, closedSales: 13, medianDaysOnMarket: 97, percentOfListPriceReceived: 95.0, medianPricePerSqFt: 182, pendingSales: 17, newListings: 17, activeInventory: 73, monthsSupply: 5.6 },
        { code: "562", name: "Bardin/West Bostwick", medianSalesPrice: 339500, closedSales: 2, medianDaysOnMarket: 190, percentOfListPriceReceived: 89.4, medianPricePerSqFt: 233, pendingSales: 0, newListings: 0, activeInventory: 4, monthsSupply: 2.0 },
        { code: "563", name: "East Bostwick/Bridgeport/Cedar Creek", medianSalesPrice: 170000, closedSales: 1, medianDaysOnMarket: 225, percentOfListPriceReceived: 94.5, medianPricePerSqFt: 77, pendingSales: 5, newListings: 8, activeInventory: 15, monthsSupply: 14.9 },
        { code: "564", name: "East Palatka/San Mateo/N Satsuma/Orange Mills", medianSalesPrice: 244500, closedSales: 2, medianDaysOnMarket: 43, percentOfListPriceReceived: 97.6, medianPricePerSqFt: 155, pendingSales: 2, newListings: 5, activeInventory: 25, monthsSupply: 14.9 },
        { code: "571", name: "Interlachen-SE", medianSalesPrice: null, closedSales: 0, medianDaysOnMarket: null, percentOfListPriceReceived: null, medianPricePerSqFt: null, pendingSales: 1, newListings: 3, activeInventory: 6, monthsSupply: null },
        { code: "572", name: "Interlachen-NE", medianSalesPrice: 160000, closedSales: 3, medianDaysOnMarket: 80, percentOfListPriceReceived: 82.9, medianPricePerSqFt: 175, pendingSales: 0, newListings: 4, activeInventory: 18, monthsSupply: 6.0 },
        { code: "573", name: "Interlachen-SW", medianSalesPrice: null, closedSales: 0, medianDaysOnMarket: null, percentOfListPriceReceived: null, medianPricePerSqFt: null, pendingSales: 0, newListings: 4, activeInventory: 9, monthsSupply: null },
        { code: "574", name: "Interlachen-NW", medianSalesPrice: null, closedSales: 0, medianDaysOnMarket: null, percentOfListPriceReceived: null, medianPricePerSqFt: null, pendingSales: 4, newListings: 4, activeInventory: 14, monthsSupply: null },
        { code: "575", name: "West of SR-21", medianSalesPrice: null, closedSales: 0, medianDaysOnMarket: null, percentOfListPriceReceived: null, medianPricePerSqFt: null, pendingSales: 0, newListings: 0, activeInventory: 4, monthsSupply: null },
        { code: "576", name: "Georges Lake", medianSalesPrice: 237000, closedSales: 4, medianDaysOnMarket: 367, percentOfListPriceReceived: 89.4, medianPricePerSqFt: 202, pendingSales: 1, newListings: 3, activeInventory: 7, monthsSupply: 1.7 },
        { code: "581", name: "Satsuma/Hoot Owl Ridge", medianSalesPrice: 245000, closedSales: 2, medianDaysOnMarket: 67, percentOfListPriceReceived: 77.3, medianPricePerSqFt: 199, pendingSales: 1, newListings: 2, activeInventory: 18, monthsSupply: 9.0 },
        { code: "582", name: "Pomona Park/Welaka/Lake Como/Crescent Lake Estates", medianSalesPrice: 225000, closedSales: 1, medianDaysOnMarket: 70, percentOfListPriceReceived: 95.7, medianPricePerSqFt: 184, pendingSales: 1, newListings: 5, activeInventory: 31, monthsSupply: 30.7 },
        { code: "583", name: "Crescent City/Georgetown/Fruitland/Drayton Island", medianSalesPrice: 337500, closedSales: 6, medianDaysOnMarket: 45, percentOfListPriceReceived: 96.3, medianPricePerSqFt: 248, pendingSales: 4, newListings: 6, activeInventory: 29, monthsSupply: 4.8 },
      ],
    },
    {
      id: "manufactured",
      name: "Manufactured & mobile homes",
      visible: true,
      scope:
        "Manufactured and mobile homes only; single-family homes and vacant land not included.",
      groups: [
        {
          id: "manufactured-home",
          name: "Manufactured Home",
          metrics: {
            medianSalesPrice: { current: 175000, prior: 205000, yearOverYear: -30.7 },
            closedSales: { current: 13, prior: 19 },
            medianDaysOnMarket: { current: 56, prior: 115 },
            percentOfListPriceReceived: { current: 91.4 },
            medianPricePerSqFt: { current: 125 },
            pendingSales: { current: 16 },
            newListings: { current: 28 },
            activeInventory: { current: 95, prior: 97 },
            monthsSupply: { current: 7.3 },
            housingAffordabilityIndex: { current: 120.0 },
          },
        },
        {
          id: "mobile-home",
          name: "Mobile Home",
          metrics: {
            medianSalesPrice: { current: 146000, prior: 178000, yearOverYear: -19.8 },
            closedSales: { current: 9, prior: 13 },
            medianDaysOnMarket: { current: 39, prior: 35 },
            percentOfListPriceReceived: { current: 87.9 },
            medianPricePerSqFt: { current: 110 },
            pendingSales: { current: 8 },
            newListings: { current: 20 },
            activeInventory: { current: 81, prior: 76 },
            monthsSupply: { current: 9.0 },
            housingAffordabilityIndex: { current: 144.0 },
          },
        },
      ],
    },
  ],
};

export default marketStats;
