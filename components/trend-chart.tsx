"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useRealTimeData } from "@/hooks/use-real-time-data"
import { useState, useEffect } from "react"

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
        <p className="text-sm font-medium text-popover-foreground mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {`${entry.name}: ${entry.value}%`}
          </p>
        ))}
        <p className="text-xs text-muted-foreground mt-1">Total samples: {payload[0]?.payload?.totalSamples || 0}</p>
      </div>
    )
  }
  return null
}

export function TrendChart() {
  const { data: realTimeData, isLoading, error } = useRealTimeData()
  const [trendData, setTrendData] = useState([
    { month: "Jan", authentic: 85.2, adulterated: 14.8, totalSamples: 412 },
    { month: "Feb", authentic: 86.1, adulterated: 13.9, totalSamples: 438 },
    { month: "Mar", authentic: 84.7, adulterated: 15.3, totalSamples: 467 },
    { month: "Apr", authentic: 87.9, adulterated: 12.1, totalSamples: 523 },
    { month: "May", authentic: 86.5, adulterated: 13.5, totalSamples: 589 },
    { month: "Jun", authentic: 87.3, adulterated: 12.7, totalSamples: 634 },
  ])

  useEffect(() => {
    if (!realTimeData) return

    const currentMonth = new Date().toLocaleString("default", { month: "short" })
    setTrendData((prev) =>
      prev.map((item) =>
        item.month === "Jun"
          ? {
              ...item,
              authentic: Number((realTimeData.authenticityRate || 0).toFixed(1)),
              adulterated: Number((100 - (realTimeData.authenticityRate || 0)).toFixed(1)),
              totalSamples: Math.floor((realTimeData.totalSamples || 0) / 4.5), // Approximate monthly samples
            }
          : item,
      ),
    )
  }, [realTimeData])

  if (isLoading) {
    return (
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Authenticity Trends</CardTitle>
          <CardDescription>Loading trend data...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center">
            <div className="text-muted-foreground">Loading chart...</div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error || !realTimeData) {
    return (
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Authenticity Trends</CardTitle>
          <CardDescription>Unable to load trend data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center">
            <div className="text-muted-foreground">Error loading chart data</div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-gradient-to-br from-indigo-50/50 to-purple-50/30 dark:from-indigo-950/30 dark:to-purple-950/20 border-border/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-card-foreground text-xl">Authenticity Trends</CardTitle>
        <CardDescription>
          Monthly authenticity rates with real-time updates • {trendData[trendData.length - 1].totalSamples} samples
          this month
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
              <XAxis
                dataKey="month"
                stroke="hsl(var(--foreground))"
                fontSize={13}
                fontWeight={600}
                tick={{ fill: "hsl(var(--foreground))", fontSize: 12, fontWeight: 500 }}
                tickLine={{ stroke: "hsl(var(--foreground))" }}
                axisLine={{ stroke: "hsl(var(--foreground))" }}
              />
              <YAxis
                stroke="hsl(var(--foreground))"
                fontSize={13}
                fontWeight={600}
                tick={{ fill: "hsl(var(--foreground))", fontSize: 12, fontWeight: 500 }}
                tickLine={{ stroke: "hsl(var(--foreground))" }}
                axisLine={{ stroke: "hsl(var(--foreground))" }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ color: "hsl(var(--foreground))" }}
                formatter={(value) => <span className="text-foreground font-medium">{value}</span>}
              />
              <Line
                type="monotone"
                dataKey="authentic"
                stroke="hsl(var(--chart-1))"
                strokeWidth={4}
                name="Authentic"
                dot={{ fill: "hsl(var(--chart-1))", strokeWidth: 2, r: 6 }}
                activeDot={{ r: 8, stroke: "hsl(var(--chart-1))", strokeWidth: 3 }}
                strokeLinecap="round"
              />
              <Line
                type="monotone"
                dataKey="adulterated"
                stroke="hsl(var(--destructive))"
                strokeWidth={4}
                name="Adulterated"
                dot={{ fill: "hsl(var(--destructive))", strokeWidth: 2, r: 6 }}
                activeDot={{ r: 8, stroke: "hsl(var(--destructive))", strokeWidth: 3 }}
                strokeLinecap="round"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div className="p-3 bg-muted/30 rounded-lg">
            <div className="text-lg font-bold text-chart-1">
              {(trendData[trendData.length - 1].authentic - trendData[trendData.length - 2].authentic).toFixed(1)}%
            </div>
            <div className="text-xs text-muted-foreground">Monthly Change</div>
          </div>
          <div className="p-3 bg-muted/30 rounded-lg">
            <div className="text-lg font-bold text-foreground">
              {(trendData.reduce((acc, curr) => acc + curr.authentic, 0) / trendData.length).toFixed(1)}%
            </div>
            <div className="text-xs text-muted-foreground">6-Month Average</div>
          </div>
          <div className="p-3 bg-muted/30 rounded-lg">
            <div className="text-lg font-bold text-primary">
              {trendData.reduce((acc, curr) => acc + curr.totalSamples, 0).toLocaleString()}
            </div>
            <div className="text-xs text-muted-foreground">Total Samples</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
