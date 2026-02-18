'use client'
import { useState } from 'react'

export default function SearchBar({ onSearch }: { onSearch?: (q: string) => void }) {
  const [q, setQ] = useState('')
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSearch?.(q)
      }}
      className="flex gap-2"
    >
      <input className="border p-2 flex-1" value={q} onChange={(e) => setQ(e.target.value)} />
      <button className="bg-blue-600 text-white px-4 py-2">Search</button>
    </form>
  )
}
