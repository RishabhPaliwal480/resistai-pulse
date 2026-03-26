import { useState, useMemo } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import { INDIAN_STATES, BACTERIA, RESISTANCE_DB } from "@/data/demoData";
import { Map as MapIcon, Filter } from "lucide-react";
import "leaflet/dist/leaflet.css";

const ANTIBIOTICS_FILTER = ["Ciprofloxacin", "Amoxicillin", "Ceftriaxone", "Meropenem", "Colistin", "Azithromycin"];

export default function ResistanceHeatmap() {
  const [bacteria, setBacteria] = useState("Escherichia coli");
  const [antibiotic, setAntibiotic] = useState("Ciprofloxacin");
  const [year, setYear] = useState(2026);

  const stateData = useMemo(() => {
    return INDIAN_STATES.map(s => {
      const matches = RESISTANCE_DB.filter(d =>
        d.state === s.name && d.bacteria === bacteria && d.antibiotic === antibiotic && d.year === year
      );
      const avg = matches.length ? Math.round(matches.reduce((a, b) => a + b.resistance, 0) / matches.length) : null;
      return { ...s, resistance: avg };
    });
  }, [bacteria, antibiotic, year]);

  const getColor = (val: number | null) => {
    if (val === null) return "#94a3b8";
    if (val >= 70) return "#ef4444";
    if (val >= 50) return "#f59e0b";
    if (val >= 30) return "#3b82f6";
    return "#22c55e";
  };

  const getRadius = (val: number | null) => {
    if (val === null) return 8;
    if (val >= 70) return 18;
    if (val >= 50) return 14;
    return 10;
  };

  return (
    <div className="max-w-[1400px] mx-auto p-4 md:p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <MapIcon className="w-7 h-7 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">Resistance Heatmap – India</h1>
          <p className="text-sm text-muted-foreground">Interactive state-level antibiotic resistance visualization</p>
        </div>
      </div>

      <div className="stat-card mb-4">
        <div className="flex flex-wrap items-center gap-3">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <select value={bacteria} onChange={e => setBacteria(e.target.value)}
            className="border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring">
            {BACTERIA.slice(0, 5).map(b => <option key={b} value={b}>{b}</option>)}
          </select>
          <select value={antibiotic} onChange={e => setAntibiotic(e.target.value)}
            className="border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring">
            {ANTIBIOTICS_FILTER.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
          <select value={year} onChange={e => setYear(Number(e.target.value))}
            className="border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring">
            {[2022, 2023, 2024, 2025, 2026].map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3 stat-card p-0 overflow-hidden" style={{ height: "520px" }}>
          <MapContainer center={[22.5, 79]} zoom={5} style={{ height: "100%", width: "100%" }}
            scrollWheelZoom={true} attributionControl={false}>
            <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
            {stateData.map(s => (
              <CircleMarker key={s.name} center={[s.lat, s.lng]}
                radius={getRadius(s.resistance)}
                pathOptions={{ fillColor: getColor(s.resistance), fillOpacity: 0.8, color: getColor(s.resistance), weight: 2, opacity: 1 }}>
                <Popup>
                  <div className="text-sm min-w-[180px]">
                    <p className="font-bold text-base mb-1">{s.name}</p>
                    <p className="text-gray-600">{bacteria}</p>
                    <p className="text-gray-600 mb-2">{antibiotic} resistance:</p>
                    <p className="text-2xl font-bold" style={{ color: getColor(s.resistance) }}>
                      {s.resistance !== null ? `${s.resistance}%` : "No data"}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">Year: {year}</p>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>

        <div className="space-y-4">
          <div className="stat-card">
            <h3 className="font-semibold text-sm mb-3">Color Legend</h3>
            <div className="space-y-2">
              {[
                { color: "#ef4444", label: "High (≥70%)", desc: "Avoid empirical use" },
                { color: "#f59e0b", label: "Moderate (50-69%)", desc: "Use with caution" },
                { color: "#3b82f6", label: "Low-Moderate (30-49%)", desc: "Consider" },
                { color: "#22c55e", label: "Low (<30%)", desc: "Recommended" },
              ].map(l => (
                <div key={l.label} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full shrink-0" style={{ backgroundColor: l.color }} />
                  <div>
                    <p className="text-xs font-medium">{l.label}</p>
                    <p className="text-xs text-muted-foreground">{l.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="stat-card">
            <h3 className="font-semibold text-sm mb-3">Top Resistance States</h3>
            <div className="space-y-2">
              {stateData
                .filter(s => s.resistance !== null)
                .sort((a, b) => (b.resistance ?? 0) - (a.resistance ?? 0))
                .slice(0, 6)
                .map(s => (
                  <div key={s.name} className="flex items-center justify-between">
                    <span className="text-xs">{s.name}</span>
                    <span className="text-xs font-bold" style={{ color: getColor(s.resistance) }}>
                      {s.resistance}%
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
