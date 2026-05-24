"use client"

import { useState } from "react"

export default function TestConnectionPage() {
  const [result, setResult] = useState("")

  const testConnection = async () => {
    setResult("Testing...")
    
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    
    try {
      // Test basic REST API connection
      const response = await fetch(`${supabaseUrl}/rest/v1/`, {
        headers: {
          'apikey': supabaseAnonKey!,
          'Authorization': `Bearer ${supabaseAnonKey!}`
        }
      })
      
      if (response.ok) {
        setResult("✅ Supabase REST API working!")
        
        // Test auth API
        const authResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
          headers: {
            'apikey': supabaseAnonKey!,
            'Authorization': `Bearer ${supabaseAnonKey!}`
          }
        })
        
        if (authResponse.ok || authResponse.status === 401) {
          setResult("✅ Supabase Auth API working! (401 is expected for unauthenticated)")
          
          // Test actual signup
          const { createBrowserClient } = await import("@supabase/ssr")
          const supabase = createBrowserClient(supabaseUrl!, supabaseAnonKey!)
          
          const { data, error } = await supabase.auth.signUp({
            email: `test-${Date.now()}@example.com`,
            password: "test123456"
          })
          
          if (error) {
            if (error.message.includes("database") || error.message.includes("table")) {
              setResult("✅ Auth works, but database tables missing! Run SQL schema.")
            } else {
              setResult(`Auth test result: ${error.message}`)
            }
          } else {
            setResult("✅ Full authentication test successful!")
          }
        } else {
          setResult(`❌ Auth API failed: ${authResponse.status}`)
        }
      } else {
        setResult(`❌ REST API failed: ${response.status} ${response.statusText}`)
      }
    } catch (error: any) {
      setResult(`❌ Connection error: ${error.message}`)
    }
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'monospace', maxWidth: '600px' }}>
      <h1>Supabase Connection Test</h1>
      
      <div style={{ margin: '20px 0' }}>
        <p>URL: {process.env.NEXT_PUBLIC_SUPABASE_URL}</p>
        <p>Key: {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "SET" : "NOT SET"}</p>
      </div>
      
      <button 
        onClick={testConnection}
        style={{ 
          padding: '10px 20px', 
          backgroundColor: 'green', 
          color: 'white', 
          border: 'none',
          fontSize: '16px'
        }}
      >
        Test Connection
      </button>
      
      {result && (
        <div style={{ 
          margin: '20px 0', 
          padding: '10px', 
          backgroundColor: '#f0f0f0',
          whiteSpace: 'pre-wrap'
        }}>
          {result}
        </div>
      )}
      
      <div style={{ marginTop: '30px' }}>
        <h3>Next Steps:</h3>
        <ul>
          <li><a href="/simple-test" style={{ color: 'blue' }}>Simple JavaScript Test</a></li>
          <li><a href="/signup" style={{ color: 'blue' }}>Try Signup</a></li>
          <li><a href="/login" style={{ color: 'blue' }}>Try Login</a></li>
        </ul>
      </div>
    </div>
  )
}
