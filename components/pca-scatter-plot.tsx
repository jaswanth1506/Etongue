"use client"

import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { useState } from "react"

// Mock PCA data
const generatePCAData = (herbType: string) => {
  const baseData = {
    Turmeric: { centerX: 2, centerY: 1, color: "hsl(var(--chart-1))" },
    Ashwagandha: { centerX: -1, centerY: 2, color: "hsl(var(--chart-2))" },
    Ginseng: { centerX: 1, centerY: -2, color: "hsl(var(--chart-3))" },
    Brahmi: { centerX: -2, centerY: -1, color: "hsl(var(--chart-4))" },
    Neem: { centerX: 0, centerY: 3, color: "hsl(var(--chart-5))" },
  }

  const data: any[] = []

  Object.entries(baseData).forEach(([herb, config]) => {
    // Generate authentic samples
    for (let i = 0; i < 15; i++) {
      data.push({
        x: config.centerX + (Math.random() - 0.5) * 1.5,
        y: config.centerY + (Math.random() - 0.5) * 1.5,
        herb,
        authentic: true,
        batchId: `${herb.substring(0, 3).toUpperCase()}-${2024}-${String(i + 1).padStart(3, "0")}`,
        purity: 85 + Math.random() * 15,
        color: config.color,
      })
    }

    // Generate adulterated samples
    for (let i = 0; i < 3; i++) {
      data.push({
        x: config.centerX + (Math.random() - 0.5) * 3,
        y: config.centerY + (Math.random() - 0.5) * 3,
        herb,
        authentic: false,
        batchId: `${herb.substring(0, 3).toUpperCase()}-${2024}-${String(i + 16).padStart(3, "0")}`,
        purity: 40 + Math.random() * 40,
        color: "hsl(var(--destructive))",
      })
    }
  })

  return herbType === "All Herbs" ? data : data.filter((d) => d.herb === herbType)
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
        <p className="text-sm font-medium text-popover-foreground">{data.batchId}</p>
        <p className="text-sm text-muted-foreground">{data.herb}</p>
        <p className="text-sm">Purity: {data.purity.toFixed(1)}%</p>
        <p className="text-sm">Status: {data.authentic ? "Authentic" : "Adulterated"}</p>
      </div>
    )
  }
  return null
}

export function PCAScatterPlot() {
  const [selectedHerb, setSelectedHerb] = useState("All Herbs")
  const [selectedComponents, setSelectedComponents] = useState("PC1 vs PC2")

  const data = generatePCAData(selectedHerb)
  const authenticData = data.filter((d) => d.authentic)
  const adulteratedData = data.filter((d) => !d.authentic)

  const herbOptions = ["All Herbs", "Turmeric", "Ashwagandha", "Ginseng", "Brahmi", "Neem"]
  const componentOptions = ["PC1 vs PC2", "PC1 vs PC3", "PC2 vs PC3"]

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">PCA Cluster Analysis</CardTitle>
        <CardDescription>Principal Component Analysis of authentic vs adulterated samples</CardDescription>

        <div className="flex gap-4 pt-2">
          <div className="space-y-2">
            <Label>Herb Filter</Label>
            <Select value={selectedHerb} onValueChange={setSelectedHerb}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {herbOptions.map((herb) => (
                  <SelectItem key={herb} value={herb}>
                    {herb}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Components</Label>
            <Select value={selectedComponents} onValueChange={setSelectedComponents}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {componentOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                type="number"
                dataKey="x"
                name="PC1"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                label={{ value: "Principal Component 1", position: "insideBottom", offset: -5 }}
              />
              <YAxis
                type="number"
                dataKey="y"
                name="PC2"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                label={{ value: "Principal Component 2", angle: -90, position: "insideLeft" }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />

              <Scatter
                name="Authentic"
                data={authenticData}
                fill="hsl(var(--chart-3))"
                fillOpacity={0.7}
                stroke="hsl(var(--chart-3))"
                strokeWidth={1}
              />

              <Scatter
                name="Adulterated"
                data={adulteratedData}
                fill="hsl(var(--destructive))"
                fillOpacity={0.7}
                stroke="hsl(var(--destructive))"
                strokeWidth={1}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
