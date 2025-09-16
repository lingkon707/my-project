'use client'

import { useEffect, useState } from 'react'

export default function AccountPage() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetch('/json/users.json')
      .then((res) => res.json())
      .then((data) => setUser(data[0]))
  }, [])

  if (!user) return <div className="p-6">Loading...</div>

  return (
    <div className="min-h-screen p-6 bg-white max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">My Account</h1>
      <div className="space-y-4">
        <p><span className="font-medium">Name:</span> {user.name}</p>
        <p><span className="font-medium">Email:</span> {user.email}</p>
      </div>
    </div>
  )
}
