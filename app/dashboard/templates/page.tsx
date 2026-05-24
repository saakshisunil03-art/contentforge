"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Plus,
  Star,
  Download,
  Eye,
  Copy,
  Heart,
  Filter,
  Sparkles,
  FileText,
  Mail,
  MessageSquare,
  Video,
  Megaphone,
  Rocket,
  Briefcase,
  Zap,
  User,
  ShoppingBag,
  Mic,
  Users,
  GraduationCap,
  PartyPopper,
  Clock,
  CheckCircle2,
  Globe
} from "lucide-react"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter 
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

const templates = [
  {
    id: 1,
    name: "Visionary Product Launch",
    category: "Marketing",
    description: "High-impact announcement for new products or features",
    prompt: "Act as a world-class marketing strategist. Create a comprehensive product launch announcement for [Product Name]. Focus on solving [Specific Pain Point] and highlight three core benefits. The tone should be visionary, high-energy, and emphasize the transformation for the user.",
    uses: 2340,
    rating: 4.9,
    icon: Rocket,
    isPremium: true,
    isNew: false,
  },
  {
    id: 2,
    name: "Weekly Value Newsletter",
    category: "Email",
    description: "Engaging 3-2-1 format newsletter for any niche",
    prompt: "Create a value-packed newsletter for [Niche/Industry]. Use the '3-2-1' format: 3 industry insights, 2 helpful resources, and 1 actionable tip. The voice should be friendly, curated, and respectful of the reader's time.",
    uses: 1890,
    rating: 4.8,
    icon: Mail,
    isPremium: false,
    isNew: false,
  },
  {
    id: 3,
    name: "SEO Pillar Guide",
    category: "Blog",
    description: "Authoritative ultimate guide optimized for search",
    prompt: "Write an authoritative 'Ultimate Guide' to [Topic]. The guide must include: A compelling hook, 5 detailed sub-sections with actionable advice, a FAQ section, and a strong CTA. Optimize for the primary keyword [Target Keyword] and maintain a helpful, expert tone.",
    uses: 3120,
    rating: 4.9,
    icon: GraduationCap,
    isPremium: false,
    isNew: true,
  },
  {
    id: 4,
    name: "Viral Social Story",
    category: "Social",
    description: "Hook-Value-CTA narrative for social growth",
    prompt: "Transform the following insight into a viral-style story for LinkedIn or X: [Core Insight]. Use the 'Hook-Value-CTA' framework. Break the text into short, punchy paragraphs and use a relatable, authentic voice. End with a question to drive engagement.",
    uses: 4560,
    rating: 4.7,
    icon: MessageSquare,
    isPremium: false,
    isNew: false,
  },
  {
    id: 5,
    name: "Video Script Hooks",
    category: "Video",
    description: "Viral openers based on psychological triggers",
    prompt: "Generate 5 different viral-worthy hooks for a video about [Topic]. Each hook should target a different psychological trigger: Curiosity, FOMO, Controversy, Empathy, and the 'Secret' reveal. Keep them under 10 words each.",
    uses: 1560,
    rating: 4.8,
    icon: Video,
    isPremium: true,
    isNew: false,
  },
  {
    id: 6,
    name: "Authority Case Study",
    category: "B2B",
    description: "Proof-based content that converts B2B clients",
    prompt: "Draft a compelling case study for [Client Name]. Structure it as: 1. The Challenge (the struggle before), 2. The Solution (our strategic implementation), and 3. The Result (quantifiable ROI). Focus on data and emotional relief.",
    uses: 890,
    rating: 4.6,
    icon: Briefcase,
    isPremium: false,
    isNew: true,
  },
  {
    id: 7,
    name: "Direct Response Ad Copy",
    category: "Marketing",
    description: "PAS framework ads for high conversion",
    prompt: "Write a high-converting Facebook/Instagram ad for [Product/Service]. Use the PAS (Problem-Agitation-Solution) framework. Include a scroll-stopping headline and a crystal-clear CTA. Tone: Persuasive and urgent.",
    uses: 5670,
    rating: 4.9,
    icon: Zap,
    isPremium: true,
    isNew: false,
  },
  {
    id: 8,
    name: "Thought Leadership Piece",
    category: "Personal",
    description: "Opinionated authority content for personal branding",
    prompt: "Draft a thought leadership piece about [Topic]. Challenge the conventional wisdom that [Common Belief]. Provide a unique perspective based on [Evidence] and conclude with a call to think differently.",
    uses: 1230,
    rating: 4.8,
    icon: User,
    isPremium: false,
    isNew: false,
  },
  {
    id: 9,
    name: "Ecommerce Product Review",
    category: "Ecommerce",
    description: "Honest and persuasive product evaluations",
    prompt: "Write a detailed, high-converting product review for [Product Name]. Include a balanced view of pros and cons, personal experience simulation, and a final verdict. Target audience: [Target Audience].",
    uses: 980,
    rating: 4.7,
    icon: ShoppingBag,
    isPremium: false,
    isNew: true,
  },
  {
    id: 10,
    name: "Podcast Show Notes",
    category: "Podcast",
    description: "Clean summaries with takeaways and links",
    prompt: "Create professional show notes for a podcast episode titled '[Episode Title]'. Include a 2-sentence hook, 3-5 key takeaways, and a 'Links Mentioned' section.",
    uses: 740,
    rating: 4.5,
    icon: Mic,
    isPremium: false,
    isNew: false,
  },
]

const categories = ["All", "Marketing", "Blog", "Email", "Social", "Video"]

export default function TemplatesPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  
  // Template Variables State
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null)
  const [templateVars, setTemplateVars] = useState<Record<string, string>>({})
  const [isTemplateDialogOpen, setIsTemplateDialogOpen] = useState(false)

  const handleUseTemplate = (template: any) => {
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
      router.push(`/dashboard/content?prompt=${encodeURIComponent(template.prompt)}`)
    }
  }

  const applyTemplate = () => {
    let finalPrompt = selectedTemplate.prompt
    Object.entries(templateVars).forEach(([key, value]) => {
      finalPrompt = finalPrompt.replace(`[${key}]`, value || `[${key}]`)
    })
    router.push(`/dashboard/content?prompt=${encodeURIComponent(finalPrompt)}`)
  }

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         template.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Templates</h1>
          <p className="text-muted-foreground">Pre-built templates to accelerate your content creation</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Create Template
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search templates..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="browse" className="space-y-6">
        <TabsList>
          <TabsTrigger value="browse">Browse All</TabsTrigger>
          <TabsTrigger value="my-templates">My Templates</TabsTrigger>
          <TabsTrigger value="saved">Saved</TabsTrigger>
        </TabsList>

        <TabsContent value="browse">
          {/* Featured Section */}
          <div className="mb-8">
            <h2 className="mb-4 text-lg font-semibold">Featured Templates</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTemplates.slice(0, 3).map((template) => {
                const Icon = template.icon
                return (
                  <Card
                    key={template.id}
                    className="group relative overflow-hidden border-border/50 transition-all hover:border-accent/40 hover:shadow-lg"
                  >
                    {template.isNew && (
                      <div className="absolute right-3 top-3">
                        <Badge className="bg-accent text-accent-foreground">New</Badge>
                      </div>
                    )}
                    {template.isPremium && (
                      <div className="absolute left-3 top-3">
                        <Badge variant="outline" className="gap-1 border-yellow-500/40 text-yellow-500">
                          <Star className="h-3 w-3 fill-yellow-500" />
                          Premium
                        </Badge>
                      </div>
                    )}
                    <CardContent className="p-6">
                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-accent/10">
                        <Icon className="h-7 w-7 text-muted-foreground transition-colors group-hover:text-accent" />
                      </div>
                      <h3 className="mb-1 font-semibold">{template.name}</h3>
                      <p className="mb-4 text-sm text-muted-foreground">{template.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Download className="h-3 w-3" /> {template.uses.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" /> {template.rating}
                          </span>
                        </div>
                        <Badge variant="outline">{template.category}</Badge>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <Button 
                          className="flex-1 gap-2" 
                          size="sm"
                          onClick={() => handleUseTemplate(template)}
                        >
                          <Copy className="h-4 w-4" />
                          Use Template
                        </Button>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* All Templates Grid */}
          <div>
            <h2 className="mb-4 text-lg font-semibold">All Templates</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredTemplates.map((template) => {
                const Icon = template.icon
                return (
                  <Card
                    key={template.id}
                    className="group border-border/50 transition-all hover:border-accent/40"
                  >
                    <CardContent className="p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted transition-colors group-hover:bg-accent/10">
                          <Icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-accent" />
                        </div>
                        <div className="flex items-center gap-2">
                          {template.isPremium && (
                            <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                          )}
                          {template.isNew && (
                            <Badge className="bg-accent text-accent-foreground text-xs">New</Badge>
                          )}
                        </div>
                      </div>
                      <h3 className="font-medium">{template.name}</h3>
                      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{template.description}</p>
                      <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{template.uses.toLocaleString()} uses</span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5">
                          <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                          {template.rating}
                        </span>
                      </div>
                      <Button 
                        className="mt-3 w-full" 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleUseTemplate(template)}
                      >
                        Use Template
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="my-templates">
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
              <FileText className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mb-2 text-lg font-semibold">No templates yet</h3>
            <p className="mb-4 max-w-sm text-sm text-muted-foreground">
              Create your own custom templates to speed up your content workflow
            </p>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Create Template
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="saved">
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
              <Heart className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mb-2 text-lg font-semibold">No saved templates</h3>
            <p className="mb-4 max-w-sm text-sm text-muted-foreground">
              Save templates you love to quickly access them later
            </p>
            <Button variant="outline">Browse Templates</Button>
          </div>
        </TabsContent>
      </Tabs>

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
              <Sparkles className="h-4 w-4" />
              Start Generating
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
