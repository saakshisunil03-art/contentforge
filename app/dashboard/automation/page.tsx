"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { toast } from "sonner"
import {
  Bot,
  Plus,
  Zap,
  Calendar,
  Mail,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  ArrowRight,
  Clock,
  Sparkles,
  Play,
  Pause,
  Settings,
  Trash2,
  Copy,
  MoreHorizontal,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  X,
} from "lucide-react"

interface Workflow {
  id: number
  name: string
  description: string
  trigger: string
  actions: string[]
  status: "active" | "paused"
  lastRun: string
  runs: number
}

const initialWorkflows: Workflow[] = [
  {
    id: 1,
    name: "Weekly Blog to Social",
    description: "Automatically convert weekly blog posts into social media threads",
    trigger: "New content created",
    actions: ["Generate social posts", "Schedule post"],
    status: "active",
    lastRun: "2 hours ago",
    runs: 24,
  },
  {
    id: 2,
    name: "Content Repurposing",
    description: "Transform long-form content into multiple formats",
    trigger: "Manual trigger",
    actions: ["AI improve content", "Generate social posts", "Send email notification"],
    status: "active",
    lastRun: "1 day ago",
    runs: 12,
  },
  {
    id: 3,
    name: "Engagement Alerts",
    description: "Get notified when content performs above average",
    trigger: "Engagement threshold",
    actions: ["Send email notification"],
    status: "paused",
    lastRun: "3 days ago",
    runs: 156,
  },
  {
    id: 4,
    name: "Auto-Schedule Best Time",
    description: "AI determines optimal posting times based on audience activity",
    trigger: "New content created",
    actions: ["Schedule post"],
    status: "active",
    lastRun: "4 hours ago",
    runs: 89,
  },
]

const triggerOptions = [
  { value: "new-content", label: "New content created", icon: Sparkles },
  { value: "schedule", label: "On schedule", icon: Calendar },
  { value: "engagement", label: "Engagement threshold", icon: Zap },
  { value: "manual", label: "Manual trigger", icon: Play },
]

const actionOptions = [
  { value: "generate-social", label: "Generate social posts", icon: Twitter },
  { value: "schedule-post", label: "Schedule post", icon: Calendar },
  { value: "send-email", label: "Send email notification", icon: Mail },
  { value: "ai-improve", label: "AI improve content", icon: Sparkles },
  { value: "cross-post", label: "Cross-post to platforms", icon: RefreshCw },
]

export default function AutomationPage() {
  const [workflows, setWorkflows] = useState<Workflow[]>(initialWorkflows)
  const [showNewWorkflow, setShowNewWorkflow] = useState(false)
  
  // New Workflow State
  const [newName, setNewName] = useState("")
  const [newDescription, setNewDescription] = useState("")
  const [selectedTrigger, setSelectedTrigger] = useState("")
  const [selectedActions, setSelectedActions] = useState<string[]>([])
  const [currentAction, setCurrentAction] = useState("")

  const handleCreateWorkflow = () => {
    if (!newName || !selectedTrigger || selectedActions.length === 0) {
      toast.error("Please fill in all required fields")
      return
    }

    const triggerLabel = triggerOptions.find(t => t.value === selectedTrigger)?.label || selectedTrigger
    const actionLabels = selectedActions.map(val => actionOptions.find(a => a.value === val)?.label || val)

    const newWorkflow: Workflow = {
      id: Date.now(),
      name: newName,
      description: newDescription || `Automated workflow triggered by ${triggerLabel.toLowerCase()}`,
      trigger: triggerLabel,
      actions: actionLabels,
      status: "active",
      lastRun: "Never",
      runs: 0,
    }

    setWorkflows([newWorkflow, ...workflows])
    resetForm()
    setShowNewWorkflow(false)
    toast.success("Workflow created successfully!")
  }

  const resetForm = () => {
    setNewName("")
    setNewDescription("")
    setSelectedTrigger("")
    setSelectedActions([])
    setCurrentAction("")
  }

  const handleAddAction = () => {
    if (currentAction && !selectedActions.includes(currentAction)) {
      setSelectedActions([...selectedActions, currentAction])
      setCurrentAction("")
    }
  }

  const removeAction = (actionValue: string) => {
    setSelectedActions(selectedActions.filter(a => a !== actionValue))
  }

  const handleToggleStatus = (id: number) => {
    setWorkflows(workflows.map(w => {
      if (w.id === id) {
        const newStatus = w.status === "active" ? "paused" : "active"
        toast.info(`Workflow ${w.name} is now ${newStatus}`)
        return { ...w, status: newStatus }
      }
      return w
    }))
  }

  const handleDeleteWorkflow = (id: number) => {
    setWorkflows(workflows.filter(w => w.id !== id))
    toast.success("Workflow deleted")
  }

  const handleRunWorkflow = (workflow: Workflow) => {
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 2000)),
      {
        loading: `Running ${workflow.name}...`,
        success: `Successfully executed ${workflow.actions.length} actions for ${workflow.name}`,
        error: "Failed to execute workflow",
      }
    )
    
    // Update last run time and runs count
    setWorkflows(workflows.map(w => {
      if (w.id === workflow.id) {
        return { ...w, lastRun: "Just now", runs: w.runs + 1 }
      }
      return w
    }))
  }

  return (
    <div className="p-6 lg:p-8 min-h-screen bg-background/50">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Automation Studio
          </h1>
          <p className="text-muted-foreground mt-1 text-lg">
            Deploy AI agents to manage your content lifecycle
          </p>
        </div>
        <Dialog open={showNewWorkflow} onOpenChange={setShowNewWorkflow}>
          <DialogTrigger asChild>
            <Button className="gap-2 shadow-lg shadow-accent/20 h-11 px-6 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]">
              <Plus className="h-5 w-5" />
              New Workflow
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg bg-card border-border/50 shadow-2xl backdrop-blur-xl">
            <DialogHeader>
              <DialogTitle className="text-2xl flex items-center gap-2">
                <Bot className="h-6 w-6 text-accent" />
                Build Automation
              </DialogTitle>
              <DialogDescription className="text-base">
                Chain triggers and AI actions to create powerful content agents.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-6">
              <div className="space-y-3">
                <Label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Workflow Name</Label>
                <Input 
                  placeholder="e.g., Viral Thread Generator" 
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="h-11 bg-card/50 border-border/50 focus:ring-accent"
                />
              </div>

              <div className="space-y-3">
                <Label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Event Trigger</Label>
                <Select value={selectedTrigger} onValueChange={setSelectedTrigger}>
                  <SelectTrigger className="h-11 bg-card/50 border-border/50">
                    <SelectValue placeholder="Select what starts this workflow" />
                  </SelectTrigger>
                  <SelectContent>
                    {triggerOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        <div className="flex items-center gap-2">
                          <option.icon className="h-4 w-4 text-accent/70" />
                          {option.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="text-xs uppercase tracking-widest text-muted-foreground font-bold">Automation Steps</Label>
                <div className="flex gap-2">
                  <Select value={currentAction} onValueChange={setCurrentAction}>
                    <SelectTrigger className="h-11 flex-1 bg-card/50 border-border/50">
                      <SelectValue placeholder="Add an AI action" />
                    </SelectTrigger>
                    <SelectContent>
                      {actionOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          <div className="flex items-center gap-2">
                            <option.icon className="h-4 w-4 text-accent/70" />
                            {option.label}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button variant="secondary" onClick={handleAddAction} className="h-11 px-4 rounded-lg">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                {selectedActions.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {selectedActions.map((val, idx) => {
                      const opt = actionOptions.find(o => o.value === val)
                      return (
                        <div key={val} className="flex items-center justify-between p-3 rounded-xl bg-accent/5 border border-accent/10">
                          <div className="flex items-center gap-3">
                            <div className="h-6 w-6 rounded bg-accent/10 flex items-center justify-center text-accent">
                              {idx + 1}
                            </div>
                            <span className="text-sm font-medium">{opt?.label}</span>
                          </div>
                          <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive" onClick={() => removeAction(val)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            </div>
            <DialogFooter className="gap-3">
              <Button variant="ghost" onClick={() => { setShowNewWorkflow(false); resetForm(); }}>
                Cancel
              </Button>
              <Button onClick={handleCreateWorkflow} className="px-8 shadow-lg shadow-accent/20">
                Deploy Agent
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="mb-10 grid gap-6 sm:grid-cols-4">
        {[
          { label: "Active Agents", value: workflows.filter(w => w.status === "active").length, icon: Bot, color: "text-accent" },
          { label: "Total Runs", value: workflows.reduce((sum, w) => sum + w.runs, 0), icon: Zap, color: "text-amber-500" },
          { label: "Time Saved", value: `${Math.round(workflows.reduce((sum, w) => sum + w.runs, 0) * 0.2)}h`, icon: Clock, color: "text-blue-500" },
          { label: "Success Rate", value: "99.8%", icon: CheckCircle2, color: "text-emerald-500" },
        ].map((stat, i) => (
          <Card key={i} className="border-border/40 bg-card/30 backdrop-blur-md shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-card border border-border/50 shadow-inner`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold opacity-70">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Workflows List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            Operational Agents
            <Badge variant="outline" className="ml-2 font-mono">{workflows.length}</Badge>
          </h2>
          <div className="flex gap-2">
             <Button variant="ghost" size="sm" className="text-xs gap-2">
               <RefreshCw className="h-3 w-3" />
               Refresh Status
             </Button>
          </div>
        </div>
        
        <div className="grid gap-4">
          {workflows.map((workflow) => (
            <Card key={workflow.id} className={`group border-border/40 transition-all hover:shadow-xl hover:border-accent/30 overflow-hidden ${
              workflow.status === "paused" ? "opacity-75 grayscale-[0.5]" : ""
            }`}>
              <div className={`h-1 w-full bg-gradient-to-r ${
                workflow.status === "active" ? "from-accent via-accent/50 to-transparent" : "from-muted to-transparent"
              }`} />
              <CardContent className="p-0">
                <div className="flex flex-col lg:flex-row lg:items-center">
                  
                  {/* Info Section */}
                  <div className="flex-1 p-6 flex flex-col sm:flex-row items-start gap-6">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl border transition-colors ${
                      workflow.status === "active" 
                        ? "bg-accent/5 border-accent/20 text-accent" 
                        : "bg-muted border-border text-muted-foreground"
                    }`}>
                      <Bot className="h-7 w-7" />
                    </div>
                    
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-bold tracking-tight group-hover:text-accent transition-colors">
                          {workflow.name}
                        </h3>
                        <Badge 
                          variant={workflow.status === "active" ? "default" : "secondary"}
                          className="rounded-full px-3 py-0.5 text-[10px] uppercase font-black tracking-tighter"
                        >
                          {workflow.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
                        {workflow.description}
                      </p>
                      
                      <div className="pt-4 flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-[10px] font-bold uppercase text-accent tracking-widest">
                          <Zap className="h-3 w-3" />
                          {workflow.trigger}
                        </div>
                        <ArrowRight className="h-4 w-4 text-muted-foreground/30" />
                        <div className="flex gap-2">
                          {workflow.actions.map((action, i) => (
                            <div key={i} className="px-3 py-1 rounded-full bg-muted border border-border text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                              {action}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Stats & Actions */}
                  <div className="bg-muted/30 lg:h-full lg:min-w-[280px] border-t lg:border-t-0 lg:border-l border-border/40 p-6 flex items-center justify-between lg:flex-col lg:items-end lg:justify-center gap-4">
                    <div className="text-left lg:text-right">
                      <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Last Execution</p>
                      <p className="font-medium text-sm">{workflow.lastRun}</p>
                      <p className="text-[10px] text-muted-foreground mt-1 uppercase font-bold">{workflow.runs} Successfull cycles</p>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-2 mr-4 pr-4 border-r border-border/50">
                        <Label htmlFor={`toggle-${workflow.id}`} className="text-xs font-bold text-muted-foreground uppercase tracking-tighter cursor-pointer">
                          {workflow.status === "active" ? "Online" : "Offline"}
                        </Label>
                        <Switch 
                          id={`toggle-${workflow.id}`}
                          checked={workflow.status === "active"} 
                          onCheckedChange={() => handleToggleStatus(workflow.id)}
                        />
                      </div>
                      
                      <Button 
                        variant="outline" 
                        size="icon" 
                        className="rounded-full hover:bg-accent hover:text-white transition-all"
                        onClick={() => handleRunWorkflow(workflow)}
                        disabled={workflow.status === "paused"}
                      >
                        <Play className="h-4 w-4 fill-current" />
                      </Button>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="icon" className="rounded-full hover:bg-destructive/10 hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Delete Automation Agent?</DialogTitle>
                            <DialogDescription>
                              This will permanently remove the "{workflow.name}" agent and stop all automated tasks associated with it.
                            </DialogDescription>
                          </DialogHeader>
                          <DialogFooter>
                            <Button variant="ghost">Cancel</Button>
                            <Button variant="destructive" onClick={() => handleDeleteWorkflow(workflow.id)}>
                              Confirm Delete
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Templates Section */}
      <div className="mt-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Agent Blueprints</h2>
            <p className="text-muted-foreground">Pre-configured templates to get you started faster</p>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { 
              name: "Content Calendar automation", 
              description: "AI monitors your calendar and auto-generates drafts for upcoming events.",
              icon: Calendar,
              tag: "Organization"
            },
            { 
              name: "Social Media Amplifier", 
              description: "Instantly repurposes new blog posts into threads, LinkedIn posts, and carousel scripts.",
              icon: RefreshCw,
              tag: "Repurposing"
            },
            { 
              name: "Engagement Booster", 
              description: "Detects high-performing posts and suggests variations or email newsletter features.",
              icon: Sparkles,
              tag: "Growth"
            },
          ].map((template, i) => (
            <Card key={i} className="group border-border/40 transition-all hover:shadow-xl hover:border-accent/30 bg-card/40 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/5 border border-accent/10 group-hover:bg-accent group-hover:text-white transition-all">
                  <template.icon className="h-6 w-6 text-accent group-hover:text-white" />
                </div>
                <Badge variant="outline" className="mb-3 text-[10px] uppercase tracking-widest font-bold border-accent/20 text-accent/80">
                  {template.tag}
                </Badge>
                <h3 className="text-lg font-bold mb-2 group-hover:text-accent transition-colors">{template.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed opacity-80 mb-6">
                  {template.description}
                </p>
                <Button variant="outline" className="w-full rounded-xl gap-2 group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all">
                  Load Blueprint
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
