"use client"

import { useState, useEffect } from "react"

export default function UserTestPage() {
  const [userData, setUserData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUserData()
  }, [])

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/auth/user')
      const data = await response.json()
      
      if (response.ok) {
        setUserData(data)
      } else {
        setUserData({ error: data.error })
      }
    } catch (error) {
      setUserData({ error: error.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'monospace' }}>
      <h1>User Data Test</h1>
      
      {loading && <p>Loading...</p>}
      
      {userData && (
        <div style={{ backgroundColor: '#f5f5f5', padding: '15px', borderRadius: '5px' }}>
          {userData.error ? (
            <div>
              <p><strong>Error:</strong> {userData.error}</p>
            </div>
          ) : (
            <div>
              <h3>✅ User Data Found:</h3>
              <p><strong>ID:</strong> {userData.user.id}</p>
              <p><strong>Email:</strong> {userData.user.email}</p>
              <p><strong>Name:</strong> {userData.user.name}</p>
              <p><strong>Avatar:</strong> {userData.user.avatar_url || 'None'}</p>
            </div>
          )}
        </div>
      )}
      
      <div style={{ marginTop: '20px' }}>
        <a href="/dashboard" style={{ color: 'blue', display: 'block', margin: '5px 0' }}>→ Go to Dashboard</a>
        <a href="/plain-signup" style={{ color: 'blue', display: 'block', margin: '5px 0' }}>→ Test Plain Signup</a>
      </div>
    </div>
  )
}
