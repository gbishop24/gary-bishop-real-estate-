import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import marketStats from "../data/marketStats.js";

const SOURCE = "Source: Northeast Florida Association of REALTORS";

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const counts = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

function metricParts(metric) {
  if (typeof metric === "number") return { current: metric };
  return metric ?? {};
}

function shownTypes(stats) {
  return (stats.propertyTypes ?? []).filter((type) => {
    if (type.visible === false) return false;
    if (type.county?.metrics) return true;
    if ((type.groups ?? []).some((group) => group.visible !== false && group.metrics)) return true;
    return (type.areas ?? []).length > 0;
  });
}

function scopeLabel(type) {
  if (!type) return "";
  if (type.scope) return type.scope;
  return `${type.name} only; vacant land not included.`;
}

function formatSigned(pct) {
  if (typeof pct !== "number") return null;
  const direction = pct > 0 ? "up" : pct < 0 ? "down" : "flat";
  const text = `${pct > 0 ? "+" : ""}${pct.toFixed(1)}%`;
  return { direction, text };
}

function formatMoney(value) {
  return typeof value === "number" ? money.format(value) : "—";
}

function formatCount(value) {
  return typeof value === "number" ? counts.format(value) : "—";
}

function formatPercent(value) {
  return typeof value === "number" ? `${value.toFixed(1)}%` : "—";
}

function formatOneDecimal(value) {
  return typeof value === "number" ? value.toFixed(1) : "—";
}

function formatIndex(value) {
  return typeof value === "number" ? value.toFixed(1) : "—";
}

function supplyNote(value) {
  if (typeof value !== "number") return null;
  if (value < 5) return "Favors sellers";
  if (value <= 6) return "Balanced";
  return "Favors buyers";
}

function affordabilityNote(value) {
  if (typeof value !== "number") return null;
  if (value > 100) return "More than enough income for the median home";
  if (value < 100) return "Median income falls short of the median home";
  return "Median income exactly covers the median home";
}

function SourceNote({ propertyLabel }) {
  return (
    <p className="stats-source">
      {SOURCE}
      <span className="stats-property-type">{propertyLabel}</span>
    </p>
  );
}

function TypePicker({ types, selectedId, onChange }) {
  return (
    <>
      <fieldset className="type-switch">
        <legend>Property type</legend>
        <div className="type-switch__options" role="presentation">
          {types.map((type) => (
            <div className="type-switch__option" key={type.id}>
              <input
                className="sr-only"
                type="radio"
                name="property-type"
                id={`property-type-${type.id}`}
                value={type.id}
                checked={selectedId === type.id}
                onChange={() => onChange(type.id)}
              />
              <label htmlFor={`property-type-${type.id}`}>{type.name}</label>
            </div>
          ))}
        </div>
      </fieldset>
      <div className="type-select-wrap">
        <label htmlFor="property-type-select">Property type</label>
        <select
          id="property-type-select"
          value={selectedId ?? ""}
          onChange={(event) => onChange(event.target.value)}
        >
          {types.map((type) => (
            <option key={type.id} value={type.id}>
              {type.name}
            </option>
          ))}
        </select>
      </div>
    </>
  );
}

function ChangeChip({ change }) {
  if (!change) return null;
  const spoken =
    change.direction === "up" ? "Up " : change.direction === "down" ? "Down " : "No change ";
  return (
    <span className={`stat-delta stat-delta--${change.direction}`}>
      <span className="sr-only">{spoken}</span>
      {change.text}
    </span>
  );
}

function CountyTile({ label, metric, format, emphasize, priorLabel, yearLabel, note }) {
  const parts = metricParts(metric);
  const monthChange = formatSigned(parts.monthOverMonth);
  const yearChange = formatSigned(parts.yearOverYear);

  return (
    <div className={`stat-tile${emphasize ? " stat-tile--price stat-tile--feature" : ""}`}>
      <dt className="stat-tile__label">{label}</dt>
      <dd>
        <span className="stat-tile__value">{format(parts.current)}</span>
        {typeof parts.prior === "number" ? (
          <p className="stat-prior">
            {priorLabel}: {format(parts.prior)}
            {monthChange ? (
              <>
                {" "}
                <ChangeChip change={monthChange} />
                <span className="sr-only"> versus {priorLabel}</span>
              </>
            ) : null}
          </p>
        ) : null}
        {yearChange ? (
          <p className="stat-prior">
            vs {yearLabel}: <ChangeChip change={yearChange} />
          </p>
        ) : null}
        {note ? <p className="stat-note">{note}</p> : null}
      </dd>
    </div>
  );
}

function MetricTiles({ metrics, priorLabel, yearLabel, emphasizePrice }) {
  const supply = supplyNote(metricParts(metrics.monthsSupply).current);
  const affordability = affordabilityNote(metricParts(metrics.housingAffordabilityIndex).current);
  const fields = [
    ["Median sales price", metrics.medianSalesPrice, formatMoney, emphasizePrice],
    ["Closed sales", metrics.closedSales, formatCount, false],
    ["Median days on market", metrics.medianDaysOnMarket, formatCount, false],
    ["% of list price received", metrics.percentOfListPriceReceived, formatPercent, false],
    ["Median price per sq ft", metrics.medianPricePerSqFt, formatMoney, false],
    ["Pending sales", metrics.pendingSales, formatCount, false],
    ["New listings", metrics.newListings, formatCount, false],
    ["Active inventory", metrics.activeInventory, formatCount, false],
    ["Months supply", metrics.monthsSupply, formatOneDecimal, false, supply],
    ["Housing Affordability Index", metrics.housingAffordabilityIndex, formatIndex, false, affordability],
  ];

  return (
    <dl className="stat-grid">
      {fields.map(([label, metric, format, emphasize, note]) => (
        <CountyTile
          key={label}
          label={label}
          metric={metric}
          format={format}
          emphasize={emphasize}
          priorLabel={priorLabel}
          yearLabel={yearLabel}
          note={note}
        />
      ))}
    </dl>
  );
}

function noSales(area) {
  return area.closedSales === 0 || area.medianSalesPrice == null;
}

function areaMoney(area) {
  return noSales(area) ? "No sales" : formatMoney(area.medianSalesPrice);
}

function areaMonths(area) {
  return noSales(area) ? "—" : formatOneDecimal(area.monthsSupply);
}

function areaPlain(value, format) {
  return typeof value === "number" ? format(value) : "—";
}

const AREA_COLUMNS = [
  ["Median price", (area) => areaMoney(area)],
  ["Closed", (area) => formatCount(area.closedSales)],
  ["Median DOM", (area) => areaPlain(area.medianDaysOnMarket, formatCount)],
  ["% of list", (area) => areaPlain(area.percentOfListPriceReceived, formatPercent)],
  ["$/sq ft", (area) => areaPlain(area.medianPricePerSqFt, formatMoney)],
  ["Pending", (area) => formatCount(area.pendingSales)],
  ["New listings", (area) => formatCount(area.newListings)],
  ["Active", (area) => formatCount(area.activeInventory)],
  ["Months supply", (area) => areaMonths(area)],
];

function AreaTable({ areas }) {
  return (
    <div className="area-table-wrap">
      <table className="area-table">
        <caption className="sr-only">Single-family homes by area</caption>
        <thead>
          <tr>
            <th scope="col">Area</th>
            {AREA_COLUMNS.map(([label]) => (
              <th key={label} scope="col">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {areas.map((area) => (
            <tr key={area.code} id={`area-${area.code}`}>
              <th scope="row">
                <span className="area-code">{area.code}</span>
                {area.name}
              </th>
              {AREA_COLUMNS.map(([label, format]) => (
                <td key={label}>{format(area)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AreaCards({ areas }) {
  return (
    <div className="area-list">
      {areas.map((area) => (
        <article className="area-block" key={area.code} id={`area-card-${area.code}`}>
          <h3>
            <span className="area-code">{area.code}</span>
            {area.name}
          </h3>
          <dl className="area-card-grid">
            {AREA_COLUMNS.map(([label, format]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{format(area)}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </div>
  );
}

function PriceChart({ areas }) {
  const rows = areas
    .map((area) => ({
      id: area.code,
      name: area.name,
      price: area.medianSalesPrice,
    }))
    .filter((row) => typeof row.price === "number")
    .sort((a, b) => b.price - a.price || a.name.localeCompare(b.name));

  if (rows.length === 0) return null;

  const max = Math.max(...rows.map((row) => row.price));

  return (
    <ul className="price-chart">
      {rows.map((row) => {
        const width = Math.max((row.price / max) * 100, 2);
        return (
          <li key={row.id}>
            <span className="price-chart__name">{row.name}</span>
            <span className="price-chart__track" aria-hidden="true">
              <span className="price-chart__bar" style={{ width: `${width}%` }} />
            </span>
            <span className="price-chart__value">{formatMoney(row.price)}</span>
          </li>
        );
      })}
    </ul>
  );
}

export default function MarketStats() {
  const { period, isExampleData } = marketStats;
  const types = shownTypes(marketStats);
  const fallbackId = types.some((type) => type.id === marketStats.defaultType)
    ? marketStats.defaultType
    : types[0]?.id;
  const [searchParams, setSearchParams] = useSearchParams();
  const requested = searchParams.get("type");
  const selectedId = types.some((type) => type.id === requested) ? requested : fallbackId;
  const selected = types.find((type) => type.id === selectedId) ?? null;
  const propertyLabel = scopeLabel(selected);
  const groups = (selected?.groups ?? []).filter((group) => group.visible !== false && group.metrics);
  const county = selected?.county ?? null;
  const areas = selected?.areas ?? [];
  const priorLabel = `${period.priorMonth} ${period.priorYear}`;
  const yearLabel = `${period.yearAgoMonth} ${period.yearAgoYear}`;
  const periodLabel = `${period.month} ${period.year} data`;

  function chooseType(id) {
    if (!types.some((type) => type.id === id)) return;
    const next = new URLSearchParams(searchParams);
    next.set("type", id);
    setSearchParams(next);
  }

  useEffect(() => {
    const previous = document.title;
    document.title = "Putnam County Market Stats | Gary Bishop, REALTOR®";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <>
      {isExampleData ? (
        <div className="example-banner">
          <strong>PREVIEW - EXAMPLE DATA</strong>
          <p>Sample numbers for review only. These are not real market statistics.</p>
        </div>
      ) : null}

      <header className="stats-hero">
        <div className="container">
          <p className="stats-hero__eyebrow">Putnam County · Local housing market</p>
          <h1>Market Stats</h1>
          <p className="stats-period">{periodLabel}</p>
          <p className="stats-updates">{marketStats.updateNote}</p>
          {types.length > 0 ? (
            <TypePicker types={types} selectedId={selectedId} onChange={chooseType} />
          ) : null}
          {propertyLabel ? (
            <p className="stats-property-type stats-property-type--hero" aria-live="polite">
              {propertyLabel}
            </p>
          ) : null}
          <p className="stats-lede">
            Median prices, sales, and inventory for Palatka and the rest of Putnam County.
            Choose a property type to see that set of homes.
          </p>
        </div>
      </header>

      {county ? (
        <section className="section stats-section" aria-labelledby="county-heading">
          <div className="container">
            <div className="section-head">
              <h2 id="county-heading">{county.name} at a glance</h2>
              <p>
                {period.month} {period.year} compared with {priorLabel}, and with {yearLabel}.
                Countywide {selected.name.toLowerCase()}.
              </p>
            </div>
            <MetricTiles
              metrics={county.metrics}
              priorLabel={priorLabel}
              yearLabel={yearLabel}
              emphasizePrice
            />
            <SourceNote propertyLabel={propertyLabel} />
          </div>
        </section>
      ) : null}

      {groups.length > 0 ? (
        <section className="section stats-section" aria-labelledby="groups-heading">
          <div className="container">
            <div className="section-head">
              <h2 id="groups-heading">Putnam County at a glance</h2>
              <p>
                {period.month} {period.year} compared with {priorLabel}, and with {yearLabel} where
                that comparison was published. Manufactured homes and mobile homes are reported
                separately.
              </p>
            </div>
            <div className="type-columns">
              {groups.map((group) => (
                <article className="type-column" key={group.id}>
                  <h3>{group.name}</h3>
                  <MetricTiles
                    metrics={group.metrics}
                    priorLabel={priorLabel}
                    yearLabel={yearLabel}
                    emphasizePrice
                  />
                  <SourceNote propertyLabel={propertyLabel} />
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section stats-section stats-explain" aria-labelledby="explain-heading">
        <div className="container">
          <div className="section-head">
            <h2 id="explain-heading">How to read two of these numbers</h2>
            <p>The rest of the measures are counts or prices. These two need a sentence of context.</p>
          </div>
          <div className="explainer-grid">
            <article className="explainer">
              <h3>Housing Affordability Index</h3>
              <p>
                A reading of 100 means a family earning the median income can exactly afford the
                median-priced home with 20% down. Above 100, that family has more than enough
                income. Below 100, their income falls short of the median-priced home.
              </p>
              <p>
                For sellers, the index is a read on the buyer pool. When it sits above 100, more
                local households can qualify for a typical home, which supports pricing near
                recent sales. When it sits below 100, fewer buyers can afford the median price.
                A list price above what those buyers can pay narrows the pool, and the home can
                take longer to sell.
              </p>
            </article>
            <article className="explainer">
              <h3>Months supply</h3>
              <p>
                Months supply is how long it would take to sell every home currently listed if
                no new homes came on the market. About 5 to 6 months is a balanced market.
                Higher than that favors buyers, because there is more to choose from. Lower than
                that favors sellers, because buyers are competing for fewer homes.
              </p>
            </article>
          </div>
        </div>
      </section>

      {areas.length > 0 ? (
        <section className="section stats-section" aria-labelledby="chart-heading">
          <div className="container">
            <div className="section-head">
              <h2 id="chart-heading">Median sales price by area</h2>
              <p>
                {periodLabel}. Single-family homes. Bar length is this month’s median sales price
                where there was a sale. Longer means a higher median, not more homes sold.
              </p>
            </div>
            <PriceChart areas={areas} />
            <SourceNote propertyLabel={propertyLabel} />
          </div>
        </section>
      ) : null}

      {areas.length > 0 ? (
        <section className="section stats-section stats-areas" aria-labelledby="areas-heading">
          <div className="container">
            <div className="section-head">
              <h2 id="areas-heading">By area</h2>
              <p>
                {periodLabel}. Single-family homes, using the market report’s areas with everyday
                names. Areas with only a few sales can swing a lot month to month.
              </p>
            </div>
            <AreaTable areas={areas} />
            <AreaCards areas={areas} />
            <SourceNote propertyLabel={propertyLabel} />
          </div>
        </section>
      ) : null}

      {selected && areas.length === 0 && groups.length > 0 ? (
        <section className="section stats-section">
          <div className="container">
            <div className="section-head">
              <h2>By area</h2>
              <p>
                The area breakdown is for single-family homes. Choose Single-family homes to see
                Putnam County by area. Manufactured and mobile home figures above are countywide.
              </p>
            </div>
          </div>
        </section>
      ) : null}

      {!county && groups.length === 0 && areas.length === 0 ? (
        <section className="section stats-section">
          <div className="container">
            <p>Market statistics for this month are not posted yet.</p>
          </div>
        </section>
      ) : null}

      <section className="section section--form stats-section" aria-labelledby="sell-heading">
        <div className="container">
          <div className="section-head center">
            <h2 id="sell-heading">Selling a home in Putnam County?</h2>
            <p>
              These figures describe the property type selected above. Vacant land is not
              included. For a free home value estimate on your home, tell Gary a little about it.
            </p>
          </div>
          <div className="stats-cta">
            <a className="btn btn-primary" href="/#home-value">
              Get My Free Home Value
            </a>
            <a className="btn btn-line" href="tel:3869169896">
              Call 386-916-9896
            </a>
          </div>
          <p className="stats-cta__who">
            Gary Bishop, REALTOR®
            <span>Coldwell Banker Ben Bates, Inc., REALTORS®</span>
            <a href="tel:3869169896">386-916-9896</a>
          </p>
        </div>
      </section>
    </>
  );
}
