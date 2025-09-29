"use client"

import { useState, useCallback, useMemo } from "react"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { FileUpload } from "@/components/file-upload"
import { SampleInputForm } from "@/components/sample-input-form"
import { SensorPlots } from "@/components/sensor-plots"
import { AIAnalysisResults } from "@/components/ai-analysis-results"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Play, RotateCcw, Download, Share, AlertCircle } from "lucide-react"

interface FileMetadata {
  name: string
  size: number
  type: string
  rowCount?: number
  columnCount?: number
  dataPreview?: any[]
  isValid: boolean
  errors: string[]
}

interface AnalysisResult {
  herbIdentified: string
  purityPercentage: number
  adulterationFlag: boolean
  confidenceScore: number
  authenticityScore: number
  topPredictions: Array<{
    herb: string
    confidence: number
    probability: number
  }>
  detectedIssues: Array<{
    type: "contamination" | "adulteration" | "quality" | "purity"
    severity: "low" | "medium" | "high" | "critical"
    description: string
    confidence: number
  }>
  sensorAnalysis: {
    rfSignal: {
      strength: number
      frequency: number
      anomalies: string[]
    }
    nirSpectrum: {
      peaks: number[]
      baseline: number
      quality: "excellent" | "good" | "fair" | "poor"
    }
    voltammogram: {
      currentPeak: number
      potential: number
      stability: number
    }
  }
  ayurvedicProperties: {
    rasa: string[]
    virya: string
    vipaka: string
    prabhava: string
  }
  recommendations: string[]
  processingTime: number
  ritualHash: string
}

const performAIAnalysis = async (file: File, metadata: FileMetadata, formData: any): Promise<AnalysisResult> => {
  // Convert file to base64 for API transmission
  const fileData = await new Promise<string>((resolve) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.readAsDataURL(file)
  })

  const response = await fetch("/api/analyze-sample", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      fileData,
      metadata,
      sampleInfo: formData,
    }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || "Analysis failed")
  }

  const result = await response.json()
  return result.analysis
}

export default function TestingPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [hasResults, setHasResults] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [fileMetadata, setFileMetadata] = useState<FileMetadata | null>(null)
  const [formData, setFormData] = useState<any>(null)
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [analysisStage, setAnalysisStage] = useState("")
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [analysisError, setAnalysisError] = useState<string | null>(null)

  const handleFileUpload = useCallback((file: File, metadata: FileMetadata) => {
    console.log("[v0] File uploaded:", file.name, metadata)
    setUploadedFile(file)
    setFileMetadata(metadata)
    setAnalysisError(null)
  }, [])

  const handleFormSubmit = useCallback((data: any) => {
    console.log("[v0] Form submitted:", data)
    setFormData(data)
  }, [])

  const startAnalysis = useCallback(async () => {
    if (!uploadedFile || !fileMetadata?.isValid) {
      alert("Please upload a valid sensor data file first")
      return
    }

    setIsAnalyzing(true)
    setHasResults(false)
    setAnalysisProgress(0)
    setAnalysisError(null)
    setAnalysisResult(null)

    const stages = [
      { name: "Preprocessing sensor data", duration: 800 },
      { name: "RF signal analysis", duration: 1200 },
      { name: "NIR spectrum processing", duration: 1500 },
      { name: "Voltammogram analysis", duration: 1000 },
      { name: "AI model inference", duration: 2000 },
      { name: "Generating results", duration: 500 },
    ]

    try {
      let currentProgress = 0
      let stageIndex = 0

      // Start the actual AI analysis in the background
      const analysisPromise = performAIAnalysis(uploadedFile, fileMetadata, formData)

      const processStage = () => {
        return new Promise<void>((resolve) => {
          if (stageIndex < stages.length) {
            const stage = stages[stageIndex]
            setAnalysisStage(stage.name)

            const stageProgress = 100 / stages.length
            const progressIncrement = stageProgress / (stage.duration / 100)

            const stageInterval = setInterval(() => {
              currentProgress += progressIncrement
              setAnalysisProgress(Math.min(currentProgress, (stageIndex + 1) * stageProgress))

              if (currentProgress >= (stageIndex + 1) * stageProgress) {
                clearInterval(stageInterval)
                stageIndex++
                setTimeout(() => {
                  if (stageIndex < stages.length) {
                    processStage().then(resolve)
                  } else {
                    resolve()
                  }
                }, 200)
              }
            }, 100)
          } else {
            resolve()
          }
        })
      }

      // Run progress simulation and actual analysis concurrently
      await Promise.all([processStage(), analysisPromise.then((result) => setAnalysisResult(result))])

      setIsAnalyzing(false)
      setHasResults(true)
      setAnalysisStage("Analysis complete")
      setAnalysisProgress(100)
    } catch (error) {
      console.error("[v0] Analysis error:", error)
      setIsAnalyzing(false)
      setAnalysisStage("Analysis failed")
      setAnalysisError(error instanceof Error ? error.message : "Unknown error occurred")
    }
  }, [uploadedFile, fileMetadata, formData])

  const resetAnalysis = useCallback(() => {
    setIsAnalyzing(false)
    setHasResults(false)
    setAnalysisProgress(0)
    setAnalysisStage("")
    setUploadedFile(null)
    setFileMetadata(null)
    setFormData(null)
    setAnalysisResult(null)
    setAnalysisError(null)
  }, [])

  const downloadReport = useCallback(() => {
    if (!analysisResult) return

    console.log("[v0] Downloading analysis report...")
    const reportData = {
      timestamp: new Date().toISOString(),
      sample: {
        fileName: uploadedFile?.name,
        herbType: formData?.herbType,
        batchId: formData?.batchId,
        supplier: formData?.supplier,
      },
      results: analysisResult,
    }

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `herb-analysis-report-${new Date().toISOString().split("T")[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [analysisResult, uploadedFile, formData])

  const shareResults = useCallback(() => {
    console.log("[v0] Sharing analysis results...")
    if (navigator.share) {
      navigator.share({
        title: "E-Tongue Analysis Results",
        text: `Herb Analysis: ${analysisResult?.herbIdentified} - ${analysisResult?.authenticityScore}% authentic`,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert("Results link copied to clipboard!")
    }
  }, [analysisResult])

  const canStartAnalysis = useMemo(
    () => uploadedFile && fileMetadata?.isValid && !isAnalyzing,
    [uploadedFile, fileMetadata?.isValid, isAnalyzing],
  )

  return (
    <div className="flex h-screen bg-background">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader title="Live Testing" description="Real-time herb authenticity analysis and testing" />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Analysis Control Panel */}
            <Card className="bg-card border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-card-foreground">Analysis Control</CardTitle>
                    <CardDescription>Upload data and configure analysis parameters</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={startAnalysis}
                      disabled={!canStartAnalysis}
                      className="bg-primary hover:bg-primary/90"
                    >
                      <Play className="h-4 w-4 mr-2" />
                      Start Analysis
                    </Button>
                    <Button variant="outline" onClick={resetAnalysis}>
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Reset
                    </Button>
                  </div>
                </div>
              </CardHeader>
              {(isAnalyzing || hasResults || analysisError) && (
                <CardContent>
                  <div className="space-y-4">
                    {analysisError && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{analysisError}</AlertDescription>
                      </Alert>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge
                          className={
                            analysisError
                              ? "bg-destructive/20 text-destructive"
                              : isAnalyzing
                                ? "bg-primary/20 text-primary"
                                : "bg-chart-3/20 text-chart-3"
                          }
                        >
                          {analysisError ? "Failed" : isAnalyzing ? "Processing" : "Complete"}
                        </Badge>
                        {hasResults && analysisResult && (
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" onClick={downloadReport}>
                              <Download className="h-4 w-4 mr-2" />
                              Download Report
                            </Button>
                            <Button variant="outline" size="sm" onClick={shareResults}>
                              <Share className="h-4 w-4 mr-2" />
                              Share
                            </Button>
                          </div>
                        )}
                      </div>
                      <span className="text-sm text-muted-foreground">{Math.round(analysisProgress)}% complete</span>
                    </div>
                    <div className="space-y-2">
                      <Progress value={analysisProgress} className="h-2" />
                      <p className="text-sm text-muted-foreground">{analysisStage}</p>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Input Section */}
            <div className="grid gap-6 lg:grid-cols-2">
              <FileUpload onFileUpload={handleFileUpload} acceptedTypes={[".csv", ".json", ".xlsx"]} maxSize={25} />
              <SampleInputForm onSubmit={handleFormSubmit} isLoading={isAnalyzing} />
            </div>

            {/* Analysis Section */}
            {(isAnalyzing || hasResults) && (
              <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                  <SensorPlots />
                </div>
                <AIAnalysisResults
                  result={analysisResult || undefined}
                  isLoading={isAnalyzing}
                  onDownloadReport={downloadReport}
                  onViewDetails={() => console.log("[v0] View detailed analysis")}
                />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
