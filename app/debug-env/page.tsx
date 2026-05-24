"use client"

import { useState } from "react"

export default function DebugEnvPage() {
  const [testResult, setTestResult] = useState("")

  const testEnvironment = () => {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    console.log("Environment Variables:", {
      supabaseUrl,
      supabaseAnonKey,
      urlLength: supabaseUrl?.length,
      keyLength: supabaseAnonKey?.length,
      urlStart: supabaseUrl?.substring(0, 20),
      keyStart: supabaseAnonKey?.substring(0, 10)
    })

    let result = "🔍 Environment Variable Check:\n\n"
    
    if (!supabaseUrl) {
      result += "❌ NEXT_PUBLIC_SUPABASE_URL is not set\n"
      result += "Fix: Add it to your .env.local file\n\n"
    } else {
      result += `✅ NEXT_PUBLIC_SUPABASE_URL is set\n`
      result += `   Length: ${supabaseUrl.length} chars\n`
      result += `   Starts with: ${supabaseUrl.substring(0, 30)}...\n`
      
      if (!supabaseUrl.startsWith('https://')) {
        result += "❌ URL should start with https://\n"
      } else {
        result += "✅ URL format looks correct\n"
      }
      result += "\n"
    }

    if (!supabaseAnonKey) {
      result += "❌ NEXT_PUBLIC_SUPABASE_ANON_KEY is not set\n"
      result += "Fix: Add it to your .env.local file\n\n"
    } else {
      result += `✅ NEXT_PUBLIC_SUPABASE_ANON_KEY is set\n`
      result += `   Length: ${supabaseAnonKey.length} chars\n`
      result += `   Starts with: ${supabaseAnonKey.substring(0, 10)}...\n`
      
      if (supabaseAnonKey.length < 20) {
        result += "❌ Key seems too short\n"
      } else {
        result += "✅ Key length looks correct\n"
      }
      result += "\n"
    }

    if (supabaseUrl && supabaseAnonKey) {
      result += "🧪 Testing connection...\n"
      
      // Test basic fetch
      fetch(`${supabaseUrl}/rest/v1/`, {
        headers: {
          'apikey': supabaseAnonKey,
          'Authorization': `Bearer ${supabaseAnonKey}`
        }
      })
      .then(response => {
        if (response.ok) {
          result += "✅ Basic connection successful!\n"
          result += "Your Supabase credentials are working.\n"
        } else {
          result += `❌ Connection failed with status: ${response.status}\n`
          result += "Check your Supabase URL and anon key.\n"
        }
        setTestResult(result)
      })
      .catch(error => {
        result += `❌ Network error: ${error.message}\n`
        result += "Check your Supabase URL format.\n"
        setTestResult(result)
      })
      
      setTestResult(result + "⏳ Testing connection...")
    } else {
      setTestResult(result)
    }
  }

  const showExample = () => {
    const example = `# Example .env.local file
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Where to find these:
# 1. Go to https://supabase.com/dashboard
# 2. Select your project
# 3. Settings → API
# 4. Copy Project URL and Anon Key`
    
    setTestResult(example)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">🔧 Environment Debug</h1>
        
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-4">Test Environment Variables</h2>
            <div className="space-y-4">
              <button
                onClick={testEnvironment}
                className="w-full p-3 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                🧪 Test Environment Variables
              </button>
              
              <button
                onClick={showExample}
                className="w-full p-3 bg-green-500 text-white rounded hover:bg-green-600"
              >
                📋 Show Example .env.local
              </button>
            </div>
          </div>

          {testResult && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold mb-4">Results:</h2>
              <pre className="text-sm bg-gray-100 p-4 rounded whitespace-pre-wrap">
                {testResult}
              </pre>
            </div>
          )}

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-semibold mb-4">Quick Fix Steps:</h2>
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li>Check your .env.local file exists in project root</li>
              <li>Ensure variables start with NEXT_PUBLIC_</li>
              <li>Restart the dev server after changing .env.local</li>
              <li>Copy values from Supabase Dashboard → Settings → API</li>
            </ol>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
            <p className="text-sm"><strong>💡 Tip:</strong> Environment variables must start with NEXT_PUBLIC_ to be available in the browser!</p>
          </div>
        </div>
      </div>
    </div>
  )
}
