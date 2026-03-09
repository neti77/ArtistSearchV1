import { PlatformIcon } from './PlatformIcon';
import { Artist } from '@/types/artist';

export default function ArtistCard({ artist }: { artist: Artist }) {
  return (
    <a 
      href={artist.postUrl} 
      target="_blank" 
      rel="noopener noreferrer"
      className="group block flex flex-col gap-3 p-2 rounded-2xl hover:bg-gray-50 transition-all duration-200"
    >
      {/* THUMBNAIL CONTAINER */}
      <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
        <img 
          src={artist.thumbnailUrl} 
          alt={artist.postTitle}
          className="object-cover w-full h-full group-hover:scale-105 transition duration-500" 
        />
        
        {/* PLATFORM & SUBREDDIT OVERLAY */}
        <div className="absolute top-2 left-2 flex gap-1">
           <div className="bg-black/60 px-2 py-1 rounded-lg backdrop-blur-sm text-[10px] text-white font-medium">
             r/{artist.subreddit || 'art'}
           </div>
        </div>

        <div className="absolute top-2 right-2 bg-black/60 p-1.5 rounded-lg backdrop-blur-sm">
          <PlatformIcon platform={artist.platform} className="w-4 h-4 text-white" />
        </div>
      </div>

      {/* DETAILS SECTION */}
      <div className="flex gap-3 px-1">
        {/* AVATAR (Reddit authors often don't have one, so we show a placeholder) */}
        <div className="flex-shrink-0">
          <img 
            src={artist.avatarUrl || `https://api.dicebear.com/7.x/identicon/svg?seed=${artist.name}`} 
            className="w-9 h-9 rounded-full border border-gray-100 bg-white" 
          />
        </div>

        <div className="flex flex-col">
          <h3 className="font-bold text-sm leading-tight line-clamp-2 group-hover:text-blue-600 transition-colors">
            {artist.postTitle}
          </h3>
          
          <div className="flex items-center gap-1.5 mt-1">
            <p className="text-gray-700 text-xs font-medium">
              {artist.name}
            </p>
            <span className="text-gray-400 text-[10px]">•</span>
            <p className="text-gray-500 text-[11px]">
              {artist.handle}
            </p>
          </div>

          <div className="flex items-center gap-2 text-gray-400 text-[10px] mt-1 uppercase tracking-wider font-semibold">
            <span>{artist.stats?.likes ?? '0'} UPVOTES</span>
            <span>•</span>
            <span>{artist.stats?.date ?? 'Recently'}</span>
          </div>
        </div>
      </div>
    </a>
  );
}