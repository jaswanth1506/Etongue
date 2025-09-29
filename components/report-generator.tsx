"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { FileText, Download, Shield, Calendar } from "lucide-react"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

interface ReportConfig {
  title: string
  format: "PDF" | "Excel"
  dateRange: {
    from: Date | undefined
    to: Date | undefined
  }
  includeRawPlots: boolean
  includeSHAP: boolean
  includeModelInfo: boolean
  includeAuditTrail: boolean
  includeRitualHash: boolean
  samples: string[]
  template: string
}

const reportTemplates = [
  "Standard Analysis Report",
  "Regulatory Compliance Report",
  "Supplier Quality Assessment",
  "Batch Certification Report",
  "Research Summary Report",
]

const recentReports = [
  {
    id: "RPT-2024-001",
    title: "Turmeric Batch Analysis - TUL-2024-001",
    format: "PDF",
    generated: "2024-01-15 14:30",
    status: "completed",
    size: "2.4 MB",
    ritualHash: "0x7f9a8b2c4d5e6f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5",
  },
  {
    id: "RPT-2024-002",
    title: "Monthly Supplier Report - January 2024",
    format: "Excel",
    generated: "2024-01-14 09:15",
    status: "completed",
    size: "5.7 MB",
    ritualHash: "0x8a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b",
  },
  {
    id: "RPT-2024-003",
    title: "Ashwagandha Quality Assessment",
    format: "PDF",
    generated: "2024-01-13 16:45",
    status: "processing",
    size: "1.8 MB",
    ritualHash: "0x9b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c",
  },
]

export function ReportGenerator() {
  const [config, setConfig] = useState<ReportConfig>({
    title: "",
    format: "PDF",
    dateRange: { from: undefined, to: undefined },
    includeRawPlots: true,
    includeSHAP: true,
    includeModelInfo: true,
    includeAuditTrail: false,
    includeRitualHash: true,
    samples: [],
    template: "Standard Analysis Report",
  })

  const [isGenerating, setIsGenerating] = useState(false)
  const [generationProgress, setGenerationProgress] = useState(0)

  const handleGenerate = () => {
    setIsGenerating(true)
    setGenerationProgress(0)

    // Simulate report generation
    const interval = setInterval(() => {
      setGenerationProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsGenerating(false)
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  const updateConfig = (key: keyof ReportConfig, value: any) => {
    setConfig((prev) => ({ ...prev, [key]: value }))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-chart-3/20 text-chart-3"
      case "processing":
        return "bg-chart-5/20 text-chart-5"
      case "failed":
        return "bg-destructive/20 text-destructive"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <FileText className="h-5 w-5 text-primary" />
            Generate Report
          </CardTitle>
          <CardDescription>Create PDF or Excel reports with analysis results</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Report Title</Label>
            <Input
              value={config.title}
              onChange={(e) => updateConfig("title", e.target.value)}
              placeholder="Enter report title..."
              className="bg-background"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Format</Label>
              <Select value={config.format} onValueChange={(value) => updateConfig("format", value as "PDF" | "Excel")}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PDF">PDF Report</SelectItem>
                  <SelectItem value="Excel">Excel Spreadsheet</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Template</Label>
              <Select value={config.template} onValueChange={(value) => updateConfig("template", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {reportTemplates.map((template) => (
                    <SelectItem key={template} value={template}>
                      {template}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Date Range</Label>
            <div className="flex gap-2">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "justify-start text-left font-normal",
                      !config.dateRange.from && "text-muted-foreground",
                    )}
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    {config.dateRange.from ? format(config.dateRange.from, "PPP") : "From date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComponent
                    mode="single"
                    selected={config.dateRange.from}
                    onSelect={(date) => updateConfig("dateRange", { ...config.dateRange, from: date })}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "justify-start text-left font-normal",
                      !config.dateRange.to && "text-muted-foreground",
                    )}
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    {config.dateRange.to ? format(config.dateRange.to, "PPP") : "To date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComponent
                    mode="single"
                    selected={config.dateRange.to}
                    onSelect={(date) => updateConfig("dateRange", { ...config.dateRange, to: date })}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="space-y-3">
            <Label>Include Sections</Label>
            <div className="space-y-2">
              {[
                { key: "includeRawPlots", label: "Raw Sensor Plots" },
                { key: "includeSHAP", label: "SHAP Analysis" },
                { key: "includeModelInfo", label: "Model Information" },
                { key: "includeAuditTrail", label: "Audit Trail" },
                { key: "includeRitualHash", label: "Ritual AI Verification" },
              ].map((option) => (
                <div key={option.key} className="flex items-center space-x-2">
                  <Checkbox
                    id={option.key}
                    checked={config[option.key as keyof ReportConfig] as boolean}
                    onCheckedChange={(checked) => updateConfig(option.key as keyof ReportConfig, checked)}
                  />
                  <Label htmlFor={option.key} className="text-sm">
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {isGenerating && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Generating report...</span>
                <span className="text-card-foreground">{generationProgress}%</span>
              </div>
              <Progress value={generationProgress} className="h-2" />
            </div>
          )}

          <Button onClick={handleGenerate} disabled={isGenerating || !config.title} className="w-full">
            {isGenerating ? "Generating..." : "Generate Report"}
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Recent Reports</CardTitle>
          <CardDescription>Previously generated analysis reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentReports.map((report) => (
              <div key={report.id} className="p-4 rounded-lg bg-accent/30 border border-border/50">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-card-foreground truncate">{report.title}</h4>
                    <p className="text-sm text-muted-foreground">{report.id}</p>
                  </div>
                  <Badge className={getStatusColor(report.status)}>{report.status}</Badge>
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                  <span>
                    {report.format} • {report.size}
                  </span>
                  <span>{report.generated}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Shield className="h-3 w-3" />
                    <span className="font-mono truncate max-w-[200px]">{report.ritualHash}</span>
                  </div>
                  <Button variant="outline" size="sm" disabled={report.status !== "completed"}>
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
