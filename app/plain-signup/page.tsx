"use client"

import { useState } from "react"

export default function PlainSignupPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSignup = async () => {
    setMessage("Testing signup...")
    setLoading(true)

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

      if (!supabaseUrl || !supabaseAnonKey) {
        setMessage("Environment variables not set")
        return
      }

      const { createBrowserClient } = await import("@supabase/ssr")
      const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey)

      const { data, error } = await supabase.auth.signUp({
        email,
        password
      })

      if (error) {
        setMessage(`Error: ${error.message}`)
      } else {
        setMessage("Success! Check your email.")
      }
    } catch (error: any) {
      setMessage(`Error: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h1>Plain Signup</h1>
      
      <div>
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: '100%', padding: '8px', margin: '5px 0', border: '1px solid #ccc' }}
        />
      </div>
      
      <div>
        <label>Password:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: '100%', padding: '8px', margin: '5px 0', border: '1px solid #ccc' }}
        />
      </div>
      
      <button
        onClick={handleSignup}
        disabled={loading}
        style={{ 
          width: '100%', 
          padding: '10px', 
          margin: '10px 0',
          backgroundColor: loading ? '#ccc' : 'blue',
          color: 'white',
          border: 'none'
        }}
      >
        {loading ? "Loading..." : "Sign Up"}
      </button>
      
      {message && (
        <div style={{ padding: '10px', backgroundColor: '#f0f0f0', margin: '10px 0' }}>
          {message}
        </div>
      )}
      
      <div style={{ marginTop: '20px' }}>
        <a href="/basic-test" style={{ display: 'block', margin: '5px 0' }}>← Basic Test</a>
        <a href="/signup" style={{ display: 'block', margin: '5px 0' }}>→ Original Signup</a>
      </div>
    </div>
  )
}
