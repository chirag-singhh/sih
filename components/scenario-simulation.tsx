"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { PlayCircle, RotateCcw, Clock, AlertTriangle, TrendingUp } from "lucide-react"

interface SimulationResult {
  scenario: string
  impact: {
    delayedTrains: number
    avgDelayIncrease: number
    affectedPassengers: number
    recoveryTime: number
    alternativeRoutes: string[]
  }
  recommendations: string[]
  riskLevel: "low" | "medium" | "high" | "critical"
}

export function ScenarioSimulation() {
  const [selectedTrain, setSelectedTrain] = useState("")
  const [delayMinutes, setDelayMinutes] = useState("")
  const [delayType, setDelayType] = useState("")
  const [isSimulating, setIsSimulating] = useState(false)
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null)

  const trains = [
    "Express 123",
    "Local 456",
    "Freight 789",
    "Express 321",
    "Local 654",
    "Intercity 987",
    "Regional 246",
    "Cargo 135",
  ]

  const delayTypes = [
    { value: "mechanical", label: "Mechanical Failure" },
    { value: "signal", label: "Signal Problem" },
    { value: "weather", label: "Weather Delay" },
    { value: "passenger", label: "Passenger Incident" },
    { value: "track", label: "Track Maintenance" },
    { value: "external", label: "External Factors" },
  ]

  const runSimulation = async () => {
    if (!selectedTrain || !delayMinutes || !delayType) return

    setIsSimulating(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Generate realistic simulation results
    const delayNum = Number.parseInt(delayMinutes)
    const cascadeMultiplier = delayNum > 15 ? 2.5 : delayNum > 10 ? 1.8 : 1.2

    const result: SimulationResult = {
      scenario: `${delayType} causing ${delayMinutes}-minute delay to ${selectedTrain}`,
      impact: {
        delayedTrains: Math.ceil(delayNum * 0.3 * cascadeMultiplier),
        avgDelayIncrease: Math.round(delayNum * 0.4 * cascadeMultiplier * 10) / 10,
        affectedPassengers: Math.ceil(delayNum * 45 * cascadeMultiplier),
        recoveryTime: Math.ceil(delayNum * 1.5),
        alternativeRoutes: delayNum > 10 ? ["Route via Track 2", "Express service bypass"] : ["Minor rescheduling"],
      },
      recommendations: [
        delayNum > 15
          ? "Implement emergency timetable"
          : delayNum > 10
            ? "Activate contingency plan"
            : "Monitor closely",
        "Notify affected passengers",
        delayNum > 20 ? "Consider service cancellations" : "Adjust following services",
        "Update platform displays",
      ],
      riskLevel: delayNum > 20 ? "critical" : delayNum > 15 ? "high" : delayNum > 10 ? "medium" : ("low" as const),
    }

    setSimulationResult(result)
    setIsSimulating(false)
  }

  const resetSimulation = () => {
    setSelectedTrain("")
    setDelayMinutes("")
    setDelayType("")
    setSimulationResult(null)
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "critical":
        return "bg-destructive text-destructive-foreground"
      case "high":
        return "bg-chart-4 text-white"
      case "medium":
        return "bg-chart-3 text-white"
      case "low":
        return "bg-chart-2 text-white"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-4">
      {/* Simulation Form */}
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="train-select" className="text-sm font-medium">
            Select Train
          </Label>
          <Select value={selectedTrain} onValueChange={setSelectedTrain}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a train..." />
            </SelectTrigger>
            <SelectContent>
              {trains.map((train) => (
                <SelectItem key={train} value={train}>
                  {train}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="delay-type" className="text-sm font-medium">
            Delay Type
          </Label>
          <Select value={delayType} onValueChange={setDelayType}>
            <SelectTrigger>
              <SelectValue placeholder="Select delay cause..." />
            </SelectTrigger>
            <SelectContent>
              {delayTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="delay-minutes" className="text-sm font-medium">
            Delay Duration (minutes)
          </Label>
          <Input
            id="delay-minutes"
            type="number"
            placeholder="Enter delay in minutes"
            value={delayMinutes}
            onChange={(e) => setDelayMinutes(e.target.value)}
            min="1"
            max="120"
          />
        </div>

        <div className="flex gap-2">
          <Button
            onClick={runSimulation}
            disabled={!selectedTrain || !delayMinutes || !delayType || isSimulating}
            className="flex-1"
          >
            {isSimulating ? (
              <>
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                Simulating...
              </>
            ) : (
              <>
                <PlayCircle className="h-4 w-4 mr-2" />
                Run Simulation
              </>
            )}
          </Button>

          <Button variant="outline" onClick={resetSimulation} disabled={isSimulating}>
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Simulation Results */}
      {simulationResult && (
        <Card className="bg-secondary/30 border-border">
          <CardContent className="p-4 space-y-4">
            {/* Scenario Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-1">Simulation Results</h3>
                <p className="text-sm text-muted-foreground">{simulationResult.scenario}</p>
              </div>
              <Badge className={getRiskColor(simulationResult.riskLevel)}>
                {simulationResult.riskLevel.toUpperCase()} RISK
              </Badge>
            </div>

            <Separator />

            {/* Impact Metrics */}
            <div>
              <h4 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-chart-4" />
                Projected Impact
              </h4>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Delayed Trains</span>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-chart-4" />
                      <span className="text-sm font-medium text-foreground">
                        {simulationResult.impact.delayedTrains}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Avg Delay Increase</span>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-chart-4" />
                      <span className="text-sm font-medium text-foreground">
                        +{simulationResult.impact.avgDelayIncrease} min
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Affected Passengers</span>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-3 w-3 text-chart-4" />
                      <span className="text-sm font-medium text-foreground">
                        {simulationResult.impact.affectedPassengers.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Recovery Time</span>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-chart-3" />
                      <span className="text-sm font-medium text-foreground">
                        {simulationResult.impact.recoveryTime} min
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Alternative Routes */}
            <div>
              <h4 className="text-sm font-medium text-foreground mb-2">Alternative Routes</h4>
              <div className="space-y-1">
                {simulationResult.impact.alternativeRoutes.map((route, index) => (
                  <div key={index} className="text-xs text-muted-foreground flex items-center gap-2">
                    <div className="w-1 h-1 bg-primary rounded-full"></div>
                    {route}
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Recommendations */}
            <div>
              <h4 className="text-sm font-medium text-foreground mb-2">AI Recommendations</h4>
              <div className="space-y-2">
                {simulationResult.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-chart-5 rounded-full mt-1.5 shrink-0"></div>
                    <span className="text-xs text-muted-foreground">{rec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-2">
              <Button size="sm" variant="default" className="flex-1">
                Apply Recommendations
              </Button>
              <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                Save Scenario
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Scenarios */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-foreground">Quick Scenarios</h4>
        <div className="grid grid-cols-1 gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSelectedTrain("Express 123")
              setDelayType("mechanical")
              setDelayMinutes("15")
            }}
            className="justify-start text-xs"
          >
            Express breakdown (15 min delay)
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSelectedTrain("Local 456")
              setDelayType("signal")
              setDelayMinutes("8")
            }}
            className="justify-start text-xs"
          >
            Signal failure (8 min delay)
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSelectedTrain("Freight 789")
              setDelayType("track")
              setDelayMinutes("25")
            }}
            className="justify-start text-xs"
          >
            Track maintenance (25 min delay)
          </Button>
        </div>
      </div>
    </div>
  )
}
