"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Brain, TrendingUp, TrendingDown } from "lucide-react"
import { useState } from "react"

const shapData = {
  "TUL-2024-001": [
    { feature: "RF Δf (MHz)", importance: 0.34, domain: "RF Resonance Shift", positive: true },
    { feature: "NIR Peak 1650nm", importance: 0.28, domain: "Curcumin Absorption", positive: true },
    { feature: "Voltammetry Peak", importance: 0.22, domain: "Redox Current", positive: true },
    { feature: "NIR Peak 1450nm", importance: -0.18, domain: "Water Content", positive: false },
    { feature: "RF Bandwidth", importance: 0.15, domain: "Dielectric Loss", positive: true },
    { feature: "NIR Baseline", importance: -0.12, domain: "Scattering", positive: false },
    { feature: "Voltammetry Width", importance: 0.08, domain: "Reaction Kinetics", positive: true },
    { feature: "RF Phase", importance: -0.06, domain: "Impedance", positive: false },
  ],
  "ASH-2024-089": [
    { feature: "NIR Peak 1720nm", importance: 0.42, domain: "Withanolide Content", positive: true },
    { feature: "RF Δf (MHz)", importance: 0.31, domain: "RF Resonance Shift", positive: true },
    { feature: "Voltammetry Peak", importance: -0.25, domain: "Redox Current", positive: false },
    { feature: "NIR Peak 1380nm", importance: 0.19, domain: "Alkaloid Signature", positive: true },
    { feature: "RF Bandwidth", importance: -0.16, domain: "Dielectric Loss", positive: false },
    { feature: "NIR Baseline", importance: 0.13, domain: "Matrix Effects", positive: true },
    { feature: "Voltammetry Width", importance: -0.09, domain: "Reaction Kinetics", positive: false },
    { feature: "RF Phase", importance: 0.07, domain: "Impedance", positive: true },
  ],
  "GIN-2024-156": [
    { feature: "NIR Peak 1580nm", importance: 0.38, domain: "Ginsenoside Content", positive: true },
    { feature: "RF Δf (MHz)", importance: 0.29, domain: "RF Resonance Shift", positive: true },
    { feature: "Voltammetry Peak", importance: 0.24, domain: "Redox Current", positive: true },
    { feature: "NIR Peak 1420nm", importance: -0.21, domain: "Moisture Content", positive: false },
    { feature: "RF Bandwidth", importance: 0.17, domain: "Dielectric Loss", positive: true },
    { feature: "NIR Baseline", importance: -0.14, domain: "Scattering", positive: false },
    { feature: "Voltammetry Width", importance: 0.11, domain: "Reaction Kinetics", positive: true },
    { feature: "RF Phase", importance: -0.08, domain: "Impedance", positive: false },
  ],
  "BRA-2024-203": [
    { feature: "NIR Peak 1690nm", importance: 0.36, domain: "Bacosides Content", positive: true },
    { feature: "RF Δf (MHz)", importance: 0.32, domain: "RF Resonance Shift", positive: true },
    { feature: "Voltammetry Peak", importance: 0.26, domain: "Redox Current", positive: true },
    { feature: "NIR Peak 1460nm", importance: -0.19, domain: "Water Activity", positive: false },
    { feature: "RF Bandwidth", importance: 0.16, domain: "Dielectric Loss", positive: true },
    { feature: "NIR Baseline", importance: -0.13, domain: "Matrix Effects", positive: false },
    { feature: "Voltammetry Width", importance: 0.09, domain: "Reaction Kinetics", positive: true },
    { feature: "RF Phase", importance: -0.07, domain: "Impedance", positive: false },
  ],
  "NEE-2024-078": [
    { feature: "NIR Peak 1640nm", importance: 0.41, domain: "Azadirachtin Content", positive: true },
    { feature: "RF Δf (MHz)", importance: 0.33, domain: "RF Resonance Shift", positive: true },
    { feature: "Voltammetry Peak", importance: -0.27, domain: "Redox Current", positive: false },
    { feature: "NIR Peak 1390nm", importance: 0.2, domain: "Limonoid Signature", positive: true },
    { feature: "RF Bandwidth", importance: -0.18, domain: "Dielectric Loss", positive: false },
    { feature: "NIR Baseline", importance: 0.15, domain: "Scattering", positive: true },
    { feature: "Voltammetry Width", importance: -0.1, domain: "Reaction Kinetics", positive: false },
    { feature: "RF Phase", importance: 0.08, domain: "Impedance", positive: true },
  ],
}

const ayurvedicMapping = {
  "TUL-2024-001": {
    herb: "Turmeric",
    rasa: ["Bitter", "Pungent", "Astringent"],
    virya: "Heating",
    vipaka: "Pungent",
    properties: ["Anti-inflammatory", "Antioxidant", "Hepatoprotective"],
  },
  "ASH-2024-089": {
    herb: "Ashwagandha",
    rasa: ["Bitter", "Astringent", "Sweet"],
    virya: "Heating",
    vipaka: "Sweet",
    properties: ["Adaptogenic", "Nervine", "Immunomodulatory"],
  },
  "GIN-2024-156": {
    herb: "Ginseng",
    rasa: ["Sweet", "Bitter"],
    virya: "Heating",
    vipaka: "Sweet",
    properties: ["Adaptogenic", "Tonic", "Cognitive enhancer"],
  },
  "BRA-2024-203": {
    herb: "Brahmi",
    rasa: ["Bitter", "Astringent"],
    virya: "Cooling",
    vipaka: "Sweet",
    properties: ["Nootropic", "Nervine", "Memory enhancer"],
  },
  "NEE-2024-078": {
    herb: "Neem",
    rasa: ["Bitter", "Astringent"],
    virya: "Cooling",
    vipaka: "Pungent",
    properties: ["Antimicrobial", "Anti-inflammatory", "Detoxifying"],
  },
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-popover border border-border rounded-lg p-3 shadow-lg max-w-xs">
        <p className="text-sm font-medium text-popover-foreground">{label}</p>
        <p className="text-sm text-muted-foreground">{data.domain}</p>
        <p className="text-sm font-medium">
          SHAP Value: {data.importance > 0 ? "+" : ""}
          {data.importance.toFixed(3)}
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          {data.positive ? "Increases authenticity prediction" : "Decreases authenticity prediction"}
        </p>
      </div>
    )
  }
  return null
}

export function SHAPAnalysis() {
  const [selectedSample, setSelectedSample] = useState("TUL-2024-001")

  const currentData = shapData[selectedSample as keyof typeof shapData] || shapData["TUL-2024-001"]
  const currentMapping = ayurvedicMapping[selectedSample as keyof typeof ayurvedicMapping]

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <Brain className="h-5 w-5 text-primary" />
              SHAP Feature Importance Analysis
            </CardTitle>
            <CardDescription>
              AI model explainability showing how each sensor feature contributes to authenticity predictions
            </CardDescription>

            <div className="flex gap-4 pt-2">
              <div className="space-y-2">
                <Label>Sample Selection</Label>
                <Select value={selectedSample} onValueChange={setSelectedSample}>
                  <SelectTrigger className="w-64">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="TUL-2024-001">TUL-2024-001 (Turmeric)</SelectItem>
                    <SelectItem value="ASH-2024-089">ASH-2024-089 (Ashwagandha)</SelectItem>
                    <SelectItem value="GIN-2024-156">GIN-2024-156 (Ginseng)</SelectItem>
                    <SelectItem value="BRA-2024-203">BRA-2024-203 (Brahmi)</SelectItem>
                    <SelectItem value="NEE-2024-078">NEE-2024-078 (Neem)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[450px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={currentData} layout="horizontal" margin={{ top: 5, right: 30, left: 120, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    type="number"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    label={{ value: "SHAP Value (Feature Importance)", position: "insideBottom", offset: -5 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="feature"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={11}
                    width={110}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
                    {currentData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.positive ? "hsl(var(--chart-3))" : "hsl(var(--destructive))"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-semibold text-card-foreground">Feature Analysis Summary</h4>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-chart-3"></div>
                    <span>Positive Impact</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-destructive"></div>
                    <span>Negative Impact</span>
                  </div>
                </div>
              </div>
              <div className="grid gap-3">
                {currentData.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-accent/20 hover:bg-accent/30 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {item.positive ? (
                        <TrendingUp className="h-5 w-5 text-chart-3" />
                      ) : (
                        <TrendingDown className="h-5 w-5 text-destructive" />
                      )}
                      <div>
                        <span className="font-medium text-card-foreground">{item.feature}</span>
                        <p className="text-sm text-muted-foreground">{item.domain}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">
                        {item.importance > 0 ? "+" : ""}
                        {item.importance.toFixed(3)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {Math.abs(item.importance * 100).toFixed(1)}% influence
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Ayurvedic Classification</CardTitle>
          <CardDescription>Traditional medicine properties and therapeutic classification</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="text-sm font-medium text-card-foreground mb-2">Herb Identity</h4>
            <p className="text-xl font-bold text-primary">{currentMapping?.herb}</p>
            <p className="text-sm text-muted-foreground">Sample: {selectedSample}</p>
          </div>

          <div>
            <h4 className="text-sm font-medium text-card-foreground mb-2">Rasa (Taste Profile)</h4>
            <div className="flex flex-wrap gap-2">
              {currentMapping?.rasa.map((taste) => (
                <Badge key={taste} variant="outline" className="text-xs bg-chart-1/10">
                  {taste}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-card-foreground mb-2">Virya (Potency)</h4>
            <Badge className="bg-chart-5/20 text-chart-5 border-chart-5/30">{currentMapping?.virya}</Badge>
          </div>

          <div>
            <h4 className="text-sm font-medium text-card-foreground mb-2">Vipaka (Post-digestive Effect)</h4>
            <Badge className="bg-chart-2/20 text-chart-2 border-chart-2/30">{currentMapping?.vipaka}</Badge>
          </div>

          <div>
            <h4 className="text-sm font-medium text-card-foreground mb-3">Therapeutic Properties</h4>
            <div className="space-y-2">
              {currentMapping?.properties.map((property) => (
                <div key={property} className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span className="text-muted-foreground">{property}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Classification Confidence</span>
              <Badge className="bg-green-500/20 text-green-600">94.2%</Badge>
            </div>
            <div className="mt-2 w-full bg-muted rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: "94.2%" }}></div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
