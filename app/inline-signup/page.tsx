"use client"

import { useState } from "react"

export default function InlineSignupPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  const handleTest = () => {
    setMessage("✅ Button clicked! JavaScript working.")
    setTimeout(() => setMessage(""), 3000)
  }

  const handleSignup = async () => {
    setMessage("🔄 Testing signup...")
    setLoading(true)

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

      if (!supabaseUrl || !supabaseAnonKey) {
        setMessage("❌ Environment variables not configured")
        setLoading(false)
        return
      }

      // Import dynamically to avoid issues
      const { createBrowserClient } = await import("@supabase/ssr")
      const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey)
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      })

      if (error) {
        setMessage(`❌ Error: ${error.message}`)
      } else {
        setMessage("✅ Signup successful! (Database tables may not exist yet)")
      }
    } catch (err) {
      setMessage(`❌ Error: ${err}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f9fafb', padding: '20px' }}>
      <div style={{ backgroundColor: 'white', padding: '32px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', maxWidth: '448px', width: '100%' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '24px', textAlign: 'center' }}>Inline CSS Test</h1>
        
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '6px' }}
            placeholder="test@example.com"
          />
        </div>
        
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '6px' }}
            placeholder="password123"
          />
        </div>

        <button
          onClick={handleTest}
          style={{ width: '100%', padding: '12px', backgroundColor: '#10b981', color: 'white', borderRadius: '6px', marginBottom: '12px', border: 'none', cursor: 'pointer' }}
        >
          Test JavaScript
        </button>

        <button
          onClick={handleSignup}
          disabled={loading}
          style={{ width: '100%', padding: '12px', backgroundColor: loading ? '#9ca3af' : '#3b82f6', color: 'white', borderRadius: '6px', marginBottom: '16px', border: 'none', cursor: loading ? 'not-allowed' : 'pointer' }}
        >
          {loading ? "Signing up..." : "Sign Up"}
        </button>

        {message && (
          <div style={{ padding: '12px', backgroundColor: '#f3f4f6', borderRadius: '6px', fontSize: '14px', marginBottom: '16px' }}>
            {message}
          </div>
        )}

        <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '16px' }}>
          <div>Environment Status:</div>
          <div>URL: {process.env.NEXT_PUBLIC_SUPABASE_URL ? "✅" : "❌"}</div>
          <div>Key: {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "✅" : "❌"}</div>
        </div>

        <div style={{ fontSize: '14px', lineHeight: '1.5' }}>
          <a href="/button-test" style={{ display: 'block', color: '#3b82f6', textDecoration: 'underline', marginBottom: '4px' }}>← Button Test</a>
          <a href="/signup" style={{ display: 'block', color: '#3b82f6', textDecoration: 'underline', marginBottom: '4px' }}>→ Original Signup</a>
        </div>
      </div>
    </div>
  )
}
