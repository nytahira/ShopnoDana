import { useState } from 'react';
import { Play, Pause, Heart, Bookmark, Share2, ChevronUp, ChevronDown, Volume2, VolumeX, Repeat } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface Reel {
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
  description: string;
  difficulty: 'সহজ' | 'মাঝারি' | 'কঠিন';
}

const reels: Reel[] = [
  {
    id: '1',
    title: 'দ্বিঘাত সমীকরণ সহজ উপায়ে',
    subject: 'গণিত',
    subjectIcon: '📐',
    topic: 'বীজগণিত',
    duration: '0:45',
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=700&fit=crop',
    teacher: 'করিম স্যার',
    views: '১২.৫k',
    likes: 856,
    description: 'দ্বিঘাত সমীকরণ সমাধানের সবচেয়ে সহজ পদ্ধতি শিখুন মাত্র ৪৫ সেকেন্ডে!',
    difficulty: 'সহজ',
  },
  {
    id: '2',
    title: 'নিউটনের প্রথম সূত্র',
    subject: 'পদার্থবিজ্ঞান',
    subjectIcon: '⚛️',
    topic: 'গতিবিদ্যা',
    duration: '1:20',
    thumbnail: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=700&fit=crop',
    teacher: 'ফাতিমা খাতুন',
    views: '৮.২k',
    likes: 642,
    description: 'নিউটনের প্রথম সূত্র বাস্তব জীবনের উদাহরণ সহ বুঝুন!',
    difficulty: 'মাঝারি',
  },
  {
    id: '3',
    title: 'রাসায়নিক বন্ধনের ধরন',
    subject: 'রসায়ন',
    subjectIcon: '⚗️',
    topic: 'রাসায়নিক বন্ধন',
    duration: '1:00',
    thumbnail: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=700&fit=crop',
    teacher: 'রহিম স্যার',
    views: '৬.৭k',
    likes: 523,
    description: 'আয়নিক ও সমযোজী বন্ধনের পার্থক্য সহজভাবে',
    difficulty: 'সহজ',
  },
  {
    id: '4',
    title: 'কোষ বিভাজন প্রক্রিয়া',
    subject: 'জীববিজ্ঞান',
    subjectIcon: '🧬',
    topic: 'কোষ বিভাজন',
    duration: '1:30',
    thumbnail: 'https://images.unsplash.com/photo-1578496479939-722d9dd1c647?w=400&h=700&fit=crop',
    teacher: 'সালমা ম্যাম',
    views: '১০.৩k',
    likes: 789,
    description: 'মাইটোসিস ও মিয়োসিস বিভাজনের পার্থক্য অ্যানিমেশন সহ',
    difficulty: 'মাঝারি',
  },
  {
    id: '5',
    title: 'English Grammar Tricks',
    subject: 'ইংরেজি',
    subjectIcon: '📚',
    topic: 'Tenses',
    duration: '0:50',
    thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=700&fit=crop',
    teacher: 'জামাল স্যার',
    views: '১৫.১k',
    likes: 1245,
    description: 'Present Perfect Tense এর সহজ ব্যাখ্যা বাংলায়',
    difficulty: 'সহজ',
  },
];

interface EducationalReelsProps {
  onClose?: () => void;
}

export function EducationalReels({ onClose }: EducationalReelsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [likedReels, setLikedReels] = useState<Set<string>>(new Set());
  const [bookmarkedReels, setBookmarkedReels] = useState<Set<string>>(new Set());

  const currentReel = reels[currentIndex];

  const handleNext = () => {
    if (currentIndex < reels.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsPlaying(true);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsPlaying(true);
    }
  };

  const toggleLike = () => {
    const newLiked = new Set(likedReels);
    if (newLiked.has(currentReel.id)) {
      newLiked.delete(currentReel.id);
    } else {
      newLiked.add(currentReel.id);
    }
    setLikedReels(newLiked);
  };

  const toggleBookmark = () => {
    const newBookmarked = new Set(bookmarkedReels);
    if (newBookmarked.has(currentReel.id)) {
      newBookmarked.delete(currentReel.id);
    } else {
      newBookmarked.add(currentReel.id);
    }
    setBookmarkedReels(newBookmarked);
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      {/* Main Reel Container */}
      <div className="relative w-full max-w-md h-full bg-black">
        {/* Video Area */}
        <div className="relative h-full">
          {/* Thumbnail/Video Background */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${currentReel.thumbnail})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
          </div>

          {/* Top Info Bar */}
          <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between z-10">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{currentReel.subjectIcon}</span>
              <div>
                <p className="text-white text-sm">{currentReel.subject}</p>
                <p className="text-white/70 text-xs">{currentReel.topic}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white bg-black/30 hover:bg-black/50 rounded-full w-8 h-8 flex items-center justify-center"
            >
              ✕
            </button>
          </div>

          {/* Center Play/Pause */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="bg-black/30 hover:bg-black/50 text-white rounded-full p-6 transition-all"
            >
              {isPlaying ? (
                <Pause className="w-12 h-12" />
              ) : (
                <Play className="w-12 h-12" />
              )}
            </button>
          </div>

          {/* Bottom Info */}
          <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm">
                  {currentReel.teacher.charAt(0)}
                </div>
                <p className="text-white text-sm">{currentReel.teacher}</p>
                <Badge className="bg-blue-600 text-xs">{currentReel.difficulty}</Badge>
              </div>
              <h3 className="text-white text-lg mb-1">{currentReel.title}</h3>
              <p className="text-white/80 text-sm mb-2">{currentReel.description}</p>
              <div className="flex items-center gap-4 text-white/70 text-xs">
                <span>👁️ {currentReel.views} দেখেছে</span>
                <span>⏱️ {currentReel.duration}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1 bg-white/30 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-300"
                style={{ width: isPlaying ? '60%' : '40%' }}
              />
            </div>
          </div>

          {/* Right Action Buttons */}
          <div className="absolute right-4 bottom-32 flex flex-col gap-6 items-center">
            {/* Like */}
            <button
              onClick={toggleLike}
              className="flex flex-col items-center gap-1 transition-all"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                likedReels.has(currentReel.id)
                  ? 'bg-red-500 text-white scale-110'
                  : 'bg-black/30 text-white hover:bg-black/50'
              } transition-all`}>
                <Heart className={`w-6 h-6 ${likedReels.has(currentReel.id) ? 'fill-current' : ''}`} />
              </div>
              <span className="text-white text-xs">
                {likedReels.has(currentReel.id) ? currentReel.likes + 1 : currentReel.likes}
              </span>
            </button>

            {/* Bookmark */}
            <button
              onClick={toggleBookmark}
              className="flex flex-col items-center gap-1 transition-all"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                bookmarkedReels.has(currentReel.id)
                  ? 'bg-yellow-500 text-white scale-110'
                  : 'bg-black/30 text-white hover:bg-black/50'
              } transition-all`}>
                <Bookmark className={`w-6 h-6 ${bookmarkedReels.has(currentReel.id) ? 'fill-current' : ''}`} />
              </div>
              <span className="text-white text-xs">সংরক্ষণ</span>
            </button>

            {/* Share */}
            <button className="flex flex-col items-center gap-1">
              <div className="w-12 h-12 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-all">
                <Share2 className="w-6 h-6" />
              </div>
              <span className="text-white text-xs">শেয়ার</span>
            </button>

            {/* Replay */}
            <button className="flex flex-col items-center gap-1">
              <div className="w-12 h-12 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-all">
                <Repeat className="w-6 h-6" />
              </div>
              <span className="text-white text-xs">পুনরায়</span>
            </button>
          </div>

          {/* Left Navigation */}
          <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-4">
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                currentIndex === 0
                  ? 'bg-black/20 text-white/40 cursor-not-allowed'
                  : 'bg-black/30 text-white hover:bg-black/50'
              }`}
            >
              <ChevronUp className="w-6 h-6" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === reels.length - 1}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                currentIndex === reels.length - 1
                  ? 'bg-black/20 text-white/40 cursor-not-allowed'
                  : 'bg-black/30 text-white hover:bg-black/50'
              }`}
            >
              <ChevronDown className="w-6 h-6" />
            </button>
          </div>

          {/* Mute Button */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="absolute top-20 right-4 w-10 h-10 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-all"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>

          {/* Reel Counter */}
          <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs">
            {currentIndex + 1} / {reels.length}
          </div>
        </div>
      </div>
    </div>
  );
}
