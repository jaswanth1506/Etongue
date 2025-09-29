"use client"

import { useState, useMemo, useCallback, useRef, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MoreHorizontal, Eye, Download, Compass as Compare, ChevronLeft, ChevronRight, Search } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface SampleData {
  id: string
  batchId: string
  herbName: string
  supplier: string
  operator: string
  testDate: string
  purity: number
  authentic: boolean
  confidence: number
  deviceId: string
}

const generateMockSamples = (): SampleData[] => {
  const herbs = [
    "Turmeric",
    "Ashwagandha",
    "Ginseng",
    "Brahmi",
    "Neem",
    "Ginkgo",
    "Echinacea",
    "Ginger",
    "Garlic",
    "Aloe Vera",
  ]
  const suppliers = [
    "Himalayan Herbs Co.",
    "Natural Remedies Corp.",
    "Herbal Extracts International",
    "Ayurvedic Botanicals Ltd.",
    "Global Herb Traders",
    "Pure Nature Inc.",
    "Traditional Medicine Supply",
    "Organic Valley Herbs",
    "Mountain Botanicals",
    "Green Earth Co.",
  ]
  const operators = [
    "Dr. Smith",
    "Dr. Johnson",
    "Dr. Patel",
    "Dr. Chen",
    "Dr. Kumar",
    "Dr. Williams",
    "Dr. Brown",
    "Dr. Davis",
  ]
  const devices = ["ETD-001", "ETD-002", "ETD-003", "ETD-004", "ETD-005"]

  const samples: SampleData[] = []

  for (let i = 1; i <= 500; i++) {
    const herb = herbs[Math.floor(Math.random() * herbs.length)]
    const supplier = suppliers[Math.floor(Math.random() * suppliers.length)]
    const operator = operators[Math.floor(Math.random() * operators.length)]
    const device = devices[Math.floor(Math.random() * devices.length)]

    const purity = Math.random() * 40 + 60 // 60-100%
    const authentic = purity > 85 && Math.random() > 0.2
    const confidence = Math.random() * 20 + 80 // 80-100%

    const date = new Date()
    date.setDate(date.getDate() - Math.floor(Math.random() * 365))

    samples.push({
      id: i.toString(),
      batchId: `${herb.substring(0, 3).toUpperCase()}-2024-${i.toString().padStart(3, "0")}`,
      herbName: herb,
      supplier,
      operator,
      testDate: date.toISOString().split("T")[0],
      purity: Math.round(purity * 10) / 10,
      authentic,
      confidence: Math.round(confidence * 10) / 10,
      deviceId: device,
    })
  }

  return samples.sort((a, b) => new Date(b.testDate).getTime() - new Date(a.testDate).getTime())
}

const mockSamples = generateMockSamples()

interface SampleDataTableProps {
  samples?: SampleData[]
  onCompare?: (selectedIds: string[]) => void
}

export function SampleDataTable({ samples = mockSamples, onCompare }: SampleDataTableProps) {
  const [selectedSamples, setSelectedSamples] = useState<string[]>([])
  const [sortField, setSortField] = useState<keyof SampleData>("testDate")
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc")

  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(25)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("")
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current)
    }

    searchTimeoutRef.current = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
      setCurrentPage(1) // Reset to first page when search changes
    }, 300)

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current)
      }
    }
  }, [searchTerm])

  const filteredAndSortedSamples = useMemo(() => {
    let filtered = samples

    // Apply search filter
    if (debouncedSearchTerm) {
      const searchLower = debouncedSearchTerm.toLowerCase()
      filtered = filtered.filter(
        (sample) =>
          sample.batchId.toLowerCase().includes(searchLower) ||
          sample.herbName.toLowerCase().includes(searchLower) ||
          sample.supplier.toLowerCase().includes(searchLower) ||
          sample.operator.toLowerCase().includes(searchLower),
      )
    }

    // Apply status filter
    if (filterStatus !== "all") {
      filtered = filtered.filter((sample) => {
        if (filterStatus === "authentic") return sample.authentic
        if (filterStatus === "adulterated") return !sample.authentic
        if (filterStatus === "warning") return sample.authentic && sample.purity < 90
        return true
      })
    }

    // Apply sorting
    return [...filtered].sort((a, b) => {
      const aVal = a[sortField]
      const bVal = b[sortField]

      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortDirection === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
      }

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortDirection === "asc" ? aVal - bVal : bVal - aVal
      }

      return 0
    })
  }, [samples, debouncedSearchTerm, filterStatus, sortField, sortDirection])

  const paginatedSamples = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return filteredAndSortedSamples.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredAndSortedSamples, currentPage, itemsPerPage])

  const totalPages = Math.ceil(filteredAndSortedSamples.length / itemsPerPage)

  const handleSelectSample = useCallback((sampleId: string, checked: boolean) => {
    setSelectedSamples((prev) => (checked ? [...prev, sampleId] : prev.filter((id) => id !== sampleId)))
  }, [])

  const handleSelectAll = useCallback(
    (checked: boolean) => {
      setSelectedSamples(checked ? paginatedSamples.map((s) => s.id) : [])
    },
    [paginatedSamples],
  )

  const getStatusBadge = useCallback((authentic: boolean, purity: number) => {
    if (!authentic) {
      return <Badge className="bg-destructive/20 text-destructive">Adulterated</Badge>
    } else if (purity >= 90) {
      return <Badge className="bg-chart-3/20 text-chart-3">Authentic</Badge>
    } else {
      return <Badge className="bg-chart-5/20 text-chart-5">Quality Warning</Badge>
    }
  }, [])

  const handleSort = useCallback((field: keyof SampleData) => {
    setSortField((prevField) => {
      if (prevField === field) {
        setSortDirection((prevDirection) => (prevDirection === "asc" ? "desc" : "asc"))
      } else {
        setSortDirection("desc")
      }
      return field
    })
    setCurrentPage(1) // Reset to first page when sorting
  }, [])

  const renderPaginationControls = useMemo(() => {
    const maxVisiblePages = 5
    const startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2))
    const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1)

    const pages = []
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <Button
          key={i}
          variant={i === currentPage ? "default" : "outline"}
          size="sm"
          onClick={() => setCurrentPage(i)}
          className="w-8 h-8 p-0"
        >
          {i}
        </Button>,
      )
    }

    return pages
  }, [currentPage, totalPages])

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-card-foreground">Sample Data</CardTitle>
            <CardDescription>
              Historical test results and sample information ({filteredAndSortedSamples.length} samples)
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            {onCompare && selectedSamples.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onCompare?.(selectedSamples)}
                disabled={selectedSamples.length < 2}
              >
                <Compare className="h-4 w-4 mr-2" />
                Compare ({selectedSamples.length})
              </Button>
            )}
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search samples..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-background"
            />
          </div>

          <Select
            value={filterStatus}
            onValueChange={(value) => {
              setFilterStatus(value)
              setCurrentPage(1)
            }}
          >
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Samples</SelectItem>
              <SelectItem value="authentic">Authentic Only</SelectItem>
              <SelectItem value="adulterated">Adulterated Only</SelectItem>
              <SelectItem value="warning">Quality Warnings</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={itemsPerPage.toString()}
            onValueChange={(value) => {
              setItemsPerPage(Number(value))
              setCurrentPage(1)
            }}
          >
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10 per page</SelectItem>
              <SelectItem value="25">25 per page</SelectItem>
              <SelectItem value="50">50 per page</SelectItem>
              <SelectItem value="100">100 per page</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedSamples.length === paginatedSamples.length && paginatedSamples.length > 0}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead className="cursor-pointer hover:bg-accent" onClick={() => handleSort("batchId")}>
                  Batch ID {sortField === "batchId" && (sortDirection === "asc" ? "↑" : "↓")}
                </TableHead>
                <TableHead className="cursor-pointer hover:bg-accent" onClick={() => handleSort("herbName")}>
                  Herb {sortField === "herbName" && (sortDirection === "asc" ? "↑" : "↓")}
                </TableHead>
                <TableHead className="cursor-pointer hover:bg-accent" onClick={() => handleSort("supplier")}>
                  Supplier {sortField === "supplier" && (sortDirection === "asc" ? "↑" : "↓")}
                </TableHead>
                <TableHead>Operator</TableHead>
                <TableHead className="cursor-pointer hover:bg-accent" onClick={() => handleSort("testDate")}>
                  Date {sortField === "testDate" && (sortDirection === "asc" ? "↑" : "↓")}
                </TableHead>
                <TableHead className="cursor-pointer hover:bg-accent" onClick={() => handleSort("purity")}>
                  Purity {sortField === "purity" && (sortDirection === "asc" ? "↑" : "↓")}
                </TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="cursor-pointer hover:bg-accent" onClick={() => handleSort("confidence")}>
                  Confidence {sortField === "confidence" && (sortDirection === "asc" ? "↑" : "↓")}
                </TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedSamples.map((sample) => (
                <TableRow key={sample.id}>
                  <TableCell>
                    <Checkbox
                      checked={selectedSamples.includes(sample.id)}
                      onCheckedChange={(checked) => handleSelectSample(sample.id, checked as boolean)}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{sample.batchId}</TableCell>
                  <TableCell>{sample.herbName}</TableCell>
                  <TableCell className="text-muted-foreground">{sample.supplier}</TableCell>
                  <TableCell className="text-muted-foreground">{sample.operator}</TableCell>
                  <TableCell className="text-muted-foreground">{sample.testDate}</TableCell>
                  <TableCell>{sample.purity.toFixed(1)}%</TableCell>
                  <TableCell>{getStatusBadge(sample.authentic, sample.purity)}</TableCell>
                  <TableCell>{sample.confidence.toFixed(1)}%</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="h-4 w-4 mr-2" />
                          Download Report
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between pt-4">
          <div className="text-sm text-muted-foreground">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredAndSortedSamples.length)} of {filteredAndSortedSamples.length}{" "}
            samples
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="flex items-center gap-1">{renderPaginationControls}</div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
