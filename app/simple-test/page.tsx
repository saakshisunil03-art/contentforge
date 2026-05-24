"use client"

export default function SimpleTestPage() {
  return (
    <div style={{ padding: '20px', fontFamily: 'monospace' }}>
      <h1>Simple Test Page</h1>
      <p>Environment Variables:</p>
      <p>NEXT_PUBLIC_SUPABASE_URL: {process.env.NEXT_PUBLIC_SUPABASE_URL ? "SET" : "NOT SET"}</p>
      <p>NEXT_PUBLIC_SUPABASE_ANON_KEY: {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "SET" : "NOT SET"}</p>
      
      <br />
      <button 
        onClick={() => alert('JavaScript working!')}
        style={{ padding: '10px', backgroundColor: 'blue', color: 'white', border: 'none' }}
      >
        Test JavaScript
      </button>
      
      <br /><br />
      <a href="/signup" style={{ color: 'blue' }}>Go to Signup</a>
      <br />
      <a href="/login" style={{ color: 'blue' }}>Go to Login</a>
    </div>
  )
}
