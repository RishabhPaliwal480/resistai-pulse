import { useCases } from "@/context/CaseContext";
import { useAuth } from "@/context/AuthContext";
import { ALERTS, OUTBREAK_ALERTS, getHospitalBenchmarks } from "@/data/demoData";
import { Link } from "react-router-dom";
import { useState } from "react";
import {
  Activity, AlertTriangle, Brain, TrendingUp, Users, ChevronRight, MapPin,
  ShieldAlert, Building2, Zap
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts";

export default function Dashboard() {
  const { user } = useAuth();
  const { cases } = useCases();
  const [benchBacteria, setBenchBacteria] = useState("Escherichia coli");

  const criticalCases = cases.filter(c => c.status === "critical").length;
  const todaysCases = cases.filter(c => c.date === "2026-03-26").length;

  const stats = [
    { label: "Today's Predictions", value: todaysCases || 12, icon: Brain, color: "text-primary" },
    { label: "Critical Alerts", value: criticalCases || 3, icon: AlertTriangle, color: "text-destructive" },
    { label: "Active Cases", value: cases.length, icon: Users, color: "text-info" },
    { label: "Avg Resistance", value: "62%", icon: TrendingUp, color: "text-warning" },
  ];

  const benchmarks = getHospitalBenchmarks(benchBacteria);
  const radarData = benchmarks.map(b => ({
    metric: b.metric.replace(" Resistance", ""),
    "SMS Hospital": b.hospital,
    "Rajasthan Avg": b.stateAvg,
    "ICMR National": b.nationalICMR,
    "WHO GLASS": b.whoGLASS,
  }));

  return (
    <div className="max-w-[1400px] mx-auto p-4 md:p-6 space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {user?.name} 👋</h1>
        <p className="text-muted-foreground text-sm mt-1">Here's your clinical resistance intelligence overview for today.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="stat-card">
            <div className="flex items-center gap-2 mb-2">
              <s.icon className={`w-5 h-5 ${s.color}`} />
              <span className="text-xs text-muted-foreground font-medium">{s.label}</span>
            </div>
            <p className="text-2xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Outbreak Early Warning */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Zap className="w-5 h-5 text-destructive" />
          <h2 className="font-semibold">Outbreak & Emerging Resistance Early Warning</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {OUTBREAK_ALERTS.slice(0, 3).map(ob => (
            <Link to={ob.severity === "critical" ? "/heatmap" : "/alerts"} key={ob.id}
              className="stat-card group hover:ring-2 hover:ring-destructive/20 transition-all">
              <div className="flex items-start gap-2">
                <AlertTriangle className={`w-4 h-4 mt-0.5 shrink-0 ${ob.severity === "critical" ? "text-destructive" : "text-warning"}`} />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className={ob.severity === "critical" ? "badge-danger" : "badge-warning"}>{ob.severity}</span>
                    <span className="text-xs font-bold text-destructive">{ob.change}</span>
                  </div>
                  <p className="text-sm font-medium leading-tight line-clamp-2">{ob.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{ob.time} • {ob.region}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Recent Patient Cases</h2>
            <Link to="/predict" className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
              New Prediction <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {cases.slice(0, 5).map(c => (
              <div key={c.id} className="stat-card flex items-center justify-between group cursor-pointer">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{c.patientName}</span>
                    <span className={c.status === "critical" ? "badge-danger" : c.status === "pending" ? "badge-warning" : "badge-success"}>
                      {c.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 truncate">
                    {c.bacteria} • {c.infection} • <MapPin className="w-3 h-3 inline" /> {c.city}, {c.state}
                  </p>
                </div>
                <div className="text-right shrink-0 ml-3">
                  <p className="text-sm font-semibold" style={{ color: c.resistanceLevel > 70 ? "hsl(0,72%,51%)" : c.resistanceLevel > 50 ? "hsl(38,92%,50%)" : "hsl(142,60%,40%)" }}>
                    {c.resistanceLevel}% R
                  </p>
                  <p className="text-xs text-muted-foreground">{c.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Urgent Alerts</h2>
            <Link to="/alerts" className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
              View All <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {ALERTS.slice(0, 4).map(a => (
              <Link to="/alerts" key={a.id} className="stat-card block group">
                <div className="flex items-start gap-2">
                  <Activity className={`w-4 h-4 mt-0.5 shrink-0 ${a.type === "critical" ? "text-destructive" : a.type === "warning" ? "text-warning" : "text-info"}`} />
                  <div className="min-w-0">
                    <p className="text-sm font-medium leading-tight">{a.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{a.time}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="stat-card">
            <h3 className="font-semibold text-sm mb-3">Quick Resistance Summary</h3>
            {[
              { ab: "Ciprofloxacin", val: 72 },
              { ab: "Meropenem", val: 24 },
              { ab: "Amoxicillin", val: 84 },
              { ab: "Nitrofurantoin", val: 15 },
            ].map(r => (
              <div key={r.ab} className="mb-2.5 last:mb-0">
                <div className="flex justify-between text-xs mb-1">
                  <span>{r.ab}</span>
                  <span className="font-medium">{r.val}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${r.val}%`,
                      backgroundColor: r.val > 70 ? "hsl(0,72%,51%)" : r.val > 40 ? "hsl(38,92%,50%)" : "hsl(142,60%,40%)"
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hospital Benchmarking Section */}
      <div>
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">Hospital Benchmarking – Sawai Man Singh Hospital, Jaipur</h2>
          </div>
          <select value={benchBacteria} onChange={e => setBenchBacteria(e.target.value)}
            className="border border-input rounded-lg px-3 py-1.5 text-xs bg-background focus:outline-none focus:ring-2 focus:ring-ring">
            <option value="Escherichia coli">E. coli</option>
            <option value="Klebsiella pneumoniae">K. pneumoniae</option>
          </select>
        </div>
        <div className="grid lg:grid-cols-2 gap-4">
          <div className="stat-card">
            <h3 className="font-semibold text-sm mb-3">Comparative Bar Chart</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={benchmarks} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" domain={[0, 100]} fontSize={10} tickFormatter={(v: number) => `${v}%`} />
                <YAxis type="category" dataKey="metric" fontSize={9} width={100} />
                <Tooltip formatter={(v: number) => `${v}%`} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Bar dataKey="hospital" name="SMS Hospital" fill="hsl(var(--primary))" radius={[0, 2, 2, 0]} />
                <Bar dataKey="stateAvg" name="Rajasthan" fill="hsl(38,92%,50%)" radius={[0, 2, 2, 0]} />
                <Bar dataKey="nationalICMR" name="ICMR" fill="hsl(210,80%,55%)" radius={[0, 2, 2, 0]} />
                <Bar dataKey="whoGLASS" name="WHO GLASS" fill="hsl(142,60%,40%)" radius={[0, 2, 2, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="stat-card">
            <h3 className="font-semibold text-sm mb-3">Radar Scorecard</h3>
            <ResponsiveContainer width="100%" height={260}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="metric" fontSize={9} />
                <PolarRadiusAxis domain={[0, 100]} fontSize={9} />
                <Radar name="SMS Hospital" dataKey="SMS Hospital" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.2} />
                <Radar name="WHO GLASS" dataKey="WHO GLASS" stroke="hsl(142,60%,40%)" fill="hsl(142,60%,40%)" fillOpacity={0.1} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
