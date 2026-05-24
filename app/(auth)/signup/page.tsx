"use client"

import { useState } from "react"
import Link from "next/link"
import { createBrowserClient } from "@supabase/ssr" // ✅ ADDED

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Checkbox } from "@/components/ui/checkbox"
import { Logo } from "@/components/ui/logo"
import { Zap, Github, Loader2, ArrowRight, Check } from "lucide-react"

const benefits = [
  "Unlimited AI content generation",
  "Multi-platform publishing",
  "Team collaboration tools",
  "Advanced analytics",
]

export default function SignupPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  // Check if environment variables are configured
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  console.log("Environment check:", { supabaseUrl: !!supabaseUrl, supabaseAnonKey: !!supabaseAnonKey })

  if (!supabaseUrl || !supabaseAnonKey) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <p className="text-destructive">Environment variables not configured. Please check your .env.local file.</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Supabase client
  const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey)

  // Signup handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!agreed) {
      setError("Please agree to the terms")
      return
    }

    setError("")
    setSuccess("")
    setIsLoading(true)

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          },
          emailRedirectTo: `${window.location.origin}/dashboard`,
        },
      })

      if (error) {
        setError(error.message)
      } else {
        setSuccess("Signup successful! Check your email if verification is enabled.")
        setTimeout(() => {
          window.location.href = "/dashboard"
        }, 2000)
      }
    } catch (err) {
      setError("An unexpected error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  // OAuth handler
  const handleOAuth = async (provider: "google" | "github") => {
    setError("")
    setSuccess("")
    setIsLoading(true)

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/api/auth/callback`,
        },
      })

      if (error) {
        setError(error.message)
        setIsLoading(false)
      }
    } catch (err) {
      setError("OAuth setup may not be configured")
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Left Panel - Benefits */}
      <div className="hidden w-1/2 flex-col justify-between border-r border-border bg-card/50 p-12 lg:flex">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
            <Logo className="h-6 w-6 text-accent-foreground" />
          </div>
          <span className="text-2xl font-bold">ContentForge</span>
        </Link>

        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold">Start creating amazing content today</h2>
            <p className="mt-3 text-muted-foreground">
              Join thousands of creators who use ContentForge to produce content 10x faster.
            </p>
          </div>

          <div className="space-y-4">
            {benefits.map((benefit, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10">
                  <Check className="h-4 w-4 text-accent" />
                </div>
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm italic text-muted-foreground">
            {'"ContentForge has completely transformed how our team creates content. We\'re producing 5x more content with half the effort."'}
          </p>
          <div className="mt-4 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-muted" />
            <div>
              <p className="text-sm font-medium">Sarah Johnson</p>
              <p className="text-xs text-muted-foreground">Marketing Lead, TechCorp</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-12">
        <div className="absolute inset-0 -z-10 lg:hidden">
          <div className="absolute left-1/2 top-1/4 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />
        </div>

        <Link href="/" className="mb-8 flex items-center gap-2 lg:hidden">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
            <Logo className="h-6 w-6 text-accent-foreground" />
          </div>
          <span className="text-2xl font-bold">ContentForge</span>
        </Link>

        <Card className="w-full max-w-md border-border/50 bg-card/50 backdrop-blur-sm lg:bg-transparent lg:border-0 lg:shadow-none">
          <CardHeader className="text-center lg:text-left">
            <CardTitle className="text-2xl">Create your account</CardTitle>
            <CardDescription>Start your free trial. No credit card required.</CardDescription>
          </CardHeader>

          <CardContent>
            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}
            
            {success && (
              <div className="mb-4 p-3 rounded-lg bg-green-50 border border-green-200">
                <p className="text-sm text-green-600">{success}</p>
              </div>
            )}
            
            <div className="grid gap-4">
              <Button variant="outline" className="h-11 gap-2" onClick={() => handleOAuth("google")} disabled={isLoading}>
                Continue with Google
              </Button>

              <Button variant="outline" className="h-11 gap-2" onClick={() => handleOAuth("github")} disabled={isLoading}>
                <Github className="h-5 w-5" />
                Continue with GitHub
              </Button>
            </div>

            <div className="relative my-6">
              <Separator />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-xs text-muted-foreground lg:bg-background">
                or continue with email
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required className="h-11" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="h-11" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} className="h-11" />
              </div>

              <div className="flex items-start gap-2">
                <Checkbox id="terms" checked={agreed} onCheckedChange={(checked) => setAgreed(checked as boolean)} className="mt-1" />
                <Label htmlFor="terms" className="text-sm font-normal leading-relaxed">
                  I agree to the{" "}
                  <Link href="/terms" className="text-accent hover:underline">Terms</Link> and{" "}
                  <Link href="/privacy" className="text-accent hover:underline">Privacy</Link>
                </Label>
              </div>

              <Button type="submit" className="h-11 w-full gap-2" disabled={isLoading || !agreed}>
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create Account"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}