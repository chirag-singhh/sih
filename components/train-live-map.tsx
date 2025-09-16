"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Train, MapPin, Zap, Clock } from "lucide-react"

interface TrainData {
  id: string
  name: string
  position: { x: number; y: number }
  speed: number
  status: "moving" | "stopped" | "delayed"
  destination: string
  eta: string
}

export function TrainLiveMap() {
  const [trains, setTrains] = useState<TrainData[]>([
    {
      id: "T001",
      name: "Express 123",
      position: { x: 15, y: 25 },
      speed: 85,
      status: "moving",
      destination: "Central Station",
      eta: "14:25",
    },
    {
      id: "T002",
      name: "Local 456",
      position: { x: 45, y: 60 },
      speed: 0,
      status: "stopped",
      destination: "North Junction",
      eta: "14:45",
    },
    {
      id: "T003",
      name: "Freight 789",
      position: { x: 75, y: 40 },
      speed: 45,
      status: "moving",
      destination: "Industrial Zone",
      eta: "15:10",
    },
    {
      id: "T004",
      name: "Express 321",
      position: { x: 30, y: 80 },
      speed: 65,
      status: "delayed",
      destination: "South Terminal",
      eta: "14:55",
    },
  ])

  const [selectedTrain, setSelectedTrain] = useState<string | null>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setTrains((prev) =>
        prev.map((train) => {
          if (train.status === "moving") {
            return {
              ...train,
              position: {
                x: (train.position.x + Math.random() * 2 - 1) % 100,
                y: (train.position.y + Math.random() * 2 - 1) % 100,
              },
            }
          }
          return train
        }),
      )
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "moving":
        return "bg-chart-2"
      case "stopped":
        return "bg-chart-3"
      case "delayed":
        return "bg-destructive"
      default:
        return "bg-muted"
    }
  }

  return (
    <div className="space-y-4">
      {/* Map Container */}
      <div className="relative h-96 bg-secondary/20 rounded-lg border border-border overflow-hidden">
        {/* Railway Lines */}
        <svg className="absolute inset-0 w-full h-full">
          <defs>
            <pattern id="railway" patternUnits="userSpaceOnUse" width="20" height="4">
              <rect width="20" height="2" fill="currentColor" className="text-muted-foreground/30" />
              <rect y="2" width="10" height="2" fill="currentColor" className="text-muted-foreground/30" />
            </pattern>
          </defs>

          {/* Main Lines */}
          <line x1="10%" y1="30%" x2="90%" y2="30%" stroke="url(#railway)" strokeWidth="4" />
          <line x1="10%" y1="50%" x2="90%" y2="50%" stroke="url(#railway)" strokeWidth="4" />
          <line x1="10%" y1="70%" x2="90%" y2="70%" stroke="url(#railway)" strokeWidth="4" />

          {/* Junction Lines */}
          <line x1="30%" y1="30%" x2="30%" y2="70%" stroke="url(#railway)" strokeWidth="4" />
          <line x1="70%" y1="30%" x2="70%" y2="70%" stroke="url(#railway)" strokeWidth="4" />
        </svg>

        {/* Stations */}
        <div className="absolute top-[25%] left-[10%] transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-3 h-3 bg-primary rounded-full"></div>
          <span className="text-xs text-foreground ml-2">West Station</span>
        </div>
        <div className="absolute top-[25%] left-[50%] transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-3 h-3 bg-primary rounded-full"></div>
          <span className="text-xs text-foreground ml-2">Central</span>
        </div>
        <div className="absolute top-[25%] left-[90%] transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-3 h-3 bg-primary rounded-full"></div>
          <span className="text-xs text-foreground ml-2">East Station</span>
        </div>

        {/* Trains */}
        {trains.map((train) => (
          <div
            key={train.id}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer train-marker ${
              selectedTrain === train.id ? "scale-125" : ""
            }`}
            style={{
              left: `${train.position.x}%`,
              top: `${train.position.y}%`,
            }}
            onClick={() => setSelectedTrain(selectedTrain === train.id ? null : train.id)}
          >
            <div className={`w-4 h-4 rounded-full ${getStatusColor(train.status)} border-2 border-background`}>
              <Train className="h-3 w-3 text-background absolute top-0.5 left-0.5" />
            </div>
            <div className="absolute top-5 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
              <span className="text-xs bg-background/80 px-1 rounded text-foreground">{train.name}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Train Details */}
      {selectedTrain && (
        <div className="bg-secondary/50 rounded-lg p-4 border border-border">
          {trains
            .filter((train) => train.id === selectedTrain)
            .map((train) => (
              <div key={train.id} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">{train.name}</h3>
                  <Badge variant={train.status === "moving" ? "default" : "destructive"}>
                    {train.status.toUpperCase()}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-chart-2" />
                    <span className="text-muted-foreground">Speed:</span>
                    <span className="text-foreground font-mono">{train.speed} km/h</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">Destination:</span>
                    <span className="text-foreground">{train.destination}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-chart-3" />
                    <span className="text-muted-foreground">ETA:</span>
                    <span className="text-foreground font-mono">{train.eta}</span>
                  </div>
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-chart-2 rounded-full"></div>
          <span className="text-muted-foreground">Moving</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-chart-3 rounded-full"></div>
          <span className="text-muted-foreground">Stopped</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-destructive rounded-full"></div>
          <span className="text-muted-foreground">Delayed</span>
        </div>
      </div>
    </div>
  )
}
