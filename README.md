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

Edit that file once a month. The page tells visitors: “Updated around the 10th of each month with the previous month’s data.” That line is `updateNote`, and it is the same for every property type. The comment at the top of the file lists each field.

Set `isExampleData` to `false` when the numbers are real. While it is `true`, the page shows a PREVIEW - EXAMPLE DATA banner. The banner is not rendered when the flag is `false`.

The page has one selector. Each property type in `propertyTypes` is its own full set of county and area numbers. `defaultType` is `single-family`. The address can also name a type, for example `/market-stats?type=manufactured`.

Hide a type NEFAR does not break out by setting that type's `visible` to `false`. Hide an area inside a type by setting the area's `visible` to `false`, setting `metrics` to `null`, or deleting that area.

Each type has a `scope` sentence. The page prints it near the top and under every source line. Vacant land is not included in any type.

Each data section on the page cites: Source: Northeast Florida Association of REALTORS
