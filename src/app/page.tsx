"use client" // <--- CRITICAL: This allows useState to work

import { useState } from 'react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/Button"
import { Loader2, Search } from "lucide-react"
import { performSearch } from '@/actions/search'
import { Artist } from '@/types/artist'
import ArtistCard from '@/components/artist/ArtistCard'

export default function SearchPage() {
  // 1. DEFINING THE MISSING PIECES
  const [query, setQuery] = useState('')           // This is your "query"
  const [results, setResults] = useState<Artist[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // 2. THE SEARCH LOGIC
  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (!query) return

    setIsLoading(true)
    try {
      const data = await performSearch(query)
      setResults(data)
    } catch (error) {
      console.error("Search failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="container mx-auto px-4 py-10">
      <div className="flex flex-col items-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight mb-6">Artist Finder</h1>
        
        {/* THE SEARCH BAR AREA */}
        <div className="flex w-full max-w-sm items-center space-x-2">
          <Input 
            type="text" 
            placeholder="Keywords (e.g. watercolor)" 
            value={query}                                // <--- Connects to query
            onChange={(e) => setQuery(e.target.value)}   // <--- Connects to setQuery
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <Button onClick={() => handleSearch()} disabled={isLoading}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
            Search
          </Button>
        </div>
      </div>

      {/* RESULTS SECTION */}
      {results.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      ) : (
        !isLoading && query && <p className="text-center text-muted-foreground">No artists found for "{query}"</p>
      )}
    </main>
  )
}