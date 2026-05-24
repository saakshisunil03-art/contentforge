"use client"

export default function SetupGuidePage() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">🚀 ContentForge Setup Guide</h1>
        
        <div className="space-y-8">
          {/* Database Setup */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">1. Database Setup</h2>
            <div className="space-y-4">
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
                <p className="text-sm"><strong>⚠️ Required:</strong> The database tables don't exist yet.</p>
              </div>
              
              <div className="space-y-2">
                <h3 className="font-medium">Steps to fix:</h3>
                <ol className="list-decimal list-inside space-y-2 text-sm">
                  <li>Go to your <a href="https://supabase.com/dashboard" target="_blank" className="text-blue-500 underline">Supabase Dashboard</a></li>
                  <li>Select your project</li>
                  <li>Navigate to "SQL Editor" in the sidebar</li>
                  <li>Click "New query"</li>
                  <li>Copy and paste the SQL from <code className="bg-gray-100 px-1">lib/supabase/schema.sql</code></li>
                  <li>Click "Run" to execute the schema</li>
                </ol>
              </div>

              <div className="p-3 bg-gray-100 rounded text-sm">
                <strong>SQL Schema Location:</strong> <code>lib/supabase/schema.sql</code>
              </div>
            </div>
          </div>

          {/* OAuth Setup */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">2. OAuth Setup (Optional)</h2>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded">
                <p className="text-sm"><strong>For Google/GitHub login:</strong> Configure OAuth providers</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium">Google OAuth:</h3>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Go to <a href="https://console.cloud.google.com" target="_blank" className="text-blue-500 underline">Google Cloud Console</a></li>
                    <li>Create OAuth 2.0 credentials</li>
                    <li>Set redirect URI: <code>https://your-project-ref.supabase.co/auth/v1/callback</code></li>
                    <li>Copy Client ID & Secret to Supabase</li>
                  </ol>
                </div>

                <div>
                  <h3 className="font-medium">GitHub OAuth:</h3>
                  <ol className="list-decimal list-inside space-y-1 text-sm">
                    <li>Go to <a href="https://github.com/settings/developers" target="_blank" className="text-blue-500 underline">GitHub Developer Settings</a></li>
                    <li>Create new OAuth App</li>
                    <li>Set callback URL: <code>https://your-project-ref.supabase.co/auth/v1/callback</code></li>
                    <li>Copy Client ID & Secret to Supabase</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          {/* Test After Setup */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">3. Test After Setup</h2>
            <div className="space-y-4">
              <p className="text-sm">After completing the setup above:</p>
              
              <div className="space-y-2">
                <a href="/signup" className="block p-3 bg-green-50 border border-green-200 rounded text-green-700 hover:bg-green-100">
                  ✅ Try Email Signup
                </a>
                <a href="/login" className="block p-3 bg-blue-50 border border-blue-200 rounded text-blue-700 hover:bg-blue-100">
                  ✅ Try Email Login
                </a>
                <a href="/button-test" className="block p-3 bg-purple-50 border border-purple-200 rounded text-purple-700 hover:bg-purple-100">
                  🧪 Test JavaScript
                </a>
              </div>
            </div>
          </div>

          {/* Quick Fix */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">4. Quick Test (Email Only)</h2>
            <p className="text-sm mb-4">You can test email signup without OAuth:</p>
            <div className="p-4 bg-gray-50 rounded">
              <ul className="text-sm space-y-1">
                <li>✅ Email signup works after database setup</li>
                <li>✅ Email login works after database setup</li>
                <li>❌ Google/GitHub need OAuth configuration</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded">
          <p className="text-sm"><strong>Next Steps:</strong> Complete the database setup first, then test email signup/login. OAuth can be configured later.</p>
        </div>
      </div>
    </div>
  )
}
