"use client"

import { type ReactNode, useEffect, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { createClient as createSupabaseClient } from "@/lib/supabase/client"
import { cn } from "@/lib/utils"
import { Logo } from "@/components/ui/logo"
import {
  BarChart3,
  Bell,
  Bot,
  Calendar,
  ChevronRight,
  Command,
  FileText,
  Globe,
  Home,
  ImageIcon,
  Layers,
  LogOut,
  Menu,
  Plus,
  Search,
  Settings,
  Sparkles,
  Users,
  Zap,
} from "lucide-react"

type CurrentUser = {
  name: string
  email: string
  avatarUrl: string | null
}

const sidebarItems = [
  { icon: Home, label: "Overview", href: "/dashboard" },
  { icon: FileText, label: "Content Studio", href: "/dashboard/content", badge: "AI" },
  { icon: Calendar, label: "Publisher", href: "/dashboard/publisher" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
  { icon: Bot, label: "Automation", href: "/dashboard/automation" },
  { icon: ImageIcon, label: "Media Library", href: "/dashboard/media" },
  { icon: Users, label: "Team", href: "/dashboard/team" },
  { icon: Layers, label: "Templates", href: "/dashboard/templates" },
  { icon: Globe, label: "Integrations", href: "/dashboard/integrations" },
]

const defaultUser: CurrentUser = {
  name: "User",
  email: "",
  avatarUrl: null,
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

export default function DashboardLayout({
  children,
}: {
  children: ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [showCommandPalette, setShowCommandPalette] = useState(false)
  const [user, setUser] = useState<CurrentUser>(defaultUser)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault()
        setShowCommandPalette((previous) => !previous)
      }

      if (event.key === "Escape") {
        setShowCommandPalette(false)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  useEffect(() => {
    let isMounted = true

    const loadUser = async () => {
      try {
        const response = await fetch("/api/auth/user", { cache: "no-store" })
        if (!response.ok) return

        const data = await response.json()
        if (!isMounted || !data.user) return

        setUser({
          name: data.user.name || "User",
          email: data.user.email || "",
          avatarUrl: data.user.avatar_url || null,
        })
      } catch (error) {
        console.error("Failed to load user:", error)
      }
    }

    loadUser()

    return () => {
      isMounted = false
    }
  }, [])

  const handleLogout = async () => {
    setIsLoggingOut(true)

    try {
      const supabase = createSupabaseClient()
      await supabase.auth.signOut()
    } finally {
      router.push("/login")
      router.refresh()
      setIsLoggingOut(false)
    }
  }

  const SidebarContent = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div className={cn("flex h-full flex-col", isMobile && "pt-4")}>
      {!isMobile && (
        <div className="flex h-16 items-center border-b border-sidebar-border px-4">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
              <Logo className="h-5 w-5 text-accent-foreground" />
            </div>
            {!isCollapsed && <span className="text-lg font-semibold">ContentForge</span>}
          </Link>
        </div>
      )}

      <div className="p-4">
        <Button
          asChild
          className={cn("w-full gap-2", isCollapsed && !isMobile && "justify-center px-0")}
        >
          <Link href="/dashboard/content">
            <Plus className="h-4 w-4" />
            {(!isCollapsed || isMobile) && "Create Content"}
          </Link>
        </Button>
      </div>

      <ScrollArea className="flex-1 px-3">
        <nav className="space-y-1">
          {sidebarItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href))

            return (
              <TooltipProvider key={item.href} delayDuration={0}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                        isCollapsed && !isMobile && "justify-center px-2",
                      )}
                    >
                      <item.icon className="h-5 w-5 shrink-0" />
                      {(!isCollapsed || isMobile) && (
                        <>
                          <span className="flex-1">{item.label}</span>
                          {item.badge && (
                            <Badge variant="secondary" className="bg-accent/10 text-accent text-xs">
                              {item.badge}
                            </Badge>
                          )}
                        </>
                      )}
                    </Link>
                  </TooltipTrigger>
                  {isCollapsed && !isMobile && (
                    <TooltipContent side="right">{item.label}</TooltipContent>
                  )}
                </Tooltip>
              </TooltipProvider>
            )
          })}
        </nav>
      </ScrollArea>

      <div className="border-t border-sidebar-border p-4">
        <Link
          href="/dashboard/settings"
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
            isCollapsed && !isMobile && "justify-center px-2",
          )}
        >
          <Settings className="h-5 w-5" />
          {(!isCollapsed || isMobile) && <span>Settings</span>}
        </Link>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen bg-background">
      <aside
        className={cn(
          "hidden border-r border-sidebar-border bg-sidebar transition-all duration-300 lg:flex lg:flex-col",
          isCollapsed ? "w-[70px]" : "w-64",
        )}
      >
        <SidebarContent />

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute bottom-20 -right-3 z-50 hidden h-6 w-6 items-center justify-center rounded-full border border-border bg-background text-muted-foreground shadow-sm transition-colors hover:text-foreground lg:flex"
          style={{ left: isCollapsed ? "57px" : "249px" }}
        >
          <ChevronRight className={cn("h-4 w-4 transition-transform", isCollapsed && "rotate-180")} />
        </button>
      </aside>

      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 items-center justify-between border-b border-border bg-background px-4 lg:px-6">
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 bg-sidebar p-0">
                <div className="flex h-16 items-center border-b border-sidebar-border px-4">
                  <Link href="/dashboard" className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
                      <Logo className="h-5 w-5 text-accent-foreground" />
                    </div>
                    <span className="text-lg font-semibold">ContentForge</span>
                  </Link>
                </div>
                <SidebarContent isMobile />
              </SheetContent>
            </Sheet>

            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search or type command..."
                className="h-9 w-64 bg-muted/50 pl-9 pr-12 text-sm"
                onClick={() => setShowCommandPalette(true)}
                readOnly
              />
              <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded border border-border bg-background px-1.5 py-0.5 text-xs text-muted-foreground">
                <Command className="h-3 w-3" />K
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="hidden gap-2 sm:flex">
              <Sparkles className="h-4 w-4 text-accent" />
              AI Copilot
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-accent" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="p-4 text-center text-sm text-muted-foreground">
                  Notifications will appear here as content gets published and scheduled.
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2 px-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatarUrl || undefined} />
                    <AvatarFallback className="bg-accent text-accent-foreground">
                      {getInitials(user.name)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden text-sm font-medium sm:inline">{user.name}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span>{user.name}</span>
                    <span className="text-xs font-normal text-muted-foreground">
                      {user.email || "Signed in"}
                    </span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => router.push("/dashboard/settings")}>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="text-destructive"
                  disabled={isLoggingOut}
                  onSelect={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  {isLoggingOut ? "Logging out..." : "Log out"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 overflow-auto">{children}</main>
      </div>

      {showCommandPalette && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-background/80 pt-[20vh] backdrop-blur-sm"
          onClick={() => setShowCommandPalette(false)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-border bg-card p-0 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center border-b border-border px-4">
              <Search className="h-5 w-5 text-muted-foreground" />
              <input
                autoFocus
                placeholder="Search commands, content, or ask AI..."
                className="flex-1 bg-transparent px-4 py-4 text-sm outline-none placeholder:text-muted-foreground"
              />
              <kbd className="rounded border border-border bg-muted px-2 py-1 text-xs text-muted-foreground">
                ESC
              </kbd>
            </div>
            <div className="p-2">
              <div className="px-2 py-1.5 text-xs font-medium text-muted-foreground">Quick Actions</div>
              {[
                { icon: Plus, label: "Create new content", href: "/dashboard/content", shortcut: "C" },
                { icon: FileText, label: "Open Content Studio", href: "/dashboard/content", shortcut: "S" },
                { icon: Calendar, label: "Schedule content", href: "/dashboard/publisher", shortcut: "P" },
                { icon: Sparkles, label: "Review analytics", href: "/dashboard/analytics", shortcut: "A" },
              ].map((action) => (
                <button
                  key={action.label}
                  className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-muted"
                  onClick={() => {
                    setShowCommandPalette(false)
                    router.push(action.href)
                  }}
                >
                  <action.icon className="h-4 w-4 text-muted-foreground" />
                  <span className="flex-1 text-left">{action.label}</span>
                  <kbd className="rounded border border-border bg-background px-1.5 py-0.5 text-xs text-muted-foreground">
                    {action.shortcut}
                  </kbd>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
