/**
 * Putnam County market statistics — the only file to edit each month.
 *
 * The public page says the figures are updated around the 10th of each month
 * with the previous month's data. That sentence is `updateNote`. It is shared
 * by every property type. Replace the sample numbers after that release,
 * then set `isExampleData` to false.
 *
 * While `isExampleData` is true, the Market Stats page shows a
 * PREVIEW - EXAMPLE DATA banner. The banner is not rendered when the flag
 * is false. Set it to false when you paste real figures.
 *
 * Property types
 * - `defaultType` is the selection when the page opens with no ?type= in the URL.
 *   Use "single-family" unless you mean to change the default.
 * - `propertyTypes` is one full data set per type. The page selector lists only
 *   the types that are visible and have at least one area with numbers.
 * - Hide a type NEFAR does not break out: set `visible` to false, or set
 *   `areas` to [] . The type stays in the file for next month.
 * - `id` is the URL value, for example ?type=manufactured
 * - `name` is the label on the selector
 * - `scope` is the sentence under the intro and under every source line.
 *   It names this type and says vacant land is not included.
 *
 * Hide an area inside a type:
 * - set that area's `visible` to false
 * - set `metrics` to null
 * - delete that area's object
 * An area is also hidden when every metric is null. Only one area in a type
 * should have `summary: true` (the county-wide block). Summary areas are not
 * drawn on the median-price chart.
 *
 * Period (shared by every type)
 * - month, year: shown as "November 2026 data"
 * - priorMonth, priorYear: the comparison month beside price and inventory
 * - updateNote: the timing line under that date. Same words for every property type.
 *
 * Each area
 * - id: lowercase slug for the in-page link (for example "east-palatka")
 * - name: label on the page
 * - summary: true for the county-wide block
 * - visible: false hides the area
 * - metrics, or null to hide the area:
 *   - medianSalesPrice: { current, prior } in dollars. The page computes the change.
 *   - closedSales: count
 *   - medianDaysOnMarket: days
 *   - percentOfListPriceReceived: percent, so 96.8 means 96.8%
 *   - medianPricePerSqFt: dollars
 *   - pendingSales: count
 *   - newListings: count
 *   - activeInventory: { current, prior } listing counts
 *   - monthsSupply: months, so 5.4 means 5.4 months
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

  defaultType: "single-family",

  period: {
    month: "November",
    year: 2026,
    priorMonth: "October",
    priorYear: 2026,
  },

  // Shown under the data month for every property type.
  updateNote: "Updated around the 10th of each month with the previous month’s data.",

  propertyTypes: [
    {
      id: "single-family",
      name: "Single-family homes",
      visible: true,
      scope:
        "Single-family homes only; townhomes, condos, manufactured/mobile homes, and vacant land not included.",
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
    },
    {
      id: "townhome-condo",
      name: "Townhomes & condos",
      visible: true,
      scope:
        "Townhomes and condos only; single-family homes, manufactured/mobile homes, and vacant land not included.",
      areas: [
        {
          id: "putnam-county",
          name: "Putnam County",
          summary: true,
          visible: true,
          metrics: {
            medianSalesPrice: { current: 171200, prior: 166800 },
            closedSales: 24,
            medianDaysOnMarket: 39,
            percentOfListPriceReceived: 97.4,
            medianPricePerSqFt: 162,
            pendingSales: 19,
            newListings: 27,
            activeInventory: { current: 61, prior: 58 },
            monthsSupply: 4.1,
            housingAffordabilityIndex: 148,
          },
        },
        {
          id: "palatka",
          name: "Palatka",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 158400, prior: 154900 },
            closedSales: 9,
            medianDaysOnMarket: 34,
            percentOfListPriceReceived: 97.8,
            medianPricePerSqFt: 155,
            pendingSales: 7,
            newListings: 10,
            activeInventory: { current: 18, prior: 16 },
            monthsSupply: 3.6,
            housingAffordabilityIndex: 158,
          },
        },
        {
          id: "interlachen",
          name: "Interlachen",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 184500, prior: 189000 },
            closedSales: 3,
            medianDaysOnMarket: 48,
            percentOfListPriceReceived: 95.1,
            medianPricePerSqFt: 168,
            pendingSales: 2,
            newListings: 4,
            activeInventory: { current: 9, prior: 8 },
            monthsSupply: 5.8,
            housingAffordabilityIndex: 139,
          },
        },
        {
          id: "crescent-city",
          name: "Crescent City",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 142800, prior: 139200 },
            closedSales: 2,
            medianDaysOnMarket: 55,
            percentOfListPriceReceived: 94.2,
            medianPricePerSqFt: 141,
            pendingSales: 2,
            newListings: 3,
            activeInventory: { current: 7, prior: 7 },
            monthsSupply: 6.4,
            housingAffordabilityIndex: 171,
          },
        },
        {
          id: "florahome",
          name: "Florahome",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 131500, prior: 128900 },
            closedSales: 1,
            medianDaysOnMarket: 62,
            percentOfListPriceReceived: 93.4,
            medianPricePerSqFt: 128,
            pendingSales: 1,
            newListings: 2,
            activeInventory: { current: 4, prior: 4 },
            monthsSupply: 7.1,
            housingAffordabilityIndex: 184,
          },
        },
        {
          id: "melrose",
          name: "Melrose",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 246000, prior: 238500 },
            closedSales: 3,
            medianDaysOnMarket: 31,
            percentOfListPriceReceived: 98.2,
            medianPricePerSqFt: 198,
            pendingSales: 2,
            newListings: 3,
            activeInventory: { current: 6, prior: 7 },
            monthsSupply: 3.2,
            housingAffordabilityIndex: 112,
          },
        },
        {
          id: "east-palatka",
          name: "East Palatka",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 149900, prior: 147200 },
            closedSales: 2,
            medianDaysOnMarket: 42,
            percentOfListPriceReceived: 96.4,
            medianPricePerSqFt: 149,
            pendingSales: 2,
            newListings: 2,
            activeInventory: { current: 5, prior: 5 },
            monthsSupply: 4.8,
            housingAffordabilityIndex: 164,
          },
        },
        {
          id: "pomona-park",
          name: "Pomona Park",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 124600, prior: 127800 },
            closedSales: 1,
            medianDaysOnMarket: 68,
            percentOfListPriceReceived: 92.1,
            medianPricePerSqFt: 122,
            pendingSales: 1,
            newListings: 1,
            activeInventory: { current: 3, prior: 3 },
            monthsSupply: 8.0,
            housingAffordabilityIndex: 192,
          },
        },
        {
          id: "welaka",
          name: "Welaka",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 198750, prior: 193400 },
            closedSales: 2,
            medianDaysOnMarket: 40,
            percentOfListPriceReceived: 97.0,
            medianPricePerSqFt: 176,
            pendingSales: 1,
            newListings: 2,
            activeInventory: { current: 5, prior: 4 },
            monthsSupply: 4.6,
            housingAffordabilityIndex: 128,
          },
        },
        {
          id: "satsuma",
          name: "Satsuma",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 162000, prior: 158500 },
            closedSales: 1,
            medianDaysOnMarket: 46,
            percentOfListPriceReceived: 95.6,
            medianPricePerSqFt: 159,
            pendingSales: 1,
            newListings: 2,
            activeInventory: { current: 4, prior: 5 },
            monthsSupply: 5.5,
            housingAffordabilityIndex: 152,
          },
        },
      ],
    },
    {
      id: "manufactured",
      name: "Manufactured & mobile homes",
      visible: true,
      scope:
        "Manufactured and mobile homes only; single-family homes, townhomes, condos, and vacant land not included.",
      areas: [
        {
          id: "putnam-county",
          name: "Putnam County",
          summary: true,
          visible: true,
          metrics: {
            medianSalesPrice: { current: 89500, prior: 86200 },
            closedSales: 41,
            medianDaysOnMarket: 52,
            percentOfListPriceReceived: 95.4,
            medianPricePerSqFt: 98,
            pendingSales: 33,
            newListings: 48,
            activeInventory: { current: 126, prior: 118 },
            monthsSupply: 5.8,
            housingAffordabilityIndex: 198,
          },
        },
        {
          id: "palatka",
          name: "Palatka",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 82400, prior: 79800 },
            closedSales: 14,
            medianDaysOnMarket: 44,
            percentOfListPriceReceived: 96.1,
            medianPricePerSqFt: 94,
            pendingSales: 11,
            newListings: 16,
            activeInventory: { current: 32, prior: 30 },
            monthsSupply: 4.7,
            housingAffordabilityIndex: 214,
          },
        },
        {
          id: "interlachen",
          name: "Interlachen",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 97200, prior: 101500 },
            closedSales: 6,
            medianDaysOnMarket: 58,
            percentOfListPriceReceived: 94.2,
            medianPricePerSqFt: 104,
            pendingSales: 4,
            newListings: 7,
            activeInventory: { current: 18, prior: 16 },
            monthsSupply: 6.6,
            housingAffordabilityIndex: 186,
          },
        },
        {
          id: "crescent-city",
          name: "Crescent City",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 74500, prior: 71900 },
            closedSales: 4,
            medianDaysOnMarket: 63,
            percentOfListPriceReceived: 93.5,
            medianPricePerSqFt: 86,
            pendingSales: 3,
            newListings: 5,
            activeInventory: { current: 14, prior: 13 },
            monthsSupply: 7.2,
            housingAffordabilityIndex: 228,
          },
        },
        {
          id: "florahome",
          name: "Florahome",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 68900, prior: 67400 },
            closedSales: 2,
            medianDaysOnMarket: 71,
            percentOfListPriceReceived: 92.4,
            medianPricePerSqFt: 79,
            pendingSales: 2,
            newListings: 3,
            activeInventory: { current: 8, prior: 7 },
            monthsSupply: 8.1,
            housingAffordabilityIndex: 241,
          },
        },
        {
          id: "melrose",
          name: "Melrose",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 128400, prior: 121900 },
            closedSales: 4,
            medianDaysOnMarket: 39,
            percentOfListPriceReceived: 96.8,
            medianPricePerSqFt: 118,
            pendingSales: 3,
            newListings: 4,
            activeInventory: { current: 9, prior: 10 },
            monthsSupply: 4.1,
            housingAffordabilityIndex: 156,
          },
        },
        {
          id: "east-palatka",
          name: "East Palatka",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 79800, prior: 77600 },
            closedSales: 3,
            medianDaysOnMarket: 49,
            percentOfListPriceReceived: 95.2,
            medianPricePerSqFt: 91,
            pendingSales: 3,
            newListings: 4,
            activeInventory: { current: 11, prior: 10 },
            monthsSupply: 5.3,
            housingAffordabilityIndex: 221,
          },
        },
        {
          id: "pomona-park",
          name: "Pomona Park",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 62400, prior: 65100 },
            closedSales: 2,
            medianDaysOnMarket: 77,
            percentOfListPriceReceived: 91.6,
            medianPricePerSqFt: 74,
            pendingSales: 1,
            newListings: 2,
            activeInventory: { current: 7, prior: 6 },
            monthsSupply: 8.8,
            housingAffordabilityIndex: 256,
          },
        },
        {
          id: "welaka",
          name: "Welaka",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 109500, prior: 104800 },
            closedSales: 3,
            medianDaysOnMarket: 46,
            percentOfListPriceReceived: 96.0,
            medianPricePerSqFt: 112,
            pendingSales: 2,
            newListings: 4,
            activeInventory: { current: 8, prior: 8 },
            monthsSupply: 5.1,
            housingAffordabilityIndex: 172,
          },
        },
        {
          id: "satsuma",
          name: "Satsuma",
          visible: true,
          metrics: {
            medianSalesPrice: { current: 86800, prior: 84100 },
            closedSales: 3,
            medianDaysOnMarket: 54,
            percentOfListPriceReceived: 94.8,
            medianPricePerSqFt: 99,
            pendingSales: 2,
            newListings: 3,
            activeInventory: { current: 9, prior: 9 },
            monthsSupply: 6.2,
            housingAffordabilityIndex: 204,
          },
        },
      ],
    },
  ],
};

export default marketStats;
