"use client"

export default function ButtonTestPage() {
  const handleClick = () => {
    alert("Button is working! JavaScript is functional.")
  }

  const handleConsole = () => {
    console.log("Test button clicked at:", new Date().toLocaleTimeString())
    alert("Check browser console for timestamp")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-2xl font-bold mb-6">Button Functionality Test</h1>
        
        <div className="space-y-4">
          <button
            onClick={handleClick}
            className="w-full p-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-lg font-medium"
          >
            Click Me - Test Alert
          </button>

          <button
            onClick={handleConsole}
            className="w-full p-4 bg-green-500 text-white rounded-lg hover:bg-green-600 text-lg font-medium"
          >
            Click Me - Console Log
          </button>

          <div className="p-4 bg-gray-100 rounded-lg">
            <h3 className="font-medium mb-2">Instructions:</h3>
            <ol className="text-sm space-y-1 list-decimal list-inside">
              <li>Click the blue button - should show alert</li>
              <li>Click the green button - should log to console</li>
              <li>Open browser console (F12) to see logs</li>
              <li>If both work, JavaScript is functioning</li>
            </ol>
          </div>

          <div className="text-sm space-y-2">
            <a href="/signup" className="block text-blue-500 hover:underline">→ Try Original Signup</a>
            <a href="/debug-signup" className="block text-blue-500 hover:underline">→ Debug Signup</a>
            <a href="/minimal-signup" className="block text-blue-500 hover:underline">→ Minimal Signup</a>
          </div>
        </div>
      </div>
    </div>
  )
}
