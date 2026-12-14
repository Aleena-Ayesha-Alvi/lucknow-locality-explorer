# Lucknow Locality Explorer

An interactive, map-first React + TypeScript app for comparing 18 Lucknow neighbourhoods by price per sq ft, 2 BHK rent, rental yield, metro distance and amenity scores.

**Live demo:** https://aleena-ayesha-alvi.github.io/lucknow-locality-explorer/

> The figures are **illustrative demo data**, not market data. Locality coordinates are approximate.

## Features

- **Interactive Leaflet map:** each locality is a marker sized and coloured by price band, with a legend and hover tooltips. Selecting a locality flies the map to it.
- **Live filters:**
  - text search by locality or zone
  - budget and metro-distance sliders
  - must-have toggles for schools, hospitals and connectivity
  - four sort orders
  The map dims localities that don't match.
- **Detail card:** key figures and 1–5 amenity scores for the selected locality.
- **Side-by-side comparison** of any two localities.
- **Shareable URLs:** the selected locality is kept in the URL hash.
- **Accessibility and layout:**
  - keyboard-friendly controls
  - `aria-pressed` toggles
  - an `aria-live` result count
  - a responsive layout that stacks the list above the map on mobile

## Tech

React 19 · TypeScript · Vite · Leaflet / React-Leaflet · CARTO + OpenStreetMap tiles · Vitest · GitHub Pages

## Run

```bash
npm install
npm run dev
npm test       # filter, search, sort and band logic
npm run build
```
