import { useEffect, useMemo, useState } from "react";
import CityMap from "./components/CityMap";
import Score from "./components/Score";
import { applyFilters, BANDS, LOCALITIES, livability, rentYield, type Filters, type Locality, type Need } from "./lib/localities";

const NEEDS: { key: Need; label: string }[] = [
  { key: "schools", label: "Good schools" },
  { key: "hospitals", label: "Hospitals nearby" },
  { key: "connectivity", label: "Well connected" },
];

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const fromHash = () => LOCALITIES.find((l) => l.name === decodeURIComponent(window.location.hash.slice(1))) ?? null;

export default function App() {
  const [filters, setFilters] = useState<Filters>({ query: "", maxPrice: 12000, maxMetroKm: 10, needs: [], sort: "price" });
  const [selected, setSelected] = useState<Locality | null>(fromHash);
  const [compare, setCompare] = useState<Locality[]>([]);

  const results = useMemo(() => applyFilters(LOCALITIES, filters), [filters]);
  const visible = useMemo(() => new Set(results.map((l) => l.name)), [results]);

  // Keep the selected locality in the URL so a view can be shared.
  useEffect(() => {
    const h = selected ? `#${encodeURIComponent(selected.name)}` : " ";
    window.history.replaceState(null, "", h);
  }, [selected]);

  const update = <K extends keyof Filters>(k: K, v: Filters[K]) => setFilters((f) => ({ ...f, [k]: v }));
  const toggleNeed = (n: Need) => update("needs", filters.needs.includes(n) ? filters.needs.filter((x) => x !== n) : [...filters.needs, n]);
  const toggleCompare = (l: Locality) =>
    setCompare((c) => (c.some((x) => x.name === l.name) ? c.filter((x) => x.name !== l.name) : c.length < 2 ? [...c, l] : [c[1], l]));

  return (
    <div className="app">
      <aside className="side">
        <header className="brand">
          <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="13" r="9" fill="#22577a" /><circle cx="16" cy="13" r="3.5" fill="#f28c28" /><path d="M16 22v7" stroke="#22577a" strokeWidth="3" strokeLinecap="round" /></svg>
          <div>
            <h1>Lucknow Locality Explorer</h1>
            <p>Compare 18 neighbourhoods by price, rent, metro access and amenities.</p>
          </div>
        </header>

        <div className="filters">
          <label className="search">
            <span className="sr-only">Search localities</span>
            <input type="search" placeholder="Search a locality or zone" value={filters.query} onChange={(e) => update("query", e.target.value)} />
          </label>
          <label className="range-field">
            <span>Budget per sq ft <b>up to {rupees(filters.maxPrice)}</b></span>
            <input type="range" min={4000} max={12000} step={250} value={filters.maxPrice} onChange={(e) => update("maxPrice", Number(e.target.value))} />
          </label>
          <label className="range-field">
            <span>Metro station <b>within {filters.maxMetroKm} km</b></span>
            <input type="range" min={0.5} max={10} step={0.5} value={filters.maxMetroKm} onChange={(e) => update("maxMetroKm", Number(e.target.value))} />
          </label>
          <div className="needs" role="group" aria-label="Must have">
            {NEEDS.map((n) => (
              <button key={n.key} type="button" aria-pressed={filters.needs.includes(n.key)} onClick={() => toggleNeed(n.key)}>{n.label}</button>
            ))}
          </div>
          <label className="sort">
            <span>Sort by</span>
            <select value={filters.sort} onChange={(e) => update("sort", e.target.value as Filters["sort"])}>
              <option value="price">Lowest price</option>
              <option value="rentYield">Highest rental yield</option>
              <option value="metro">Closest to metro</option>
              <option value="livability">Best amenities</option>
            </select>
          </label>
        </div>

        <p className="count" aria-live="polite">{results.length} of {LOCALITIES.length} localities match</p>
        <ul className="list">
          {results.map((l) => (
            <li key={l.name}>
              <button className={`row${selected?.name === l.name ? " active" : ""}`} onClick={() => setSelected(l)}>
                <span className="swatch" style={{ background: BANDS.find((b) => l.pricePerSqft < b.max)?.color }} />
                <span className="row-main">
                  <b>{l.name}</b>
                  <small>{l.zone} · metro {l.metroKm} km · yield {rentYield(l).toFixed(1)}%</small>
                </span>
                <span className="row-price">{rupees(l.pricePerSqft)}<small>/sq ft</small></span>
              </button>
            </li>
          ))}
          {results.length === 0 && (
            <li className="none">No locality fits every filter. Raise the budget or allow a longer metro distance.</li>
          )}
        </ul>
        <p className="disclaimer">Prices, rents and scores are illustrative demo figures, not market data.</p>
      </aside>

      <main className="stage">
        <CityMap all={LOCALITIES} visible={visible} selected={selected} onSelect={setSelected} />

        <div className="legend" aria-label="Price per sq ft">
          {BANDS.map((b) => <span key={b.label}><i style={{ background: b.color }} />{b.label}</span>)}
        </div>

        {selected && (
          <section className="detail" aria-labelledby="detail-h">
            <button className="close" aria-label="Close details" onClick={() => setSelected(null)}>×</button>
            <h2 id="detail-h">{selected.name}</h2>
            <p className="note">{selected.note}</p>
            <dl className="kpis">
              <div><dt>Median price</dt><dd>{rupees(selected.pricePerSqft)}<small>/sq ft</small></dd></div>
              <div><dt>2 BHK rent</dt><dd>{rupees(selected.rent2bhk)}<small>/mo</small></dd></div>
              <div><dt>Rental yield</dt><dd>{rentYield(selected).toFixed(1)}%</dd></div>
              <div><dt>Metro</dt><dd>{selected.metroKm} km</dd></div>
            </dl>
            <Score label="Schools" value={selected.schools} />
            <Score label="Hospitals" value={selected.hospitals} />
            <Score label="Connectivity" value={selected.connectivity} />
            <button className="primary" onClick={() => toggleCompare(selected)}>
              {compare.some((c) => c.name === selected.name) ? "Remove from comparison" : "Add to comparison"}
            </button>
          </section>
        )}

        {compare.length > 0 && (
          <section className="compare" aria-label="Comparison">
            <table>
              <thead>
                <tr><th scope="col">Compare</th>{compare.map((c) => <th scope="col" key={c.name}>{c.name}</th>)}</tr>
              </thead>
              <tbody>
                <tr><th scope="row">Price / sq ft</th>{compare.map((c) => <td key={c.name}>{rupees(c.pricePerSqft)}</td>)}</tr>
                <tr><th scope="row">2 BHK rent</th>{compare.map((c) => <td key={c.name}>{rupees(c.rent2bhk)}</td>)}</tr>
                <tr><th scope="row">Rental yield</th>{compare.map((c) => <td key={c.name}>{rentYield(c).toFixed(1)}%</td>)}</tr>
                <tr><th scope="row">Metro</th>{compare.map((c) => <td key={c.name}>{c.metroKm} km</td>)}</tr>
                <tr><th scope="row">Amenities</th>{compare.map((c) => <td key={c.name}>{livability(c).toFixed(1)} / 5</td>)}</tr>
              </tbody>
            </table>
            <button className="link" onClick={() => setCompare([])}>Clear comparison</button>
          </section>
        )}
      </main>
    </div>
  );
}
