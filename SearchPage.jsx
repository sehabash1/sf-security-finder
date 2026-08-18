import { useState, useMemo } from "react";
import GuardBadge from "./GuardBadge";
import { guards, SPECIALTIES, NEIGHBORHOODS } from "../data/guards";

export default function SearchPage({ onSelectGuard }) {
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [neighborhood, setNeighborhood] = useState("All");
  const [armedOnly, setArmedOnly] = useState(false);
  const [sortBy, setSortBy] = useState("rating");

  const filtered = useMemo(() => {
    let list = guards.filter((g) => {
      const matchesQuery = query.trim() === "" ||
        g.name.toLowerCase().includes(query.toLowerCase()) ||
        g.specialties.some((s) => s.toLowerCase().includes(query.toLowerCase()));
      const matchesSpecialty = specialty === "All" || g.specialties.includes(specialty);
      const matchesNeighborhood = neighborhood === "All" || g.neighborhood === neighborhood;
      const matchesArmed = !armedOnly || g.armed;
      return matchesQuery && matchesSpecialty && matchesNeighborhood && matchesArmed;
    });
    if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === "priceLow") list = [...list].sort((a, b) => a.hourlyRate - b.hourlyRate);
    if (sortBy === "priceHigh") list = [...list].sort((a, b) => b.hourlyRate - a.hourlyRate);
    if (sortBy === "experience") list = [...list].sort((a, b) => b.yearsExperience - a.yearsExperience);
    return list;
  }, [query, specialty, neighborhood, armedOnly, sortBy]);

  return (
    <div className="max-w-6xl mx-auto px-6 pb-16">
      {/* Hero */}
      <div className="pt-14 pb-10">
        <p className="font-mono text-[11px] tracking-widest uppercase mb-3" style={{ color: "var(--brass)" }}>
          San Francisco &middot; Licensed & Verified
        </p>
        <h1 className="font-display font-semibold text-[40px] leading-[1.1] max-w-xl" style={{ color: "var(--ink)" }}>
          Find a security guard you can actually trust.
        </h1>
        <p className="mt-4 text-[15px] max-w-lg" style={{ color: "var(--slate)" }}>
          Every guard on this platform carries a current California BSIS Guard Card.
          We verify the license, not just the résumé.
        </p>
      </div>

      {/* Search bar */}
      <div className="bg-white rounded-xl border border-[color:var(--slate)]/15 shadow-sm p-4 flex flex-wrap gap-3 items-center">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or specialty…"
          className="flex-1 min-w-[200px] px-3 py-2.5 rounded-lg border text-[14px] outline-none focus:ring-2"
          style={{ borderColor: "rgba(20,33,61,0.15)", "--tw-ring-color": "var(--brass)" }}
        />
        <select value={specialty} onChange={(e) => setSpecialty(e.target.value)}
          className="px-3 py-2.5 rounded-lg border text-[14px] outline-none" style={{ borderColor: "rgba(20,33,61,0.15)" }}>
          <option>All</option>
          {SPECIALTIES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select value={neighborhood} onChange={(e) => setNeighborhood(e.target.value)}
          className="px-3 py-2.5 rounded-lg border text-[14px] outline-none" style={{ borderColor: "rgba(20,33,61,0.15)" }}>
          <option>All</option>
          {NEIGHBORHOODS.map((n) => <option key={n}>{n}</option>)}
        </select>
        <label className="flex items-center gap-2 text-[13px] px-1" style={{ color: "var(--ink)" }}>
          <input type="checkbox" checked={armedOnly} onChange={(e) => setArmedOnly(e.target.checked)} />
          Armed only
        </label>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2.5 rounded-lg border text-[14px] outline-none ml-auto" style={{ borderColor: "rgba(20,33,61,0.15)" }}>
          <option value="rating">Highest rated</option>
          <option value="priceLow">Price: low to high</option>
          <option value="priceHigh">Price: high to low</option>
          <option value="experience">Most experienced</option>
        </select>
      </div>

      <p className="mt-6 mb-4 text-[13px]" style={{ color: "var(--slate)" }}>
        {filtered.length} guard{filtered.length !== 1 ? "s" : ""} available
      </p>

      {/* Results grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20" style={{ color: "var(--slate)" }}>
          <p className="font-display text-lg mb-1">No guards match those filters.</p>
          <p className="text-sm">Try widening your search — remove a filter and try again.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((g) => (
            <GuardBadge key={g.id} guard={g} onClick={() => onSelectGuard(g.id)} />
          ))}
        </div>
      )}
    </div>
  );
}
