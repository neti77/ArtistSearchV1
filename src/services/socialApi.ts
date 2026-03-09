// Updated to accept a filter object
export async function fetchSocialResults(query: string, filterSubreddit?: string) {
  // Combine the query with a subreddit filter if one is selected
  const fullQuery = filterSubreddit ? `${query} subreddit:${filterSubreddit}` : query;
  
  const url = `https://www.reddit.com/search.json?q=${encodeURIComponent(fullQuery)}&limit=12&sort=relevance`;

  const response = await fetch(url, {
    headers: {
      "User-Agent": "web:artist-search-app:1.0 (by /u/neti77)"
    }
  });

  if (!response.ok) throw new Error("Search failed");

  const data = await response.json();
  
  return data.data.children.map((child: any) => ({
    id: child.data.id,
    name: child.data.author,
    handle: `u/${child.data.author}`,
    postTitle: child.data.title,
    // THE REDIRECT LINK:
    postUrl: `https://www.reddit.com${child.data.permalink}`,
    thumbnailUrl: child.data.thumbnail.startsWith('http') ? child.data.thumbnail : "/placeholder.jpg",
    platform: "Reddit",
    stats: {
      likes: child.data.ups.toString(),
      date: new Date(child.data.created_utc * 1000).toLocaleDateString()
    }
  }));
}