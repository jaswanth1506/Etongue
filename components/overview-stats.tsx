"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Users, Activity } from "lucide-react"
import { useRealTimeData } from "@/hooks/use-real-time-data"

export function OverviewStats() {
  const { data: realTimeData, isLoading } = useRealTimeData()

  if (isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="bg-card border-border animate-pulse">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="h-4 bg-muted rounded w-24"></div>
              <div className="h-4 w-4 bg-muted rounded"></div>
            </CardHeader>
            <CardContent>
              <div className="h-8 bg-muted rounded w-16 mb-2"></div>
              <div className="h-4 bg-muted rounded w-20"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  const stats = [
    {
      title: "Active Tests",
      value: realTimeData?.activeTests?.toString() || "3",
      change: "+1",
      trend: "up" as const,
      icon: Activity,
      description: "Currently running",
      iconClass: "text-primary",
    },
    {
      title: "Registered Suppliers",
      value: realTimeData?.suppliers?.toString() || "15",
      change: "+2",
      trend: "up" as const,
      icon: Users,
      description: "Active suppliers",
      iconClass: "text-primary",
    },
    {
      title: "Active Alerts",
      value: realTimeData?.alerts?.length?.toString() || "5",
      change: "-1",
      trend: "down" as const,
      icon: AlertTriangle,
      description: "Requires attention",
      iconClass: "text-destructive",
    },
    {
      title: "Authenticity Rate",
      value: `${realTimeData?.authenticityRate?.toFixed(1) || "87.3"}%`,
      change: "+2.1%",
      trend: "up" as const,
      icon: CheckCircle,
      description: "Authentic samples",
      iconClass: "text-primary",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="bg-card border-border hover:shadow-sm transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground">{stat.title}</CardTitle>
            <div className={`p-2 rounded-md bg-secondary/60 ${stat.iconClass}`}>
              <stat.icon className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className={
                  stat.trend === "up"
                    ? "bg-primary/10 text-primary border-primary/20"
                    : "bg-destructive/10 text-destructive border-destructive/20"
                }
              >
                {stat.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1" />
                )}
                {stat.change}
              </Badge>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
