"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Search, Filter, CalendarIcon, Download } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

interface FilterState {
  searchTerm: string
  herbType: string
  supplier: string
  operator: string
  authenticityStatus: string
  dateRange: {
    from: Date | undefined
    to: Date | undefined
  }
  purityRange: {
    min: number
    max: number
  }
}

interface SearchFiltersProps {
  onFiltersChange: (filters: FilterState) => void
  onExport: () => void
  resultCount: number
}

const herbTypes = [
  "All Herbs",
  "Turmeric (Curcuma longa)",
  "Ashwagandha (Withania somnifera)",
  "Ginseng (Panax ginseng)",
  "Brahmi (Bacopa monnieri)",
  "Neem (Azadirachta indica)",
  "Tulsi (Ocimum sanctum)",
]

const suppliers = [
  "All Suppliers",
  "Himalayan Herbs Co.",
  "Ayurvedic Botanicals Ltd.",
  "Traditional Medicine Supply",
  "Herbal Extracts International",
  "Natural Remedies Corp.",
  "Global Herb Traders",
]

const operators = ["All Operators", "Dr. Smith", "Dr. Johnson", "Dr. Patel", "Dr. Chen", "Dr. Kumar"]

const authenticityOptions = ["All Samples", "Authentic Only", "Adulterated Only", "Quality Warning"]

export function SearchFilters({ onFiltersChange, onExport, resultCount }: SearchFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    searchTerm: "",
    herbType: "All Herbs",
    supplier: "All Suppliers",
    operator: "All Operators",
    authenticityStatus: "All Samples",
    dateRange: { from: undefined, to: undefined },
    purityRange: { min: 0, max: 100 },
  })

  const [activeFilters, setActiveFilters] = useState<string[]>([])

  const updateFilter = (key: keyof FilterState, value: any) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFiltersChange(newFilters)

    // Update active filters for display
    const active: string[] = []
    if (newFilters.searchTerm) active.push(`Search: ${newFilters.searchTerm}`)
    if (newFilters.herbType !== "All Herbs") active.push(`Herb: ${newFilters.herbType}`)
    if (newFilters.supplier !== "All Suppliers") active.push(`Supplier: ${newFilters.supplier}`)
    if (newFilters.operator !== "All Operators") active.push(`Operator: ${newFilters.operator}`)
    if (newFilters.authenticityStatus !== "All Samples") active.push(`Status: ${newFilters.authenticityStatus}`)
    if (newFilters.dateRange.from || newFilters.dateRange.to) active.push("Date Range")
    setActiveFilters(active)
  }

  const clearFilters = () => {
    const defaultFilters: FilterState = {
      searchTerm: "",
      herbType: "All Herbs",
      supplier: "All Suppliers",
      operator: "All Operators",
      authenticityStatus: "All Samples",
      dateRange: { from: undefined, to: undefined },
      purityRange: { min: 0, max: 100 },
    }
    setFilters(defaultFilters)
    setActiveFilters([])
    onFiltersChange(defaultFilters)
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-card-foreground">
              <Search className="h-5 w-5 text-primary" />
              Search & Filter
            </CardTitle>
            <CardDescription>Find and filter historical sample data</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">{resultCount} results</span>
            <Button variant="outline" size="sm" onClick={onExport}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by batch ID, herb name, or notes..."
            value={filters.searchTerm}
            onChange={(e) => updateFilter("searchTerm", e.target.value)}
            className="pl-10 bg-background"
          />
        </div>

        {/* Filter Controls */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <Label>Herb Type</Label>
            <Select value={filters.herbType} onValueChange={(value) => updateFilter("herbType", value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {herbTypes.map((herb) => (
                  <SelectItem key={herb} value={herb}>
                    {herb}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Supplier</Label>
            <Select value={filters.supplier} onValueChange={(value) => updateFilter("supplier", value)}>
              <SelectTrigger>
                <SelectValue />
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
            <Label>Operator</Label>
            <Select value={filters.operator} onValueChange={(value) => updateFilter("operator", value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {operators.map((operator) => (
                  <SelectItem key={operator} value={operator}>
                    {operator}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Authenticity Status</Label>
            <Select
              value={filters.authenticityStatus}
              onValueChange={(value) => updateFilter("authenticityStatus", value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {authenticityOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Date Range Picker */}
        <div className="space-y-2">
          <Label>Date Range</Label>
          <div className="flex gap-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "justify-start text-left font-normal",
                    !filters.dateRange.from && "text-muted-foreground",
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.dateRange.from ? format(filters.dateRange.from, "PPP") : "From date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={filters.dateRange.from}
                  onSelect={(date) => updateFilter("dateRange", { ...filters.dateRange, from: date })}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "justify-start text-left font-normal",
                    !filters.dateRange.to && "text-muted-foreground",
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.dateRange.to ? format(filters.dateRange.to, "PPP") : "To date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={filters.dateRange.to}
                  onSelect={(date) => updateFilter("dateRange", { ...filters.dateRange, to: date })}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Active Filters */}
        {activeFilters.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Active Filters</Label>
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear All
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {activeFilters.map((filter, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  <Filter className="h-3 w-3 mr-1" />
                  {filter}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
