/**
 * Putnam County market statistics — the only file to edit each month.
 *
 * The Northeast Florida Association of REALTORS Market Review is usually
 * updated by the 11th. Replace the sample numbers below with that month's
 * figures, then set `isExampleData` to false.
 *
 * While `isExampleData` is true, the Market Stats page shows a
 * PREVIEW - EXAMPLE DATA banner. The banner is not rendered when the flag
 * is false, so real numbers cannot ship with the preview warning still on
 * unless this flag is left true by mistake. Set it to false when you paste
 * real figures.
 *
 * Hide an area that has no data in any of these ways:
 * - set `visible` to false (keeps the numbers in the file for next time)
 * - set `metrics` to null
 * - delete that area's object from the `areas` array
 *
 * An area is also hidden when every metric is null. Only one area should
 * have `summary: true` (the county-wide block). Summary areas are not drawn
 * on the median-price chart.
 *
 * propertyType
 * - "residential" is the default and the only type this page describes.
 *   The page prints: Residential (single-family homes, townhomes and condos)
 *   only; vacant land not included.
 *   Leave this as "residential". These figures do not include vacant land.
 *
 * Period
 * - month, year: the month these figures describe. Shown as "November 2026 data".
 * - priorMonth, priorYear: the comparison month shown beside price and inventory.
 *
 * Each area
 * - id: lowercase slug, used for the in-page link (for example "east-palatka")
 * - name: label on the page
 * - summary: true for the county-wide block, omit or false for a community
 * - visible: false hides the area
 * - metrics: null hides the area. Otherwise:
 *   - medianSalesPrice: { current, prior } in dollars. The page computes the change.
 *   - closedSales: count of closed sales
 *   - medianDaysOnMarket: days
 *   - percentOfListPriceReceived: percent, so 96.8 means 96.8%
 *   - medianPricePerSqFt: dollars
 *   - pendingSales: count
 *   - newListings: count
 *   - activeInventory: { current, prior } listing counts. Shown side by side.
 *   - monthsSupply: months, so 5.4 means 5.4 months of supply
 *   - housingAffordabilityIndex: 100 means a median-income family can exactly
 *     afford the median-priced home with 20% down
 *
 * Use null for a single figure that was not published. The page shows an
 * em dash for that figure and still renders the rest of the area.
 *
 * The page always prints this line on each data section:
 * Source: Northeast Florida Association of REALTORS
 */

const marketStats = {
  // SAMPLE NUMBERS. Set to false after pasting a real Market Review.
  isExampleData: true,

  // Residential sales only. Vacant land is not part of these figures.
  propertyType: "residential",

  period: {
    month: "November",
    year: 2026,
    priorMonth: "October",
    priorYear: 2026,
  },

  areas: [
    {
      id: "putnam-county",
      name: "Putnam County",
      summary: true,
      visible: true,
      metrics: {
        medianSalesPrice: { current: 232400, prior: 226750 },
        closedSales: 97,
        medianDaysOnMarket: 47,
        percentOfListPriceReceived: 96.1,
        medianPricePerSqFt: 145,
        pendingSales: 81,
        newListings: 112,
        activeInventory: { current: 348, prior: 331 },
        monthsSupply: 5.5,
        housingAffordabilityIndex: 114,
      },
    },
    {
      id: "palatka",
      name: "Palatka",
      visible: true,
      metrics: {
        medianSalesPrice: { current: 214900, prior: 209500 },
        closedSales: 31,
        medianDaysOnMarket: 41,
        percentOfListPriceReceived: 96.8,
        medianPricePerSqFt: 139,
        pendingSales: 24,
        newListings: 33,
        activeInventory: { current: 88, prior: 82 },
        monthsSupply: 4.4,
        housingAffordabilityIndex: 124,
      },
    },
    {
      id: "interlachen",
      name: "Interlachen",
      visible: true,
      metrics: {
        medianSalesPrice: { current: 251000, prior: 258400 },
        closedSales: 15,
        medianDaysOnMarket: 53,
        percentOfListPriceReceived: 95.2,
        medianPricePerSqFt: 154,
        pendingSales: 12,
        newListings: 18,
        activeInventory: { current: 51, prior: 47 },
        monthsSupply: 6.2,
        housingAffordabilityIndex: 108,
      },
    },
    {
      id: "crescent-city",
      name: "Crescent City",
      visible: true,
      metrics: {
        medianSalesPrice: { current: 197250, prior: 191800 },
        closedSales: 11,
        medianDaysOnMarket: 58,
        percentOfListPriceReceived: 94.6,
        medianPricePerSqFt: 128,
        pendingSales: 8,
        newListings: 12,
        activeInventory: { current: 41, prior: 39 },
        monthsSupply: 6.9,
        housingAffordabilityIndex: 136,
      },
    },
    {
      id: "florahome",
      name: "Florahome",
      visible: true,
      metrics: {
        medianSalesPrice: { current: 186400, prior: 182900 },
        closedSales: 5,
        medianDaysOnMarket: 64,
        percentOfListPriceReceived: 93.8,
        medianPricePerSqFt: 119,
        pendingSales: 4,
        newListings: 6,
        activeInventory: { current: 19, prior: 17 },
        monthsSupply: 7.6,
        housingAffordabilityIndex: 143,
      },
    },
    {
      id: "melrose",
      name: "Melrose",
      visible: true,
      metrics: {
        medianSalesPrice: { current: 318500, prior: 304200 },
        closedSales: 9,
        medianDaysOnMarket: 36,
        percentOfListPriceReceived: 97.9,
        medianPricePerSqFt: 181,
        pendingSales: 8,
        newListings: 10,
        activeInventory: { current: 26, prior: 29 },
        monthsSupply: 3.8,
        housingAffordabilityIndex: 89,
      },
    },
    {
      id: "east-palatka",
      name: "East Palatka",
      visible: true,
      metrics: {
        medianSalesPrice: { current: 207800, prior: 204100 },
        closedSales: 8,
        medianDaysOnMarket: 45,
        percentOfListPriceReceived: 96.0,
        medianPricePerSqFt: 136,
        pendingSales: 6,
        newListings: 9,
        activeInventory: { current: 23, prior: 22 },
        monthsSupply: 5.2,
        housingAffordabilityIndex: 129,
      },
    },
    {
      id: "pomona-park",
      name: "Pomona Park",
      visible: true,
      metrics: {
        medianSalesPrice: { current: 174600, prior: 179900 },
        closedSales: 4,
        medianDaysOnMarket: 71,
        percentOfListPriceReceived: 92.7,
        medianPricePerSqFt: 116,
        pendingSales: 3,
        newListings: 5,
        activeInventory: { current: 16, prior: 14 },
        monthsSupply: 8.4,
        housingAffordabilityIndex: 151,
      },
    },
    {
      id: "welaka",
      name: "Welaka",
      visible: true,
      metrics: {
        medianSalesPrice: { current: 269750, prior: 261200 },
        closedSales: 7,
        medianDaysOnMarket: 43,
        percentOfListPriceReceived: 97.1,
        medianPricePerSqFt: 167,
        pendingSales: 6,
        newListings: 8,
        activeInventory: { current: 21, prior: 20 },
        monthsSupply: 5.0,
        housingAffordabilityIndex: 102,
      },
    },
    {
      id: "satsuma",
      name: "Satsuma",
      visible: true,
      metrics: {
        medianSalesPrice: { current: 223500, prior: 218000 },
        closedSales: 6,
        medianDaysOnMarket: 50,
        percentOfListPriceReceived: 95.5,
        medianPricePerSqFt: 148,
        pendingSales: 5,
        newListings: 7,
        activeInventory: { current: 18, prior: 19 },
        monthsSupply: 6.0,
        housingAffordabilityIndex: 119,
      },
    },
  ],
};

export default marketStats;
