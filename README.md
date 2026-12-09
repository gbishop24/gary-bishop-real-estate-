# Gary Bishop Real Estate

Modern website for Gary Bishop, REALTOR® with Coldwell Banker Ben Bates, Inc., serving Putnam County, Florida.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

Lead forms email `gbishop24@icloud.com` through FormSubmit. Each lead is also saved to Google Sheets after the one-time setup in [google-apps-script/README.md](google-apps-script/README.md). Until that setup is finished, the emails still send.

## Market stats

The Market Stats page lives at `/market-stats`. Every number on it comes from one file:

`src/data/marketStats.js`

Edit that file once a month, after the Northeast Florida Association of REALTORS Market Review is updated (usually by the 11th). The comment at the top of the file lists each field.

Set `isExampleData` to `false` when the numbers are real. While it is `true`, the page shows a PREVIEW - EXAMPLE DATA banner. The banner is not rendered when the flag is `false`.

Hide an area that has no data by setting `visible` to `false`, setting `metrics` to `null`, or deleting that area from the `areas` array.

`propertyType` defaults to `residential`. The page uses that field for the scope line: single-family homes, townhomes, and condos. Vacant land is not included.

Each data section on the page cites: Source: Northeast Florida Association of REALTORS
