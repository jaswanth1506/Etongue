"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useRealTimeData } from "@/hooks/use-real-time-data"

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
        <p className="text-sm font-medium text-popover-foreground">{`${payload[0].name}: ${payload[0].value}%`}</p>
        <p className="text-xs text-muted-foreground">{`${payload[0].payload.count} samples`}</p>
      </div>
    )
  }
  return null
}

export function AuthenticityChart() {
  const { data: realTimeData, isLoading, error } = useRealTimeData()

  if (isLoading) {
    return (
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Sample Authenticity Distribution</CardTitle>
          <CardDescription>Loading authenticity data...</CardDescription>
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
          <CardTitle className="text-card-foreground">Sample Authenticity Distribution</CardTitle>
          <CardDescription>Unable to load authenticity data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] flex items-center justify-center">
            <div className="text-muted-foreground">Error loading chart data</div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const authenticityRate = realTimeData.authenticityRate || 0
  const totalSamples = realTimeData.totalSamples || 0

  const data = [
    {
      name: "Authentic",
      value: Number(authenticityRate.toFixed(1)),
      color: "hsl(var(--chart-1))",
      count: Math.floor((totalSamples * authenticityRate) / 100),
    },
    {
      name: "Adulterated",
      value: Number((100 - authenticityRate).toFixed(1)),
      color: "hsl(var(--destructive))",
      count: Math.floor((totalSamples * (100 - authenticityRate)) / 100),
    },
  ]

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Sample Authenticity Distribution</CardTitle>
        <CardDescription>Real-time breakdown of {totalSamples.toLocaleString()} analyzed samples</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                animationBegin={0}
                animationDuration={800}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ color: "hsl(var(--card-foreground))" }}
                formatter={(value) => <span className="text-card-foreground">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 text-center">
          <div className="p-3 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-chart-1">{data[0].count.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Authentic Samples</div>
          </div>
          <div className="p-3 bg-muted/50 rounded-lg">
            <div className="text-2xl font-bold text-destructive">{data[1].count.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Adulterated Samples</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
