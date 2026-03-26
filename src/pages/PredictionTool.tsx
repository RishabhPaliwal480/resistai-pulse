import { useState } from "react";
import { BACTERIA, INFECTIONS, ANTIBIOTICS, INDIAN_STATES, CITIES, predictResistance, getContributingFactors } from "@/data/demoData";
import { useCases } from "@/context/CaseContext";
import { toast } from "sonner";
import { Brain, Upload, Save, Lightbulb, BarChart3, ChevronDown, X, Check } from "lucide-react";

export default function PredictionTool() {
  const { addCase } = useCases();
  const [form, setForm] = useState({
    patientName: "", age: "", gender: "Male", infection: "", bacteria: "", state: "", city: "",
    previousAntibiotics: [] as string[], labFile: null as File | null,
  });
  const [results, setResults] = useState<ReturnType<typeof predictResistance> | null>(null);
  const [factors, setFactors] = useState<ReturnType<typeof getContributingFactors> | null>(null);
  const [loading, setLoading] = useState(false);
  const [abDropdown, setAbDropdown] = useState(false);
  const [bacteriaSearch, setBacteriaSearch] = useState("");

  const filteredBacteria = BACTERIA.filter(b => b.toLowerCase().includes(bacteriaSearch.toLowerCase()));

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.bacteria || !form.infection || !form.state) {
      toast.error("Please fill required fields: Infection, Bacteria, and State");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const r = predictResistance({
        bacteria: form.bacteria, state: form.state,
        previousAntibiotics: form.previousAntibiotics,
        infectionType: form.infection, age: parseInt(form.age) || 35,
      });
      const f = getContributingFactors({
        bacteria: form.bacteria, state: form.state,
        previousAntibiotics: form.previousAntibiotics, age: parseInt(form.age) || 35,
      });
      setResults(r);
      setFactors(f);
      setLoading(false);
      toast.success("Resistance prediction complete!");
    }, 1500);
  };

  const handleSave = () => {
    if (!results) return;
    const best = results[0];
    addCase({
      id: `C${Date.now().toString().slice(-4)}`,
      patientName: form.patientName || "Anonymous Patient",
      age: parseInt(form.age) || 35,
      gender: form.gender,
      infection: form.infection,
      bacteria: form.bacteria,
      city: form.city || "Unknown",
      state: form.state,
      date: new Date().toISOString().split("T")[0],
      status: results.some(r => r.resistance > 80) ? "critical" : "completed",
      topResistant: results[results.length - 1].antibiotic,
      resistanceLevel: results[results.length - 1].resistance,
      recommendedAntibiotic: best.antibiotic,
    });
    toast.success("Case saved to your records!");
  };

  const toggleAb = (ab: string) => {
    setForm(f => ({
      ...f,
      previousAntibiotics: f.previousAntibiotics.includes(ab)
        ? f.previousAntibiotics.filter(a => a !== ab)
        : [...f.previousAntibiotics, ab],
    }));
  };

  const cities = CITIES[form.state] || [];

  return (
    <div className="max-w-[1400px] mx-auto p-4 md:p-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Brain className="w-7 h-7 text-primary" />
        <div>
          <h1 className="text-2xl font-bold">AI Resistance Prediction Tool</h1>
          <p className="text-sm text-muted-foreground">Enter patient & infection data to predict antibiotic resistance probabilities</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        <form onSubmit={handlePredict} className="lg:col-span-2 space-y-4">
          <div className="stat-card space-y-4">
            <h3 className="font-semibold text-sm flex items-center gap-2">Patient Information</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Patient Name</label>
                <input value={form.patientName} onChange={e => setForm(f => ({ ...f, patientName: e.target.value }))}
                  className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring" placeholder="e.g., Rajesh Kumar" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Age *</label>
                <input type="number" value={form.age} onChange={e => setForm(f => ({ ...f, age: e.target.value }))}
                  className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring" placeholder="45" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Gender</label>
              <select value={form.gender} onChange={e => setForm(f => ({ ...f, gender: e.target.value }))}
                className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring">
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>
          </div>

          <div className="stat-card space-y-4">
            <h3 className="font-semibold text-sm">Infection Details</h3>
            <div>
              <label className="block text-xs font-medium mb-1">Infection Type *</label>
              <select value={form.infection} onChange={e => setForm(f => ({ ...f, infection: e.target.value }))}
                className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring">
                <option value="">Select infection...</option>
                {INFECTIONS.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Bacteria (Suspected/Confirmed) *</label>
              <div className="relative">
                <input value={bacteriaSearch || form.bacteria}
                  onChange={e => { setBacteriaSearch(e.target.value); setForm(f => ({ ...f, bacteria: "" })); }}
                  onFocus={() => setBacteriaSearch(form.bacteria)}
                  className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Search bacteria..." />
                {bacteriaSearch && !form.bacteria && (
                  <div className="absolute z-10 mt-1 w-full bg-card border border-border rounded-lg shadow-lg max-h-40 overflow-auto">
                    {filteredBacteria.map(b => (
                      <button key={b} type="button" onClick={() => { setForm(f => ({ ...f, bacteria: b })); setBacteriaSearch(""); }}
                        className="w-full text-left px-3 py-2 text-sm hover:bg-accent">{b}</button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">State *</label>
                <select value={form.state} onChange={e => setForm(f => ({ ...f, state: e.target.value, city: "" }))}
                  className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="">Select state...</option>
                  {INDIAN_STATES.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">City</label>
                <select value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                  className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-ring">
                  <option value="">Select city...</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="stat-card space-y-3">
            <h3 className="font-semibold text-sm">Previous Antibiotic Usage</h3>
            <div className="relative">
              <button type="button" onClick={() => setAbDropdown(!abDropdown)}
                className="w-full border border-input rounded-lg px-3 py-2 text-sm bg-background text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-ring">
                <span className="text-muted-foreground">
                  {form.previousAntibiotics.length ? `${form.previousAntibiotics.length} selected` : "Select antibiotics..."}
                </span>
                <ChevronDown className="w-4 h-4" />
              </button>
              {abDropdown && (
                <div className="absolute z-10 mt-1 w-full bg-card border border-border rounded-lg shadow-lg max-h-48 overflow-auto">
                  {ANTIBIOTICS.slice(0, 10).map(ab => (
                    <button key={ab} type="button" onClick={() => toggleAb(ab)}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-accent flex items-center gap-2">
                      <div className={`w-4 h-4 rounded border flex items-center justify-center ${form.previousAntibiotics.includes(ab) ? "bg-primary border-primary" : "border-input"}`}>
                        {form.previousAntibiotics.includes(ab) && <Check className="w-3 h-3 text-primary-foreground" />}
                      </div>
                      {ab}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {form.previousAntibiotics.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {form.previousAntibiotics.map(ab => (
                  <span key={ab} className="inline-flex items-center gap-1 px-2 py-1 bg-accent text-accent-foreground rounded text-xs">
                    {ab} <X className="w-3 h-3 cursor-pointer" onClick={() => toggleAb(ab)} />
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="stat-card">
            <label className="block text-xs font-medium mb-2">Upload Lab Report (optional)</label>
            <div className="border-2 border-dashed border-input rounded-lg p-4 text-center cursor-pointer hover:border-primary/50 transition-colors">
              <Upload className="w-6 h-6 mx-auto text-muted-foreground mb-2" />
              <input type="file" className="hidden" id="labFile" onChange={e => setForm(f => ({ ...f, labFile: e.target.files?.[0] || null }))} />
              <label htmlFor="labFile" className="cursor-pointer text-sm text-muted-foreground">
                {form.labFile ? form.labFile.name : "Click to upload lab report (PDF, CSV)"}
              </label>
            </div>
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2">
            {loading ? (
              <><div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" /> Analyzing...</>
            ) : (
              <><Brain className="w-5 h-5" /> Predict Resistance</>
            )}
          </button>
        </form>

        <div className="lg:col-span-3 space-y-4">
          {!results && !loading && (
            <div className="stat-card flex flex-col items-center justify-center h-64 text-center">
              <BarChart3 className="w-12 h-12 text-muted-foreground/40 mb-3" />
              <p className="text-muted-foreground font-medium">Fill in patient data and click "Predict Resistance"</p>
              <p className="text-xs text-muted-foreground mt-1">AI analysis will appear here with confidence scores</p>
            </div>
          )}

          {loading && (
            <div className="stat-card flex flex-col items-center justify-center h-64">
              <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
              <p className="text-sm font-medium">Running AI resistance analysis...</p>
              <p className="text-xs text-muted-foreground mt-1">Analyzing regional patterns, bacterial profiles & patient history</p>
            </div>
          )}

          {results && !loading && (
            <>
              <div className="stat-card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold flex items-center gap-2"><BarChart3 className="w-4 h-4 text-primary" /> Resistance Probability</h3>
                  <button onClick={handleSave} className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-medium hover:opacity-90">
                    <Save className="w-3.5 h-3.5" /> Save Case
                  </button>
                </div>
                <div className="space-y-3">
                  {results.map(r => (
                    <div key={r.antibiotic}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="font-medium">{r.antibiotic}</span>
                        <div className="flex items-center gap-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            r.recommendation === "Recommended" ? "bg-success/10 text-success" :
                            r.recommendation === "Consider" ? "bg-info/10 text-info" :
                            r.recommendation === "Use with caution" ? "bg-warning/10 text-warning" :
                            "bg-destructive/10 text-destructive"
                          }`}>{r.recommendation}</span>
                          <span className="font-bold w-12 text-right">{r.resistance}%</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                          <div className="h-full rounded-full transition-all duration-1000"
                            style={{
                              width: `${r.resistance}%`,
                              backgroundColor: r.resistance > 70 ? "hsl(0,72%,51%)" : r.resistance > 40 ? "hsl(38,92%,50%)" : "hsl(142,60%,40%)"
                            }} />
                        </div>
                        <span className="text-xs text-muted-foreground w-16">±{r.confidence}% CI</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="stat-card">
                <h3 className="font-semibold flex items-center gap-2 mb-4">
                  <Lightbulb className="w-4 h-4 text-primary" /> Smart Recommendations
                </h3>
                <div className="space-y-3">
                  {results.filter(r => r.resistance < 35).slice(0, 3).map((r, i) => (
                    <div key={r.antibiotic} className="p-3 rounded-lg bg-accent/50 border border-border">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">{i + 1}</span>
                        <span className="font-semibold text-sm">{r.antibiotic}</span>
                        <span className="badge-success ml-auto">Recommended</span>
                      </div>
                      <p className="text-xs text-muted-foreground ml-8">
                        Resistance: {r.resistance}% • Confidence: {r.confidence}% •
                        {r.antibiotic === "Meropenem" ? " Dose: 1-2g IV q8h" :
                         r.antibiotic === "Colistin" ? " Dose: 9 MU loading, 4.5 MU q12h" :
                         r.antibiotic === "Nitrofurantoin" ? " Dose: 100mg PO BID x 5 days" :
                         r.antibiotic === "Piperacillin-Tazobactam" ? " Dose: 4.5g IV q6-8h" :
                         " Standard dosing per guidelines"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {factors && (
                <div className="stat-card">
                  <h3 className="font-semibold flex items-center gap-2 mb-4">
                    <Brain className="w-4 h-4 text-primary" /> Key Contributing Factors (Explainability)
                  </h3>
                  <div className="space-y-3">
                    {factors.map(f => (
                      <div key={f.factor}>
                        <div className="flex justify-between text-sm mb-1">
                          <span>{f.factor}</span>
                          <span className={`text-xs font-medium ${f.direction === "increases" ? "text-destructive" : "text-muted-foreground"}`}>
                            {f.direction === "increases" ? "↑ Increases" : "— Neutral"} resistance
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full transition-all duration-700"
                            style={{ width: `${f.impact}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-4 p-2 bg-accent/50 rounded-lg">
                    💡 These factors are derived from ICMR AMR surveillance data, regional antibiograms, and patient history analysis. Higher impact scores indicate stronger influence on the prediction.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
