import { PlatformIcon } from './PlatformIcon';
import { Artist } from '@/types/artist';

export default function ArtistCard({ artist }: { artist: Artist }) {
  return (
    <div className="group flex flex-col gap-3">
      {/* THUMBNAIL */}
      <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-200">
        <img 
          src={artist.thumbnailUrl} 
          alt={artist.postTitle}
          className="object-cover w-full h-full hover:scale-105 transition duration-300" 
        />
        {/* PLATFORM ICON OVERLAY */}
        <div className="absolute top-2 right-2 bg-black/60 p-1.5 rounded-lg backdrop-blur-sm">
          <PlatformIcon platform={artist.platform} className="w-4 h-4 text-white" />
        </div>
      </div>
<p className="text-gray-600 text-xs mt-1">
  {artist.name}
</p>
<div className="flex items-center gap-2 text-gray-400 text-[11px] mt-0.5">
  {/* The ?. checks if stats exists before trying to read likes */}
  <span>{artist.stats?.likes ?? '0'} likes</span> 
  <span>•</span>
  <span>{artist.stats?.date ?? 'Just now'}</span>
</div>
      {/* DETAILS */}
      <div className="flex gap-3 px-1">
        <img src={artist.avatarUrl} className="w-10 h-10 rounded-full border border-gray-100" />
        <div className="flex flex-col">
          <h3 className="font-bold text-sm leading-tight line-clamp-2">
            {artist.postTitle}
          </h3>
          <p className="text-gray-600 text-xs mt-1">
            {artist.name} {/* Ensure this matches your MOCK_DATA key! */}
          </p>
          <div className="flex items-center gap-2 text-gray-400 text-[11px] mt-0.5">
            <span>{artist.stats.likes} likes</span>
            <span>•</span>
            <span>{artist.stats.date}</span>
          </div>
        </div>
      </div>
    </div>
  );
}