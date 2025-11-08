import { useState } from 'react';
import { User } from '../App';
import { Book, Calendar, MessageSquare, Award, Download, Clock, TrendingUp, Target, Bell, Play } from 'lucide-react';
import { SubjectCard } from './SubjectCard';
import { ProgressTracker } from './ProgressTracker';
import { NotificationPanel } from './NotificationPanel';
import { DailyReport } from './DailyReport';
import { GuidedLearning } from './GuidedLearning';
import { ReelsBrowser } from './ReelsBrowser';
import { EducationalReels } from './EducationalReels';
import { FeaturedReels } from './FeaturedReels';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface StudentDashboardProps {
  user: User;
  isOnline: boolean;
}

const subjects = [
  { id: '1', name: 'জীববিজ্ঞান', nameEn: 'Biology', color: 'bg-green-500', icon: '🧬', progress: 68 },
  { id: '2', name: 'রসায়ন', nameEn: 'Chemistry', color: 'bg-purple-500', icon: '⚗️', progress: 54 },
  { id: '3', name: 'পদার্থবিজ্ঞান', nameEn: 'Physics', color: 'bg-blue-500', icon: '⚛️', progress: 72 },
  { id: '4', name: 'গণিত', nameEn: 'Mathematics', color: 'bg-red-500', icon: '📐', progress: 45 },
  { id: '5', name: 'ইংরেজি', nameEn: 'English', color: 'bg-yellow-500', icon: '📚', progress: 81 },
  { id: '6', name: 'আইসিটি', nameEn: 'ICT', color: 'bg-indigo-500', icon: '💻', progress: 63 },
];

export function StudentDashboard({ user, isOnline }: StudentDashboardProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'subjects' | 'progress' | 'report' | 'reels'>('dashboard');
  const [showReelsPlayer, setShowReelsPlayer] = useState(false);

  const stats = [
    { label: 'সম্পূর্ণ পাঠ', value: '42', icon: Book, color: 'text-blue-500' },
    { label: 'এই সপ্তাহে', value: '12', icon: Calendar, color: 'text-green-500' },
    { label: 'স্ট্রিক দিন', value: '7', icon: Award, color: 'text-orange-500' },
    { label: 'গড় স্কোর', value: '87%', icon: TrendingUp, color: 'text-purple-500' },
  ];

  if (selectedSubject) {
    return (
      <GuidedLearning
        subject={subjects.find(s => s.id === selectedSubject)!}
        onBack={() => setSelectedSubject(null)}
        isOnline={isOnline}
      />
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Show Reels Player */}
      {showReelsPlayer && (
        <EducationalReels onClose={() => setShowReelsPlayer(false)} />
      )}

      {/* Floating Reels Button */}
      {activeTab !== 'reels' && !showReelsPlayer && (
        <button
          onClick={() => setShowReelsPlayer(true)}
          className="fixed bottom-24 right-6 z-40 w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full shadow-2xl hover:scale-110 transition-all flex items-center justify-center animate-pulse"
        >
          <Play className="w-8 h-8" />
        </button>
      )}

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white p-6 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl mb-1">স্বাগতম, {user.name}!</h1>
              <p className="text-blue-100">শ্রেণী {user.class} • শিক্ষার্থী</p>
            </div>
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-3 bg-white/20 rounded-full hover:bg-white/30 transition-all"
              >
                <Bell className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80">
                  <NotificationPanel onClose={() => setShowNotifications(false)} />
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white/20 backdrop-blur-sm rounded-lg p-4 hover:bg-white/30 transition-all">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-5 h-5" />
                    <span className="text-sm text-blue-100">{stat.label}</span>
                  </div>
                  <p className="text-2xl">{stat.value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-6">
            {[
              { id: 'dashboard', label: 'ড্যাশবোর্ড', icon: Target },
              { id: 'subjects', label: 'বিষয়সমূহ', icon: Book },
              { id: 'reels', label: 'শর্টস', icon: Play },
              { id: 'progress', label: 'অগ্রগতি', icon: TrendingUp },
              { id: 'report', label: 'দৈনিক রিপোর্ট', icon: Calendar },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 py-4 px-2 border-b-2 transition-all ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-blue-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Offline Mode Banner */}
        {!isOnline && (
          <div className="mb-6 bg-orange-100 border-l-4 border-orange-500 p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <Download className="w-5 h-5 text-orange-600" />
              <div>
                <p className="text-orange-800">অফলাইন মোড সক্রিয়</p>
                <p className="text-sm text-orange-700">আপনি ডাউনলোড করা সামগ্রী দেখতে পারবেন</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Quick Reels Banner */}
            <Card 
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white cursor-pointer hover:shadow-2xl transition-all hover:scale-102"
              onClick={() => setActiveTab('reels')}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                      <Play className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-xl mb-1">শিক্ষামূলক শর্টস দেখুন</h3>
                      <p className="text-white/80 text-sm">দ্রুত শেখার জন্য ছোট ভিডিও • ৮টি নতুন</p>
                    </div>
                  </div>
                  <Badge className="bg-white text-purple-600 px-4 py-2 text-sm">
                    দেখুন →
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Today's Learning Path */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  আজকের শেখার পথ
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { subject: 'গণিত', topic: 'দ্বিঘাত সমীকরণ', time: '30 মিনিট', completed: true },
                    { subject: 'পদার্থবিজ্ঞান', topic: 'নিউটনের গতির সূত্র', time: '45 মিনিট', completed: false },
                    { subject: 'রসায়ন', topic: 'রাসায়নিক বন্ধন', time: '35 মিনিট', completed: false },
                  ].map((lesson, index) => (
                    <div
                      key={index}
                      className={`flex items-center justify-between p-4 rounded-lg border-2 ${
                        lesson.completed
                          ? 'bg-green-50 border-green-200'
                          : 'bg-gray-50 border-gray-200 hover:border-blue-300'
                      } transition-all cursor-pointer`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          lesson.completed ? 'bg-green-500' : 'bg-blue-500'
                        } text-white`}>
                          {lesson.completed ? '✓' : index + 1}
                        </div>
                        <div>
                          <p className="text-gray-900">{lesson.subject}</p>
                          <p className="text-sm text-gray-600">{lesson.topic}</p>
                        </div>
                      </div>
                      <Badge variant={lesson.completed ? "default" : "secondary"}>
                        {lesson.time}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Access Subjects */}
            <div>
              <h2 className="text-xl mb-4 flex items-center gap-2">
                <Book className="w-6 h-6 text-blue-600" />
                দ্রুত শুরু করুন
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {subjects.map((subject) => (
                  <SubjectCard
                    key={subject.id}
                    subject={subject}
                    onClick={() => setSelectedSubject(subject.id)}
                    isOnline={isOnline}
                  />
                ))}
              </div>
            </div>

            {/* Trending Shorts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Play className="w-5 h-5 text-pink-600" />
                    জনপ্রিয় শর্টস
                  </span>
                  <button
                    onClick={() => setActiveTab('reels')}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    সব দেখুন →
                  </button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeaturedReels onReelClick={() => setShowReelsPlayer(true)} />
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'subjects' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                onClick={() => setSelectedSubject(subject.id)}
                isOnline={isOnline}
                detailed
              />
            ))}
          </div>
        )}

        {activeTab === 'reels' && (
          <ReelsBrowser onReelClick={() => setShowReelsPlayer(true)} />
        )}

        {activeTab === 'progress' && (
          <ProgressTracker subjects={subjects} />
        )}

        {activeTab === 'report' && (
          <DailyReport subjects={subjects} userName={user.name} />
        )}
      </div>
    </div>
  );
}