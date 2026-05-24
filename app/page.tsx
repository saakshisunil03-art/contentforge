"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Logo } from "@/components/ui/logo"
import { 
  ArrowRight, 
  Sparkles, 
  Zap, 
  BarChart3, 
  Globe, 
  Users, 
  Layers,
  Bot,
  Calendar,
  ImageIcon,
  FileText,
  MessageSquare,
  Check,
  Play,
  ChevronRight
} from "lucide-react"

const stats = [
  { value: "10x", label: "faster content creation", company: "Startups" },
  { value: "98%", label: "time saved on scheduling", company: "Agencies" },
  { value: "300%", label: "increase in engagement", company: "Creators" },
  { value: "50+", label: "platforms supported", company: "Teams" },
]

const features = [
  {
    icon: Sparkles,
    title: "AI Content Studio",
    description: "Generate blog posts, social content, ad copy, and scripts with advanced AI that learns your brand voice.",
  },
  {
    icon: Bot,
    title: "Automation Engine",
    description: "Build AI-powered workflows that automatically create and publish content on your schedule.",
  },
  {
    icon: BarChart3,
    title: "Smart Analytics",
    description: "Track performance across all platforms with AI-powered insights and optimization suggestions.",
  },
  {
    icon: Globe,
    title: "Multi-Platform Publishing",
    description: "Publish to Instagram, LinkedIn, Twitter, YouTube, and more from a single dashboard.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Work together in real-time with comments, mentions, role permissions, and shared projects.",
  },
  {
    icon: Layers,
    title: "Template Marketplace",
    description: "Access thousands of proven templates or create and sell your own to the community.",
  },
]

const workflowSteps = [
  { icon: FileText, title: "Ideate", description: "AI generates content ideas based on trends and your audience" },
  { icon: Sparkles, title: "Create", description: "Write, design, and edit with AI assistance" },
  { icon: Calendar, title: "Schedule", description: "Plan and queue content across all platforms" },
  { icon: BarChart3, title: "Optimize", description: "Analyze performance and get AI recommendations" },
]

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for getting started",
    features: ["5 AI generations/month", "1 connected platform", "Basic analytics", "Community templates"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    description: "For serious creators",
    features: ["Unlimited AI generations", "10 connected platforms", "Advanced analytics", "Brand voice training", "Priority support", "Automation workflows"],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Team",
    price: "$99",
    description: "For agencies and teams",
    features: ["Everything in Pro", "Unlimited team members", "Client workspaces", "API access", "Custom integrations", "Dedicated support"],
    cta: "Contact Sales",
    popular: false,
  },
]

const integrations = [
  "Instagram", "LinkedIn", "Twitter", "YouTube", "TikTok", "Notion", "Zapier", "Google Drive"
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <header className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
              <Logo className="h-5 w-5 text-accent-foreground" />
            </div>
            <span className="text-xl font-semibold">ContentForge</span>
          </Link>
          
          <div className="hidden items-center gap-8 md:flex">
            <Link href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Features
            </Link>
            <Link href="#pricing" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Pricing
            </Link>
            <Link href="#integrations" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Integrations
            </Link>
            <Link href="/docs" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Docs
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" size="sm">Log in</Button>
            </Link>
            <Link href="/signup">
              <Button size="sm" className="gap-2">
                Get Started <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-32">
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
          </div>
          
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-4xl text-center">
              <Badge variant="outline" className="mb-6 border-accent/40 text-accent">
                <Sparkles className="mr-2 h-3 w-3" />
                AI-Native Content Platform
              </Badge>
              
              <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-6xl md:text-7xl">
                The complete platform to{" "}
                <span className="text-accent">create content</span>
              </h1>
              
              <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
                ContentForge empowers creators and teams to ideate, create, publish, and optimize content at the speed of thought with AI-native workflows.
              </p>
              
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/signup">
                  <Button size="lg" className="h-12 gap-2 px-8 text-base">
                    Start Creating Free <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="h-12 gap-2 px-8 text-base">
                  <Play className="h-5 w-5" /> Watch Demo
                </Button>
              </div>
            </div>

            {/* Product Preview */}
            <div className="relative mx-auto mt-20 max-w-5xl">
              <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-accent/20 via-transparent to-accent/20 blur-xl" />
              <div className="relative overflow-hidden rounded-xl border border-border bg-card p-2">
                <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-destructive/60" />
                    <div className="h-3 w-3 rounded-full bg-chart-5/60" />
                    <div className="h-3 w-3 rounded-full bg-accent/60" />
                  </div>
                  <div className="ml-4 flex h-6 flex-1 items-center rounded-md bg-muted px-3 text-xs text-muted-foreground">
                    contentforge.app/dashboard
                  </div>
                </div>
                <div className="grid grid-cols-12 gap-4 p-4">
                  {/* Sidebar */}
                  <div className="col-span-2 space-y-2">
                    {[FileText, ImageIcon, Calendar, BarChart3, Bot].map((Icon, i) => (
                      <div key={i} className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${i === 0 ? 'bg-accent/10 text-accent' : 'text-muted-foreground'}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                    ))}
                  </div>
                  {/* Main Content */}
                  <div className="col-span-7 space-y-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-accent" />
                      <span className="font-medium">AI Content Studio</span>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-4">
                      <div className="mb-3 h-4 w-3/4 rounded bg-muted" />
                      <div className="space-y-2">
                        <div className="h-3 w-full rounded bg-muted" />
                        <div className="h-3 w-5/6 rounded bg-muted" />
                        <div className="h-3 w-4/5 rounded bg-muted" />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="secondary" className="bg-accent/10 text-accent">Blog Post</Badge>
                      <Badge variant="secondary">Social</Badge>
                      <Badge variant="secondary">Ad Copy</Badge>
                    </div>
                  </div>
                  {/* Right Panel */}
                  <div className="col-span-3 space-y-3">
                    <div className="rounded-lg bg-muted/50 p-3">
                      <div className="mb-2 text-xs font-medium text-muted-foreground">Brand Voice</div>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-accent" />
                        <span className="text-sm">Professional</span>
                      </div>
                    </div>
                    <div className="rounded-lg bg-muted/50 p-3">
                      <div className="mb-2 text-xs font-medium text-muted-foreground">Platforms</div>
                      <div className="flex flex-wrap gap-1">
                        {["IG", "LI", "TW"].map((p) => (
                          <Badge key={p} variant="outline" className="text-xs">{p}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof Stats */}
        <section className="border-y border-border bg-card/50 py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold text-accent md:text-4xl">{stat.value}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                  <div className="mt-2 text-xs font-medium text-foreground/60">{stat.company}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="outline" className="mb-4">How It Works</Badge>
              <h2 className="text-balance text-3xl font-bold sm:text-4xl">
                From idea to published in minutes
              </h2>
              <p className="mt-4 text-muted-foreground">
                ContentForge streamlines your entire content workflow with AI-powered automation.
              </p>
            </div>

            <div className="mt-16 grid gap-4 md:grid-cols-4">
              {workflowSteps.map((step, i) => (
                <div key={i} className="group relative">
                  <Card className="h-full border-border/50 bg-card/50 transition-colors hover:border-accent/40 hover:bg-card">
                    <CardContent className="p-6">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                        <step.icon className="h-6 w-6" />
                      </div>
                      <div className="mb-1 flex items-center gap-2">
                        <span className="text-sm font-medium text-accent">Step {i + 1}</span>
                      </div>
                      <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </CardContent>
                  </Card>
                  {i < workflowSteps.length - 1 && (
                    <ChevronRight className="absolute right-0 top-1/2 hidden h-6 w-6 -translate-y-1/2 translate-x-1/2 text-border md:block" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="border-t border-border bg-card/30 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="outline" className="mb-4">Features</Badge>
              <h2 className="text-balance text-3xl font-bold sm:text-4xl">
                Everything you need to dominate content
              </h2>
              <p className="mt-4 text-muted-foreground">
                A complete suite of AI-powered tools designed for modern content creators.
              </p>
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, i) => (
                <Card key={i} className="group border-border/50 bg-card/50 transition-all hover:border-accent/40 hover:bg-card">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Integrations */}
        <section id="integrations" className="py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="outline" className="mb-4">Integrations</Badge>
              <h2 className="text-balance text-3xl font-bold sm:text-4xl">
                Connect your favorite tools
              </h2>
              <p className="mt-4 text-muted-foreground">
                Seamlessly integrate with the platforms and tools you already use.
              </p>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
              {integrations.map((integration, i) => (
                <div 
                  key={i}
                  className="flex h-14 items-center justify-center rounded-xl border border-border bg-card px-8 text-sm font-medium transition-colors hover:border-accent/40"
                >
                  {integration}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-t border-border bg-card/30 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="outline" className="mb-4">Pricing</Badge>
              <h2 className="text-balance text-3xl font-bold sm:text-4xl">
                Simple, transparent pricing
              </h2>
              <p className="mt-4 text-muted-foreground">
                Start free and scale as you grow. No hidden fees.
              </p>
            </div>

            <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-3">
              {pricingPlans.map((plan, i) => (
                <Card 
                  key={i} 
                  className={`relative flex flex-col ${plan.popular ? 'border-accent ring-1 ring-accent' : 'border-border/50'}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-accent text-accent-foreground">Most Popular</Badge>
                    </div>
                  )}
                  <CardContent className="flex flex-1 flex-col p-6">
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold">{plan.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
                    </div>
                    <div className="mb-6">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      {plan.price !== "$0" && <span className="text-muted-foreground">/month</span>}
                    </div>
                    <ul className="mb-8 flex-1 space-y-3">
                      {plan.features.map((feature, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className="w-full" 
                      variant={plan.popular ? "default" : "outline"}
                    >
                      {plan.cta}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-12 md:p-20">
              <div className="absolute inset-0 -z-10">
                <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-accent/10 blur-3xl" />
                <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-accent/5 blur-3xl" />
              </div>
              
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-balance text-3xl font-bold sm:text-4xl">
                  Ready to transform your content workflow?
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Join thousands of creators and teams who are already using ContentForge to create better content, faster.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Link href="/signup">
                    <Button size="lg" className="h-12 gap-2 px-8">
                      Get Started Free <ArrowRight className="h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/demo">
                    <Button variant="outline" size="lg" className="h-12 px-8">
                      Schedule Demo
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
                <Logo className="h-5 w-5 text-accent-foreground" />
              </div>
              <span className="text-xl font-semibold">ContentForge</span>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-8">
              <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground">Features</Link>
              <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground">Pricing</Link>
              <Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground">Documentation</Link>
              <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground">Blog</Link>
              <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground">Contact</Link>
            </div>
            
            <div className="flex items-center gap-4">
              <Link href="https://twitter.com" className="text-muted-foreground hover:text-foreground">
                <MessageSquare className="h-5 w-5" />
              </Link>
            </div>
          </div>
          
          <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            2026 ContentForge. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
