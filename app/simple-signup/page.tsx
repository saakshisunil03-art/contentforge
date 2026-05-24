"use client"

import { useState } from "react"
import { createBrowserClient } from "@supabase/ssr"

export default function SimpleSignupPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  const handleSignup = async () => {
    if (!supabaseUrl || !supabaseAnonKey) {
      setMessage("❌ Environment variables not configured")
      return
    }

    setLoading(true)
    setMessage("")

    try {
      const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey)
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      })

      if (error) {
        setMessage(`❌ Error: ${error.message}`)
      } else {
        setMessage("✅ Signup successful! Check your email.")
      }
    } catch (err) {
      setMessage(`❌ Unexpected error: ${err}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8">
        <div>
          <h2 className="text-2xl font-bold">Simple Signup Test</h2>
          <p className="text-sm text-gray-600">Test if Supabase is working</p>
        </div>

        <div className="space-y-4">
          <div>
            <label>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded"
              placeholder="test@example.com"
            />
          </div>
          
          <div>
            <label>Password:</label>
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
            className="w-full p-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>

          {message && (
            <div className="p-3 rounded border text-sm">
              {message}
            </div>
          )}
        </div>

        <div className="text-sm space-y-2">
          <p><strong>Environment Status:</strong></p>
          <p>URL: {supabaseUrl ? "✅ Set" : "❌ Not set"}</p>
          <p>Key: {supabaseAnonKey ? "✅ Set" : "❌ Not set"}</p>
        </div>

        <div className="text-sm">
          <a href="/test" className="text-blue-500 hover:underline">← Environment Test</a>
        </div>
      </div>
    </div>
  )
}
