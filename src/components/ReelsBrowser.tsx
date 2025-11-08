import { useState } from 'react';
import { Play, Clock, Eye, Heart, Zap } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface ReelPreview {
  id: string;
  title: string;
  subject: string;
  subjectIcon: string;
  topic: string;
  duration: string;
  thumbnail: string;
  teacher: string;
  views: string;
  likes: number;
  isNew?: boolean;
  isTrending?: boolean;
}

const allReels: ReelPreview[] = [
  {
    id: '1',
    title: 'দ্বিঘাত সমীকরণ সহজ উপায়ে',
    subject: 'গণিত',
    subjectIcon: '📐',
    topic: 'বীজগণিত',
    duration: '0:45',
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=300&h=400&fit=crop',
    teacher: 'করিম স্যার',
    views: '১২.৫k',
    likes: 856,
    isTrending: true,
  },
  {
    id: '2',
    title: 'নিউটনের প্রথম সূত্র',
    subject: 'পদার্থবিজ্ঞান',
    subjectIcon: '⚛️',
    topic: 'গতিবিদ্যা',
    duration: '1:20',
    thumbnail: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=300&h=400&fit=crop',
    teacher: 'ফাতিমা খাতুন',
    views: '৮.২k',
    likes: 642,
    isNew: true,
  },
  {
    id: '3',
    title: 'রাসায়নিক বন্ধনের ধরন',
    subject: 'রসায়ন',
    subjectIcon: '⚗️',
    topic: 'রাসায়নিক বন্ধন',
    duration: '1:00',
    thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=300&h=400&fit=crop',
    teacher: 'রহিম স্যার',
    views: '৬.৭k',
    likes: 523,
  },
  {
    id: '4',
    title: 'কোষ বিভাজন প্রক্রিয়া',
    subject: 'জীববিজ্ঞান',
    subjectIcon: '🧬',
    topic: 'কোষ বিভাজন',
    duration: '1:30',
    thumbnail: 'https://images.unsplash.com/photo-1578496479939-722d9dd1c647?w=300&h=400&fit=crop',
    teacher: 'সালমা ম্যাম',
    views: '১০.৩k',
    likes: 789,
    isTrending: true,
  },
  {
    id: '5',
    title: 'English Grammar Tricks',
    subject: 'ইংরেজি',
    subjectIcon: '📚',
    topic: 'Tenses',
    duration: '0:50',
    thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=300&h=400&fit=crop',
    teacher: 'জামাল স্যার',
    views: '১৫.১k',
    likes: 1245,
    isTrending: true,
    isNew: true,
  },
  {
    id: '6',
    title: 'প্রোগ্রামিং বেসিক',
    subject: 'আইসিটি',
    subjectIcon: '💻',
    topic: 'Python',
    duration: '1:15',
    thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=300&h=400&fit=crop',
    teacher: 'তানভীর স্যার',
    views: '৯.৮k',
    likes: 712,
    isNew: true,
  },
  {
    id: '7',
    title: 'সম্ভাবনা তত্ত্ব সহজে',
    subject: 'গণিত',
    subjectIcon: '📐',
    topic: 'পরিসংখ্যান',
    duration: '1:05',
    thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=300&h=400&fit=crop',
    teacher: 'করিম স্যার',
    views: '৭.৩k',
    likes: 589,
  },
  {
    id: '8',
    title: 'আলোর প্রতিফলন',
    subject: 'পদার্থবিজ্ঞান',
    subjectIcon: '⚛️',
    topic: 'আলোকবিদ্যা',
    duration: '0:55',
    thumbnail: 'https://images.unsplash.com/photo-1530697845663-98c02df1095a?w=300&h=400&fit=crop',
    teacher: 'ফাতিমা খাতুন',
    views: '১১.২k',
    likes: 923,
    isTrending: true,
  },
];

interface ReelsBrowserProps {
  onReelClick: () => void;
}

export function ReelsBrowser({ onReelClick }: ReelsBrowserProps) {
  const [selectedSubject, setSelectedSubject] = useState<string>('all');

  const subjects = [
    { id: 'all', name: 'সব', icon: '🎯' },
    { id: 'math', name: 'গণিত', icon: '📐' },
    { id: 'physics', name: 'পদার্থবিজ্ঞান', icon: '⚛️' },
    { id: 'chemistry', name: 'রসায়ন', icon: '⚗️' },
    { id: 'biology', name: 'জীববিজ্ঞান', icon: '🧬' },
    { id: 'english', name: 'ইংরেজি', icon: '📚' },
    { id: 'ict', name: 'আইসিটি', icon: '💻' },
  ];

  const filteredReels = selectedSubject === 'all' 
    ? allReels 
    : allReels.filter(reel => {
        const subjectMap: Record<string, string> = {
          'math': 'গণিত',
          'physics': 'পদার্থবিজ্ঞান',
          'chemistry': 'রসায়ন',
          'biology': 'জীববিজ্ঞান',
          'english': 'ইংরেজি',
          'ict': 'আইসিটি',
        };
        return reel.subject === subjectMap[selectedSubject];
      });

  const trendingReels = allReels.filter(reel => reel.isTrending);
  const newReels = allReels.filter(reel => reel.isNew);

  const ReelCard = ({ reel }: { reel: ReelPreview }) => (
    <div
      onClick={onReelClick}
      className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all hover:scale-105"
    >
      <div className="aspect-[9/16] bg-gray-200">
        <img
          src={reel.thumbnail}
          alt={reel.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex gap-2">
          {reel.isNew && (
            <Badge className="bg-green-600 text-xs">নতুন</Badge>
          )}
          {reel.isTrending && (
            <Badge className="bg-red-600 text-xs flex items-center gap-1">
              <Zap className="w-3 h-3" />
              ট্রেন্ডিং
            </Badge>
          )}
        </div>

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
            <Play className="w-8 h-8 text-blue-600 ml-1" />
          </div>
        </div>

        {/* Info */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">{reel.subjectIcon}</span>
            <Badge variant="secondary" className="text-xs">{reel.subject}</Badge>
          </div>
          <h3 className="text-white text-sm mb-1 line-clamp-2">{reel.title}</h3>
          <p className="text-white/70 text-xs mb-2">{reel.topic}</p>
          
          <div className="flex items-center justify-between text-white/80 text-xs">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                {reel.views}
              </span>
              <span className="flex items-center gap-1">
                <Heart className="w-3 h-3" />
                {reel.likes}
              </span>
            </div>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {reel.duration}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-gray-900 flex items-center gap-2">
            <Play className="w-6 h-6 text-blue-600" />
            শিক্ষামূলক শর্টস
          </h2>
          <p className="text-sm text-gray-600">দ্রুত শেখার জন্য ছোট ভিডিও</p>
        </div>
      </div>

      {/* Subject Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {subjects.map((subject) => (
          <button
            key={subject.id}
            onClick={() => setSelectedSubject(subject.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
              selectedSubject === subject.id
                ? 'bg-blue-600 text-white shadow-lg scale-105'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span>{subject.icon}</span>
            <span className="text-sm">{subject.name}</span>
          </button>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">সব</TabsTrigger>
          <TabsTrigger value="trending">ট্রেন্ডিং</TabsTrigger>
          <TabsTrigger value="new">নতুন</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredReels.map((reel) => (
              <ReelCard key={reel.id} reel={reel} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="trending" className="mt-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {trendingReels.map((reel) => (
              <ReelCard key={reel.id} reel={reel} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="new" className="mt-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {newReels.map((reel) => (
              <ReelCard key={reel.id} reel={reel} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
