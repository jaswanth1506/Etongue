"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Zap, Waves, Activity } from "lucide-react"

const rfData = Array.from({ length: 100 }, (_, i) => ({
  frequency: 1000 + i * 10,
  returnLoss: -20 + Math.sin(i * 0.1) * 5 + Math.random() * 2,
}))

const nirData = Array.from({ length: 200 }, (_, i) => ({
  wavelength: 800 + i * 10,
  absorbance: Math.exp(-((i - 100) ** 2) / 1000) + Math.random() * 0.1,
}))

const voltammogramData = Array.from({ length: 150 }, (_, i) => ({
  potential: -1 + i * 0.02,
  current: Math.sin(i * 0.2) * Math.exp(-i * 0.01) + Math.random() * 0.05,
}))

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-popover/95 backdrop-blur-sm border border-border rounded-lg p-3 shadow-xl">
        <p className="text-sm font-medium text-popover-foreground mb-1">{`${label}`}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm font-medium" style={{ color: entry.color }}>
            {`${entry.name}: ${entry.value.toFixed(3)}`}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function SensorPlots() {
  return (
    <Card className="bg-gradient-to-br from-slate-50/50 to-blue-50/30 dark:from-slate-900/50 dark:to-blue-900/20 border-border/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-500/20 text-blue-600">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <CardTitle className="text-card-foreground text-xl">Live Sensor Data</CardTitle>
            <CardDescription className="text-muted-foreground">
              Real-time spectroscopic analysis from RF, NIR, and electrochemical sensors
            </CardDescription>
          </div>
        </div>
        <div className="flex gap-2 mt-2">
          <Badge variant="outline" className="text-green-600 border-green-500/30 bg-green-500/10">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            Live
          </Badge>
          <Badge variant="outline" className="text-blue-600 border-blue-500/30 bg-blue-500/10">
            High Resolution
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="rf" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-muted/50">
            <TabsTrigger value="rf" className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              RF Response
            </TabsTrigger>
            <TabsTrigger value="nir" className="flex items-center gap-2">
              <Waves className="h-4 w-4" />
              NIR Spectrum
            </TabsTrigger>
            <TabsTrigger value="voltammogram" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Voltammogram
            </TabsTrigger>
          </TabsList>

          <TabsContent value="rf" className="mt-6">
            <div className="h-[350px] p-4 bg-gradient-to-br from-blue-50/50 to-cyan-50/30 dark:from-blue-950/30 dark:to-cyan-950/20 rounded-lg border border-blue-200/30">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={rfData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                  <XAxis
                    dataKey="frequency"
                    stroke="hsl(var(--foreground))"
                    fontSize={13}
                    fontWeight={600}
                    tick={{ fill: "hsl(var(--foreground))", fontSize: 12, fontWeight: 500 }}
                    tickLine={{ stroke: "hsl(var(--foreground))" }}
                    axisLine={{ stroke: "hsl(var(--foreground))" }}
                    label={{
                      value: "Frequency (MHz)",
                      position: "insideBottom",
                      offset: -10,
                      style: { textAnchor: "middle", fill: "hsl(var(--foreground))", fontWeight: 600, fontSize: 14 },
                    }}
                  />
                  <YAxis
                    stroke="hsl(var(--foreground))"
                    fontSize={13}
                    fontWeight={600}
                    tick={{ fill: "hsl(var(--foreground))", fontSize: 12, fontWeight: 500 }}
                    tickLine={{ stroke: "hsl(var(--foreground))" }}
                    axisLine={{ stroke: "hsl(var(--foreground))" }}
                    label={{
                      value: "Return Loss (dB)",
                      angle: -90,
                      position: "insideLeft",
                      style: { textAnchor: "middle", fill: "hsl(var(--foreground))", fontWeight: 600, fontSize: 14 },
                    }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="returnLoss"
                    stroke="hsl(var(--chart-1))"
                    strokeWidth={4}
                    dot={false}
                    name="Return Loss"
                    strokeLinecap="round"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="nir" className="mt-6">
            <div className="h-[350px] p-4 bg-gradient-to-br from-purple-50/50 to-pink-50/30 dark:from-purple-950/30 dark:to-pink-950/20 rounded-lg border border-purple-200/30">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={nirData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                  <XAxis
                    dataKey="wavelength"
                    stroke="hsl(var(--foreground))"
                    fontSize={13}
                    fontWeight={600}
                    tick={{ fill: "hsl(var(--foreground))", fontSize: 12, fontWeight: 500 }}
                    tickLine={{ stroke: "hsl(var(--foreground))" }}
                    axisLine={{ stroke: "hsl(var(--foreground))" }}
                    label={{
                      value: "Wavelength (nm)",
                      position: "insideBottom",
                      offset: -10,
                      style: { textAnchor: "middle", fill: "hsl(var(--foreground))", fontWeight: 600, fontSize: 14 },
                    }}
                  />
                  <YAxis
                    stroke="hsl(var(--foreground))"
                    fontSize={13}
                    fontWeight={600}
                    tick={{ fill: "hsl(var(--foreground))", fontSize: 12, fontWeight: 500 }}
                    tickLine={{ stroke: "hsl(var(--foreground))" }}
                    axisLine={{ stroke: "hsl(var(--foreground))" }}
                    label={{
                      value: "Absorbance",
                      angle: -90,
                      position: "insideLeft",
                      style: { textAnchor: "middle", fill: "hsl(var(--foreground))", fontWeight: 600, fontSize: 14 },
                    }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="absorbance"
                    stroke="hsl(var(--chart-2))"
                    strokeWidth={4}
                    dot={false}
                    name="Absorbance"
                    strokeLinecap="round"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="voltammogram" className="mt-6">
            <div className="h-[350px] p-4 bg-gradient-to-br from-green-50/50 to-emerald-50/30 dark:from-green-950/30 dark:to-emerald-950/20 rounded-lg border border-green-200/30">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={voltammogramData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                  <XAxis
                    dataKey="potential"
                    stroke="hsl(var(--foreground))"
                    fontSize={13}
                    fontWeight={600}
                    tick={{ fill: "hsl(var(--foreground))", fontSize: 12, fontWeight: 500 }}
                    tickLine={{ stroke: "hsl(var(--foreground))" }}
                    axisLine={{ stroke: "hsl(var(--foreground))" }}
                    label={{
                      value: "Potential (V)",
                      position: "insideBottom",
                      offset: -10,
                      style: { textAnchor: "middle", fill: "hsl(var(--foreground))", fontWeight: 600, fontSize: 14 },
                    }}
                  />
                  <YAxis
                    stroke="hsl(var(--foreground))"
                    fontSize={13}
                    fontWeight={600}
                    tick={{ fill: "hsl(var(--foreground))", fontSize: 12, fontWeight: 500 }}
                    tickLine={{ stroke: "hsl(var(--foreground))" }}
                    axisLine={{ stroke: "hsl(var(--foreground))" }}
                    label={{
                      value: "Current (μA)",
                      angle: -90,
                      position: "insideLeft",
                      style: { textAnchor: "middle", fill: "hsl(var(--foreground))", fontWeight: 600, fontSize: 14 },
                    }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="current"
                    stroke="hsl(var(--chart-3))"
                    strokeWidth={4}
                    dot={false}
                    name="Current"
                    strokeLinecap="round"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
