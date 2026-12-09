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

function hasNumbers(metrics) {
  if (!metrics) return false;
  const values = [
    metrics.medianSalesPrice?.current,
    metrics.medianSalesPrice?.prior,
    metrics.closedSales,
    metrics.medianDaysOnMarket,
    metrics.percentOfListPriceReceived,
    metrics.medianPricePerSqFt,
    metrics.pendingSales,
    metrics.newListings,
    metrics.activeInventory?.current,
    metrics.activeInventory?.prior,
    metrics.monthsSupply,
    metrics.housingAffordabilityIndex,
  ];
  return values.some((value) => typeof value === "number");
}

function shownAreas(areas) {
  return (areas ?? []).filter((area) => area.visible !== false && hasNumbers(area.metrics));
}

function shownTypes(stats) {
  return (stats.propertyTypes ?? []).filter(
    (type) => type.visible !== false && shownAreas(type.areas).length > 0,
  );
}

function scopeLabel(type) {
  if (!type) return "";
  if (type.scope) return type.scope;
  return `${type.name} only; vacant land not included.`;
}

function formatChange(current, prior) {
  if (typeof current !== "number" || typeof prior !== "number" || prior === 0) return null;
  const pct = ((current - prior) / prior) * 100;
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
  if (typeof value !== "number") return "—";
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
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

function ComparedValue({ current, prior, priorLabel, format, showChange }) {
  const change = showChange ? formatChange(current, prior) : null;
  return (
    <>
      <div className="stat-now-row">
        <span className="stat-tile__value">{format(current)}</span>
        <ChangeChip change={change} />
      </div>
      <p className="stat-prior">
        {priorLabel}: {format(prior)}
      </p>
    </>
  );
}

function MetricTiles({ metrics, priorLabel, emphasizePrice }) {
  const price = metrics.medianSalesPrice ?? {};
  const inventory = metrics.activeInventory ?? {};
  const supply = supplyNote(metrics.monthsSupply);
  const affordability = affordabilityNote(metrics.housingAffordabilityIndex);

  return (
    <dl className="stat-grid">
      <div className={`stat-tile stat-tile--price${emphasizePrice ? " stat-tile--feature" : ""}`}>
        <dt className="stat-tile__label">Median sales price</dt>
        <dd>
          <ComparedValue
            current={price.current}
            prior={price.prior}
            priorLabel={priorLabel}
            format={formatMoney}
            showChange
          />
        </dd>
      </div>

      <div className="stat-tile">
        <dt className="stat-tile__label">Closed sales</dt>
        <dd className="stat-tile__value">{formatCount(metrics.closedSales)}</dd>
      </div>

      <div className="stat-tile">
        <dt className="stat-tile__label">Median days on market</dt>
        <dd className="stat-tile__value">{formatCount(metrics.medianDaysOnMarket)}</dd>
      </div>

      <div className="stat-tile">
        <dt className="stat-tile__label">% of list price received</dt>
        <dd className="stat-tile__value">{formatPercent(metrics.percentOfListPriceReceived)}</dd>
      </div>

      <div className="stat-tile">
        <dt className="stat-tile__label">Median price per sq ft</dt>
        <dd className="stat-tile__value">{formatMoney(metrics.medianPricePerSqFt)}</dd>
      </div>

      <div className="stat-tile">
        <dt className="stat-tile__label">Pending sales</dt>
        <dd className="stat-tile__value">{formatCount(metrics.pendingSales)}</dd>
      </div>

      <div className="stat-tile">
        <dt className="stat-tile__label">New listings</dt>
        <dd className="stat-tile__value">{formatCount(metrics.newListings)}</dd>
      </div>

      <div className="stat-tile">
        <dt className="stat-tile__label">Active inventory</dt>
        <dd>
          <ComparedValue
            current={inventory.current}
            prior={inventory.prior}
            priorLabel={priorLabel}
            format={formatCount}
            showChange
          />
        </dd>
      </div>

      <div className="stat-tile">
        <dt className="stat-tile__label">Months supply</dt>
        <dd>
          <span className="stat-tile__value">{formatOneDecimal(metrics.monthsSupply)}</span>
          {supply ? <p className="stat-note">{supply}</p> : null}
        </dd>
      </div>

      <div className="stat-tile">
        <dt className="stat-tile__label">Housing Affordability Index</dt>
        <dd>
          <span className="stat-tile__value">{formatIndex(metrics.housingAffordabilityIndex)}</span>
          {affordability ? <p className="stat-note">{affordability}</p> : null}
        </dd>
      </div>
    </dl>
  );
}

function PriceChart({ areas }) {
  const rows = areas
    .map((area) => ({
      id: area.id,
      name: area.name,
      price: area.metrics?.medianSalesPrice?.current,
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
  const visible = shownAreas(selected?.areas);
  const county = visible.find((area) => area.summary) ?? null;
  const towns = visible.filter((area) => !area.summary);
  const priorLabel = `${period.priorMonth} ${period.priorYear}`;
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
          <p className="stats-updates">These figures update monthly.</p>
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
                {period.month} {period.year} compared with {priorLabel}. County-wide{" "}
                {selected.name.toLowerCase()} figures cover every community, including areas
                that do not have their own breakout below.
              </p>
            </div>
            <MetricTiles metrics={county.metrics} priorLabel={priorLabel} emphasizePrice />
            <SourceNote propertyLabel={propertyLabel} />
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

      {towns.length > 0 ? (
        <section className="section stats-section" aria-labelledby="chart-heading">
          <div className="container">
            <div className="section-head">
              <h2 id="chart-heading">Median sales price by area</h2>
              <p>
                {periodLabel}. Bar length is this month’s median sales price. Longer means a
                higher median, not more homes sold.
              </p>
            </div>
            <PriceChart areas={towns} />
            <SourceNote propertyLabel={propertyLabel} />
          </div>
        </section>
      ) : null}

      {towns.length > 0 ? (
        <section className="section stats-section stats-areas" aria-labelledby="areas-heading">
          <div className="container">
            <div className="section-head">
              <h2 id="areas-heading">By area</h2>
              <p>
                {period.month} {period.year} compared with {priorLabel}. A community is listed
                here only when figures for {selected.name.toLowerCase()} were published.
              </p>
            </div>
            <nav className="stats-jump" aria-label="Areas">
              {towns.map((area) => (
                <a key={area.id} href={`#${area.id}`}>
                  {area.name}
                </a>
              ))}
            </nav>
            <div className="area-list">
              {towns.map((area) => (
                <article key={area.id} className="area-block" id={area.id}>
                  <h3>{area.name}</h3>
                  <MetricTiles metrics={area.metrics} priorLabel={priorLabel} />
                  <SourceNote propertyLabel={propertyLabel} />
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {!county && towns.length === 0 ? (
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
