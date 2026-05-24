"use client"

import { useEffect, useState, useMemo } from "react"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"
import {
  Activity,
  AlertCircle,
  Crown,
  Loader2,
  Mail,
  UserPlus,
  Users,
  Search,
  MoreVertical,
  ShieldCheck,
  UserCheck,
  UserX,
  Plus,
  Filter,
  Check,
  RefreshCw,
} from "lucide-react"

interface Member {
  id: string
  name: string
  email: string
  role: "Owner" | "Admin" | "Editor" | "Viewer"
  status: "Active" | "Pending"
  avatar_url?: string
  user_id?: string
}

const rolePermissions = {
  Owner: "Full workspace control, billing, and team management.",
  Admin: "Manage team members, content, and integrations.",
  Editor: "Create, edit, and schedule content. No team management.",
  Viewer: "View content and analytics. Cannot make changes.",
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

export default function TeamPage() {
  const [members, setMembers] = useState<Member[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [loading, setLoading] = useState(true)
  const [isInviteOpen, setIsInviteOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState<any>(null)
  
  // New member form
  const [newEmail, setNewEmail] = useState("")
  const [newName, setNewName] = useState("")
  const [newRole, setNewRole] = useState<Member["role"]>("Editor")

  const fetchMembers = async () => {
    try {
      setLoading(true)
      const [membersRes, userRes] = await Promise.all([
        fetch("/api/team"),
        fetch("/api/auth/user")
      ])

      const membersData = await membersRes.json()
      const userData = await userRes.json()

      if (membersData.members) {
        setMembers(membersData.members)
      }
      if (userData.user) {
        setCurrentUser(userData.user)
      }
    } catch (error) {
      console.error("Failed to fetch team:", error)
      toast.error("Could not load team data from the backend")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMembers()
  }, [])

  const handleInvite = async () => {
    if (!newEmail || !newName) {
      toast.error("Please fill in all fields")
      return
    }

    try {
      const res = await fetch("/api/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newEmail, name: newName, role: newRole })
      })

      if (res.ok) {
        toast.success(`Invitation sent to ${newEmail}`)
        setIsInviteOpen(false)
        setNewEmail("")
        setNewName("")
        fetchMembers()
      } else {
        const err = await res.json()
        toast.error(err.error || "Failed to send invitation")
      }
    } catch (error) {
      toast.error("An error occurred while inviting the member")
    }
  }

  const handleRemoveMember = async (id: string) => {
    const member = members.find(m => m.id === id)
    if (member?.role === "Owner") {
      toast.error("The Workspace Owner cannot be removed.")
      return
    }

    try {
      const res = await fetch(`/api/team/${id}`, { method: "DELETE" })
      if (res.ok) {
        toast.info(`${member?.name} has been removed from the team.`)
        fetchMembers()
      } else {
        toast.error("Failed to remove member")
      }
    } catch (error) {
      toast.error("An error occurred while removing the member")
    }
  }

  const handleChangeRole = async (id: string, role: Member["role"]) => {
    try {
      const res = await fetch(`/api/team/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role })
      })

      if (res.ok) {
        toast.success(`Role updated successfully`)
        fetchMembers()
      } else {
        toast.error("Failed to update role")
      }
    } catch (error) {
      toast.error("An error occurred while updating the role")
    }
  }

  const filteredMembers = useMemo(() => {
    return members.filter(m => 
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      m.email.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [members, searchQuery])

  const stats = useMemo(() => [
    { label: "Total Members", value: members.length.toString(), icon: Users, color: "text-blue-500" },
    { label: "Admins", value: members.filter(m => m.role === "Admin" || m.role === "Owner").length.toString(), icon: ShieldCheck, color: "text-emerald-500" },
    { label: "Pending Invites", value: members.filter(m => m.status === "Pending").length.toString(), icon: Mail, color: "text-amber-500" },
    { label: "Recent Activity", value: "12", icon: Activity, color: "text-purple-500" },
  ], [members])

  if (loading && members.length === 0) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-accent" />
      </div>
    )
  }

  return (
    <div className="p-6 lg:p-8 min-h-screen bg-background/50 animate-in fade-in duration-500">
      {/* Header */}
      <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent text-shadow-sm">
            Workspace Team
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Manage your real collaborators and workspace access.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" size="icon" onClick={fetchMembers} className="rounded-xl h-11 w-11">
            <RefreshCw className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
          </Button>
          <Dialog open={isInviteOpen} onOpenChange={setIsInviteOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 shadow-lg shadow-accent/20 h-11 px-6 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]">
                <UserPlus className="h-5 w-5" />
                Invite Team Member
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] rounded-2xl border-border/40 backdrop-blur-xl">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold">Invite Collaborator</DialogTitle>
                <DialogDescription>
                  This will record a real invitation in the database for your team.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="font-bold">Full Name</Label>
                  <Input 
                    id="name" 
                    placeholder="e.g. John Doe" 
                    className="rounded-xl bg-muted/30"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-bold">Email Address</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="john@example.com" 
                    className="rounded-xl bg-muted/30"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role" className="font-bold">Workspace Role</Label>
                  <Select value={newRole} onValueChange={(v: any) => setNewRole(v)}>
                    <SelectTrigger className="rounded-xl bg-muted/30">
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="Admin">Admin</SelectItem>
                      <SelectItem value="Editor">Editor</SelectItem>
                      <SelectItem value="Viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground mt-2 bg-muted/50 p-2 rounded-lg">
                    {rolePermissions[newRole]}
                  </p>
                </div>
              </div>
              <DialogFooter>
                <Button variant="ghost" onClick={() => setIsInviteOpen(false)} className="rounded-xl">Cancel</Button>
                <Button onClick={handleInvite} className="rounded-xl px-8 shadow-lg shadow-accent/20">Send Invite</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-10 grid gap-6 sm:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="border-border/40 bg-card/30 backdrop-blur-md shadow-sm transition-all hover:shadow-md">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-card border border-border/50 shadow-inner">
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold opacity-70">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Members List */}
        <Card className="border-border/40 bg-card/20 backdrop-blur-sm lg:col-span-2 rounded-3xl overflow-hidden shadow-xl shadow-black/5">
          <CardHeader className="p-6 border-b border-border/40 bg-card/30">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-xl font-bold">Workspace Members</CardTitle>
                <CardDescription>Backend-verified members of this workspace.</CardDescription>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input 
                  placeholder="Search members..." 
                  className="pl-9 h-10 bg-background/50 border-border/50 rounded-xl"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border/40">
              {filteredMembers.map((member) => (
                <div key={member.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-6 transition-colors hover:bg-muted/30">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Avatar className="h-12 w-12 border-2 border-background shadow-md">
                        <AvatarImage src={member.avatar_url} />
                        <AvatarFallback className="bg-accent/10 text-accent font-bold">
                          {getInitials(member.name)}
                        </AvatarFallback>
                      </Avatar>
                      {member.status === "Pending" && (
                        <div className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-amber-500 border-2 border-background animate-pulse" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-base">
                          {member.name}
                          {member.user_id === currentUser?.id && (
                            <span className="ml-2 text-[10px] uppercase bg-accent/20 text-accent px-1.5 py-0.5 rounded-full font-black">You</span>
                          )}
                        </p>
                        {member.role === "Owner" && (
                          <Crown className="h-4 w-4 text-amber-500 fill-amber-500" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{member.email}</p>
                    </div>
                  </div>

                  <div className="mt-4 sm:mt-0 flex items-center gap-3">
                    <Select 
                      defaultValue={member.role} 
                      onValueChange={(v: any) => handleChangeRole(member.id, v)}
                      disabled={member.role === "Owner"}
                    >
                      <SelectTrigger className="w-32 h-9 rounded-lg bg-background/50 border-border/50">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        <SelectItem value="Admin">Admin</SelectItem>
                        <SelectItem value="Editor">Editor</SelectItem>
                        <SelectItem value="Viewer">Viewer</SelectItem>
                      </SelectContent>
                    </Select>
                    
                    {member.status === "Pending" ? (
                      <Badge variant="outline" className="bg-amber-500/5 text-amber-500 border-amber-500/20 py-1 px-3 rounded-full font-bold">
                        Invited
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="bg-emerald-500/5 text-emerald-500 border-emerald-500/20 py-1 px-3 rounded-full font-bold">
                        Active
                      </Badge>
                    )}

                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-9 w-9 rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      onClick={() => handleRemoveMember(member.id)}
                      disabled={member.role === "Owner" || member.user_id === currentUser?.id}
                    >
                      <UserX className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            {filteredMembers.length === 0 && !loading && (
              <div className="py-20 text-center">
                <Users className="h-16 w-16 text-muted-foreground/20 mx-auto mb-4" />
                <h3 className="text-xl font-bold">Workspace Empty</h3>
                <p className="text-muted-foreground max-w-xs mx-auto mt-2">
                  No members found matching your criteria. Start by inviting your first real team member!
                </p>
                <Button 
                  variant="outline" 
                  className="mt-8 rounded-xl"
                  onClick={() => setIsInviteOpen(true)}
                >
                  Invite Collaborator
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Sidebar Controls */}
        <div className="space-y-8">
          <Card className="border-border/40 bg-card/20 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg shadow-black/5">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Activity className="h-5 w-5 text-accent" />
                Live Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { user: "Sarah Chen", action: "published a new blog post", time: "2 mins ago" },
                { user: "Marcus Johnson", action: "updated the 'Product Hero' asset", time: "1 hour ago" },
                { user: "Alex Rivera", action: "invited Elena Rodriguez", time: "3 hours ago" },
                { user: "Elena Rodriguez", action: "joined the workspace", time: "Yesterday" },
              ].map((activity, i) => (
                <div key={i} className="flex gap-4 relative">
                  {i !== 3 && (
                    <div className="absolute left-[1.125rem] top-8 bottom-[-1.5rem] w-[2px] bg-border/40" />
                  )}
                  <div className="h-9 w-9 rounded-full bg-muted border border-border/40 flex items-center justify-center font-bold text-xs shadow-sm">
                    {getInitials(activity.user)}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium leading-tight">
                      <span className="font-bold">{activity.user}</span> {activity.action}
                    </p>
                    <p className="text-[10px] uppercase font-black text-muted-foreground tracking-widest mt-1 opacity-60">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-border/40 bg-gradient-to-br from-accent/5 to-transparent backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg shadow-black/5">
            <CardHeader>
              <CardTitle className="text-xl font-bold">Role Matrix</CardTitle>
              <CardDescription>Workspace-wide access control matrix.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(rolePermissions).map(([role, desc]) => (
                <div key={role} className="rounded-2xl border border-border/40 bg-background/40 p-4 transition-all hover:bg-background/60 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-accent/10 text-accent border-accent/20 font-bold px-3 py-0.5">
                      {role}
                    </Badge>
                    <Check className="h-4 w-4 text-accent/50" />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
