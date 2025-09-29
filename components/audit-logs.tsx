"use client"

import { useState, useMemo, useCallback, useRef, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Search, Filter, Download, Eye, User, Activity, AlertTriangle, ChevronLeft, ChevronRight } from "lucide-react"

interface AuditLog {
  id: string
  timestamp: string
  user: string
  action: string
  resource: string
  details: string
  ipAddress: string
  userAgent: string
  severity: "info" | "warning" | "error"
}

const generateAuditLogs = (): AuditLog[] => {
  const users = ["Dr. Smith", "Dr. Johnson", "Dr. Patel", "Dr. Chen", "Dr. Kumar", "Dr. Williams", "System", "Admin"]
  const actions = [
    "SAMPLE_TESTED",
    "REPORT_GENERATED",
    "MODEL_DEPLOYED",
    "USER_LOGIN",
    "USER_LOGOUT",
    "ADULTERATION_DETECTED",
    "BATCH_PROCESSED",
    "CALIBRATION_PERFORMED",
    "DATA_EXPORTED",
    "SETTINGS_CHANGED",
    "ALERT_ACKNOWLEDGED",
    "BACKUP_CREATED",
  ]
  const severities: ("info" | "warning" | "error")[] = ["info", "info", "info", "warning", "error"]
  const ips = ["192.168.1.100", "192.168.1.101", "192.168.1.102", "192.168.1.103", "127.0.0.1"]
  const userAgents = ["Chrome/120.0.0.0", "Firefox/121.0.0.0", "Safari/17.2.0", "System Process"]

  const logs: AuditLog[] = []

  for (let i = 1; i <= 1000; i++) {
    const user = users[Math.floor(Math.random() * users.length)]
    const action = actions[Math.floor(Math.random() * actions.length)]
    const severity = severities[Math.floor(Math.random() * severities.length)]

    const date = new Date()
    date.setHours(date.getHours() - Math.floor(Math.random() * 24 * 30)) // Last 30 days

    logs.push({
      id: `AUD-2024-${i.toString().padStart(3, "0")}`,
      timestamp: date.toISOString().replace("T", " ").substring(0, 19),
      user,
      action,
      resource: action.includes("SAMPLE")
        ? `TUL-2024-${Math.floor(Math.random() * 100)
            .toString()
            .padStart(3, "0")}`
        : action.includes("REPORT")
          ? `RPT-2024-${Math.floor(Math.random() * 100)
              .toString()
              .padStart(3, "0")}`
          : action.includes("MODEL")
            ? `RandomForest v${Math.floor(Math.random() * 5) + 1}.${Math.floor(Math.random() * 10)}`
            : "Dashboard",
      details: `${action.toLowerCase().replace("_", " ")} operation completed successfully`,
      ipAddress: ips[Math.floor(Math.random() * ips.length)],
      userAgent: userAgents[Math.floor(Math.random() * userAgents.length)],
      severity,
    })
  }

  return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}

const auditLogs = generateAuditLogs()

const actionTypes = [
  "All Actions",
  "SAMPLE_TESTED",
  "REPORT_GENERATED",
  "MODEL_DEPLOYED",
  "USER_LOGIN",
  "ADULTERATION_DETECTED",
  "BATCH_PROCESSED",
  "CALIBRATION_PERFORMED",
]
const severityLevels = ["All Levels", "info", "warning", "error"]

export function AuditLogs() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedAction, setSelectedAction] = useState("All Actions")
  const [selectedSeverity, setSelectedSeverity] = useState("All Levels")

  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(20)

  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("")
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current)
    }

    searchTimeoutRef.current = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
      setCurrentPage(1)
    }, 300)

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current)
      }
    }
  }, [searchTerm])

  const filteredLogs = useMemo(() => {
    return auditLogs.filter((log) => {
      const matchesSearch =
        !debouncedSearchTerm ||
        log.user.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        log.action.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        log.resource.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        log.details.toLowerCase().includes(debouncedSearchTerm.toLowerCase())

      const matchesAction = selectedAction === "All Actions" || log.action === selectedAction
      const matchesSeverity = selectedSeverity === "All Levels" || log.severity === selectedSeverity

      return matchesSearch && matchesAction && matchesSeverity
    })
  }, [debouncedSearchTerm, selectedAction, selectedSeverity])

  const paginatedLogs = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return filteredLogs.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredLogs, currentPage, itemsPerPage])

  const totalPages = Math.ceil(filteredLogs.length / itemsPerPage)

  const getSeverityColor = useCallback((severity: string) => {
    switch (severity) {
      case "info":
        return "bg-chart-2/20 text-chart-2"
      case "warning":
        return "bg-chart-5/20 text-chart-5"
      case "error":
        return "bg-destructive/20 text-destructive"
      default:
        return "bg-secondary text-secondary-foreground"
    }
  }, [])

  const getSeverityIcon = useCallback((severity: string) => {
    switch (severity) {
      case "info":
        return <Activity className="h-3 w-3" />
      case "warning":
        return <AlertTriangle className="h-3 w-3" />
      case "error":
        return <AlertTriangle className="h-3 w-3" />
      default:
        return <Activity className="h-3 w-3" />
    }
  }, [])

  const getActionIcon = useCallback((action: string) => {
    switch (action) {
      case "USER_LOGIN":
        return <User className="h-4 w-4 text-chart-2" />
      case "SAMPLE_TESTED":
        return <Activity className="h-4 w-4 text-chart-3" />
      case "REPORT_GENERATED":
        return <Eye className="h-4 w-4 text-chart-1" />
      case "MODEL_DEPLOYED":
        return <AlertTriangle className="h-4 w-4 text-chart-5" />
      case "ADULTERATION_DETECTED":
        return <AlertTriangle className="h-4 w-4 text-destructive" />
      default:
        return <Activity className="h-4 w-4 text-muted-foreground" />
    }
  }, [])

  const handleExport = useCallback(() => {
    const csvContent = [
      ["Timestamp", "User", "Action", "Resource", "Details", "Severity", "IP Address"].join(","),
      ...filteredLogs.map((log) =>
        [log.timestamp, log.user, log.action, log.resource, log.details, log.severity, log.ipAddress]
          .map((field) => `"${field}"`)
          .join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `audit-logs-${new Date().toISOString().split("T")[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [filteredLogs])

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
        <CardTitle className="text-card-foreground">Audit Logs</CardTitle>
        <CardDescription>System activity and user action tracking ({filteredLogs.length} entries)</CardDescription>

        <div className="flex gap-4 pt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-background"
            />
          </div>

          <Select
            value={selectedAction}
            onValueChange={(value) => {
              setSelectedAction(value)
              setCurrentPage(1)
            }}
          >
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {actionTypes.map((action) => (
                <SelectItem key={action} value={action}>
                  {action}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={selectedSeverity}
            onValueChange={(value) => {
              setSelectedSeverity(value)
              setCurrentPage(1)
            }}
          >
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {severityLevels.map((level) => (
                <SelectItem key={level} value={level}>
                  {level}
                </SelectItem>
              ))}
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
              <SelectItem value="20">20 per page</SelectItem>
              <SelectItem value="50">50 per page</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Resource</TableHead>
                <TableHead>Details</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>IP Address</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="font-mono text-sm">{log.timestamp}</TableCell>
                  <TableCell className="font-medium">{log.user}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getActionIcon(log.action)}
                      <span className="text-sm">{log.action}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{log.resource}</TableCell>
                  <TableCell className="max-w-xs truncate text-muted-foreground">{log.details}</TableCell>
                  <TableCell>
                    <Badge className={getSeverityColor(log.severity)}>
                      {getSeverityIcon(log.severity)}
                      <span className="ml-1 capitalize">{log.severity}</span>
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-sm text-muted-foreground">{log.ipAddress}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between pt-4">
          <div className="text-sm text-muted-foreground">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredLogs.length)} of {filteredLogs.length} entries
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

        {filteredLogs.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Filter className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>No audit logs match your current filters</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
