module.exports=[33432,a=>{"use strict";var b=a.i(87924),c=a.i(72131);a.s(["default",0,function(){let[a,d]=(0,c.useState)("");return(0,b.jsx)("div",{className:"min-h-screen bg-gray-50 p-4",children:(0,b.jsxs)("div",{className:"max-w-2xl mx-auto",children:[(0,b.jsx)("h1",{className:"text-2xl font-bold mb-6",children:"🔧 Environment Debug"}),(0,b.jsxs)("div",{className:"space-y-6",children:[(0,b.jsxs)("div",{className:"bg-white p-6 rounded-lg shadow",children:[(0,b.jsx)("h2",{className:"text-lg font-semibold mb-4",children:"Test Environment Variables"}),(0,b.jsxs)("div",{className:"space-y-4",children:[(0,b.jsx)("button",{onClick:()=>{let a="https://peiavuqvwxzyybnhdsie.supabase.co",b="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBlaWF2dXF2d3h6eXlibmhkc2llIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUzOTY0NjYsImV4cCI6MjA5MDk3MjQ2Nn0.Yn3NuWEdGevIF1JGIReOHsZs1NomG_4GE9ljKqQ3dnQ";console.log("Environment Variables:",{supabaseUrl:a,supabaseAnonKey:b,urlLength:a?.length,keyLength:b?.length,urlStart:a?.substring(0,20),keyStart:b?.substring(0,10)});let c="🔍 Environment Variable Check:\n\n";c+=`✅ NEXT_PUBLIC_SUPABASE_URL is set
   Length: ${a.length} chars
   Starts with: ${a.substring(0,30)}...
`,a.startsWith("https://")?c+="✅ URL format looks correct\n":c+="❌ URL should start with https://\n",c+=`
✅ NEXT_PUBLIC_SUPABASE_ANON_KEY is set
   Length: ${b.length} chars
   Starts with: ${b.substring(0,10)}...
`,b.length<20?c+="❌ Key seems too short\n":c+="✅ Key length looks correct\n",c+="\n🧪 Testing connection...\n",fetch(`${a}/rest/v1/`,{headers:{apikey:b,Authorization:`Bearer ${b}`}}).then(a=>{a.ok?c+="✅ Basic connection successful!\nYour Supabase credentials are working.\n":c+=`❌ Connection failed with status: ${a.status}
Check your Supabase URL and anon key.
`,d(c)}).catch(a=>{d(c+=`❌ Network error: ${a.message}
Check your Supabase URL format.
`)}),d(c+"⏳ Testing connection...")},className:"w-full p-3 bg-blue-500 text-white rounded hover:bg-blue-600",children:"🧪 Test Environment Variables"}),(0,b.jsx)("button",{onClick:()=>{d(`# Example .env.local file
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Where to find these:
# 1. Go to https://supabase.com/dashboard
# 2. Select your project
# 3. Settings → API
# 4. Copy Project URL and Anon Key`)},className:"w-full p-3 bg-green-500 text-white rounded hover:bg-green-600",children:"📋 Show Example .env.local"})]})]}),a&&(0,b.jsxs)("div",{className:"bg-white p-6 rounded-lg shadow",children:[(0,b.jsx)("h2",{className:"text-lg font-semibold mb-4",children:"Results:"}),(0,b.jsx)("pre",{className:"text-sm bg-gray-100 p-4 rounded whitespace-pre-wrap",children:a})]}),(0,b.jsxs)("div",{className:"bg-white p-6 rounded-lg shadow",children:[(0,b.jsx)("h2",{className:"text-lg font-semibold mb-4",children:"Quick Fix Steps:"}),(0,b.jsxs)("ol",{className:"list-decimal list-inside space-y-2 text-sm",children:[(0,b.jsx)("li",{children:"Check your .env.local file exists in project root"}),(0,b.jsx)("li",{children:"Ensure variables start with NEXT_PUBLIC_"}),(0,b.jsx)("li",{children:"Restart the dev server after changing .env.local"}),(0,b.jsx)("li",{children:"Copy values from Supabase Dashboard → Settings → API"})]})]}),(0,b.jsx)("div",{className:"bg-yellow-50 p-4 rounded-lg border border-yellow-200",children:(0,b.jsxs)("p",{className:"text-sm",children:[(0,b.jsx)("strong",{children:"💡 Tip:"})," Environment variables must start with NEXT_PUBLIC_ to be available in the browser!"]})})]})]})})}])}];

//# sourceMappingURL=app_debug-env_page_tsx_0ngswgy._.js.map