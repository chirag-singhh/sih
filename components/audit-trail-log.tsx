"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  User,
  Brain,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  Search,
  Download,
  Filter,
  Calendar,
} from "lucide-react"

interface AuditEntry {
  id: string
  timestamp: Date
  type: "ai_recommendation" | "manual_override" | "system_action" | "alert_resolution" | "simulation"
  action: string
  details: string
  user: string
  trains: string[]
  outcome: "success" | "failed" | "pending" | "overridden"
  impact: string
  confidence?: number
}

export function AuditTrailLog() {
  const [auditEntries] = useState<AuditEntry[]>([
    {
      id: "AUD_001",
      timestamp: new Date(Date.now() - 300000), // 5 minutes ago
      type: "ai_recommendation",
      action: "Hold Express 123 at Loop Station",
      details: "AI recommended holding Express 123 to allow Local 456 precedence at Junction A-7",
      user: "AI System",
      trains: ["Express 123", "Local 456"],
      outcome: "success",
      impact: "Prevented 8-minute delay cascade",
      confidence: 94,
    },
    {
      id: "AUD_002",
      timestamp: new Date(Date.now() - 480000), // 8 minutes ago
      type: "manual_override",
      action: "Override Speed Reduction",
      details: "Controller overrode AI speed reduction recommendation for Freight 789",
      user: "Controller Smith",
      trains: ["Freight 789"],
      outcome: "overridden",
      impact: "Manual decision based on local conditions",
    },
    {
      id: "AUD_003",
      timestamp: new Date(Date.now() - 720000), // 12 minutes ago
      type: "alert_resolution",
      action: "Resolved Signal Conflict",
      details: "Signal conflict at Block 12 resolved by resetting signal system",
      user: "Controller Johnson",
      trains: ["Freight 789"],
      outcome: "success",
      impact: "Normal operations restored",
    },
    {
      id: "AUD_004",
      timestamp: new Date(Date.now() - 900000), // 15 minutes ago
      type: "system_action",
      action: "Emergency Stop Activated",
      details: "Automatic emergency stop triggered due to collision risk detection",
      user: "Safety System",
      trains: ["Express 123", "Local 456"],
      outcome: "success",
      impact: "Prevented potential collision",
    },
    {
      id: "AUD_005",
      timestamp: new Date(Date.now() - 1200000), // 20 minutes ago
      type: "simulation",
      action: "Delay Simulation Run",
      details: "Simulated 15-minute mechanical delay for Express 123",
      user: "Controller Davis",
      trains: ["Express 123"],
      outcome: "success",
      impact: "Contingency plan validated",
    },
    {
      id: "AUD_006",
      timestamp: new Date(Date.now() - 1500000), // 25 minutes ago
      type: "ai_recommendation",
      action: "Reroute Express 321",
      details: "AI recommended alternate route via Track 2 to bypass maintenance",
      user: "AI System",
      trains: ["Express 321"],
      outcome: "success",
      impact: "Avoided 15-minute delay",
      confidence: 91,
    },
    {
      id: "AUD_007",
      timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
      type: "manual_override",
      action: "Manual Schedule Adjustment",
      details: "Controller manually adjusted Local 654 departure time",
      user: "Controller Wilson",
      trains: ["Local 654"],
      outcome: "success",
      impact: "Optimized platform utilization",
    },
    {
      id: "AUD_008",
      timestamp: new Date(Date.now() - 2100000), // 35 minutes ago
      type: "alert_resolution",
      action: "Track Occupation Cleared",
      details: "Maintenance crew cleared from Track Section 5B",
      user: "Maintenance Team",
      trains: ["Express 321"],
      outcome: "success",
      impact: "Track reopened for service",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [filterOutcome, setFilterOutcome] = useState<string>("all")
  const [currentPage, setCurrentPage] = useState(1)
  const entriesPerPage = 10

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "ai_recommendation":
        return <Brain className="h-4 w-4 text-chart-5" />
      case "manual_override":
        return <User className="h-4 w-4 text-primary" />
      case "system_action":
        return <AlertTriangle className="h-4 w-4 text-chart-3" />
      case "alert_resolution":
        return <CheckCircle className="h-4 w-4 text-chart-2" />
      case "simulation":
        return <Clock className="h-4 w-4 text-chart-4" />
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getOutcomeIcon = (outcome: string) => {
    switch (outcome) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-chart-2" />
      case "failed":
        return <XCircle className="h-4 w-4 text-destructive" />
      case "pending":
        return <Clock className="h-4 w-4 text-chart-3" />
      case "overridden":
        return <User className="h-4 w-4 text-chart-4" />
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getOutcomeColor = (outcome: string) => {
    switch (outcome) {
      case "success":
        return "bg-chart-2/20 text-chart-2 border-chart-2/30"
      case "failed":
        return "bg-destructive/20 text-destructive border-destructive/30"
      case "pending":
        return "bg-chart-3/20 text-chart-3 border-chart-3/30"
      case "overridden":
        return "bg-chart-4/20 text-chart-4 border-chart-4/30"
      default:
        return "bg-muted/20 text-muted-foreground border-muted/30"
    }
  }

  const filteredEntries = auditEntries.filter((entry) => {
    const matchesSearch =
      searchTerm === "" ||
      entry.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.trains.some((train) => train.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesType = filterType === "all" || entry.type === filterType
    const matchesOutcome = filterOutcome === "all" || entry.outcome === filterOutcome

    return matchesSearch && matchesType && matchesOutcome
  })

  const totalPages = Math.ceil(filteredEntries.length / entriesPerPage)
  const startIndex = (currentPage - 1) * entriesPerPage
  const paginatedEntries = filteredEntries.slice(startIndex, startIndex + entriesPerPage)

  const exportAuditLog = () => {
    // In a real implementation, this would generate and download a CSV/PDF
    console.log("Exporting audit log...")
  }

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-2 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search actions, users, trains..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="ai_recommendation">AI Recommendations</SelectItem>
              <SelectItem value="manual_override">Manual Overrides</SelectItem>
              <SelectItem value="system_action">System Actions</SelectItem>
              <SelectItem value="alert_resolution">Alert Resolutions</SelectItem>
              <SelectItem value="simulation">Simulations</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterOutcome} onValueChange={setFilterOutcome}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by outcome" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Outcomes</SelectItem>
              <SelectItem value="success">Success</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="overridden">Overridden</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={exportAuditLog}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Date Range
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-card/50">
          <CardContent className="p-3">
            <div className="flex items-center gap-2">
              <Brain className="h-4 w-4 text-chart-5" />
              <div>
                <div className="text-lg font-bold text-foreground">
                  {auditEntries.filter((e) => e.type === "ai_recommendation").length}
                </div>
                <div className="text-xs text-muted-foreground">AI Actions</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50">
          <CardContent className="p-3">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              <div>
                <div className="text-lg font-bold text-foreground">
                  {auditEntries.filter((e) => e.type === "manual_override").length}
                </div>
                <div className="text-xs text-muted-foreground">Manual Overrides</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50">
          <CardContent className="p-3">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-chart-2" />
              <div>
                <div className="text-lg font-bold text-foreground">
                  {auditEntries.filter((e) => e.outcome === "success").length}
                </div>
                <div className="text-xs text-muted-foreground">Successful</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50">
          <CardContent className="p-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-chart-3" />
              <div>
                <div className="text-lg font-bold text-foreground">
                  {auditEntries.filter((e) => e.type === "system_action").length}
                </div>
                <div className="text-xs text-muted-foreground">System Actions</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Audit Table */}
      <Card className="bg-card/80 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-base">Audit Trail ({filteredEntries.length} entries)</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead className="w-32">Time</TableHead>
                  <TableHead className="w-40">Type</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead className="w-32">User</TableHead>
                  <TableHead className="w-40">Trains</TableHead>
                  <TableHead className="w-32">Outcome</TableHead>
                  <TableHead className="w-20">Confidence</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedEntries.map((entry) => (
                  <TableRow key={entry.id} className="border-border">
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {entry.timestamp.toLocaleTimeString()}
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getTypeIcon(entry.type)}
                        <span className="text-xs capitalize">{entry.type.replace("_", " ")}</span>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-foreground">{entry.action}</div>
                        <div className="text-xs text-muted-foreground line-clamp-2">{entry.details}</div>
                        <div className="text-xs text-chart-2">{entry.impact}</div>
                      </div>
                    </TableCell>

                    <TableCell className="text-xs text-muted-foreground">{entry.user}</TableCell>

                    <TableCell>
                      <div className="space-y-1">
                        {entry.trains.map((train, index) => (
                          <Badge key={index} variant="outline" className="text-xs mr-1">
                            {train}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getOutcomeIcon(entry.outcome)}
                        <Badge variant="outline" className={getOutcomeColor(entry.outcome)}>
                          {entry.outcome}
                        </Badge>
                      </div>
                    </TableCell>

                    <TableCell className="text-center">
                      {entry.confidence && (
                        <span className="text-xs font-mono text-muted-foreground">{entry.confidence}%</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-border">
              <div className="text-sm text-muted-foreground">
                Showing {startIndex + 1}-{Math.min(startIndex + entriesPerPage, filteredEntries.length)} of{" "}
                {filteredEntries.length} entries
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </Button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const page = i + 1
                    return (
                      <Button
                        key={page}
                        variant={currentPage === page ? "default" : "outline"}
                        size="sm"
                        onClick={() => setCurrentPage(page)}
                        className="w-8 h-8 p-0"
                      >
                        {page}
                      </Button>
                    )
                  })}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
