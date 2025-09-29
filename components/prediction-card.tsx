"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, AlertTriangle, XCircle, Brain, Shield } from "lucide-react"

interface PredictionResult {
  herbIdentified: string
  purityPercentage: number
  adulterationFlag: boolean
  confidenceScore: number
  topPredictions: Array<{
    herb: string
    confidence: number
  }>
  ritualHash: string
  ayurvedicRasa: string[]
}

interface PredictionCardProps {
  result?: PredictionResult
  isLoading?: boolean
}

const mockResult: PredictionResult = {
  herbIdentified: "Turmeric (Curcuma longa)",
  purityPercentage: 94.2,
  adulterationFlag: false,
  confidenceScore: 96.8,
  topPredictions: [
    { herb: "Turmeric (Curcuma longa)", confidence: 96.8 },
    { herb: "Ginger (Zingiber officinale)", confidence: 2.1 },
    { herb: "Galangal (Alpinia galanga)", confidence: 1.1 },
  ],
  ritualHash: "0x7f9a8b2c4d5e6f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5",
  ayurvedicRasa: ["Bitter", "Pungent", "Astringent"],
}

export function PredictionCard({ result = mockResult, isLoading = false }: PredictionCardProps) {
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

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-card-foreground">
          <Brain className="h-5 w-5 text-primary" />
          AI Analysis Results
        </CardTitle>
        <CardDescription>Herb identification and authenticity assessment</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main Result */}
        <div className="flex items-center gap-4 p-4 rounded-lg bg-accent/50">
          {getStatusIcon()}
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-card-foreground">{result.herbIdentified}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge className={getStatusColor()}>{getStatusText()}</Badge>
              <span className="text-sm text-muted-foreground">Purity: {result.purityPercentage}%</span>
            </div>
          </div>
        </div>

        {/* Confidence Score */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Confidence Score</span>
            <span className="font-medium text-card-foreground">{result.confidenceScore}%</span>
          </div>
          <Progress value={result.confidenceScore} className="h-2" />
        </div>

        {/* Top Predictions */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-card-foreground">Top Predictions</h4>
          <div className="space-y-2">
            {result.topPredictions.map((prediction, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{prediction.herb}</span>
                <span className="font-medium text-card-foreground">{prediction.confidence}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Ayurvedic Properties */}
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-card-foreground">Ayurvedic Rasa</h4>
          <div className="flex flex-wrap gap-2">
            {result.ayurvedicRasa.map((rasa) => (
              <Badge key={rasa} variant="outline" className="text-xs">
                {rasa}
              </Badge>
            ))}
          </div>
        </div>

        {/* Ritual AI Verification */}
        <div className="space-y-3 p-3 rounded-lg bg-primary/5 border border-primary/20">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-primary" />
            <h4 className="text-sm font-medium text-card-foreground">Ritual AI Verification</h4>
          </div>
          <p className="text-xs text-muted-foreground font-mono break-all">{result.ritualHash}</p>
        </div>
      </CardContent>
    </Card>
  )
}
