import { Instagram, Twitter, Music2, Brush, Share2 } from 'lucide-react';

interface Props {
  platform: string;
  className?: string;
}

export const PlatformIcon = ({ platform, className }: Props) => {
  // Mapping the string from your "database" to the actual Lucide component
  switch (platform.toLowerCase()) {
    case 'instagram':
      return <Instagram className={className} />;
    case 'x':
    case 'twitter':
      return <Twitter className={className} />;
    case 'tiktok':
      return <Music2 className={className} />; // Lucide uses Music2 for TikTok vibes
    case 'artstation':
      return <Brush className={className} />;
    default:
      return <Share2 className={className} />; // Fallback icon
  }
};
