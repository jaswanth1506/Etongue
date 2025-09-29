"use client"

import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { AuditLogs } from "@/components/audit-logs"
import { SampleDataTable } from "@/components/sample-data-table"
import { Suspense } from "react"
import { ErrorBoundary } from "@/components/error-boundary"

function TableLoader() {
  return (
    <div className="animate-pulse">
      <div className="h-96 bg-muted rounded-lg flex items-center justify-center">
        <div className="text-center space-y-2">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="text-sm text-muted-foreground">Loading data...</p>
        </div>
      </div>
    </div>
  )
}

export default function HistoryPage() {
  return (
    <ErrorBoundary>
      <div className="flex h-screen bg-background">
        <DashboardSidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <DashboardHeader
            title="History & Audit"
            description="Past samples, audit logs, and system activity tracking"
          />
          <main className="flex-1 overflow-auto p-6">
            <div className="max-w-7xl mx-auto space-y-6">
              {/* Sample History */}
              <ErrorBoundary>
                <Suspense fallback={<TableLoader />}>
                  <SampleDataTable />
                </Suspense>
              </ErrorBoundary>

              {/* Audit Logs */}
              <ErrorBoundary>
                <Suspense fallback={<TableLoader />}>
                  <AuditLogs />
                </Suspense>
              </ErrorBoundary>
            </div>
          </main>
        </div>
      </div>
    </ErrorBoundary>
  )
}
