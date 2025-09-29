"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Clock, FlaskConical } from "lucide-react"

const alerts = [
  {
    id: "TUL-2024-001",
    herb: "Turmeric",
    supplier: "Global Herb Traders",
    severity: "high",
    issue: "Potential synthetic curcumin detected",
    timestamp: "2 hours ago",
    confidence: 94.2,
  },
  {
    id: "ASH-2024-089",
    herb: "Ashwagandha",
    supplier: "Natural Remedies Corp.",
    severity: "medium",
    issue: "Purity below threshold (78%)",
    timestamp: "4 hours ago",
    confidence: 87.6,
  },
  {
    id: "GIN-2024-156",
    herb: "Ginseng",
    supplier: "Herbal Extracts International",
    severity: "low",
    issue: "Minor spectral anomaly detected",
    timestamp: "6 hours ago",
    confidence: 72.3,
  },
]

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case "high":
      return "bg-destructive/20 text-destructive hover:bg-destructive/30"
    case "medium":
      return "bg-chart-5/20 text-chart-5 hover:bg-chart-5/30"
    case "low":
      return "bg-chart-2/20 text-chart-2 hover:bg-chart-2/30"
    default:
      return "bg-secondary text-secondary-foreground"
  }
}

export function RecentAlerts() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-card-foreground">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          Recent Alerts
        </CardTitle>
        <CardDescription>Latest adulteration and quality issues</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div key={alert.id} className="flex gap-4 p-3 rounded-lg bg-accent/50 border border-border/50">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-destructive/10">
                <FlaskConical className="h-5 w-5 text-destructive" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-card-foreground">{alert.id}</span>
                    <Badge className={getSeverityColor(alert.severity)}>{alert.severity}</Badge>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {alert.timestamp}
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-medium text-card-foreground">
                    {alert.herb} - {alert.supplier}
                  </p>
                  <p className="text-sm text-muted-foreground">{alert.issue}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Confidence: {alert.confidence}%</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
