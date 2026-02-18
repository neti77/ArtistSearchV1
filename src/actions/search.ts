"use server"

import { fetchSocialResults } from "@/services/socialApi";
import { Artist } from "@/types/artist";

export async function performSearch(query: string): Promise<Artist[]> {
  if (!query) return [];
  
  try {
    const results = await fetchSocialResults(query);
    return results;
  } catch (error) {
    console.error("Search Action Error:", error);
    throw new Error("Failed to fetch artists");
  }
}