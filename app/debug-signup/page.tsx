"use client"

export default function DebugSignupPage() {
  const handleTestClick = () => {
    alert("Button clicked!")
  }

  const handleConsoleLog = () => {
    console.log("Environment variables:", {
      url: process.env.NEXT_PUBLIC_SUPABASE_URL ? "SET" : "NOT SET",
      key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "SET" : "NOT SET"
    })
    alert("Check console for environment variables")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-2xl font-bold mb-6">Debug Signup</h1>
        
        <div className="space-y-4">
          <button
            onClick={handleTestClick}
            className="w-full p-3 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Test Button Click
          </button>

          <button
            onClick={handleConsoleLog}
            className="w-full p-3 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Check Environment Variables
          </button>

          <div className="p-3 bg-gray-100 rounded text-sm">
            <p><strong>Environment Status:</strong></p>
            <p>NEXT_PUBLIC_SUPABASE_URL: {process.env.NEXT_PUBLIC_SUPABASE_URL ? "✅" : "❌"}</p>
            <p>NEXT_PUBLIC_SUPABASE_ANON_KEY: {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "✅" : "❌"}</p>
          </div>

          <div className="text-sm text-gray-600">
            <p>If the test button works, then JavaScript is working.</p>
            <p>If not, there's a fundamental issue with the app.</p>
          </div>

          <div className="space-y-2 text-sm">
            <a href="/" className="block text-blue-500 hover:underline">← Home</a>
            <a href="/signup" className="block text-blue-500 hover:underline">→ Original Signup</a>
          </div>
        </div>
      </div>
    </div>
  )
}
