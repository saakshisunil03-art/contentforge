"use client"

import { useState, useMemo, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { toast } from "sonner"
import {
  Search,
  Check,
  ExternalLink,
  Globe,
  Zap,
  Database,
  MessageSquare,
  FileText,
  BarChart3,
  Mail,
  Calendar,
  Loader2,
  AlertCircle,
  Settings,
  X,
  RefreshCw,
  Plus,
  ArrowRight,
} from "lucide-react"

interface Integration {
  id: string
  name: string
  description: string
  icon: string
  category: string
  connected: boolean
  status?: string
}

const initialIntegrations: Integration[] = [
  {
    id: "insta",
    name: "Instagram",
    description: "Share content and stories to Instagram",
    icon: "📸",
    category: "Social",
    connected: true,
    status: "Active",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    description: "Publish articles and posts to LinkedIn",
    icon: "💼",
    category: "Social",
    connected: true,
    status: "Active",
  },
  {
    id: "youtube",
    name: "YouTube",
    description: "Upload videos and manage your channel",
    icon: "🎬",
    category: "Social",
    connected: true,
    status: "Active",
  },
  {
    id: "gdrive",
    name: "Google Drive",
    description: "Sync files and collaborate on documents",
    icon: "📁",
    category: "Storage",
    connected: true,
    status: "Active",
  },
  {
    id: "twitter",
    name: "Twitter / X",
    description: "Post tweets and threads automatically",
    icon: "🐦",
    category: "Social",
    connected: false,
  },
  {
    id: "tiktok",
    name: "TikTok",
    description: "Share videos to TikTok",
    icon: "🎵",
    category: "Social",
    connected: false,
  },
  {
    id: "notion",
    name: "Notion",
    description: "Sync content with Notion databases",
    icon: "📝",
    category: "Productivity",
    connected: false,
  },
  {
    id: "slack",
    name: "Slack",
    description: "Get notifications in Slack channels",
    icon: "💬",
    category: "Communication",
    connected: false,
  },
  {
    id: "zapier",
    name: "Zapier",
    description: "Connect with 5000+ apps via Zapier",
    icon: "⚡",
    category: "Automation",
    connected: false,
  },
  {
    id: "ga4",
    name: "Google Analytics",
    description: "Track content performance in GA4",
    icon: "📊",
    category: "Analytics",
    connected: false,
  },
  {
    id: "mailchimp",
    name: "Mailchimp",
    description: "Sync with email marketing campaigns",
    icon: "📧",
    category: "Email",
    connected: false,
  },
  {
    id: "hubspot",
    name: "HubSpot",
    description: "Integrate with HubSpot CRM",
    icon: "🔶",
    category: "CRM",
    connected: false,
  },
  {
    id: "shopify",
    name: "Shopify",
    description: "Create product content for your store",
    icon: "🛒",
    category: "E-commerce",
    connected: false,
  },
  {
    id: "wordpress",
    name: "WordPress",
    description: "Publish directly to WordPress sites",
    icon: "📰",
    category: "CMS",
    connected: false,
  },
  {
    id: "webflow",
    name: "Webflow",
    description: "Sync content with Webflow CMS",
    icon: "🌐",
    category: "CMS",
    connected: false,
  },
  {
    id: "airtable",
    name: "Airtable",
    description: "Manage content in Airtable bases",
    icon: "📋",
    category: "Productivity",
    connected: false,
  },
]

export default function IntegrationsPage() {
  const [apps, setApps] = useState<Integration[]>(initialIntegrations)
  const [searchQuery, setSearchQuery] = useState("")
  const [connecting, setConnecting] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("all")

  const handleConnect = async (id: string) => {
    setConnecting(id)
    const app = apps.find(a => a.id === id)
    
    // Simulate connection delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setApps(prev => prev.map(a => 
      a.id === id ? { ...a, connected: true, status: "Active" } : a
    ))
    setConnecting(null)
    toast.success(`Successfully connected to ${app?.name}!`, {
      description: `Your ${app?.category} workflow is now integrated.`,
      icon: <span>{app?.icon}</span>
    })
  }

  const handleDisconnect = (id: string) => {
    const app = apps.find(a => a.id === id)
    setApps(prev => prev.map(a => 
      a.id === id ? { ...a, connected: false, status: undefined } : a
    ))
    toast.error(`Disconnected ${app?.name}`, {
      description: "You can reconnect at any time."
    })
  }

  const filteredApps = useMemo(() => {
    return apps.filter(app => {
      const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           app.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesTab = activeTab === "all" || app.category.toLowerCase() === activeTab.toLowerCase()
      return matchesSearch && matchesTab
    })
  }, [apps, searchQuery, activeTab])

  const connectedApps = useMemo(() => apps.filter(a => a.connected), [apps])
  const availableApps = useMemo(() => filteredApps.filter(a => !a.connected), [filteredApps])

  return (
    <div className="p-6 lg:p-8 min-h-screen bg-background/50 animate-in fade-in duration-500">
      {/* Header */}
      <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
            Integrations & Apps
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Connect your content engine to the tools you use every day.
          </p>
        </div>
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Search 50+ integrations..." 
            className="pl-10 h-12 bg-card/50 border-border/50 rounded-xl shadow-sm focus:ring-accent" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Connected Section */}
      {connectedApps.length > 0 && searchQuery === "" && (
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Check className="h-5 w-5 text-emerald-500" />
              Connected Tools ({connectedApps.length})
            </h2>
            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              Manage All
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {connectedApps.map((app) => (
              <Card key={app.id} className="relative group border-accent/30 bg-accent/5 backdrop-blur-sm shadow-xl shadow-accent/5 transition-all hover:scale-[1.02]">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-background shadow-inner text-3xl border border-white/5">
                      {app.icon}
                    </div>
                    <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 gap-1 animate-pulse px-2 py-0.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Active
                    </Badge>
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{app.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{app.description}</p>
                  
                  <div className="mt-6 flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 rounded-xl bg-background/50 border-border/50 group-hover:border-accent/40 transition-colors">
                      <Settings className="mr-2 h-4 w-4 opacity-70" />
                      Settings
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-destructive hover:bg-destructive/10 rounded-xl"
                      onClick={() => handleDisconnect(app.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Explore Section */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <h2 className="text-2xl font-bold tracking-tight">Explore Integrations</h2>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-auto">
            <TabsList className="bg-card/30 backdrop-blur-md border border-border/40 p-1 rounded-xl h-11">
              <TabsTrigger value="all" className="rounded-lg px-4 font-bold data-[state=active]:bg-background data-[state=active]:shadow-sm">All</TabsTrigger>
              <TabsTrigger value="social" className="rounded-lg px-4 font-bold data-[state=active]:bg-background">Social</TabsTrigger>
              <TabsTrigger value="productivity" className="rounded-lg px-4 font-bold data-[state=active]:bg-background">Productivity</TabsTrigger>
              <TabsTrigger value="automation" className="rounded-lg px-4 font-bold data-[state=active]:bg-background">Automation</TabsTrigger>
              <TabsTrigger value="cms" className="rounded-lg px-4 font-bold data-[state=active]:bg-background">CMS</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {availableApps.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {availableApps.map((app) => (
              <Card key={app.id} className="group relative border-border/40 bg-card/20 backdrop-blur-sm transition-all hover:border-accent/40 hover:shadow-2xl hover:shadow-accent/5 rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardContent className="p-6 relative">
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted/50 text-3xl transition-all group-hover:scale-110 group-hover:bg-accent/10 border border-white/5">
                      {app.icon}
                    </div>
                    <Badge variant="outline" className="bg-background/40 backdrop-blur-md border-border/40 text-[10px] font-black tracking-widest uppercase py-0.5 px-2">
                      {app.category}
                    </Badge>
                  </div>
                  <h3 className="mt-4 text-lg font-bold group-hover:text-accent transition-colors">{app.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground min-h-[40px]">{app.description}</p>
                  
                  <Button 
                    className="mt-6 w-full h-10 rounded-xl font-bold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-black/5"
                    variant={connecting === app.id ? "outline" : "default"}
                    disabled={connecting === app.id}
                    onClick={() => handleConnect(app.id)}
                  >
                    {connecting === app.id ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Authorizing...
                      </>
                    ) : (
                      <>
                        Connect Platform
                        <ArrowRight className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="h-20 w-20 rounded-3xl bg-muted/40 flex items-center justify-center mb-6">
              <AlertCircle className="h-10 w-10 text-muted-foreground/40" />
            </div>
            <h3 className="text-xl font-bold mb-2">No integrations found</h3>
            <p className="text-muted-foreground max-w-xs mx-auto">
              We couldn't find any integrations matching "{searchQuery}" in this category.
            </p>
            <Button 
              variant="outline" 
              className="mt-8 rounded-xl"
              onClick={() => { setSearchQuery(""); setActiveTab("all"); }}
            >
              Show all integrations
            </Button>
          </div>
        )}
      </div>

      {/* Developer API Section */}
      <Card className="mt-16 border-border/40 bg-gradient-to-r from-accent/10 via-background to-background backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl shadow-accent/5">
        <div className="absolute right-0 top-0 h-full w-1/3 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none" />
        <CardHeader className="p-8 pb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/20 mb-4">
            <Zap className="h-6 w-6 text-accent" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">Developer API & Webhooks</CardTitle>
          <CardDescription className="text-lg">
            Build custom workflows or integrate ContentForge directly into your own app.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8 pt-0 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-4 max-w-2xl text-muted-foreground">
            <p className="text-base leading-relaxed">
              Our REST API allows you to programmatically trigger AI agents, retrieve generated content, and sync your media library with external storage providers.
            </p>
            <div className="flex flex-wrap gap-4">
              <Badge variant="outline" className="bg-emerald-500/5 text-emerald-500 border-emerald-500/20">REST API v2.0</Badge>
              <Badge variant="outline" className="bg-blue-500/5 text-blue-500 border-blue-500/20">Webhook Events</Badge>
              <Badge variant="outline" className="bg-purple-500/5 text-purple-500 border-purple-500/20">OAuth 2.0</Badge>
            </div>
          </div>
          <div className="flex flex-col gap-3 w-full sm:w-auto">
            <Button className="gap-2 h-11 px-8 rounded-xl shadow-lg shadow-accent/20">
              <RefreshCw className="h-4 w-4" />
              Generate API Key
            </Button>
            <Button variant="outline" className="gap-2 h-11 px-8 rounded-xl bg-background/50">
              <ExternalLink className="h-4 w-4" />
              View Documentation
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
