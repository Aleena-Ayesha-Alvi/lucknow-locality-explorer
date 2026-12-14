export interface Locality {
  name: string;
  zone: string;
  lat: number;
  lng: number;
  pricePerSqft: number; // ₹, illustrative median
  rent2bhk: number; // ₹/month, illustrative
  metroKm: number; // to nearest metro station, approximate
  schools: number; // 1–5 access score
  hospitals: number; // 1–5
  connectivity: number; // 1–5
  note: string;
}

// Approximate coordinates; prices, rents and scores are illustrative demo figures, not market data.
export const LOCALITIES: Locality[] = [
  { name: "Hazratganj", zone: "Central", lat: 26.8500, lng: 80.9462, pricePerSqft: 12000, rent2bhk: 32000, metroKm: 0.4, schools: 5, hospitals: 5, connectivity: 5, note: "The commercial heart of the city, with limited new housing." },
  { name: "Gomti Nagar", zone: "East", lat: 26.8560, lng: 81.0050, pricePerSqft: 9000, rent2bhk: 26000, metroKm: 2.0, schools: 5, hospitals: 5, connectivity: 4, note: "Planned sectors, malls and offices; popular with families." },
  { name: "Vibhuti Khand", zone: "East", lat: 26.8640, lng: 80.9990, pricePerSqft: 9500, rent2bhk: 27000, metroKm: 2.5, schools: 4, hospitals: 4, connectivity: 4, note: "Office and hotel district inside Gomti Nagar." },
  { name: "Gomti Nagar Extension", zone: "East", lat: 26.8120, lng: 81.0280, pricePerSqft: 7500, rent2bhk: 21000, metroKm: 6.0, schools: 4, hospitals: 3, connectivity: 3, note: "Newer high-rise societies and the cricket stadium." },
  { name: "Mahanagar", zone: "North", lat: 26.8770, lng: 80.9530, pricePerSqft: 8500, rent2bhk: 22000, metroKm: 1.5, schools: 4, hospitals: 4, connectivity: 4, note: "Established residential area with good markets." },
  { name: "Indira Nagar", zone: "East", lat: 26.8790, lng: 80.9960, pricePerSqft: 7500, rent2bhk: 20000, metroKm: 1.0, schools: 4, hospitals: 4, connectivity: 5, note: "Dense, central-east neighbourhood on the metro line." },
  { name: "Aliganj", zone: "North", lat: 26.8930, lng: 80.9400, pricePerSqft: 7000, rent2bhk: 19000, metroKm: 2.0, schools: 5, hospitals: 3, connectivity: 4, note: "Known for coaching institutes and schools." },
  { name: "Jankipuram", zone: "North", lat: 26.9270, lng: 80.9440, pricePerSqft: 5000, rent2bhk: 14000, metroKm: 4.0, schools: 3, hospitals: 3, connectivity: 3, note: "Affordable and growing, popular with first-time buyers." },
  { name: "Sushant Golf City", zone: "South", lat: 26.7740, lng: 80.9950, pricePerSqft: 6500, rent2bhk: 18000, metroKm: 7.0, schools: 4, hospitals: 3, connectivity: 3, note: "Township with a golf course on Sultanpur Road." },
  { name: "Ashiana", zone: "South", lat: 26.7880, lng: 80.9150, pricePerSqft: 5500, rent2bhk: 15000, metroKm: 5.0, schools: 3, hospitals: 3, connectivity: 3, note: "Quiet residential colonies near the airport side." },
  { name: "Alambagh", zone: "South", lat: 26.8130, lng: 80.9030, pricePerSqft: 6000, rent2bhk: 16000, metroKm: 0.8, schools: 3, hospitals: 4, connectivity: 5, note: "Bus terminal and metro make it a transport hub." },
  { name: "Raebareli Road", zone: "South", lat: 26.7570, lng: 80.9420, pricePerSqft: 4500, rent2bhk: 12000, metroKm: 9.0, schools: 3, hospitals: 4, connectivity: 2, note: "Budget projects near the PGI medical campus." },
  { name: "Sultanpur Road", zone: "South-East", lat: 26.7700, lng: 81.0300, pricePerSqft: 4800, rent2bhk: 13000, metroKm: 10.0, schools: 2, hospitals: 2, connectivity: 3, note: "Expressway-side corridor with new townships." },
  { name: "Faizabad Road", zone: "East", lat: 26.8890, lng: 81.0200, pricePerSqft: 5200, rent2bhk: 14000, metroKm: 5.0, schools: 3, hospitals: 3, connectivity: 4, note: "Highway corridor with universities nearby." },
  { name: "Chinhat", zone: "East", lat: 26.8840, lng: 81.0560, pricePerSqft: 4200, rent2bhk: 11000, metroKm: 8.0, schools: 2, hospitals: 2, connectivity: 3, note: "Edge-of-city area with the lowest entry prices." },
  { name: "Kanpur Road", zone: "South-West", lat: 26.7950, lng: 80.8850, pricePerSqft: 5000, rent2bhk: 14000, metroKm: 3.0, schools: 3, hospitals: 3, connectivity: 4, note: "Long corridor towards the airport and Kanpur." },
  { name: "Vrindavan Yojana", zone: "South", lat: 26.7690, lng: 80.9620, pricePerSqft: 5500, rent2bhk: 15000, metroKm: 8.0, schools: 3, hospitals: 3, connectivity: 3, note: "Planned housing scheme with wide roads." },
  { name: "Rajajipuram", zone: "West", lat: 26.8420, lng: 80.8800, pricePerSqft: 5500, rent2bhk: 15000, metroKm: 3.5, schools: 4, hospitals: 3, connectivity: 3, note: "Older, settled residential area in the west." },
];

export type SortKey = "price" | "rentYield" | "metro" | "livability";
export type Need = "schools" | "hospitals" | "connectivity";

export interface Filters {
  query: string;
  maxPrice: number;
  maxMetroKm: number;
  needs: Need[];
  sort: SortKey;
}

/** Gross yield of a typical 1,100 sq ft 2 BHK at the locality median. */
export const rentYield = (l: Locality) => ((l.rent2bhk * 12) / (l.pricePerSqft * 1100)) * 100;
export const livability = (l: Locality) => (l.schools + l.hospitals + l.connectivity) / 3;

export function applyFilters(list: Locality[], f: Filters): Locality[] {
  const q = f.query.trim().toLowerCase();
  const out = list.filter(
    (l) =>
      (!q || l.name.toLowerCase().includes(q) || l.zone.toLowerCase().includes(q)) &&
      l.pricePerSqft <= f.maxPrice &&
      l.metroKm <= f.maxMetroKm &&
      f.needs.every((n) => l[n] >= 4),
  );
  const by: Record<SortKey, (a: Locality, b: Locality) => number> = {
    price: (a, b) => a.pricePerSqft - b.pricePerSqft,
    rentYield: (a, b) => rentYield(b) - rentYield(a),
    metro: (a, b) => a.metroKm - b.metroKm,
    livability: (a, b) => livability(b) - livability(a),
  };
  return out.sort(by[f.sort]);
}

/** Five price bands used for marker colour and the legend. */
export const BANDS = [
  { max: 5000, color: "#9fd3c7", label: "Under ₹5k" },
  { max: 6500, color: "#5fb3b3", label: "₹5k–6.5k" },
  { max: 8000, color: "#2f8a9e", label: "₹6.5k–8k" },
  { max: 10000, color: "#22577a", label: "₹8k–10k" },
  { max: Infinity, color: "#1b2a4a", label: "₹10k+" },
];
export const bandColor = (ppsf: number) => BANDS.find((b) => ppsf < b.max || b.max === Infinity)!.color;
