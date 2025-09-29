"use client"

import { useState } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { SearchFilters } from "@/components/search-filters"
import { PCAScatterPlot } from "@/components/pca-scatter-plot"
import { SampleDataTable } from "@/components/sample-data-table"

export default function ExplorerPage() {
  const [resultCount, setResultCount] = useState(247)

  const handleFiltersChange = (filters: any) => {
    console.log("[v0] Filters changed:", filters)
    // Here you would apply filters and update result count
    // For demo purposes, we'll just simulate a change
    setResultCount(Math.floor(Math.random() * 300) + 50)
  }

  const handleExport = () => {
    console.log("[v0] Exporting data...")
    // Here you would trigger data export
  }

  const handleCompare = (selectedIds: string[]) => {
    console.log("[v0] Comparing samples:", selectedIds)
    // Here you would open comparison view
  }

  return (
    <div className="flex h-screen bg-background">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader title="Data Explorer" description="Search, filter, and analyze historical sample data" />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Search and Filters */}
            <SearchFilters onFiltersChange={handleFiltersChange} onExport={handleExport} resultCount={resultCount} />

            {/* PCA Analysis */}
            <PCAScatterPlot />

            {/* Data Table */}
            <SampleDataTable onCompare={handleCompare} />
          </div>
        </main>
      </div>
    </div>
  )
}
