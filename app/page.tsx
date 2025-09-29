"use client"

import { Suspense } from "react"
import { ErrorBoundary } from "@/components/error-boundary"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { OverviewStats } from "@/components/overview-stats"
import { AuthenticityChart } from "@/components/authenticity-chart"
import { TrendChart } from "@/components/trend-chart"
import { SupplierLeaderboard } from "@/components/supplier-leaderboard"
import { RecentAlerts } from "@/components/recent-alerts"
import { SensorPlots } from "@/components/sensor-plots"

function SectionLoader() {
  return (
    <div className="animate-pulse">
      <div className="h-32 bg-muted rounded-lg"></div>
    </div>
  )
}

export default function DashboardPage() {
  return (
    <ErrorBoundary>
      <div className="flex h-screen bg-background">
        <Suspense fallback={<div className="w-64 bg-card border-r border-border animate-pulse"></div>}>
          <DashboardSidebar />
        </Suspense>
        <div className="flex-1 flex flex-col overflow-hidden">
          <Suspense fallback={<div className="h-16 bg-card border-b border-border animate-pulse"></div>}>
            <DashboardHeader
              title="Overview"
              description="Advanced analytics, supplier tracking, and real-time sensor monitoring"
            />
          </Suspense>
          <main className="flex-1 overflow-auto p-6 bg-background">
            <div className="max-w-7xl mx-auto space-y-8">
              {/* Key Statistics */}
              <Suspense fallback={<SectionLoader />}>
                <OverviewStats />
              </Suspense>

              {/* Sensor Plots Section */}
              <Suspense fallback={<SectionLoader />}>
                <SensorPlots />
              </Suspense>

              {/* Charts Row */}
              <div className="grid gap-6 md:grid-cols-2">
                <Suspense fallback={<SectionLoader />}>
                  <AuthenticityChart />
                </Suspense>
                <Suspense fallback={<SectionLoader />}>
                  <TrendChart />
                </Suspense>
              </div>

              {/* Supplier and Alerts Row */}
              <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <Suspense fallback={<SectionLoader />}>
                    <SupplierLeaderboard />
                  </Suspense>
                </div>
                <Suspense fallback={<SectionLoader />}>
                  <RecentAlerts />
                </Suspense>
              </div>
            </div>
          </main>
        </div>
      </div>
    </ErrorBoundary>
  )
}
