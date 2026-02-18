import { Artist } from "@/types/artist";

const MOCK_DATA: Artist[] = [
  { 
    id: '1', 
    name: 'Elena Vizier', 
    platform: 'Instagram', 
    handle: '@elena_art', 
    thumbnailUrl: 'https://picsum.photos/400/300', 
    avatarUrl: 'https://i.pravatar.cc/150?u=elena',
    postTitle: 'Cyberpunk Cityscape Study',
    stats: { likes: '1.2k', date: '2 days ago' }, // <--- THIS MUST BE HERE
    tags: ['digital', 'cyberpunk'], 
    postUrl: '#' 
  },
  { 
    id: '2', 
    name: 'Marcus Stone', 
    platform: 'TikTok', 
    handle: '@mstone_sculpts', 
    thumbnailUrl: 'https://picsum.photos/400/301', 
    avatarUrl: 'https://i.pravatar.cc/150?u=marcus',
    postTitle: '3D Sculpting a Dragon',
    stats: { likes: '850', date: '5h ago' },      // <--- AND HERE
    tags: ['3d', 'sculpture'], 
    postUrl: '#' 
  }
];
export async function fetchSocialResults(query: string): Promise<Artist[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const searchTerm = query.toLowerCase().trim();

  if (!searchTerm) return [];

  return MOCK_DATA.filter((artist) => {
    return (
      artist.name.toLowerCase().includes(searchTerm) ||
      artist.handle.toLowerCase().includes(searchTerm) ||
      artist.postTitle.toLowerCase().includes(searchTerm) ||
      artist.tags.some((tag) => tag.toLowerCase().includes(searchTerm))
    );
  });
}