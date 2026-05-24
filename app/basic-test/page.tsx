"use client"

export default function BasicTestPage() {
  const handleClick = () => {
    alert("Button clicked!")
  }

  return (
    <div>
      <h1>Basic Test</h1>
      <p>URL: {process.env.NEXT_PUBLIC_SUPABASE_URL || "NOT SET"}</p>
      <button onClick={handleClick}>Click Me</button>
    </div>
  )
}
