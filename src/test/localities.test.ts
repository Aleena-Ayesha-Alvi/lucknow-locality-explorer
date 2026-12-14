import { describe, expect, it } from "vitest";
import { applyFilters, bandColor, LOCALITIES, livability, rentYield, type Filters } from "../lib/localities";

const base: Filters = { query: "", maxPrice: 20000, maxMetroKm: 20, needs: [], sort: "price" };

describe("applyFilters", () => {
  it("returns every locality with open filters, cheapest first", () => {
    const r = applyFilters(LOCALITIES, base);
    expect(r).toHaveLength(LOCALITIES.length);
    expect(r[0].pricePerSqft).toBeLessThanOrEqual(r[1].pricePerSqft);
  });
  it("filters by budget and metro distance", () => {
    const r = applyFilters(LOCALITIES, { ...base, maxPrice: 6000, maxMetroKm: 4 });
    expect(r.every((l) => l.pricePerSqft <= 6000 && l.metroKm <= 4)).toBe(true);
    expect(r.map((l) => l.name)).toContain("Alambagh");
  });
  it("requires a score of 4+ for each selected need", () => {
    const r = applyFilters(LOCALITIES, { ...base, needs: ["schools", "hospitals"] });
    expect(r.every((l) => l.schools >= 4 && l.hospitals >= 4)).toBe(true);
  });
  it("searches by name or zone, case-insensitively", () => {
    expect(applyFilters(LOCALITIES, { ...base, query: "gomti" }).map((l) => l.name)).toEqual(["Gomti Nagar Extension", "Gomti Nagar"]);
    expect(applyFilters(LOCALITIES, { ...base, query: "NORTH" })).toHaveLength(3);
  });
  it("sorts by rental yield, highest first", () => {
    const r = applyFilters(LOCALITIES, { ...base, sort: "rentYield" });
    expect(rentYield(r[0])).toBeGreaterThanOrEqual(rentYield(r[r.length - 1]));
  });
});

describe("helpers", () => {
  it("averages the livability scores", () => {
    expect(livability(LOCALITIES[0])).toBe(5);
  });
  it("assigns the darkest band to the most expensive localities", () => {
    expect(bandColor(12000)).toBe("#1b2a4a");
    expect(bandColor(4200)).toBe("#9fd3c7");
  });
});
