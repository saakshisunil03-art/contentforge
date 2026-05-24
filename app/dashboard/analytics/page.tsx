"use client"

import { useEffect, useState } from "react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type {
  AnalyticsMetric,
  AnalyticsPayload,
} from "@/lib/contentforge-data"
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import {
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Calendar,
  Download,
  Eye,
  FileText,
  Heart,
  Loader2,
  Sparkles,
} from "lucide-react"

const defaultPayload: AnalyticsPayload = {
  overviewStats: [],
  viewsData: [],
  platformData: [],
  contentPerformance: [],
  topContent: [],
  aiInsights: [],
  backendStatus: { schemaReady: true },
}

function getMetricIcon(iconName: AnalyticsMetric["icon"]) {
  switch (iconName) {
    case "Eye":
      return Eye
    case "Heart":
      return Heart
    case "Calendar":
      return Calendar
    default:
      return FileText
  }
}

export default function AnalyticsPage() {
  const [range, setRange] = useState("30")
  const [loading, setLoading] = useState(true)
  const [payload, setPayload] = useState<AnalyticsPayload>(defaultPayload)
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    let isMounted = true

    const loadAnalytics = async () => {
      setLoading(true)
      setErrorMessage("")

      try {
        const response = await fetch(`/api/analytics?range=${range}`, {
          cache: "no-store",
        })

        if (!response.ok) {
          throw new Error("Unable to load analytics")
        }

        const data = await response.json()

        if (isMounted) {
          setPayload(data)
        }
      } catch (error) {
        console.error("Failed to load analytics:", error)
        if (isMounted) {
          setErrorMessage("Analytics could not be loaded from the backend.")
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadAnalytics()

    return () => {
      isMounted = false
    }
  }, [range])

  const showChartData = payload.viewsData.length > 0 ? payload.viewsData : [{ name: "No data", views: 0, engagement: 0 }]
  const showPlatformData =
    payload.platformData.length > 0
      ? payload.platformData
      : [{ name: "No data", value: 1, color: "#0A66C2" }]

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-muted-foreground">Track real performance from content saved in your backend.</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={range} onValueChange={setRange}>
            <SelectTrigger className="w-36">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
              <SelectItem value="365">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2" disabled>
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {errorMessage && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Analytics unavailable</AlertTitle>
          <AlertDescription>{errorMessage}</AlertDescription>
        </Alert>
      )}

      {!payload.backendStatus.schemaReady && payload.backendStatus.message && (
        <Alert className="mb-6 border-amber-500/40 bg-amber-500/5 text-amber-950 dark:text-amber-100">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Backend setup needed</AlertTitle>
          <AlertDescription>{payload.backendStatus.message}</AlertDescription>
        </Alert>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : (
        <>
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {payload.overviewStats.map((stat) => {
              const Icon = getMetricIcon(stat.icon)

              return (
                <Card key={stat.label} className="border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                        <Icon className="h-5 w-5" />
                      </div>
                      <Badge
                        variant="secondary"
                        className={
                          stat.trend === "up"
                            ? "bg-accent/10 text-accent"
                            : stat.trend === "down"
                              ? "bg-destructive/10 text-destructive"
                              : "bg-muted text-muted-foreground"
                        }
                      >
                        {stat.trend === "down" ? (
                          <ArrowDownRight className="mr-1 h-3 w-3" />
                        ) : (
                          <ArrowUpRight className="mr-1 h-3 w-3" />
                        )}
                        {stat.change}
                      </Badge>
                    </div>
                    <div className="mt-4">
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="mb-8 grid gap-6 lg:grid-cols-3">
            <Card className="border-border/50 lg:col-span-2">
              <CardHeader>
                <CardTitle>Views and Engagement</CardTitle>
                <CardDescription>Trend lines based on your published content during the selected range</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={showChartData}>
                      <defs>
                        <linearGradient id="analyticsViews" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="analyticsEngagement" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Area type="monotone" dataKey="views" stroke="hsl(var(--accent))" fillOpacity={1} fill="url(#analyticsViews)" />
                      <Area
                        type="monotone"
                        dataKey="engagement"
                        stroke="hsl(var(--chart-2))"
                        fillOpacity={1}
                        fill="url(#analyticsEngagement)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Platform Distribution</CardTitle>
                <CardDescription>Views grouped by platform from stored content</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={showPlatformData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {showPlatformData.map((entry, index) => (
                          <Cell key={`platform-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 space-y-2">
                  {showPlatformData.map((platform) => (
                    <div key={platform.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full" style={{ backgroundColor: platform.color }} />
                        <span className="text-sm">{platform.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{platform.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mb-8 grid gap-6 lg:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Content Type Performance</CardTitle>
                <CardDescription>Engagement rate by saved content type</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {payload.contentPerformance.length > 0 ? (
                  payload.contentPerformance.map((contentType) => (
                    <div key={contentType.name}>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-sm font-medium">{contentType.name}</span>
                        <span className="text-sm text-muted-foreground">{contentType.engagement}%</span>
                      </div>
                      <Progress value={Math.min(contentType.engagement, 100)} className="h-2" />
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Publish content to compare performance by type.
                  </p>
                )}
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Top Performing Content</CardTitle>
                <CardDescription>Highest-performing content based on stored totals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {payload.topContent.length > 0 ? (
                    payload.topContent.map((content) => (
                      <div key={content.id} className="flex items-center justify-between rounded-lg border border-border/50 p-3">
                        <div className="flex-1">
                          <p className="text-sm font-medium">{content.title}</p>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Eye className="h-3 w-3" /> {content.views}
                            </span>
                            <span className="flex items-center gap-1">
                              <Heart className="h-3 w-3" /> {content.engagement}
                            </span>
                          </div>
                        </div>
                        <Badge variant="outline">{content.platform}</Badge>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      No published content has enough data to rank yet.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-border/50">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-accent" />
                <CardTitle>Backend Insights</CardTitle>
              </div>
              <CardDescription>Recommendations derived from your stored content mix and activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                {payload.aiInsights.length > 0 ? (
                  payload.aiInsights.map((insight) => (
                    <div
                      key={insight.message}
                      className={`rounded-lg border p-4 ${
                        insight.type === "opportunity"
                          ? "border-accent/40 bg-accent/5"
                          : insight.type === "warning"
                            ? "border-chart-5/40 bg-chart-5/5"
                            : "border-chart-1/40 bg-chart-1/5"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {insight.type === "warning" ? (
                          <AlertCircle className="h-5 w-5 text-chart-5" />
                        ) : (
                          <BarChart3 className="h-5 w-5 text-accent" />
                        )}
                        <p className="text-sm">{insight.message}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Add more content history to unlock stronger insights.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}
