"use client"

import { type ElementType, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, parseISO } from "date-fns"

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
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
import type { PublisherPayload, ScheduleItem } from "@/lib/contentforge-data"
import {
  AlertCircle,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Edit,
  Eye,
  Globe,
  Instagram,
  Linkedin,
  Loader2,
  MoreHorizontal,
  Plus,
  Trash2,
  Twitter,
  Youtube,
  BookOpen,
  Link as LinkIcon,
  Bell,
} from "lucide-react"
import { cn } from "@/lib/utils"

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

const defaultPayload: PublisherPayload = {
  currentMonth: "",
  monthKey: "",
  scheduledPosts: [],
  queuedPosts: [],
  platforms: [],
  backendStatus: { schemaReady: true },
}

const platformIcons: Record<string, ElementType> = {
  Instagram,
  LinkedIn: Linkedin,
  Twitter,
  YouTube: Youtube,
  Website: Globe,
}

const platformColors: Record<string, string> = {
  Instagram: "bg-pink-500/10 text-pink-500 border-pink-500/20",
  LinkedIn: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  Twitter: "bg-sky-500/10 text-sky-500 border-sky-500/20",
  YouTube: "bg-red-500/10 text-red-500 border-red-500/20",
  Website: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
}

const learnAndPlayItems = [
  {
    title: "Add event to calendar",
    icon: Plus,
    color: "bg-blue-600",
    description: "",
  },
  {
    title: "Publish an Instagram Post",
    icon: Instagram,
    color: "bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600",
    description: "",
  },
  {
    title: "Connect social accounts",
    icon: LinkIcon,
    color: "bg-emerald-500",
    description: "",
  },
  {
    title: "Publish a social media post",
    icon: Globe,
    color: "bg-purple-500",
    description: "",
  },
  {
    title: "Take a social media lesson",
    icon: BookOpen,
    color: "bg-indigo-600",
    description: "Design School",
  },
]

export default function PublisherPage() {
  const router = useRouter()
  const searchParams = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null
  const editId = searchParams?.get("edit")

  const [currentDate, setCurrentDate] = useState(new Date())
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingPost, setEditingPost] = useState<Partial<ScheduleItem> | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [payload, setPayload] = useState<PublisherPayload>(defaultPayload)
  const [loading, setLoading] = useState(true)
  const [platformFilter, setPlatformFilter] = useState("all")
  const [errorMessage, setErrorMessage] = useState("")

  // Handle deep-linked edit from query param
  useEffect(() => {
    if (editId && payload.scheduledPosts.length > 0) {
      const post = payload.scheduledPosts.find(p => p.id === editId)
      if (post) {
        setEditingPost(post)
        setIsDialogOpen(true)
        // Clean up URL
        const newUrl = window.location.pathname
        window.history.replaceState({}, "", newUrl)
      }
    }
  }, [editId, payload.scheduledPosts])

  const monthKey = format(currentDate, "yyyy-MM")

  useEffect(() => {
    let isMounted = true

    const loadPublisher = async () => {
      setLoading(true)
      setErrorMessage("")

      try {
        const query = new URLSearchParams({ month: monthKey })
        if (platformFilter !== "all") {
          query.set("platform", platformFilter)
        }

        const response = await fetch(`/api/publisher?${query.toString()}`, {
          cache: "no-store",
        })

        if (!response.ok) {
          throw new Error("Unable to load publisher data")
        }

        const data = await response.json()
        if (!isMounted) return

        setPayload(data)
      } catch (error) {
        console.error("Failed to load publisher data:", error)
        if (isMounted) {
          setErrorMessage("The publisher calendar could not load backend data.")
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadPublisher()

    return () => {
      isMounted = false
    }
  }, [monthKey, platformFilter])

  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentDate)
    const monthEnd = endOfMonth(monthStart)
    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 })
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 })

    return eachDayOfInterval({ start: startDate, end: endDate })
  }, [currentDate])

  const getPostsForDay = (day: Date) => {
    return payload.scheduledPosts.filter((post) => {
      const postDate = parseISO(post.scheduledAt)
      return isSameDay(postDate, day)
    })
  }

  const handleDelete = async (id: string) => {
    setDeletingId(id)

    try {
      const response = await fetch(`/api/content/${id}`, { method: "DELETE" })

      if (!response.ok) {
        throw new Error("Failed to delete scheduled post")
      }

      toast.success("Post deleted successfully")
      setPayload((current) => ({
        ...current,
        scheduledPosts: current.scheduledPosts.filter((item) => item.id !== id),
        queuedPosts: current.queuedPosts.filter((item) => item.id !== id),
      }))
    } catch (error) {
      console.error("Failed to delete content:", error)
      toast.error("Failed to delete scheduled post")
    } finally {
      setDeletingId(null)
    }
  }

  const handleOpenAddDialog = (day: Date) => {
    const scheduledAt = new Date(day)
    scheduledAt.setHours(12, 0, 0, 0)
    
    setEditingPost({
      title: "",
      description: "",
      platform: "Website",
      scheduledAt: scheduledAt.toISOString(),
      reminderAt: null,
      status: "scheduled",
    })
    setIsDialogOpen(true)
  }

  const handleOpenEditDialog = (post: ScheduleItem) => {
    setEditingPost(post)
    setIsDialogOpen(true)
  }

  const handleSavePost = async () => {
    if (!editingPost?.title) {
      toast.error("Title is required")
      return
    }

    setIsSaving(true)
    try {
      const isEditing = !!editingPost.id
      const method = isEditing ? "PATCH" : "POST"
      const url = isEditing ? `/api/content/${editingPost.id}` : "/api/content"
      
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editingPost.title,
          description: editingPost.description,
          content: editingPost.content,
          platform: editingPost.platform,
          scheduled_for: editingPost.scheduledAt,
          reminder_at: editingPost.reminderAt,
          status: editingPost.status || "scheduled",
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error("API Error:", errorData)
        throw new Error(errorData.error || "Failed to save post")
      }

      toast.success(isEditing ? "Post updated" : "Post scheduled")
      setIsDialogOpen(false)
      
      // Reload payload
      router.refresh()
      const query = new URLSearchParams({ month: monthKey })
      if (platformFilter !== "all") query.set("platform", platformFilter)
      const reloadRes = await fetch(`/api/publisher?${query.toString()}`, { cache: "no-store" })
      if (reloadRes.ok) {
        const newData = await reloadRes.json()
        setPayload(newData)
      }
    } catch (error) {
      console.error("Save error:", error)
      toast.error("Failed to save post")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="flex flex-col h-full bg-[#111111] text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-6 bg-[#1a1a1a] border-b border-white/5">
        <div className="flex items-center gap-8">
          <h1 className="text-2xl font-bold">Content Planner</h1>
          
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              size="sm" 
              className="bg-white/5 border-white/10 hover:bg-white/10"
              onClick={() => setCurrentDate(new Date())}
            >
              Today
            </Button>
            <div className="flex items-center gap-1">
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 hover:bg-white/5"
                onClick={() => setCurrentDate(subMonths(currentDate, 1))}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 hover:bg-white/5"
                onClick={() => setCurrentDate(addMonths(currentDate, 1))}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
            <span className="text-xl font-medium min-w-[150px]">
              {format(currentDate, "MMMM yyyy")}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Select value={platformFilter} onValueChange={setPlatformFilter}>
            <SelectTrigger className="w-[180px] bg-white/5 border-white/10">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4" />
                <SelectValue placeholder="All events" />
              </div>
            </SelectTrigger>
            <SelectContent className="bg-[#1a1a1a] border-white/10">
              <SelectItem value="all">All events</SelectItem>
              {payload.platforms.map((platform) => (
                <SelectItem key={platform} value={platform}>
                  {platform}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10 gap-2">
            <CalendarIcon className="h-4 w-4" />
            All calendars
          </Button>

          <Button 
            className="bg-white text-black hover:bg-white/90 gap-2"
            onClick={() => handleOpenAddDialog(new Date())}
          >
            <Plus className="h-4 w-4" />
            Add new
          </Button>
        </div>
      </div>

      {/* Learn and play section */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-4 text-sm font-medium text-white/60">
          <ChevronRight className="h-4 w-4 rotate-90" />
          Learn and play
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {learnAndPlayItems.map((item, index) => (
            <button
              key={index}
              className="flex items-center gap-3 min-w-[280px] p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5 text-left group"
              onClick={() => item.title.includes("event") && handleOpenAddDialog(new Date())}
            >
              <div className={cn("flex h-12 w-12 items-center justify-center rounded-lg shadow-lg group-hover:scale-105 transition-transform", item.color)}>
                <item.icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-medium text-sm leading-snug">{item.title}</p>
                {item.description && <p className="text-xs text-white/40 mt-0.5">{item.description}</p>}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 overflow-auto p-6 pt-0">
        <div className="grid grid-cols-7 gap-px bg-white/5 rounded-xl border border-white/10 overflow-hidden shadow-2xl">
          {/* Weekday headers */}
          {weekDays.map((day) => (
            <div key={day} className="bg-[#1a1a1a] py-3 text-center text-xs font-semibold text-white/40 border-b border-white/5 uppercase tracking-wider">
              {day}
            </div>
          ))}

          {/* Day cells */}
          {calendarDays.map((day, index) => {
            const isCurrentMonth = isSameMonth(day, currentDate)
            const isToday = isSameDay(day, new Date())
            const posts = getPostsForDay(day)

            return (
              <div
                key={index}
                className={cn(
                  "min-h-[160px] bg-[#1a1a1a] p-2 flex flex-col gap-1 transition-colors hover:bg-white/[0.02] group relative",
                  !isCurrentMonth && "opacity-30"
                )}
                onDoubleClick={() => handleOpenAddDialog(day)}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full text-sm font-medium",
                    isToday ? "bg-white text-black" : "text-white/60"
                  )}>
                    {format(day, "d")}
                    {format(day, "d") === "1" && (
                      <span className="ml-1 text-[10px] uppercase font-bold text-white/40">
                        {format(day, "MMM")}
                      </span>
                    )}
                  </span>
                  
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleOpenAddDialog(day)}
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>

                <div className="flex flex-col gap-1 flex-1 overflow-hidden">
                  {posts.map((post) => {
                    const Icon = platformIcons[post.platform] || Globe
                    return (
                      <button
                        key={post.id}
                        className={cn(
                          "flex items-center gap-1.5 px-2 py-1 rounded text-[11px] font-medium border transition-all hover:brightness-110",
                          platformColors[post.platform] || "bg-white/10 text-white border-white/20"
                        )}
                        onClick={() => handleOpenEditDialog(post)}
                      >
                        <Icon className="h-3 w-3 shrink-0" />
                        <span className="truncate">{post.title}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Scheduling Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-[#1a1a1a] border-white/10 text-white sm:max-w-[600px] max-h-[90vh] overflow-y-auto scrollbar-thin">
          <DialogHeader>
            <DialogTitle>{editingPost?.id ? "Edit Scheduled Post" : "Schedule New Post"}</DialogTitle>
            <DialogDescription className="text-white/40">
              Set the title, description, and time for your content.
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title" className="text-white/60">Title</Label>
              <Input
                id="title"
                placeholder="Enter post title..."
                value={editingPost?.title || ""}
                onChange={(e) => setEditingPost(prev => ({ ...prev!, title: e.target.value }))}
                className="bg-white/5 border-white/10 text-white placeholder:text-white/20"
              />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="description" className="text-white/60">Short Description / Hook</Label>
              <Textarea
                id="description"
                placeholder="Write a short hook or description..."
                value={editingPost?.description || ""}
                onChange={(e) => setEditingPost(prev => ({ ...prev!, description: e.target.value }))}
                className="bg-white/5 border-white/10 text-white placeholder:text-white/20 min-h-[80px]"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="content" className="text-white/60">Full Content / Body</Label>
              <Textarea
                id="content"
                placeholder="The main body of your post..."
                value={editingPost?.content || ""}
                onChange={(e) => setEditingPost(prev => ({ ...prev!, content: e.target.value }))}
                className="bg-white/5 border-white/10 text-white placeholder:text-white/20 min-h-[150px] font-mono text-xs"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="platform" className="text-white/60">Platform</Label>
                <Select 
                  value={editingPost?.platform} 
                  onValueChange={(val) => setEditingPost(prev => ({ ...prev!, platform: val }))}
                >
                  <SelectTrigger id="platform" className="bg-white/5 border-white/10 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1a1a1a] border-white/10">
                    <SelectItem value="Instagram">Instagram</SelectItem>
                    <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                    <SelectItem value="Twitter">Twitter</SelectItem>
                    <SelectItem value="YouTube">YouTube</SelectItem>
                    <SelectItem value="Website">Website</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="time" className="text-white/60">Time</Label>
                <Input
                  id="time"
                  type="datetime-local"
                  value={editingPost?.scheduledAt ? format(parseISO(editingPost.scheduledAt), "yyyy-MM-dd'T'HH:mm") : ""}
                  onChange={(e) => setEditingPost(prev => ({ ...prev!, scheduledAt: new Date(e.target.value).toISOString() }))}
                  className="bg-white/5 border-white/10 text-white"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="reminder" className="text-white/60 flex items-center gap-2">
                <Bell className="h-4 w-4" />
                Set Reminder
              </Label>
              <Input
                id="reminder"
                type="datetime-local"
                value={editingPost?.reminderAt ? format(parseISO(editingPost.reminderAt), "yyyy-MM-dd'T'HH:mm") : ""}
                onChange={(e) => setEditingPost(prev => ({ ...prev!, reminderAt: new Date(e.target.value).toISOString() }))}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>
          </div>
          
          <DialogFooter className="gap-2 sm:gap-0">
            {editingPost?.id && (
              <Button 
                variant="ghost" 
                className="text-destructive hover:text-destructive hover:bg-destructive/10"
                onClick={() => {
                  handleDelete(editingPost.id!)
                  setIsDialogOpen(false)
                }}
                disabled={deletingId === editingPost.id}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </Button>
            )}
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={() => setIsDialogOpen(false)}
                className="bg-white/5 border-white/10 text-white hover:bg-white/10"
              >
                Cancel
              </Button>
              <Button 
                onClick={handleSavePost}
                disabled={isSaving}
                className="bg-white text-black hover:bg-white/90 min-w-[100px]"
              >
                {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : editingPost?.id ? "Update" : "Schedule"}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
