// src/types/artist.d.ts
export interface Artist {  // <--- Make sure "export" is here
  id: string;
  name: string;
  handle: string;
  avatarUrl: string;
  postTitle: string;
  thumbnailUrl: string;
  platform: 'Instagram' | 'X' | 'TikTok' | 'ArtStation';
  postUrl: string;
  stats: {
    likes: string;
    date: string;
  };
  tags: string[];
}
export interface Artist {
  // ... existing fields
  subreddit?: string; 
}