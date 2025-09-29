"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  CheckCircle,
  AlertTriangle,
  XCircle,
  Brain,
  Shield,
  Download,
  Eye,
  BarChart3,
  Zap,
  Microscope,
  Activity,
} from "lucide-react"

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
  ritualHash: string
  ayurvedicProperties: {
    rasa: string[]
    virya: string
    vipaka: string
    prabhava: string
  }
  recommendations: string[]
  processingTime: number
}

interface AIAnalysisResultsProps {
  result?: AnalysisResult
  isLoading?: boolean
  onDownloadReport?: () => void
  onViewDetails?: () => void
}

const mockResult: AnalysisResult = {
  herbIdentified: "Turmeric (Curcuma longa)",
  purityPercentage: 94.2,
  adulterationFlag: false,
  confidenceScore: 96.8,
  authenticityScore: 94.2,
  topPredictions: [
    { herb: "Turmeric (Curcuma longa)", confidence: 96.8, probability: 0.968 },
    { herb: "Ginger (Zingiber officinale)", confidence: 2.1, probability: 0.021 },
    { herb: "Galangal (Alpinia galanga)", confidence: 1.1, probability: 0.011 },
  ],
  detectedIssues: [
    {
      type: "quality",
      severity: "low",
      description: "Minor moisture content variation detected",
      confidence: 78.3,
    },
  ],
  sensorAnalysis: {
    rfSignal: {
      strength: 87.5,
      frequency: 2.4,
      anomalies: [],
    },
    nirSpectrum: {
      peaks: [1628, 1506, 1427, 1280],
      baseline: 0.12,
      quality: "excellent",
    },
    voltammogram: {
      currentPeak: 45.2,
      potential: -0.65,
      stability: 94.1,
    },
  },
  ritualHash: "0x7f9a8b2c4d5e6f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5",
  ayurvedicProperties: {
    rasa: ["Bitter", "Pungent", "Astringent"],
    virya: "Hot",
    vipaka: "Pungent",
    prabhava: "Anti-inflammatory",
  },
  recommendations: [
    "Sample meets quality standards for pharmaceutical use",
    "Monitor moisture content in storage",
    "Suitable for extraction processes",
  ],
  processingTime: 2.3,
}

export function AIAnalysisResults({
  result = mockResult,
  isLoading = false,
  onDownloadReport,
  onViewDetails,
}: AIAnalysisResultsProps) {
  const [activeTab, setActiveTab] = useState("overview")

  if (isLoading) {
    return (
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-card-foreground">
            <Brain className="h-5 w-5 text-primary animate-pulse" />
            Analyzing Sample...
          </CardTitle>
          <CardDescription>AI model processing sensor data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="animate-pulse space-y-3">
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-4 bg-muted rounded w-1/2"></div>
              <div className="h-4 bg-muted rounded w-2/3"></div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Processing...</span>
                <span className="text-card-foreground">Please wait</span>
              </div>
              <Progress value={100} className="h-2 animate-pulse" />
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const getStatusIcon = () => {
    if (result.adulterationFlag) {
      return <XCircle className="h-6 w-6 text-destructive" />
    } else if (result.purityPercentage >= 90) {
      return <CheckCircle className="h-6 w-6 text-chart-3" />
    } else {
      return <AlertTriangle className="h-6 w-6 text-chart-5" />
    }
  }

  const getStatusColor = () => {
    if (result.adulterationFlag) return "bg-destructive/20 text-destructive"
    if (result.purityPercentage >= 90) return "bg-chart-3/20 text-chart-3"
    return "bg-chart-5/20 text-chart-5"
  }

  const getStatusText = () => {
    if (result.adulterationFlag) return "Adulteration Detected"
    if (result.purityPercentage >= 90) return "Authentic"
    return "Quality Warning"
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-destructive/20 text-destructive"
      case "high":
        return "bg-chart-5/20 text-chart-5"
      case "medium":
        return "bg-yellow-500/20 text-yellow-700"
      case "low":
        return "bg-chart-2/20 text-chart-2"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <Brain className="h-5 w-5 text-primary" />
              AI Analysis Results
            </CardTitle>
            <CardDescription>
              Herb identification and authenticity assessment • Processed in {result.processingTime}s
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            {onViewDetails && (
              <Button variant="outline" size="sm" onClick={onViewDetails}>
                <Eye className="h-4 w-4 mr-2" />
                Details
              </Button>
            )}
            {onDownloadReport && (
              <Button variant="outline" size="sm" onClick={onDownloadReport}>
                <Download className="h-4 w-4 mr-2" />
                Report
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="sensors">Sensors</TabsTrigger>
            <TabsTrigger value="issues">Issues</TabsTrigger>
            <TabsTrigger value="properties">Properties</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6 mt-6">
            {/* Main Result */}
            <div className="flex items-center gap-4 p-4 rounded-lg bg-accent/50 border">
              {getStatusIcon()}
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-card-foreground">{result.herbIdentified}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <Badge className={getStatusColor()}>{getStatusText()}</Badge>
                  <span className="text-sm text-muted-foreground">Purity: {result.purityPercentage}%</span>
                </div>
              </div>
            </div>

            {/* Confidence Scores */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Identification Confidence</span>
                  <span className="font-medium text-card-foreground">{result.confidenceScore}%</span>
                </div>
                <Progress value={result.confidenceScore} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Authenticity Score</span>
                  <span className="font-medium text-card-foreground">{result.authenticityScore}%</span>
                </div>
                <Progress value={result.authenticityScore} className="h-2" />
              </div>
            </div>

            {/* Top Predictions */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-card-foreground">Top Predictions</h4>
              <div className="space-y-2">
                {result.topPredictions.map((prediction, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded bg-background">
                    <span className="text-sm text-muted-foreground">{prediction.herb}</span>
                    <div className="flex items-center gap-2">
                      <Progress value={prediction.confidence} className="w-16 h-1" />
                      <span className="text-sm font-medium text-card-foreground w-12 text-right">
                        {prediction.confidence}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-card-foreground">Recommendations</h4>
              <ul className="space-y-2">
                {result.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-chart-3 mt-0.5 flex-shrink-0" />
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="sensors" className="space-y-6 mt-6">
            <div className="grid gap-4">
              {/* RF Signal Analysis */}
              <Card className="bg-background border-border">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <Zap className="h-4 w-4 text-chart-1" />
                    RF Signal Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Signal Strength:</span>
                      <span className="ml-2 font-medium text-card-foreground">
                        {result.sensorAnalysis.rfSignal.strength}%
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Frequency:</span>
                      <span className="ml-2 font-medium text-card-foreground">
                        {result.sensorAnalysis.rfSignal.frequency} GHz
                      </span>
                    </div>
                  </div>
                  {result.sensorAnalysis.rfSignal.anomalies.length > 0 && (
                    <div>
                      <span className="text-sm text-muted-foreground">Anomalies:</span>
                      <ul className="mt-1 space-y-1">
                        {result.sensorAnalysis.rfSignal.anomalies.map((anomaly, index) => (
                          <li key={index} className="text-sm text-destructive">
                            {anomaly}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* NIR Spectrum Analysis */}
              <Card className="bg-background border-border">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <BarChart3 className="h-4 w-4 text-chart-2" />
                    NIR Spectrum Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Quality:</span>
                      <Badge className="ml-2 text-xs capitalize" variant="outline">
                        {result.sensorAnalysis.nirSpectrum.quality}
                      </Badge>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Baseline:</span>
                      <span className="ml-2 font-medium text-card-foreground">
                        {result.sensorAnalysis.nirSpectrum.baseline}
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className="text-sm text-muted-foreground">Peak Wavelengths (cm⁻¹):</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {result.sensorAnalysis.nirSpectrum.peaks.map((peak, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {peak}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Voltammogram Analysis */}
              <Card className="bg-background border-border">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-sm">
                    <Activity className="h-4 w-4 text-chart-3" />
                    Voltammogram Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Current Peak:</span>
                      <span className="ml-2 font-medium text-card-foreground">
                        {result.sensorAnalysis.voltammogram.currentPeak} μA
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Potential:</span>
                      <span className="ml-2 font-medium text-card-foreground">
                        {result.sensorAnalysis.voltammogram.potential} V
                      </span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Stability:</span>
                      <span className="ml-2 font-medium text-card-foreground">
                        {result.sensorAnalysis.voltammogram.stability}%
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="issues" className="space-y-4 mt-6">
            {result.detectedIssues.length > 0 ? (
              result.detectedIssues.map((issue, index) => (
                <Card key={index} className="bg-background border-border">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Microscope className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={getSeverityColor(issue.severity)} variant="outline">
                            {issue.severity.toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className="text-xs capitalize">
                            {issue.type}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{issue.confidence}% confidence</span>
                        </div>
                        <p className="text-sm text-card-foreground">{issue.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <CheckCircle className="h-8 w-8 mx-auto mb-2 text-chart-3" />
                <p>No issues detected in this sample</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="properties" className="space-y-6 mt-6">
            {/* Ayurvedic Properties */}
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-card-foreground">Ayurvedic Properties</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-sm text-muted-foreground">Rasa (Taste):</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {result.ayurvedicProperties.rasa.map((rasa) => (
                      <Badge key={rasa} variant="outline" className="text-xs">
                        {rasa}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Virya (Potency):</span>
                  <Badge variant="outline" className="ml-2 text-xs">
                    {result.ayurvedicProperties.virya}
                  </Badge>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Vipaka (Post-digestive effect):</span>
                  <Badge variant="outline" className="ml-2 text-xs">
                    {result.ayurvedicProperties.vipaka}
                  </Badge>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Prabhava (Special effect):</span>
                  <Badge variant="outline" className="ml-2 text-xs">
                    {result.ayurvedicProperties.prabhava}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Ritual AI Verification */}
            <div className="space-y-3 p-4 rounded-lg bg-primary/5 border border-primary/20">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <h4 className="text-sm font-medium text-card-foreground">Ritual AI Verification</h4>
              </div>
              <p className="text-xs text-muted-foreground">
                Cryptographic hash ensuring analysis integrity and traceability
              </p>
              <p className="text-xs text-muted-foreground font-mono break-all bg-background p-2 rounded">
                {result.ritualHash}
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
