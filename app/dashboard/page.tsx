"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import type {
  BackendStatus,
  DashboardContentItem,
  DashboardMetric,
  DashboardSuggestion,
} from "@/lib/contentforge-data"
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  Calendar,
  Clock,
  Eye,
  FileText,
  Heart,
  Loader2,
  Plus,
  Sparkles,
  TrendingUp,
} from "lucide-react"

type SchedulePreview = {
  title: string
  platform: string
  time: string
}

const defaultBackendStatus: BackendStatus = { schemaReady: true }

function getIcon(iconName: DashboardMetric["icon"]) {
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

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<DashboardMetric[]>([])
  const [recentContent, setRecentContent] = useState<DashboardContentItem[]>([])
  const [aiSuggestions, setAiSuggestions] = useState<DashboardSuggestion[]>([])
  const [upcomingSchedule, setUpcomingSchedule] = useState<SchedulePreview[]>([])
  const [userName, setUserName] = useState("User")
  const [backendStatus, setBackendStatus] = useState<BackendStatus>(defaultBackendStatus)
  const [errorMessage, setErrorMessage] = useState("")

  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const [editingPost, setEditingPost] = useState<DashboardContentItem | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const handleSaveEdit = async () => {
    if (!editingPost || !editingPost.title.trim()) return
    setIsSaving(true)

    try {
      const response = await fetch(`/api/content/${editingPost.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editingPost.title,
          description: editingPost.description,
          content: editingPost.content,
          status: editingPost.status,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to update content")
      }

      toast.success("Content updated successfully")
      setIsEditDialogOpen(false)
      
      // Refresh dashboard data
      const dashboardResponse = await fetch("/api/dashboard/stats", { cache: "no-store" })
      if (dashboardResponse.ok) {
        const data = await dashboardResponse.json()
        setRecentContent(data.recentContent)
        setStats(data.stats)
      }
    } catch (error: any) {
      console.error("Update error:", error)
      toast.error(error.message || "Failed to update content")
    } finally {
      setIsSaving(false)
    }
  }

  useEffect(() => {
    let isMounted = true

    const loadDashboard = async () => {
      try {
        const [userResponse, dashboardResponse] = await Promise.all([
          fetch("/api/auth/user", { cache: "no-store" }),
          fetch("/api/dashboard/stats", { cache: "no-store" }),
        ])

        if (userResponse.ok) {
          const userData = await userResponse.json()
          if (isMounted) {
            setUserName(userData.user?.name || "User")
          }
        }

        if (!dashboardResponse.ok) {
          throw new Error("Unable to load dashboard data")
        }

        const dashboardData = await dashboardResponse.json()

        if (!isMounted) return

        setStats(dashboardData.stats || [])
        setRecentContent(dashboardData.recentContent || [])
        setAiSuggestions(dashboardData.aiSuggestions || [])
        setUpcomingSchedule(dashboardData.upcomingSchedule || [])
        setBackendStatus(dashboardData.backendStatus || defaultBackendStatus)
      } catch (error) {
        console.error("Failed to load dashboard:", error)
        if (isMounted) {
          setErrorMessage("The dashboard could not load your latest backend data.")
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadDashboard()

    return () => {
      isMounted = false
    }
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center p-6 lg:p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Welcome back, {userName}</h1>
          <p className="text-muted-foreground">Here is what is happening with your content today.</p>
        </div>
        <Button asChild className="gap-2">
          <Link href="/dashboard/content">
            <Plus className="h-4 w-4" />
            Create Content
          </Link>
        </Button>
      </div>

      {errorMessage && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Dashboard unavailable</AlertTitle>
          <AlertDescription>{errorMessage}</AlertDescription>
        </Alert>
      )}

      {!backendStatus.schemaReady && backendStatus.message && (
        <Alert className="mb-6 border-amber-500/40 bg-amber-500/5 text-amber-950 dark:text-amber-100">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Backend setup needed</AlertTitle>
          <AlertDescription>{backendStatus.message}</AlertDescription>
        </Alert>
      )}

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = getIcon(stat.icon)

          return (
            <Card key={`${stat.label}-${index}`} className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                    <Icon className="h-5 w-5 text-foreground" />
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

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border/50 lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Content</CardTitle>
              <CardDescription>Your latest saved drafts and published pieces</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm" className="gap-1">
              <Link href="/dashboard/content">
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentContent.length > 0 ? (
                recentContent.map((content) => (
                  <div
                    key={content.id}
                    onClick={() => {
                      setEditingPost(content)
                      setIsEditDialogOpen(true)
                    }}
                    className="flex cursor-pointer items-center justify-between rounded-lg border border-border/50 p-4 transition-colors hover:bg-muted/50"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted group-hover:bg-accent/10 transition-colors">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">{content.title}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{content.type}</span>
                          <span>-</span>
                          <Badge
                            variant="outline"
                            className={
                              content.status === "published"
                                ? "border-accent/40 text-accent"
                                : content.status === "scheduled"
                                  ? "border-chart-5/40 text-chart-5"
                                  : "border-muted-foreground/40"
                            }
                          >
                            {content.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="text-right text-sm text-muted-foreground">
                      {content.engagement}
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-8 text-center text-muted-foreground">
                  No content has been saved yet. Start in Content Studio to create your first draft.
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              <CardTitle>Backend Insights</CardTitle>
            </div>
            <CardDescription>Suggestions based on your actual stored content</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {aiSuggestions.length > 0 ? (
                aiSuggestions.map((suggestion) => (
                  <div
                    key={suggestion.title}
                    className="rounded-lg border border-border/50 p-4 transition-colors hover:border-accent/40"
                  >
                    <p className="font-medium">{suggestion.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{suggestion.description}</p>
                    <Button asChild variant="ghost" size="sm" className="mt-2 h-8 gap-1 px-0 text-accent hover:text-accent">
                      <Link href="/dashboard/content">
                        Take action <ArrowRight className="h-3 w-3" />
                      </Link>
                    </Button>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">
                  Save or publish a piece of content to unlock personalized suggestions.
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Today&apos;s Schedule
            </CardTitle>
            <CardDescription>Upcoming scheduled posts from your backend data</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingSchedule.length > 0 ? (
                upcomingSchedule.map((item) => (
                  <div key={`${item.title}-${item.time}`} className="flex items-center gap-4">
                    <div className="w-20 text-sm font-medium text-muted-foreground">{item.time}</div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.platform}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      Scheduled
                    </Badge>
                  </div>
                ))
              ) : (
                <p className="py-4 text-center text-muted-foreground">
                  No posts are scheduled for the current window.
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              <CardTitle>Content Performance</CardTitle>
            </div>
            <CardDescription>A quick view of how close you are to shipping content</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span>Saved Content</span>
                <span className="text-muted-foreground">
                  {recentContent.length > 0 ? `${recentContent.length} recent items` : "No saved content"}
                </span>
              </div>
              <Progress value={Math.min(stats[0] ? Number(stats[0].value) * 10 : 0, 100)} className="h-2" />
            </div>
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span>Scheduled Queue</span>
                <span className="text-muted-foreground">
                  {upcomingSchedule.length > 0 ? `${upcomingSchedule.length} upcoming` : "Nothing scheduled"}
                </span>
              </div>
              <Progress value={Math.min(upcomingSchedule.length * 20, 100)} className="h-2" />
            </div>
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span>Published Reach</span>
                <span className="text-muted-foreground">
                  {stats[1]?.value ? `${stats[1].value} total views` : "No reach yet"}
                </span>
              </div>
              <Progress value={stats[1]?.value && stats[1].value !== "0" ? 70 : 0} className="h-2" />
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-accent/10 p-3 text-sm">
              <TrendingUp className="h-4 w-4 text-accent" />
              <span>These widgets now reflect persisted backend data instead of placeholder defaults.</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Inline Editor Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl bg-card border-border/50 max-h-[90vh] overflow-y-auto scrollbar-thin">
          <DialogHeader>
            <DialogTitle>Edit Content</DialogTitle>
            <DialogDescription>
              Modify your content title, description, and full body text.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-title">Title</Label>
              <Input
                id="edit-title"
                value={editingPost?.title || ""}
                onChange={(e) => setEditingPost(prev => prev ? ({ ...prev, title: e.target.value }) : null)}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="edit-description">Description / Hook</Label>
              <Textarea
                id="edit-description"
                placeholder="Short hook or meta description..."
                value={editingPost?.description || ""}
                onChange={(e) => setEditingPost(prev => prev ? ({ ...prev, description: e.target.value }) : null)}
                className="min-h-[80px]"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="edit-content">Full Content</Label>
              <Textarea
                id="edit-content"
                placeholder="The main content body..."
                value={editingPost?.content || ""}
                onChange={(e) => setEditingPost(prev => prev ? ({ ...prev, content: e.target.value }) : null)}
                className="min-h-[250px] font-mono text-sm"
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="ghost" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleSaveEdit} 
              disabled={isSaving}
              className="gap-2"
            >
              {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
