"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Clock, MapPin, Zap, CheckCircle, XCircle } from "lucide-react"

interface ConflictAlert {
  id: string
  type: "collision_risk" | "signal_conflict" | "track_occupation" | "speed_violation"
  severity: "critical" | "high" | "medium" | "low"
  trains: string[]
  location: string
  description: string
  timeDetected: Date
  estimatedImpact: string
  resolved: boolean
}

export function ConflictAlerts() {
  const [alerts, setAlerts] = useState<ConflictAlert[]>([
    {
      id: "ALERT_001",
      type: "collision_risk",
      severity: "critical",
      trains: ["Express 123", "Local 456"],
      location: "Junction A-7",
      description: "Two trains approaching same track segment",
      timeDetected: new Date(Date.now() - 120000), // 2 minutes ago
      estimatedImpact: "Potential collision in 3 minutes",
      resolved: false,
    },
    {
      id: "ALERT_002",
      type: "signal_conflict",
      severity: "high",
      trains: ["Freight 789"],
      location: "Signal Block 12",
      description: "Train proceeding despite red signal",
      timeDetected: new Date(Date.now() - 300000), // 5 minutes ago
      estimatedImpact: "Signal violation - immediate stop required",
      resolved: false,
    },
    {
      id: "ALERT_003",
      type: "track_occupation",
      severity: "medium",
      trains: ["Express 321", "Maintenance Unit"],
      location: "Track Section 5B",
      description: "Track occupied by maintenance crew",
      timeDetected: new Date(Date.now() - 600000), // 10 minutes ago
      estimatedImpact: "5-minute delay expected",
      resolved: true,
    },
    {
      id: "ALERT_004",
      type: "speed_violation",
      severity: "medium",
      trains: ["Local 654"],
      location: "Speed Zone 15",
      description: "Train exceeding speed limit (95 km/h in 80 km/h zone)",
      timeDetected: new Date(Date.now() - 180000), // 3 minutes ago
      estimatedImpact: "Safety protocol violation",
      resolved: false,
    },
  ])

  const [filter, setFilter] = useState<"all" | "active" | "resolved">("active")

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-destructive text-destructive-foreground"
      case "high":
        return "bg-chart-3 text-white"
      case "medium":
        return "bg-chart-4 text-white"
      case "low":
        return "bg-chart-2 text-white"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "collision_risk":
        return <AlertTriangle className="h-4 w-4" />
      case "signal_conflict":
        return <XCircle className="h-4 w-4" />
      case "track_occupation":
        return <MapPin className="h-4 w-4" />
      case "speed_violation":
        return <Zap className="h-4 w-4" />
      default:
        return <AlertTriangle className="h-4 w-4" />
    }
  }

  const resolveAlert = (alertId: string) => {
    setAlerts((prev) => prev.map((alert) => (alert.id === alertId ? { ...alert, resolved: true } : alert)))
  }

  const filteredAlerts = alerts.filter((alert) => {
    if (filter === "active") return !alert.resolved
    if (filter === "resolved") return alert.resolved
    return true
  })

  const activeAlertsCount = alerts.filter((alert) => !alert.resolved).length
  const criticalAlertsCount = alerts.filter((alert) => !alert.resolved && alert.severity === "critical").length

  return (
    <div className="space-y-4">
      {/* Alert Summary */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div
              className={`w-3 h-3 rounded-full ${criticalAlertsCount > 0 ? "bg-destructive conflict-alert" : "bg-chart-2"}`}
            ></div>
            <span className="text-sm text-muted-foreground">
              {activeAlertsCount} Active {criticalAlertsCount > 0 && `(${criticalAlertsCount} Critical)`}
            </span>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-1">
          {["all", "active", "resolved"].map((filterType) => (
            <Button
              key={filterType}
              variant={filter === filterType ? "default" : "ghost"}
              size="sm"
              onClick={() => setFilter(filterType as typeof filter)}
              className="text-xs"
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-3 max-h-80 overflow-y-auto">
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <CheckCircle className="h-8 w-8 mx-auto mb-2 text-chart-2" />
            <p>No {filter === "all" ? "" : filter} alerts</p>
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-3 rounded-lg border transition-all ${
                alert.resolved
                  ? "bg-secondary/30 border-border/50 opacity-75"
                  : alert.severity === "critical"
                    ? "bg-destructive/10 border-destructive/30"
                    : "bg-card border-border"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 space-y-2">
                  {/* Alert Header */}
                  <div className="flex items-center gap-2">
                    <div className={`p-1 rounded ${getSeverityColor(alert.severity)}`}>{getTypeIcon(alert.type)}</div>

                    <Badge variant="outline" className={getSeverityColor(alert.severity)}>
                      {alert.severity.toUpperCase()}
                    </Badge>

                    <span className="text-xs text-muted-foreground font-mono">{alert.id}</span>

                    {alert.resolved && <CheckCircle className="h-4 w-4 text-chart-2" />}
                  </div>

                  {/* Alert Details */}
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground">{alert.description}</p>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {alert.location}
                      </div>

                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {Math.floor((Date.now() - alert.timeDetected.getTime()) / 60000)}m ago
                      </div>
                    </div>

                    <div className="text-xs">
                      <span className="text-muted-foreground">Trains: </span>
                      <span className="text-foreground font-medium">{alert.trains.join(", ")}</span>
                    </div>

                    <div className="text-xs">
                      <span className="text-muted-foreground">Impact: </span>
                      <span className="text-foreground">{alert.estimatedImpact}</span>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                {!alert.resolved && (
                  <Button size="sm" variant="outline" onClick={() => resolveAlert(alert.id)} className="shrink-0">
                    Resolve
                  </Button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Quick Actions */}
      {activeAlertsCount > 0 && (
        <div className="pt-3 border-t border-border">
          <div className="flex gap-2">
            <Button size="sm" variant="destructive" className="flex-1">
              Emergency Stop All
            </Button>
            <Button size="sm" variant="outline" className="flex-1 bg-transparent">
              Contact Control Center
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
