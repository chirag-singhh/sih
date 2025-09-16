"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrainLiveMap } from "@/components/train-live-map"
import { ConflictAlerts } from "@/components/conflict-alerts"
import { RecommendationsPanel } from "@/components/recommendations-panel"
import { PerformanceDashboard } from "@/components/performance-dashboard"
import { ScenarioSimulation } from "@/components/scenario-simulation"
import { AuditTrailLog } from "@/components/audit-trail-log"
import { Activity, Train, AlertTriangle, Brain, BarChart3, PlayCircle, FileText } from "lucide-react"

export default function RailwayDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [systemStatus, setSystemStatus] = useState("OPERATIONAL")

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-background railway-gradient">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Train className="h-8 w-8 text-primary" />
                <div>
                  <h1 className="text-2xl font-bold text-foreground">Railway Traffic Control</h1>
                  <p className="text-sm text-muted-foreground">Section Controller Dashboard</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-right">
                <div className="text-sm font-mono text-foreground">{currentTime.toLocaleTimeString()}</div>
                <div className="text-xs text-muted-foreground">{currentTime.toLocaleDateString()}</div>
              </div>

              <Badge variant={systemStatus === "OPERATIONAL" ? "default" : "destructive"} className="px-3 py-1">
                <Activity className="h-3 w-3 mr-1" />
                {systemStatus}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="container mx-auto px-6 py-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Left Column - Train Map & Conflicts */}
          <div className="col-span-8 space-y-6">
            {/* Train Live Map */}
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <Train className="h-5 w-5 text-primary" />
                  Live Train Tracking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <TrainLiveMap />
              </CardContent>
            </Card>

            {/* Performance Dashboard */}
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Performance Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <PerformanceDashboard />
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Controls & Information */}
          <div className="col-span-4 space-y-6">
            {/* Conflict Alerts */}
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                  Conflict Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ConflictAlerts />
              </CardContent>
            </Card>

            {/* AI Recommendations */}
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-chart-5" />
                  AI Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RecommendationsPanel />
              </CardContent>
            </Card>

            {/* Scenario Simulation */}
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <PlayCircle className="h-5 w-5 text-primary" />
                  Scenario Simulation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScenarioSimulation />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Section - Audit Trail */}
        <div className="mt-6">
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Audit Trail & Decision Log
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AuditTrailLog />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
