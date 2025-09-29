import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { ReportGenerator } from "@/components/report-generator"

export default function ReportsPage() {
  return (
    <div className="flex h-screen bg-background">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader
          title="Reports"
          description="Generate PDF/Excel reports with analysis results and blockchain verification"
        />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto">
            <ReportGenerator />
          </div>
        </main>
      </div>
    </div>
  )
}
