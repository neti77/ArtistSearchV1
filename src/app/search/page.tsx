'use client'
import { useState } from 'react'

export default function SearchPage() {
  const [results, setResults] = useState<any[]>([])

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold">Results</h2>
      <div className="mt-4">
        {results.length === 0 ? (
          <p className="text-sm text-gray-500">No results yet.</p>
        ) : (
          results.map((r) => <div key={r.id}>{r.name}</div>)
        )}
      </div>
    </div>
  )
}
