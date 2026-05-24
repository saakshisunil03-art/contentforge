"use client"

import { useState } from "react"

export default function AuthTestPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  const testSupabaseConnection = async () => {
    setMessage("🔄 Testing Supabase connection...")
    setLoading(true)

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

      if (!supabaseUrl || !supabaseAnonKey) {
        setMessage("❌ Environment variables not configured")
        setLoading(false)
        return
      }

      // Test basic connection
      const response = await fetch(`${supabaseUrl}/rest/v1/`, {
        headers: {
          'apikey': supabaseAnonKey,
          'Authorization': `Bearer ${supabaseAnonKey}`
        }
      })

      if (response.ok) {
        setMessage("✅ Supabase connection successful!")
        
        // Now test auth
        const { createBrowserClient } = await import("@supabase/ssr")
        const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey)
        
        // Test signup (this will fail if tables don't exist, but connection should work)
        const { data, error } = await supabase.auth.signUp({
          email: "test@example.com",
          password: "test123456"
        })

        if (error) {
          if (error.message.includes("database") || error.message.includes("table")) {
            setMessage("✅ Connection OK, but database tables missing. Run the SQL schema!")
          } else {
            setMessage(`⚠️ Auth test result: ${error.message}`)
          }
        } else {
          setMessage("✅ Full authentication test successful!")
        }
      } else {
        setMessage("❌ Supabase connection failed")
      }
    } catch (err) {
      setMessage(`❌ Error: ${err}`)
    } finally {
      setLoading(false)
    }
  }

  const testEmailSignup = async () => {
    if (!email || !password) {
      setMessage("❌ Please enter email and password")
      return
    }

    setMessage("🔄 Testing email signup...")
    setLoading(true)

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

      const { createBrowserClient } = await import("@supabase/ssr")
      const supabase = createBrowserClient(supabaseUrl!, supabaseAnonKey!)
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: "Test User"
          }
        }
      })

      if (error) {
        setMessage(`❌ Signup failed: ${error.message}`)
        if (error.message.includes("database") || error.message.includes("table")) {
          setMessage("❌ Database tables missing! Please run the SQL schema first.")
        }
      } else {
        setMessage("✅ Signup successful! Check your email for verification.")
      }
    } catch (err) {
      setMessage(`❌ Error: ${err}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">🧪 Authentication Test</h1>
        
        <div className="space-y-6">
          {/* Connection Test */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-4">Step 1: Test Connection</h2>
            <button
              onClick={testSupabaseConnection}
              disabled={loading}
              className="w-full p-3 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
            >
              {loading ? "Testing..." : "Test Supabase Connection"}
            </button>
          </div>

          {/* Email Test */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-4">Step 2: Test Email Signup</h2>
            <div className="space-y-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 border rounded"
                placeholder="your@email.com"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 border rounded"
                placeholder="password123"
              />
              <button
                onClick={testEmailSignup}
                disabled={loading}
                className="w-full p-3 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50"
              >
                {loading ? "Testing..." : "Test Email Signup"}
              </button>
            </div>
          </div>

          {/* Results */}
          {message && (
            <div className={`p-4 rounded-lg ${
              message.includes("✅") ? "bg-green-50 border border-green-200 text-green-700" :
              message.includes("❌") ? "bg-red-50 border border-red-200 text-red-700" :
              "bg-yellow-50 border border-yellow-200 text-yellow-700"
            }`}>
              {message}
            </div>
          )}

          {/* Environment Status */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-medium mb-2">Environment Status:</h3>
            <div className="text-sm space-y-1">
              <p>NEXT_PUBLIC_SUPABASE_URL: {process.env.NEXT_PUBLIC_SUPABASE_URL ? "✅ SET" : "❌ NOT SET"}</p>
              <p>NEXT_PUBLIC_SUPABASE_ANON_KEY: {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "✅ SET" : "❌ NOT SET"}</p>
            </div>
          </div>

          {/* Links */}
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="text-sm space-y-2">
              <a href="/setup-guide" className="block text-blue-500 hover:underline">📋 Setup Guide</a>
              <a href="/signup" className="block text-blue-500 hover:underline">👤 Original Signup</a>
              <a href="/login" className="block text-blue-500 hover:underline">🔑 Original Login</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
