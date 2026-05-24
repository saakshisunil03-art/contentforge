"use client"

import { useEffect, useMemo, useState } from "react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import type { BackendStatus, ContentRecord } from "@/lib/contentforge-data"
import {
  AlertCircle,
  Bell,
  Building2,
  Globe,
  Loader2,
  Mail,
  Sparkles,
  User,
} from "lucide-react"

type CurrentUser = {
  id: string
  name: string
  email: string
  avatar_url: string | null
}

const defaultUser: CurrentUser = {
  id: "",
  name: "User",
  email: "",
  avatar_url: null,
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part.trim()[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase() || "U"
}

export default function SettingsPage() {
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<CurrentUser>(defaultUser)
  const [content, setContent] = useState<ContentRecord[]>([])
  const [backendStatus, setBackendStatus] = useState<BackendStatus>({ schemaReady: true })
  const [errorMessage, setErrorMessage] = useState("")
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    weekly: true,
    marketing: false,
  })

  useEffect(() => {
    let isMounted = true

    const loadSettings = async () => {
      try {
        const [userResponse, contentResponse] = await Promise.all([
          fetch("/api/auth/user", { cache: "no-store" }),
          fetch("/api/content", { cache: "no-store" }),
        ])

        if (!userResponse.ok || !contentResponse.ok) {
          throw new Error("Unable to load settings data")
        }

        const userData = await userResponse.json()
        const contentData = await contentResponse.json()

        if (!isMounted) return

        setUser(userData.user || defaultUser)
        setContent(contentData.content || [])
        setBackendStatus(contentData.backendStatus || { schemaReady: true })
      } catch (error) {
        console.error("Failed to load settings:", error)
        if (isMounted) {
          setErrorMessage("Settings could not be loaded from the backend.")
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadSettings()

    return () => {
      isMounted = false
    }
  }, [])

  const uniquePlatforms = useMemo(
    () => [...new Set(content.map((item) => item.platform).filter(Boolean))].sort(),
    [content],
  )
  const drafts = content.filter((item) => item.status === "draft").length
  const scheduled = content.filter((item) => item.status === "scheduled").length
  const published = content.filter((item) => item.status === "published").length

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Review account and workspace details pulled from the backend.</p>
      </div>

      {errorMessage && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Settings unavailable</AlertTitle>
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

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : (
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="profile" className="gap-2">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Profile</span>
            </TabsTrigger>
            <TabsTrigger value="workspace" className="gap-2">
              <Building2 className="h-4 w-4" />
              <span className="hidden sm:inline">Workspace</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">Notifications</span>
            </TabsTrigger>
            <TabsTrigger value="integrations" className="gap-2">
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">Integrations</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>This is the account identity currently returned by the backend.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={user.avatar_url || undefined} />
                    <AvatarFallback className="bg-accent text-accent-foreground text-2xl">
                      {getInitials(user.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-lg font-medium">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email || "No email available"}</p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Profile editing can be added on top of the `profiles` table when you want write support here.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Brand Voice</CardTitle>
                <CardDescription>Use your saved content to shape future AI output.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border border-accent/40 bg-accent/5 p-4">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5 text-accent" />
                    <div>
                      <p className="font-medium">AI Voice Training</p>
                      <p className="text-sm text-muted-foreground">
                        {content.length > 0
                          ? `Your workspace already has ${content.length} saved piece(s) that can inform future voice training.`
                          : "Save a few drafts first so voice training has real content to learn from."}
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline">{content.length} saved</Badge>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="workspace" className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Workspace Summary</CardTitle>
                <CardDescription>Live counts based on the content currently stored for your account.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-border/50 p-4">
                  <p className="text-sm text-muted-foreground">Drafts</p>
                  <p className="mt-2 text-2xl font-bold">{drafts}</p>
                </div>
                <div className="rounded-lg border border-border/50 p-4">
                  <p className="text-sm text-muted-foreground">Scheduled</p>
                  <p className="mt-2 text-2xl font-bold">{scheduled}</p>
                </div>
                <div className="rounded-lg border border-border/50 p-4">
                  <p className="text-sm text-muted-foreground">Published</p>
                  <p className="mt-2 text-2xl font-bold">{published}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Team Access</CardTitle>
                <CardDescription>Team collaboration has not been connected to a backend table yet.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border border-dashed border-border p-4">
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-muted-foreground">{user.email || "Signed-in owner"}</p>
                  <Badge className="mt-3">Owner</Badge>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>These toggles are still local UI settings for now.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { id: "email", label: "Email Notifications", description: "Receive updates via email", icon: Mail },
                  { id: "push", label: "Push Notifications", description: "Browser push notifications", icon: Bell },
                  { id: "weekly", label: "Weekly Digest", description: "Weekly summary of your content performance", icon: Sparkles },
                  { id: "marketing", label: "Marketing Emails", description: "Product updates and tips", icon: Globe },
                ].map((item) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                    <Switch
                      checked={notifications[item.id as keyof typeof notifications]}
                      onCheckedChange={(checked) =>
                        setNotifications((current) => ({
                          ...current,
                          [item.id]: checked,
                        }))
                      }
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="integrations" className="space-y-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Connected Platforms</CardTitle>
                <CardDescription>Platforms are inferred from content already stored in the backend.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {uniquePlatforms.length > 0 ? (
                  uniquePlatforms.map((platform) => (
                    <div key={platform} className="flex items-center justify-between rounded-lg border border-border p-4">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                          <Globe className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium">{platform}</p>
                          <p className="text-sm text-muted-foreground">Detected from saved content</p>
                        </div>
                      </div>
                      <Badge variant="outline">Connected by usage</Badge>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No platform usage has been detected yet. Publish or schedule content to populate this section.
                  </p>
                )}
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>API Access</CardTitle>
                <CardDescription>No application-managed API keys are being exposed from the backend yet.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
                  Generate and store API credentials only after you add a secure backend flow for them.
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
