"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Trophy, AlertTriangle, CheckCircle } from "lucide-react"

const suppliers = [
  {
    name: "Himalayan Herbs Co.",
    authenticityRate: 96.8,
    samplesCount: 247,
    status: "excellent",
    flaggedCount: 2,
  },
  {
    name: "Ayurvedic Botanicals Ltd.",
    authenticityRate: 94.2,
    samplesCount: 189,
    status: "excellent",
    flaggedCount: 3,
  },
  {
    name: "Traditional Medicine Supply",
    authenticityRate: 91.5,
    samplesCount: 156,
    status: "good",
    flaggedCount: 5,
  },
  {
    name: "Herbal Extracts International",
    authenticityRate: 87.3,
    samplesCount: 203,
    status: "good",
    flaggedCount: 12,
  },
  {
    name: "Natural Remedies Corp.",
    authenticityRate: 78.9,
    samplesCount: 134,
    status: "warning",
    flaggedCount: 18,
  },
  {
    name: "Global Herb Traders",
    authenticityRate: 72.1,
    samplesCount: 98,
    status: "critical",
    flaggedCount: 23,
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "excellent":
      return "bg-chart-3/20 text-chart-3 hover:bg-chart-3/30"
    case "good":
      return "bg-chart-2/20 text-chart-2 hover:bg-chart-2/30"
    case "warning":
      return "bg-chart-5/20 text-chart-5 hover:bg-chart-5/30"
    case "critical":
      return "bg-destructive/20 text-destructive hover:bg-destructive/30"
    default:
      return "bg-secondary text-secondary-foreground"
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "excellent":
    case "good":
      return <CheckCircle className="h-3 w-3" />
    case "warning":
    case "critical":
      return <AlertTriangle className="h-3 w-3" />
    default:
      return null
  }
}

export function SupplierLeaderboard() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-card-foreground">
          <Trophy className="h-5 w-5 text-chart-1" />
          Supplier Leaderboard
        </CardTitle>
        <CardDescription>Ranked by authenticity rate and reliability</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {suppliers.map((supplier, index) => (
            <div key={supplier.name} className="flex items-center gap-4 p-3 rounded-lg bg-accent/50">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                {index + 1}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-card-foreground truncate">{supplier.name}</h4>
                  <Badge className={getStatusColor(supplier.status)}>
                    {getStatusIcon(supplier.status)}
                    <span className="ml-1 capitalize">{supplier.status}</span>
                  </Badge>
                </div>

                <div className="flex items-center gap-4 mb-2">
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Authenticity Rate</span>
                      <span className="font-medium text-card-foreground">{supplier.authenticityRate}%</span>
                    </div>
                    <Progress value={supplier.authenticityRate} className="h-2" />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{supplier.samplesCount} samples tested</span>
                  <span>{supplier.flaggedCount} flagged</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
