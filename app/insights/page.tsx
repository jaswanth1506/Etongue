import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { SHAPAnalysis } from "@/components/shap-analysis"
import { ModelComparison } from "@/components/model-comparison"
import { FeatureHeatmap } from "@/components/feature-heatmap"

export default function InsightsPage() {
  return (
    <div className="flex h-screen bg-background">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader
          title="Model Insights"
          description="SHAP analysis, model comparisons, and feature importance visualization"
        />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* SHAP Analysis */}
            <SHAPAnalysis />

            {/* Model Comparison */}
            <ModelComparison />

            {/* Feature Heatmap */}
            <FeatureHeatmap />
          </div>
        </main>
      </div>
    </div>
  )
}
