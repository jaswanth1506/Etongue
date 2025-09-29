"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { useState } from "react"

// Mock heatmap data
const generateHeatmapData = () => {
  const features = [
    "RF Δf (MHz)",
    "RF Bandwidth",
    "RF Phase",
    "NIR 1450nm",
    "NIR 1650nm",
    "NIR 1720nm",
    "Voltammetry Peak",
    "Voltammetry Width",
  ]

  const samples = ["TUL-001", "TUL-002", "ASH-001", "ASH-002", "GIN-001", "GIN-002", "BRA-001", "BRA-002"]

  return features.map((feature, featureIndex) => ({
    feature,
    values: samples.map((sample, sampleIndex) => ({
      sample,
      value: Math.sin(featureIndex * 0.5 + sampleIndex * 0.3) * 0.5 + Math.random() * 0.3,
      normalized: (Math.sin(featureIndex * 0.5 + sampleIndex * 0.3) * 0.5 + 0.5) * 100,
    })),
  }))
}

const getHeatmapColor = (value: number) => {
  // Normalize value to 0-1 range for color mapping
  const normalized = Math.max(0, Math.min(1, (value + 1) / 2))

  if (normalized < 0.33) {
    return `rgb(${Math.floor(59 + normalized * 3 * 60)}, ${Math.floor(130 + normalized * 3 * 60)}, ${Math.floor(246 - normalized * 3 * 100)})`
  } else if (normalized < 0.66) {
    const adjusted = (normalized - 0.33) / 0.33
    return `rgb(${Math.floor(119 + adjusted * 100)}, ${Math.floor(190 - adjusted * 60)}, ${Math.floor(146 - adjusted * 100)})`
  } else {
    const adjusted = (normalized - 0.66) / 0.34
    return `rgb(${Math.floor(219 + adjusted * 36)}, ${Math.floor(130 - adjusted * 80)}, ${Math.floor(46 + adjusted * 20)})`
  }
}

export function FeatureHeatmap() {
  const [selectedModel, setSelectedModel] = useState("RandomForest v2.1")
  const heatmapData = generateHeatmapData()

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Feature Importance Heatmap</CardTitle>
        <CardDescription>SHAP values across different samples and features</CardDescription>

        <div className="flex gap-4 pt-2">
          <div className="space-y-2">
            <Label>Model</Label>
            <Select value={selectedModel} onValueChange={setSelectedModel}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="RandomForest v2.1">RandomForest v2.1</SelectItem>
                <SelectItem value="XGBoost v1.8">XGBoost v1.8</SelectItem>
                <SelectItem value="1D-CNN v3.0">1D-CNN v3.0</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Heatmap */}
          <div className="overflow-x-auto">
            <div className="min-w-[600px]">
              {/* Header */}
              <div className="flex mb-2">
                <div className="w-32 text-sm font-medium text-card-foreground">Features</div>
                {heatmapData[0]?.values.map((item) => (
                  <div key={item.sample} className="w-16 text-center text-xs text-muted-foreground">
                    {item.sample}
                  </div>
                ))}
              </div>

              {/* Heatmap rows */}
              {heatmapData.map((row) => (
                <div key={row.feature} className="flex items-center mb-1">
                  <div className="w-32 text-sm text-card-foreground pr-2 truncate">{row.feature}</div>
                  {row.values.map((cell) => (
                    <div
                      key={cell.sample}
                      className="w-16 h-8 flex items-center justify-center text-xs font-medium rounded mx-0.5"
                      style={{
                        backgroundColor: getHeatmapColor(cell.value),
                        color: Math.abs(cell.value) > 0.3 ? "white" : "black",
                      }}
                      title={`${row.feature} - ${cell.sample}: ${cell.value.toFixed(3)}`}
                    >
                      {cell.value.toFixed(2)}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <span className="text-sm text-muted-foreground">SHAP Value:</span>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: getHeatmapColor(-1) }}></div>
              <span className="text-xs text-muted-foreground">-1.0</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: getHeatmapColor(0) }}></div>
              <span className="text-xs text-muted-foreground">0.0</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded" style={{ backgroundColor: getHeatmapColor(1) }}></div>
              <span className="text-xs text-muted-foreground">+1.0</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
