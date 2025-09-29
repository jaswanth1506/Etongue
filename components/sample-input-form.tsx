"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { FlaskConical, RotateCcw } from "lucide-react"

interface SampleData {
  herbName: string
  batchId: string
  supplier: string
  operator: string
  location: string
  deviceId: string
  notes: string
}

interface SampleInputFormProps {
  onSubmit: (data: SampleData) => void
  isLoading?: boolean
}

const herbOptions = [
  "Turmeric (Curcuma longa)",
  "Ashwagandha (Withania somnifera)",
  "Ginseng (Panax ginseng)",
  "Brahmi (Bacopa monnieri)",
  "Neem (Azadirachta indica)",
  "Tulsi (Ocimum sanctum)",
  "Amla (Phyllanthus emblica)",
  "Triphala",
  "Other",
]

const suppliers = [
  "Himalayan Herbs Co.",
  "Ayurvedic Botanicals Ltd.",
  "Traditional Medicine Supply",
  "Herbal Extracts International",
  "Natural Remedies Corp.",
  "Global Herb Traders",
  "Other",
]

const locations = [
  "Lab A - Main Facility",
  "Lab B - Quality Control",
  "Lab C - Research Wing",
  "Field Station - North",
  "Field Station - South",
]

const defaultSampleData: SampleData = {
  herbName: "Turmeric (Curcuma longa)",
  batchId: `TUL-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 999) + 1).padStart(3, "0")}`,
  supplier: "Himalayan Herbs Co.",
  operator: "Dr. Smith",
  location: "Lab A - Main Facility",
  deviceId: "ETD-001",
  notes: "Standard quality control testing for incoming batch",
}

export function SampleInputForm({ onSubmit, isLoading = false }: SampleInputFormProps) {
  const [formData, setFormData] = useState<SampleData>(defaultSampleData)

  useEffect(() => {
    if (formData.herbName && formData.herbName !== "Other") {
      const herbCode = formData.herbName.split("(")[0].trim().substring(0, 3).toUpperCase()
      const newBatchId = `${herbCode}-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 999) + 1).padStart(3, "0")}`
      setFormData((prev) => ({ ...prev, batchId: newBatchId }))
    }
  }, [formData.herbName])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const updateField = (field: keyof SampleData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const resetToDefaults = () => {
    setFormData({
      ...defaultSampleData,
      batchId: `TUL-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 999) + 1).padStart(3, "0")}`,
    })
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-primary" />
            <CardTitle className="text-card-foreground">Sample Information</CardTitle>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={resetToDefaults}
            className="flex items-center gap-2 bg-transparent"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>
        <CardDescription>Pre-filled with default values - edit as needed for your sample</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="herbName">Herb Name</Label>
              <Select value={formData.herbName} onValueChange={(value) => updateField("herbName", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select herb type" />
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
              <Label htmlFor="batchId">Batch ID</Label>
              <Input
                id="batchId"
                value={formData.batchId}
                onChange={(e) => updateField("batchId", e.target.value)}
                placeholder="e.g., TUL-2024-001"
                className="bg-background"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="supplier">Supplier</Label>
              <Select value={formData.supplier} onValueChange={(value) => updateField("supplier", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select supplier" />
                </SelectTrigger>
                <SelectContent>
                  {suppliers.map((supplier) => (
                    <SelectItem key={supplier} value={supplier}>
                      {supplier}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="operator">Operator</Label>
              <Input
                id="operator"
                value={formData.operator}
                onChange={(e) => updateField("operator", e.target.value)}
                placeholder="e.g., Dr. Smith"
                className="bg-background"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Testing Location</Label>
              <Select value={formData.location} onValueChange={(value) => updateField("location", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="deviceId">Device ID</Label>
              <Input
                id="deviceId"
                value={formData.deviceId}
                onChange={(e) => updateField("deviceId", e.target.value)}
                placeholder="e.g., ETD-001"
                className="bg-background"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (Optional)</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => updateField("notes", e.target.value)}
              placeholder="Additional observations or comments..."
              className="bg-background min-h-[80px]"
            />
          </div>

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? "Processing..." : "Start Analysis"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
