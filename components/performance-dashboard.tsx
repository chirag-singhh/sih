"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, TrendingDown, Clock, Zap, Target, AlertTriangle } from "lucide-react"

interface PerformanceMetrics {
  punctuality: number
  throughput: number
  avgDelay: number
  utilization: number
  incidents: number
  efficiency: number
}

export function PerformanceDashboard() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    punctuality: 87.3,
    throughput: 142,
    avgDelay: 4.2,
    utilization: 73.8,
    incidents: 3,
    efficiency: 91.5,
  })

  const [timeRange, setTimeRange] = useState<"1h" | "6h" | "24h">("6h")

  // Simulated real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        punctuality: Math.max(80, Math.min(95, prev.punctuality + (Math.random() - 0.5) * 2)),
        throughput: Math.max(120, Math.min(160, prev.throughput + Math.floor((Math.random() - 0.5) * 10))),
        avgDelay: Math.max(2, Math.min(8, prev.avgDelay + (Math.random() - 0.5) * 0.5)),
        utilization: Math.max(60, Math.min(85, prev.utilization + (Math.random() - 0.5) * 3)),
        incidents: Math.max(0, Math.min(10, prev.incidents + Math.floor((Math.random() - 0.7) * 2))),
        efficiency: Math.max(85, Math.min(95, prev.efficiency + (Math.random() - 0.5) * 1.5)),
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  // Sample data for charts
  const punctualityData = [
    { time: "00:00", value: 89.2 },
    { time: "01:00", value: 91.5 },
    { time: "02:00", value: 88.7 },
    { time: "03:00", value: 92.1 },
    { time: "04:00", value: 87.9 },
    { time: "05:00", value: 90.3 },
    { time: "06:00", value: metrics.punctuality },
  ]

  const throughputData = [
    { time: "00:00", trains: 125 },
    { time: "01:00", trains: 138 },
    { time: "02:00", trains: 142 },
    { time: "03:00", trains: 156 },
    { time: "04:00", trains: 134 },
    { time: "05:00", trains: 149 },
    { time: "06:00", trains: metrics.throughput },
  ]

  const delayDistribution = [
    { category: "On Time", value: 65, color: "var(--color-chart-2)" },
    { category: "1-5 min", value: 22, color: "var(--color-chart-3)" },
    { category: "5-15 min", value: 10, color: "var(--color-chart-4)" },
    { category: ">15 min", value: 3, color: "var(--color-destructive)" },
  ]

  const utilizationData = [
    { section: "Track 1", utilization: 78 },
    { section: "Track 2", utilization: 65 },
    { section: "Track 3", utilization: 82 },
    { section: "Junction A", utilization: 71 },
    { section: "Junction B", utilization: 89 },
    { section: "Platform 1-3", utilization: 76 },
  ]

  const getMetricTrend = (value: number, threshold: number, inverse = false) => {
    const isGood = inverse ? value < threshold : value > threshold
    return isGood ? "positive" : "negative"
  }

  const MetricCard = ({
    title,
    value,
    unit,
    icon: Icon,
    trend,
    target,
    description,
  }: {
    title: string
    value: number
    unit: string
    icon: any
    trend: "positive" | "negative" | "neutral"
    target?: number
    description: string
  }) => (
    <Card className="bg-card/80 backdrop-blur-sm">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${trend === "positive" ? "bg-chart-2/20" : "bg-chart-4/20"}`}>
              <Icon className={`h-4 w-4 ${trend === "positive" ? "text-chart-2" : "text-chart-4"}`} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{title}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-foreground">
                  {typeof value === "number" ? value.toFixed(1) : value}
                </span>
                <span className="text-sm text-muted-foreground">{unit}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            {trend === "positive" ? (
              <TrendingUp className="h-4 w-4 text-chart-2" />
            ) : (
              <TrendingDown className="h-4 w-4 text-chart-4" />
            )}
            {target && (
              <div className="text-xs text-muted-foreground mt-1">
                Target: {target}
                {unit}
              </div>
            )}
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-2">{description}</p>
        {target && (
          <div className="mt-3">
            <Progress value={(value / target) * 100} className="h-1" />
          </div>
        )}
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <MetricCard
          title="Punctuality"
          value={metrics.punctuality}
          unit="%"
          icon={Target}
          trend={getMetricTrend(metrics.punctuality, 85)}
          target={90}
          description="Trains arriving within 5 minutes of schedule"
        />

        <MetricCard
          title="Throughput"
          value={metrics.throughput}
          unit="trains/h"
          icon={Zap}
          trend={getMetricTrend(metrics.throughput, 140)}
          target={150}
          description="Trains processed per hour"
        />

        <MetricCard
          title="Avg Delay"
          value={metrics.avgDelay}
          unit="min"
          icon={Clock}
          trend={getMetricTrend(metrics.avgDelay, 5, true)}
          target={3}
          description="Average delay across all services"
        />

        <MetricCard
          title="Track Utilization"
          value={metrics.utilization}
          unit="%"
          icon={TrendingUp}
          trend={getMetricTrend(metrics.utilization, 70)}
          target={80}
          description="Network capacity utilization"
        />

        <MetricCard
          title="Active Incidents"
          value={metrics.incidents}
          unit=""
          icon={AlertTriangle}
          trend={getMetricTrend(metrics.incidents, 2, true)}
          description="Current operational incidents"
        />

        <MetricCard
          title="Efficiency"
          value={metrics.efficiency}
          unit="%"
          icon={Target}
          trend={getMetricTrend(metrics.efficiency, 90)}
          target={95}
          description="Overall system efficiency"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Punctuality Trend */}
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Punctuality Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={punctualityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="time" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} domain={[80, 95]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "6px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="var(--color-chart-2)"
                  strokeWidth={2}
                  dot={{ fill: "var(--color-chart-2)", strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Throughput */}
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Hourly Throughput</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={throughputData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="time" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "6px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="trains"
                  stroke="var(--color-primary)"
                  fill="var(--color-primary)"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Delay Distribution */}
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Delay Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={delayDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {delayDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "6px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {delayDistribution.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-muted-foreground">{item.category}</span>
                  <span className="text-foreground font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Track Utilization */}
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Section Utilization</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={utilizationData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis type="number" stroke="var(--color-muted-foreground)" fontSize={12} domain={[0, 100]} />
                <YAxis dataKey="section" type="category" stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "6px",
                  }}
                />
                <Bar dataKey="utilization" fill="var(--color-chart-1)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* System Health Summary */}
      <Card className="bg-card/80 backdrop-blur-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-base">System Health Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-foreground">Network Status</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Operational Tracks</span>
                  <Badge variant="outline" className="bg-chart-2/20 text-chart-2 border-chart-2/30">
                    12/12
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Signal Systems</span>
                  <Badge variant="outline" className="bg-chart-2/20 text-chart-2 border-chart-2/30">
                    Normal
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Communication</span>
                  <Badge variant="outline" className="bg-chart-2/20 text-chart-2 border-chart-2/30">
                    Online
                  </Badge>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-medium text-foreground">Performance Targets</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Punctuality Target</span>
                  <span className={`font-medium ${metrics.punctuality >= 90 ? "text-chart-2" : "text-chart-4"}`}>
                    {metrics.punctuality >= 90 ? "Met" : "Below"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Capacity Target</span>
                  <span className={`font-medium ${metrics.utilization >= 75 ? "text-chart-2" : "text-chart-4"}`}>
                    {metrics.utilization >= 75 ? "Met" : "Below"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Safety Target</span>
                  <span className={`font-medium ${metrics.incidents <= 2 ? "text-chart-2" : "text-chart-4"}`}>
                    {metrics.incidents <= 2 ? "Met" : "Alert"}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-medium text-foreground">Recent Improvements</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-3 w-3 text-chart-2" />
                  <span>Punctuality +2.3% this week</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-3 w-3 text-chart-2" />
                  <span>Throughput +8% vs last month</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-3 w-3 text-chart-2" />
                  <span>Incidents -40% this quarter</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
