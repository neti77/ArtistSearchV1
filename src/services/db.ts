import { createClient } from '@supabase/supabase-js'

export function getDbClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  return createClient(url, key)
}

export async function findArtists(q: string) {
  const supabase = getDbClient()
  // placeholder query
  return []
}
