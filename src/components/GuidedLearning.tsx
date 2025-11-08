import { useState } from 'react';
import { ArrowLeft, BookOpen, Video, FileText, CheckCircle, Lock, Download, Play, Pause } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';

interface Subject {
  id: string;
  name: string;
  nameEn: string;
  color: string;
  icon: string;
  progress: number;
}

interface GuidedLearningProps {
  subject: Subject;
  onBack: () => void;
  isOnline: boolean;
}

const chapters = [
  {
    id: 1,
    title: 'অধ্যায় ১: মৌলিক ধারণা',
    lessons: [
      { id: 1, title: 'পরিচিতি', type: 'video', duration: '10 মিনিট', completed: true, downloaded: true },
      { id: 2, title: 'মূল সূত্র', type: 'text', duration: '15 মিনিট', completed: true, downloaded: true },
      { id: 3, title: 'উদাহরণ', type: 'video', duration: '20 মিনিট', completed: true, downloaded: true },
      { id: 4, title: 'অনুশীলনী', type: 'quiz', duration: '30 মিনিট', completed: false, downloaded: true },
    ],
    completed: true,
  },
  {
    id: 2,
    title: 'অধ্যায় ২: উন্নত বিষয়',
    lessons: [
      { id: 5, title: 'তত্ত্ব', type: 'video', duration: '25 মিনিট', completed: true, downloaded: true },
      { id: 6, title: 'প্রয়োগ', type: 'text', duration: '20 মিনিট', completed: false, downloaded: true },
      { id: 7, title: 'সমস্যা সমাধান', type: 'video', duration: '30 মিনিট', completed: false, downloaded: false },
      { id: 8, title: 'পরীক্ষা', type: 'quiz', duration: '40 মিনিট', completed: false, downloaded: false },
    ],
    completed: false,
  },
  {
    id: 3,
    title: 'অধ্যায় ৩: বিশেষ টপিক',
    lessons: [
      { id: 9, title: 'বিস্তারিত আলোচনা', type: 'video', duration: '35 মিনিট', completed: false, downloaded: false },
      { id: 10, title: 'কেস স্টাডি', type: 'text', duration: '25 মিনিট', completed: false, downloaded: false },
    ],
    completed: false,
  },
];

export function GuidedLearning({ subject, onBack, isOnline }: GuidedLearningProps) {
  const [selectedLesson, setSelectedLesson] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(45);

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video':
        return Video;
      case 'text':
        return FileText;
      case 'quiz':
        return BookOpen;
      default:
        return BookOpen;
    }
  };

  const handleLessonClick = (lesson: any) => {
    if (isOnline || lesson.downloaded) {
      setSelectedLesson(lesson);
      setIsPlaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className={`${subject.color} text-white p-6 shadow-lg`}>
        <div className="max-w-7xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 mb-4 hover:bg-white/20 px-4 py-2 rounded-lg transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>ফিরে যান</span>
          </button>
          <div className="flex items-center gap-4">
            <div className="text-5xl">{subject.icon}</div>
            <div>
              <h1 className="text-3xl mb-1">{subject.name}</h1>
              <p className="text-white/80">{subject.nameEn} • সম্পূর্ণ সিলেবাস</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chapters List */}
          <div className="lg:col-span-1 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">সিলেবাস সূচী</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {chapters.map((chapter) => (
                  <div key={chapter.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm text-gray-900">{chapter.title}</h3>
                      {chapter.completed && (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      )}
                    </div>
                    <div className="space-y-1 ml-4">
                      {chapter.lessons.map((lesson) => {
                        const Icon = getLessonIcon(lesson.type);
                        const canAccess = isOnline || lesson.downloaded;
                        
                        return (
                          <button
                            key={lesson.id}
                            onClick={() => handleLessonClick(lesson)}
                            disabled={!canAccess}
                            className={`w-full flex items-center gap-2 p-2 rounded-lg text-sm transition-all ${
                              selectedLesson?.id === lesson.id
                                ? 'bg-blue-100 text-blue-700'
                                : canAccess
                                ? 'hover:bg-gray-100 text-gray-700'
                                : 'text-gray-400 cursor-not-allowed'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                            <span className="flex-1 text-left truncate">{lesson.title}</span>
                            {lesson.completed && <CheckCircle className="w-3 h-3 text-green-600" />}
                            {!lesson.downloaded && <Lock className="w-3 h-3" />}
                            {lesson.downloaded && !isOnline && <Download className="w-3 h-3 text-green-600" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Lesson Content */}
          <div className="lg:col-span-2">
            {selectedLesson ? (
              <div className="space-y-6">
                {/* Video Player / Content Area */}
                <Card>
                  <CardContent className="p-0">
                    <div className="relative bg-gray-900 aspect-video rounded-t-lg flex items-center justify-center">
                      {selectedLesson.type === 'video' ? (
                        <div className="w-full h-full flex flex-col items-center justify-center text-white">
                          <div className="mb-4">
                            <Video className="w-20 h-20 opacity-50" />
                          </div>
                          <p className="text-xl mb-6">{selectedLesson.title}</p>
                          <Button
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="bg-blue-600 hover:bg-blue-700"
                          >
                            {isPlaying ? (
                              <>
                                <Pause className="w-5 h-5 mr-2" />
                                বিরতি
                              </>
                            ) : (
                              <>
                                <Play className="w-5 h-5 mr-2" />
                                চালু করুন
                              </>
                            )}
                          </Button>
                          <div className="w-full px-6 mt-6">
                            <Progress value={playbackProgress} />
                            <p className="text-sm text-gray-400 mt-2 text-center">
                              {playbackProgress}% সম্পূর্ণ
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white">
                          <FileText className="w-20 h-20 opacity-50" />
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl text-gray-900">{selectedLesson.title}</h2>
                        <Badge>{selectedLesson.duration}</Badge>
                      </div>
                      
                      {/* Guided Steps */}
                      <div className="space-y-4 mt-6">
                        <h3 className="text-lg text-gray-900">পাঠ পরিকল্পনা</h3>
                        {[
                          { step: 1, title: 'ভিডিও দেখুন', description: 'প্রথমে সম্পূর্ণ ভিডিও মনোযোগ দিয়ে দেখুন' },
                          { step: 2, title: 'নোট নিন', description: 'গুরুত্বপূর্ণ পয়েন্ট লিখে রাখুন' },
                          { step: 3, title: 'অনুশীলন করুন', description: 'শেষে কুইজ দিয়ে নিজেকে পরীক্ষা করুন' },
                        ].map((item) => (
                          <div key={item.step} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">
                              {item.step}
                            </div>
                            <div>
                              <p className="text-gray-900">{item.title}</p>
                              <p className="text-sm text-gray-600">{item.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3 mt-6">
                        <Button className="flex-1 bg-green-600 hover:bg-green-700">
                          সম্পূর্ণ হিসেবে চিহ্নিত করুন
                        </Button>
                        {!selectedLesson.downloaded && isOnline && (
                          <Button variant="outline" className="flex items-center gap-2">
                            <Download className="w-4 h-4" />
                            ডাউনলোড
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Additional Resources */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">অতিরিক্ত সম্পদ</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {[
                        { name: 'অধ্যয়ন গাইড.pdf', size: '2.5 MB' },
                        { name: 'অনুশীলন প্রশ্ন.pdf', size: '1.2 MB' },
                        { name: 'সমাধান.pdf', size: '3.1 MB' },
                      ].map((resource, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <FileText className="w-5 h-5 text-blue-600" />
                            <div>
                              <p className="text-sm text-gray-900">{resource.name}</p>
                              <p className="text-xs text-gray-600">{resource.size}</p>
                            </div>
                          </div>
                          <Download className="w-4 h-4 text-gray-600" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card className="h-96 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>একটি পাঠ নির্বাচন করুন</p>
                  <p className="text-sm mt-2">বাম দিক থেকে একটি পাঠ বেছে নিয়ে শুরু করুন</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
