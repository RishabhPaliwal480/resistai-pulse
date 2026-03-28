import { useAuth } from "@/context/AuthContext";
import QuickStats from "@/components/dashboard/QuickStats";
import QuickAnalyzer from "@/components/dashboard/QuickAnalyzer";
import ResistancePredictionWidget from "@/components/dashboard/ResistancePredictionWidget";
import SmartRecommendations from "@/components/dashboard/SmartRecommendations";
import AntibiogramWidget from "@/components/dashboard/AntibiogramWidget";
import MDRORiskCard from "@/components/dashboard/MDRORiskCard";
import AWaReCard from "@/components/dashboard/AWaReCard";
import DrugInteractionCard from "@/components/dashboard/DrugInteractionCard";
import DeEscalationCard from "@/components/dashboard/DeEscalationCard";
import OutbreakTicker from "@/components/dashboard/OutbreakTicker";
import BenchmarkingWidget from "@/components/dashboard/BenchmarkingWidget";
import DiagnosticStewardshipCard from "@/components/dashboard/DiagnosticStewardshipCard";
import RecentCases from "@/components/dashboard/RecentCases";
import DecisionSummary from "@/components/dashboard/DecisionSummary";
import MiniHeatmap from "@/components/dashboard/MiniHeatmap";
import AlertsWidget from "@/components/dashboard/AlertsWidget";
import ResistanceSummaryBars from "@/components/dashboard/ResistanceSummaryBars";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="max-w-[1400px] mx-auto p-4 md:p-6 space-y-5 animate-fade-in">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {user?.name} 👋</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Your AI-powered clinical decision support hub — analyze data, predict resistance, and get evidence-based recommendations.
        </p>
      </div>

      {/* 1. Quick Stats */}
      <QuickStats />

      {/* 2. Decision Support Summary */}
      <DecisionSummary />

      {/* 3. Outbreak Alerts */}
      <OutbreakTicker />

      {/* 4-5. Quick Analyzer + Instant Prediction */}
      <div className="grid lg:grid-cols-2 gap-4">
        <QuickAnalyzer />
        <ResistancePredictionWidget />
      </div>

      {/* 6-7. Smart Recommendations + Antibiogram */}
      <div className="grid lg:grid-cols-2 gap-4">
        <SmartRecommendations />
        <AntibiogramWidget />
      </div>

      {/* 8-10. MDRO + AWaRe + Drug Interactions */}
      <div className="grid md:grid-cols-3 gap-4">
        <MDRORiskCard />
        <AWaReCard />
        <DrugInteractionCard />
      </div>

      {/* 11. De-escalation + Diagnostics */}
      <div className="grid lg:grid-cols-2 gap-4">
        <DeEscalationCard />
        <DiagnosticStewardshipCard />
      </div>

      {/* 12. Hospital Benchmarking (full width) */}
      <BenchmarkingWidget />

      {/* 13-15. Mini Heatmap + Alerts + Recent Cases + Resistance Summary */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MiniHeatmap />
        <AlertsWidget />
        <RecentCases />
        <ResistanceSummaryBars />
      </div>
    </div>
  );
}
