"use client"

import { useState } from "react"
import { createBrowserClient } from "@supabase/ssr"

export default function MinimalSignupPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSignup = async () => {
    setMessage("Attempting signup...")
    setLoading(true)

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

      console.log("Environment check:", { supabaseUrl, supabaseAnonKey })

      if (!supabaseUrl || !supabaseAnonKey) {
        setMessage("❌ Environment variables not configured")
        setLoading(false)
        return
      }

      const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey)
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      })

      if (error) {
        setMessage(`❌ Error: ${error.message}`)
      } else {
        setMessage("✅ Signup successful!")
      }
    } catch (err) {
      setMessage(`❌ Error: ${err}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-6 rounded-lg shadow-md max-w-md w-full">
        <h1 className="text-xl font-bold mb-4">Minimal Signup Test</h1>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded"
              placeholder="test@example.com"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 border rounded"
              placeholder="password123"
            />
          </div>

          <button
            onClick={handleSignup}
            disabled={loading}
            className="w-full p-3 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>

          {message && (
            <div className="p-3 bg-gray-100 rounded text-sm">
              {message}
            </div>
          )}

          <div className="text-xs text-gray-500">
            <p>Environment Status:</p>
            <p>URL: {process.env.NEXT_PUBLIC_SUPABASE_URL ? "✅" : "❌"}</p>
            <p>Key: {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "✅" : "❌"}</p>
          </div>

          <div className="text-sm space-y-1">
            <a href="/debug-signup" className="block text-blue-500 hover:underline">← Debug Test</a>
            <a href="/signup" className="block text-blue-500 hover:underline">→ Original Signup</a>
          </div>
        </div>
      </div>
    </div>
  )
}
