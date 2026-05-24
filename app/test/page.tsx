"use client"

export default function TestPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Environment Test</h1>
      
      <div className="space-y-4">
        <div>
          <strong>NEXT_PUBLIC_SUPABASE_URL:</strong>
          <p className="text-sm text-muted-foreground">
            {process.env.NEXT_PUBLIC_SUPABASE_URL ? "✅ Configured" : "❌ Not configured"}
          </p>
        </div>
        
        <div>
          <strong>NEXT_PUBLIC_SUPABASE_ANON_KEY:</strong>
          <p className="text-sm text-muted-foreground">
            {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "✅ Configured" : "❌ Not configured"}
          </p>
        </div>

        <div>
          <strong>Full URL:</strong>
          <p className="text-xs text-muted-foreground break-all">
            {process.env.NEXT_PUBLIC_SUPABASE_URL || "Not set"}
          </p>
        </div>

        <div>
          <strong>Anon Key (first 10 chars):</strong>
          <p className="text-xs text-muted-foreground">
            {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(0, 10) || "Not set"}...
          </p>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        <a href="/" className="block text-blue-500 hover:underline">← Back to Home</a>
        <a href="/login" className="block text-blue-500 hover:underline">Go to Login</a>
        <a href="/signup" className="block text-blue-500 hover:underline">Go to Signup</a>
      </div>
    </div>
  )
}
