"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter 
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sparkles, Wand2, Loader2, Copy, RefreshCw, Rocket, Search, Share2, Briefcase, Plus, Mail, Zap, User, Video, Save, FileText, Send, ShoppingBag, Mic, Users, GraduationCap, PartyPopper, Heart } from "lucide-react"

/* CONFIG */
const contentTypes = [
  { id: "blog", label: "Blog Post" },
  { id: "social", label: "Social Post" },
  { id: "ad", label: "Ad Copy" },
]

const toneOptions = ["professional", "casual", "friendly"]

const templates = [
  { 
    name: "Visionary Launch", 
    category: "Growth",
    description: "High-impact product announcements.",
    prompt: "Act as a world-class marketing strategist. Create a comprehensive product launch announcement for [Product Name]. Focus on solving [Specific Pain Point] and highlight three core benefits. The tone should be visionary, high-energy, and emphasize the transformation for the user." 
  },
  { 
    name: "SEO Pillar Guide", 
    category: "SEO",
    description: "Deep-dive educational content.",
    prompt: "Write an authoritative 'Ultimate Guide' to [Topic]. The guide must include: A compelling hook, 5 detailed sub-sections with actionable advice, a FAQ section, and a strong CTA. Optimize for the primary keyword [Target Keyword] and maintain a helpful, expert tone." 
  },
  { 
    name: "Viral Social Story", 
    category: "Social",
    description: "Hook-driven narrative for growth.",
    prompt: "Transform the following insight into a viral-style story for LinkedIn or X: [Core Insight]. Use the 'Hook-Value-CTA' framework. Break the text into short, punchy paragraphs and use a relatable, authentic voice. End with a question to drive engagement." 
  },
  { 
    name: "Authority Case Study", 
    category: "B2B",
    description: "Proof-based conversion content.",
    prompt: "Draft a compelling case study for [Client/Project Name]. Structure it as: 1. The Challenge (the struggle before), 2. The Solution (our strategic implementation), and 3. The Result (quantifiable ROI or transformation). Focus on data and emotional relief." 
  },
  { 
    name: "Perfect Newsletter", 
    category: "Email",
    description: "Value-packed industry updates.",
    prompt: "Create a value-packed newsletter for [Niche/Industry]. Use the '3-2-1' format: 3 industry insights, 2 helpful resources, and 1 actionable tip. The voice should be friendly, curated, and respectful of the reader's time." 
  },
  { 
    name: "High-Converting Ad", 
    category: "Sales",
    description: "Direct response copy that sells.",
    prompt: "Write a high-converting Facebook/Instagram ad for [Product/Service]. Use the PAS (Problem-Agitation-Solution) framework. Include a scroll-stopping headline, social proof placeholders, and a crystal-clear CTA. Tone: Persuasive and urgent." 
  },
  { 
    name: "Thought Leadership", 
    category: "Personal",
    description: "Opinionated authority content.",
    prompt: "Draft a thought leadership piece about [Topic]. Challenge the conventional wisdom that [Common Belief]. Provide a unique perspective based on [Evidence/Experience] and conclude with a call to think differently." 
  },
  { 
    name: "Video Script Hooks", 
    category: "Creative",
    description: "Viral openers for video content.",
    prompt: "Generate 5 different viral-worthy hooks for a video about [Topic]. Each hook should target a different psychological trigger: Curiosity, FOMO, Controversy, Empathy, and the 'Secret' reveal. Keep them under 10 words each." 
  },
  { 
    name: "Ecommerce Product Review", 
    category: "Ecommerce",
    description: "Persuasive and honest product evaluations.",
    prompt: "Write a detailed, high-converting product review for [Product Name]. Include a balanced view of pros and cons, personal experience simulation, and a final verdict. Target audience: [Target Audience]." 
  },
  { 
    name: "Podcast Show Notes", 
    category: "Podcast",
    description: "Engaging summaries for audio content.",
    prompt: "Create professional show notes for a podcast episode titled '[Episode Title]'. Include a 2-sentence hook, 3-5 key takeaways, and a 'Links Mentioned' section." 
  },
  { 
    name: "Hiring Announcement", 
    category: "Team",
    description: "Attractive job posts for social media.",
    prompt: "Draft an exciting hiring announcement for a [Job Role] at [Company Name]. Focus on the company culture, the impact of the role, and how to apply. Tone: Welcoming and ambitious." 
  },
  { 
    name: "Educational How-To", 
    category: "Education",
    description: "Step-by-step instructional guides.",
    prompt: "Write a clear, easy-to-follow tutorial on 'How to [Task]'. Break it down into [Number of Steps] logical steps. Include a 'What You Need' list and a 'Pro Tip' at the end." 
  },
  { 
    name: "Event RSVP Invite", 
    category: "Events",
    description: "Compelling invites for webinars or meetups.",
    prompt: "Create an invitation for [Event Name] taking place on [Date]. Highlight why someone should attend, what they will learn, and include a clear link to the RSVP page." 
  },
  { 
    name: "Personal Milestone", 
    category: "Lifestyle",
    description: "Authentic updates for personal branding.",
    prompt: "Draft a vulnerable and inspiring post about reaching the milestone of [Milestone Name]. Share one major lesson learned during the journey and thank the [Specific Community/People]." 
  },
]

export default function ContentStudioPage() {
  const router = useRouter()
  const [prompt, setPrompt] = useState("")
  const [content, setContent] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedType, setSelectedType] = useState("blog")
  const [tone, setTone] = useState("professional")
  const [wordCount, setWordCount] = useState("500")
  const [isSaving, setIsSaving] = useState(false)

  // Handle incoming prompt from query params (e.g. from Templates page)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search)
      const queryPrompt = params.get("prompt")
      if (queryPrompt) {
        setPrompt(decodeURIComponent(queryPrompt))
        // Clean up URL
        const newUrl = window.location.pathname
        window.history.replaceState({}, "", newUrl)
      }
    }
  }, [])

  // Template Variables State
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null)
  const [templateVars, setTemplateVars] = useState<Record<string, string>>({})
  const [isTemplateDialogOpen, setIsTemplateDialogOpen] = useState(false)

  const handleTemplateClick = (template: any) => {
    const vars = template.prompt.match(/\[(.*?)\]/g)
    if (vars) {
      const initialVars: Record<string, string> = {}
      vars.forEach((v: string) => {
        const key = v.slice(1, -1)
        initialVars[key] = ""
      })
      setTemplateVars(initialVars)
      setSelectedTemplate(template)
      setIsTemplateDialogOpen(true)
    } else {
      setPrompt(template.prompt)
      toast.info(`Loaded template: ${template.name}`)
    }
  }

  const applyTemplate = () => {
    let finalPrompt = selectedTemplate.prompt
    Object.entries(templateVars).forEach(([key, value]) => {
      finalPrompt = finalPrompt.replace(`[${key}]`, value || `[${key}]`)
    })
    setPrompt(finalPrompt)
    setIsTemplateDialogOpen(false)
    toast.success(`Template applied: ${selectedTemplate.name}`)
  }

  const handlePersist = async (status: "draft" | "published") => {
    if (!content.trim()) return
    setIsSaving(true)

    try {
      const response = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content,
          status,
          type: selectedType,
          platform: "Website", // Default platform
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to save content")
      }

      toast.success(`Content saved as ${status}!`)
      router.push("/dashboard/publisher") // Redirect to see it in the calendar
    } catch (error: any) {
      console.error("Save error:", error)
      toast.error(error.message || "Failed to save content")
    } finally {
      setIsSaving(false)
    }
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    setIsGenerating(true)

    try {
      const response = await fetch("/api/content/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          type: selectedType,
          tone,
          wordCount
        }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.error || "Failed to generate")
      
      setContent(data.content)
    } catch (error) {
      console.error("Generation error:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleImprove = async () => {
    if (!content.trim()) return
    setIsGenerating(true)

    try {
      const response = await fetch("/api/content/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Improve and polish this content: ${content}`,
          type: selectedType,
          tone,
          wordCount
        }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.error || "Failed to improve")
      
      setContent(data.content)
    } catch (error) {
      console.error("Improvement error:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(content)
  }

  return (
    <>
    <div className="flex h-[calc(100vh-4rem)] flex-col overflow-hidden">

      {/* TOP */}
      <div className="flex items-center justify-between border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-accent" />
          <h1 className="text-lg font-semibold">AI Content Studio</h1>
        </div>
      </div>

      {/* TABS */}
      <div className="border-b px-4">
        <Tabs value={selectedType} onValueChange={setSelectedType}>
          <TabsList className="h-12 bg-transparent">
            {contentTypes.map((type) => (
              <TabsTrigger key={type.id} value={type.id}>
                {type.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* MAIN */}
      <div className="flex flex-1 overflow-hidden p-4 gap-4 h-full max-h-full">

        {/* LEFT PANEL */}
        <div className="w-[20%] min-w-0 border-r border-border/40 bg-card/20 backdrop-blur-md flex flex-col h-full overflow-hidden rounded-2xl">
          <ScrollArea className="flex-1 w-full overflow-x-hidden">
            <div className="p-4 space-y-6">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4 font-bold">
                  Prompt Studio
                </p>
                <Textarea
                  placeholder="Describe what you want..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[300px] w-full resize-none rounded-xl border border-border/50 bg-card/40 backdrop-blur-sm p-4 text-sm focus:ring-2 focus:ring-accent overflow-x-hidden"
                />
              </div>

              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                  Refinement
                </p>
                <Select value={tone} onValueChange={setTone}>
                  <SelectTrigger className="bg-card/40 border-border/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {toneOptions.map(t => (
                      <SelectItem key={t} value={t} className="capitalize">{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={wordCount} onValueChange={setWordCount}>
                  <SelectTrigger className="bg-card/40 border-border/50">
                    <SelectValue placeholder="Word Count" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="250">~250 Words</SelectItem>
                    <SelectItem value="500">~500 Words</SelectItem>
                    <SelectItem value="1000">~1000 Words</SelectItem>
                  </SelectContent>
                </Select>

                <Button onClick={handleGenerate} disabled={isGenerating} className="w-full gap-2 shadow-lg shadow-accent/20 h-11">
                  {isGenerating ? <Loader2 className="animate-spin h-4 w-4" /> : <Wand2 className="h-4 w-4" />}
                  Generate Content
                </Button>
              </div>
            </div>
          </ScrollArea>
        </div>

        {/* CENTER */}
        <div className="flex-1 min-w-0 flex flex-col h-full overflow-hidden">
          <Card className="flex flex-col h-full overflow-hidden rounded-2xl border border-border/50 bg-card/40 backdrop-blur-xl shadow-[0_0_40px_rgba(0,0,0,0.4)]">
            <CardHeader className="flex flex-row items-center justify-between border-b border-border/30 px-6 py-4 bg-card/10">
              <div className="flex flex-col">
                <CardTitle className="text-lg">Content Workspace</CardTitle>
                <p className="text-[10px] text-muted-foreground uppercase tracking-tighter">Drafting Zone</p>
              </div>

              {content && (
                <div className="flex gap-2">
                  <Button size="icon" variant="ghost" className="rounded-full hover:bg-accent/10" onClick={handleCopy}><Copy className="h-4 w-4" /></Button>
                  <Button size="icon" variant="ghost" className="rounded-full hover:bg-accent/10" onClick={handleImprove} disabled={isGenerating}><Wand2 className="h-4 w-4" /></Button>
                  <Button size="icon" variant="ghost" className="rounded-full hover:bg-accent/10" onClick={handleGenerate} disabled={isGenerating}><RefreshCw className="h-4 w-4" /></Button>
                </div>
              )}
            </CardHeader>

            <CardContent className="flex-1 overflow-hidden p-0 relative">
              {content ? (
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="h-full w-full resize-none border-0 p-8 text-base leading-relaxed bg-transparent focus-visible:ring-0 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-accent/20"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground p-8">
                  <div className="mb-6 rounded-3xl bg-accent/5 p-6 border border-accent/10 animate-pulse">
                    <Sparkles className="h-10 w-10 text-accent/40" />
                  </div>
                  <p className="text-xl font-semibold text-foreground/80 mb-2">Ready to create?</p>
                  <p className="text-sm max-w-[280px] opacity-60">
                    Enter your prompt on the left or choose a template from the right to begin.
                  </p>
                </div>
              )}
            </CardContent>

            {content && (
              <CardFooter className="border-t border-border/30 bg-card/10 px-6 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-accent/5 text-[10px] uppercase tracking-tighter">
                    {selectedType}
                  </Badge>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">
                    {content.split(/\s+/).filter(Boolean).length} Words
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="gap-2"
                    onClick={() => handlePersist("draft")}
                    disabled={isSaving}
                  >
                    {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <FileText className="h-3.5 w-3.5" />}
                    Save Draft
                  </Button>
                  <Button 
                    size="sm" 
                    className="gap-2 shadow-lg shadow-accent/20"
                    onClick={() => handlePersist("published")}
                    disabled={isSaving}
                  >
                    {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                    Publish
                  </Button>
                </div>
              </CardFooter>
            )}
          </Card>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-[20%] min-w-0 border-l border-border/40 bg-card/20 backdrop-blur-md flex flex-col h-full overflow-hidden rounded-2xl">
          <ScrollArea className="flex-1 w-full overflow-x-hidden">
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                  Smart Templates
                </p>
                <div className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              </div>

              <div className="space-y-3">
                {templates.map(t => (
                  <button
                    key={t.name}
                    onClick={() => handleTemplateClick(t)}
                    className="group w-full rounded-2xl border border-border/50 bg-card/30 p-4 text-left transition-all hover:bg-accent/10 hover:border-accent hover:shadow-[0_0_20px_rgba(var(--accent-rgb),0.1)]"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                          {t.category === "Growth" && <Rocket className="h-3 w-3" />}
                          {t.category === "SEO" && <Search className="h-3 w-3" />}
                          {t.category === "Social" && <Share2 className="h-3 w-3" />}
                          {t.category === "B2B" && <Briefcase className="h-3 w-3" />}
                          {t.category === "Email" && <Mail className="h-3 w-3" />}
                          {t.category === "Sales" && <Zap className="h-3 w-3" />}
                          {t.category === "Personal" && <User className="h-3 w-3" />}
                          {t.category === "Creative" && <Video className="h-3 w-3" />}
                          {t.category === "Ecommerce" && <ShoppingBag className="h-3 w-3" />}
                          {t.category === "Podcast" && <Mic className="h-3 w-3" />}
                          {t.category === "Team" && <Users className="h-3 w-3" />}
                          {t.category === "Education" && <GraduationCap className="h-3 w-3" />}
                          {t.category === "Events" && <PartyPopper className="h-3 w-3" />}
                          {t.category === "Lifestyle" && <Heart className="h-3 w-3" />}
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-accent transition-colors">
                          {t.category}
                        </span>
                      </div>
                      <Plus className="h-3 w-3 text-muted-foreground/40 group-hover:text-accent transition-all group-hover:rotate-90" />
                    </div>
                    
                    <h3 className="font-semibold text-sm mb-1 group-hover:text-foreground transition-colors">
                      {t.name}
                    </h3>
                    <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">
                      {t.description}
                    </p>
                  </button>
                ))}
              </div>

              <div className="pt-6 mt-6 border-t border-border/30">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4 font-bold">
                  Voice Persona
                </p>
                <div className="rounded-2xl bg-accent/5 border border-accent/20 p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold capitalize">{tone}</p>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-tighter">Active Resonance</p>
                    </div>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed italic opacity-80">
                    {tone === "professional" && "Optimizing for authority, clarity, and industry standard terminology."}
                    {tone === "casual" && "Prioritizing relatability, conversational flow, and approachable language."}
                    {tone === "friendly" && "Infusing warmth, positivity, and a supportive community-first perspective."}
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border/30 pb-4">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4 font-bold">
                  Strategy Tips
                </p>
                <div className="space-y-3">
                  {[
                    "Use the 80/20 value rule.",
                    "Include a clear CTA.",
                    "Hook within 3 seconds."
                  ].map((tip, i) => (
                    <div key={i} className="flex items-start gap-2 text-[10px] text-muted-foreground">
                      <div className="mt-1 h-1 w-1 rounded-full bg-accent/40 flex-shrink-0" />
                      {tip}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </ScrollArea>
        </div>

      </div>
    </div>

    {/* Template Variables Dialog */}
    <Dialog open={isTemplateDialogOpen} onOpenChange={setIsTemplateDialogOpen}>
      <DialogContent className="sm:max-w-[500px] bg-card border-border/50 shadow-2xl backdrop-blur-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent" />
            Customize {selectedTemplate?.name}
          </DialogTitle>
          <DialogDescription>
            Fill in the details below to generate a tailored prompt.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-6">
          {Object.keys(templateVars).map((key) => (
            <div key={key} className="grid gap-2">
              <Label htmlFor={key} className="text-xs uppercase tracking-widest text-muted-foreground font-bold">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </Label>
              <Input
                id={key}
                placeholder={`Enter ${key.toLowerCase()}...`}
                value={templateVars[key]}
                onChange={(e) => setTemplateVars(prev => ({ ...prev, [key]: e.target.value }))}
                className="bg-card/50 border-border/50 focus:ring-accent"
              />
            </div>
          ))}
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => setIsTemplateDialogOpen(false)}>
            Cancel
          </Button>
          <Button onClick={applyTemplate} className="gap-2 shadow-lg shadow-accent/20">
            <Wand2 className="h-4 w-4" />
            Apply Template
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </>
  )
}