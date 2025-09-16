"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Brain, CheckCircle, XCircle, Clock, TrendingUp, AlertCircle } from "lucide-react"

interface AIRecommendation {
  id: string
  type: "precedence" | "routing" | "speed_adjustment" | "delay_management"
  priority: "high" | "medium" | "low"
  title: string
  description: string
  reasoning: string
  affectedTrains: string[]
  estimatedBenefit: string
  confidence: number
  timeGenerated: Date
  status: "pending" | "accepted" | "rejected" | "implemented"
}

export function RecommendationsPanel() {
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([
    {
      id: "REC_001",
      type: "precedence",
      priority: "high",
      title: "Hold Express 123 at Loop Station",
      description: "Allow Local 456 to pass first to prevent conflict at Junction A-7",
      reasoning: "Local 456 has shorter stopping distance and can clear junction 2 minutes faster",
      affectedTrains: ["Express 123", "Local 456"],
      estimatedBenefit: "Prevents 8-minute delay cascade",
      confidence: 94,
      timeGenerated: new Date(Date.now() - 60000),
      status: "pending",
    },
    {
      id: "REC_002",
      type: "speed_adjustment",
      priority: "medium",
      title: "Reduce Freight 789 Speed",
      description: "Decrease speed to 35 km/h to maintain safe following distance",
      reasoning: "Current speed creates insufficient buffer with preceding train",
      affectedTrains: ["Freight 789"],
      estimatedBenefit: "Improves safety margin by 40%",
      confidence: 87,
      timeGenerated: new Date(Date.now() - 180000),
      status: "accepted",
    },
    {
      id: "REC_003",
      type: "routing",
      priority: "medium",
      title: "Reroute Express 321 via Track 2",
      description: "Use alternate route to bypass maintenance work on Track 1",
      reasoning: "Track 2 is clear and adds only 3 minutes to journey time",
      affectedTrains: ["Express 321"],
      estimatedBenefit: "Avoids 15-minute delay",
      confidence: 91,
      timeGenerated: new Date(Date.now() - 300000),
      status: "implemented",
    },
    {
      id: "REC_004",
      type: "delay_management",
      priority: "low",
      title: "Adjust Local 654 Schedule",
      description: "Delay departure by 5 minutes to optimize platform usage",
      reasoning: "Platform 3 will be occupied by incoming Express service",
      affectedTrains: ["Local 654"],
      estimatedBenefit: "Optimizes platform utilization",
      confidence: 78,
      timeGenerated: new Date(Date.now() - 420000),
      status: "pending",
    },
  ])

  const [selectedRec, setSelectedRec] = useState<string | null>(null)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-destructive text-destructive-foreground"
      case "medium":
        return "bg-chart-3 text-white"
      case "low":
        return "bg-chart-2 text-white"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "text-chart-3"
      case "accepted":
        return "text-chart-2"
      case "rejected":
        return "text-destructive"
      case "implemented":
        return "text-primary"
      default:
        return "text-muted-foreground"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />
      case "accepted":
        return <CheckCircle className="h-4 w-4" />
      case "rejected":
        return <XCircle className="h-4 w-4" />
      case "implemented":
        return <TrendingUp className="h-4 w-4" />
      default:
        return <AlertCircle className="h-4 w-4" />
    }
  }

  const handleRecommendation = (recId: string, action: "accept" | "reject") => {
    setRecommendations((prev) =>
      prev.map((rec) => (rec.id === recId ? { ...rec, status: action === "accept" ? "accepted" : "rejected" } : rec)),
    )
  }

  const pendingRecommendations = recommendations.filter((rec) => rec.status === "pending")

  return (
    <div className="space-y-4">
      {/* AI Status */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="h-4 w-4 text-chart-5" />
          <span className="text-sm font-medium text-foreground">AI Assistant</span>
          <div className="w-2 h-2 bg-chart-2 rounded-full animate-pulse"></div>
        </div>
        <Badge variant="outline" className="text-xs">
          {pendingRecommendations.length} Pending
        </Badge>
      </div>

      {/* Recommendations List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {recommendations.map((rec) => (
          <Card
            key={rec.id}
            className={`cursor-pointer transition-all ${
              selectedRec === rec.id ? "ring-2 ring-primary" : ""
            } ${rec.status === "pending" ? "bg-card" : "bg-secondary/30"}`}
            onClick={() => setSelectedRec(selectedRec === rec.id ? null : rec.id)}
          >
            <CardContent className="p-3">
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge className={getPriorityColor(rec.priority)} variant="default">
                      {rec.priority.toUpperCase()}
                    </Badge>
                    <div className={`flex items-center gap-1 ${getStatusColor(rec.status)}`}>
                      {getStatusIcon(rec.status)}
                      <span className="text-xs font-medium">{rec.status.toUpperCase()}</span>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground font-mono">{rec.confidence}%</div>
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-foreground">{rec.title}</h4>
                  <p className="text-xs text-muted-foreground">{rec.description}</p>

                  <div className="flex items-center gap-4 text-xs">
                    <div>
                      <span className="text-muted-foreground">Trains: </span>
                      <span className="text-foreground font-medium">{rec.affectedTrains.join(", ")}</span>
                    </div>
                  </div>

                  <div className="text-xs">
                    <span className="text-muted-foreground">Benefit: </span>
                    <span className="text-chart-2 font-medium">{rec.estimatedBenefit}</span>
                  </div>
                </div>

                {/* Expanded Details */}
                {selectedRec === rec.id && (
                  <div className="pt-3 border-t border-border space-y-3">
                    <div className="text-xs">
                      <span className="text-muted-foreground">AI Reasoning: </span>
                      <p className="text-foreground mt-1">{rec.reasoning}</p>
                    </div>

                    <div className="text-xs text-muted-foreground">
                      Generated {Math.floor((Date.now() - rec.timeGenerated.getTime()) / 60000)} minutes ago
                    </div>

                    {/* Action Buttons */}
                    {rec.status === "pending" && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="default"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleRecommendation(rec.id, "accept")
                          }}
                          className="flex-1"
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleRecommendation(rec.id, "reject")
                          }}
                          className="flex-1"
                        >
                          <XCircle className="h-3 w-3 mr-1" />
                          Override
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="pt-3 border-t border-border">
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="text-center">
            <div className="text-lg font-bold text-chart-2">
              {recommendations.filter((r) => r.status === "implemented").length}
            </div>
            <div className="text-muted-foreground">Implemented</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-primary">
              {Math.round(recommendations.reduce((acc, r) => acc + r.confidence, 0) / recommendations.length)}%
            </div>
            <div className="text-muted-foreground">Avg Confidence</div>
          </div>
        </div>
      </div>
    </div>
  )
}
