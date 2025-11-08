import { Play, Clock, Eye, Zap } from 'lucide-react';
import { Badge } from './ui/badge';

interface FeaturedReelsProps {
  onReelClick: () => void;
}

const featuredReels = [
  {
    id: '1',
    title: 'দ্বিঘাত সমীকরণ',
    subject: 'গণিত',
    icon: '📐',
    duration: '0:45',
    views: '১২.৫k',
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=200&h=300&fit=crop',
    isTrending: true,
  },
  {
    id: '2',
    title: 'নিউটনের সূত্র',
    subject: 'পদার্থবিজ্ঞান',
    icon: '⚛️',
    duration: '1:20',
    views: '৮.২k',
    thumbnail: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=200&h=300&fit=crop',
    isTrending: false,
  },
  {
    id: '3',
    title: 'কোষ বিভাজন',
    subject: 'জীববিজ্ঞান',
    icon: '🧬',
    duration: '1:30',
    views: '১০.৩k',
    thumbnail: 'https://images.unsplash.com/photo-1578496479939-722d9dd1c647?w=200&h=300&fit=crop',
    isTrending: true,
  },
];

export function FeaturedReels({ onReelClick }: FeaturedReelsProps) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
      {featuredReels.map((reel) => (
        <div
          key={reel.id}
          onClick={onReelClick}
          className="relative flex-shrink-0 w-36 cursor-pointer group"
        >
          <div className="relative overflow-hidden rounded-lg aspect-[9/16] bg-gray-200 shadow-lg group-hover:shadow-2xl transition-all">
            <img
              src={reel.thumbnail}
              alt={reel.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
            
            {/* Play Icon */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                <Play className="w-6 h-6 text-blue-600 ml-1" />
              </div>
            </div>

            {/* Badges */}
            <div className="absolute top-2 left-2 flex flex-col gap-1">
              {reel.isTrending && (
                <Badge className="bg-red-600 text-xs flex items-center gap-1 w-fit">
                  <Zap className="w-3 h-3" />
                </Badge>
              )}
              <span className="text-lg">{reel.icon}</span>
            </div>

            {/* Info */}
            <div className="absolute bottom-0 left-0 right-0 p-2">
              <h4 className="text-white text-sm mb-1 line-clamp-2">{reel.title}</h4>
              <div className="flex items-center justify-between text-white/80 text-xs">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {reel.duration}
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  {reel.views}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {/* View All Card */}
      <div
        onClick={onReelClick}
        className="relative flex-shrink-0 w-36 cursor-pointer group"
      >
        <div className="relative overflow-hidden rounded-lg aspect-[9/16] bg-gradient-to-br from-pink-500 to-purple-600 shadow-lg group-hover:shadow-2xl transition-all flex items-center justify-center">
          <div className="text-center text-white">
            <Play className="w-12 h-12 mx-auto mb-2" />
            <p className="text-sm">আরও দেখুন</p>
            <p className="text-xs text-white/80 mt-1">৫+ শর্টস</p>
          </div>
        </div>
      </div>
    </div>
  );
}
