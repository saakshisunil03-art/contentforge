(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,99889,e=>{"use strict";var s=e.i(43476),t=e.i(71645);e.s(["default",0,function(){let[e,n]=(0,t.useState)("");return(0,s.jsx)("div",{className:"min-h-screen bg-gray-50 p-4",children:(0,s.jsxs)("div",{className:"max-w-2xl mx-auto",children:[(0,s.jsx)("h1",{className:"text-2xl font-bold mb-6",children:"🔧 Environment Debug"}),(0,s.jsxs)("div",{className:"space-y-6",children:[(0,s.jsxs)("div",{className:"bg-white p-6 rounded-lg shadow",children:[(0,s.jsx)("h2",{className:"text-lg font-semibold mb-4",children:"Test Environment Variables"}),(0,s.jsxs)("div",{className:"space-y-4",children:[(0,s.jsx)("button",{onClick:()=>{let e="https://peiavuqvwxzyybnhdsie.supabase.co",s="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBlaWF2dXF2d3h6eXlibmhkc2llIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUzOTY0NjYsImV4cCI6MjA5MDk3MjQ2Nn0.Yn3NuWEdGevIF1JGIReOHsZs1NomG_4GE9ljKqQ3dnQ";console.log("Environment Variables:",{supabaseUrl:e,supabaseAnonKey:s,urlLength:e?.length,keyLength:s?.length,urlStart:e?.substring(0,20),keyStart:s?.substring(0,10)});let t="🔍 Environment Variable Check:\n\n";t+=`✅ NEXT_PUBLIC_SUPABASE_URL is set
   Length: ${e.length} chars
   Starts with: ${e.substring(0,30)}...
`,e.startsWith("https://")?t+="✅ URL format looks correct\n":t+="❌ URL should start with https://\n",t+=`
✅ NEXT_PUBLIC_SUPABASE_ANON_KEY is set
   Length: ${s.length} chars
   Starts with: ${s.substring(0,10)}...
`,s.length<20?t+="❌ Key seems too short\n":t+="✅ Key length looks correct\n",t+="\n🧪 Testing connection...\n",fetch(`${e}/rest/v1/`,{headers:{apikey:s,Authorization:`Bearer ${s}`}}).then(e=>{e.ok?t+="✅ Basic connection successful!\nYour Supabase credentials are working.\n":t+=`❌ Connection failed with status: ${e.status}
Check your Supabase URL and anon key.
`,n(t)}).catch(e=>{n(t+=`❌ Network error: ${e.message}
Check your Supabase URL format.
`)}),n(t+"⏳ Testing connection...")},className:"w-full p-3 bg-blue-500 text-white rounded hover:bg-blue-600",children:"🧪 Test Environment Variables"}),(0,s.jsx)("button",{onClick:()=>{n(`# Example .env.local file
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Where to find these:
# 1. Go to https://supabase.com/dashboard
# 2. Select your project
# 3. Settings → API
# 4. Copy Project URL and Anon Key`)},className:"w-full p-3 bg-green-500 text-white rounded hover:bg-green-600",children:"📋 Show Example .env.local"})]})]}),e&&(0,s.jsxs)("div",{className:"bg-white p-6 rounded-lg shadow",children:[(0,s.jsx)("h2",{className:"text-lg font-semibold mb-4",children:"Results:"}),(0,s.jsx)("pre",{className:"text-sm bg-gray-100 p-4 rounded whitespace-pre-wrap",children:e})]}),(0,s.jsxs)("div",{className:"bg-white p-6 rounded-lg shadow",children:[(0,s.jsx)("h2",{className:"text-lg font-semibold mb-4",children:"Quick Fix Steps:"}),(0,s.jsxs)("ol",{className:"list-decimal list-inside space-y-2 text-sm",children:[(0,s.jsx)("li",{children:"Check your .env.local file exists in project root"}),(0,s.jsx)("li",{children:"Ensure variables start with NEXT_PUBLIC_"}),(0,s.jsx)("li",{children:"Restart the dev server after changing .env.local"}),(0,s.jsx)("li",{children:"Copy values from Supabase Dashboard → Settings → API"})]})]}),(0,s.jsx)("div",{className:"bg-yellow-50 p-4 rounded-lg border border-yellow-200",children:(0,s.jsxs)("p",{className:"text-sm",children:[(0,s.jsx)("strong",{children:"💡 Tip:"})," Environment variables must start with NEXT_PUBLIC_ to be available in the browser!"]})})]})]})})}])}]);