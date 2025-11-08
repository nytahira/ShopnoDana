import { useState } from 'react';
import { User } from '../App';
import { Users, TrendingUp, Calendar, MessageSquare, Award, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';

interface ParentDashboardProps {
  user: User;
  isOnline: boolean;
}

const children = [
  { id: '1', name: 'আয়েশা রহমান', class: 10, avatar: '👧' },
  { id: '2', name: 'রাফি রহমান', class: 8, avatar: '👦' },
];

export function ParentDashboard({ user, isOnline }: ParentDashboardProps) {
  const [selectedChild, setSelectedChild] = useState(children[0]);

  const childProgress = {
    overallProgress: 65,
    subjects: [
      { name: 'গণিত', icon: '📐', progress: 45, lastScore: 85, trend: 'up' },
      { name: 'পদার্থবিজ্ঞান', icon: '⚛️', progress: 72, lastScore: 92, trend: 'up' },
      { name: 'রসায়ন', icon: '⚗️', progress: 54, lastScore: 78, trend: 'down' },
      { name: 'জীববিজ্ঞান', icon: '🧬', progress: 68, lastScore: 88, trend: 'up' },
      { name: 'ইংরেজি', icon: '📚', progress: 81, lastScore: 94, trend: 'up' },
      { name: 'আইসিটি', icon: '💻', progress: 63, lastScore: 76, trend: 'same' },
    ],
    weeklyActivity: {
      totalTime: 18.5,
      lessonsCompleted: 27,
      averageScore: 86,
      streak: 7,
    },
    attendance: {
      present: 22,
      total: 25,
      percentage: 88,
    },
  };

  const recentActivities = [
    { type: 'completed', subject: 'গণিত', activity: 'দ্বিঘাত সমীকরণ সম্পূর্ণ করেছে', time: '২ ঘণ্টা আগে', score: 85 },
    { type: 'quiz', subject: 'পদার্থবিজ্ঞান', activity: 'নিউটনের সূত্র কুইজে অংশ নিয়েছে', time: '৫ ঘণ্টা আগে', score: 92 },
    { type: 'completed', subject: 'ইংরেজি', activity: 'Grammar অধ্যায় শেষ করেছে', time: 'গতকাল', score: 94 },
  ];

  const teacherMessages = [
    { teacher: 'ফাতিমা খাতুন', subject: 'গণিত', message: 'আয়েশা গণিতে ভালো অগ্রগতি করছে', time: '১ দিন আগে' },
    { teacher: 'করিম স্যার', subject: 'পদার্থবিজ্ঞান', message: 'পরীক্ষার জন্য আরো অনুশীলন প্রয়োজন', time: '২ দিন আগে' },
  ];

  const concerns = [
    { type: 'warning', message: 'রসায়নে অগ্রগতি কমেছে', action: 'শিক্ষকের সাথে যোগাযোগ করুন' },
    { type: 'info', message: 'পরীক্ষা আগামী সপ্তাহে', action: 'প্রস্তুতি পর্যবেক্ষণ করুন' },
  ];

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-6 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl mb-1">স্বাগতম, {user.name}!</h1>
          <p className="text-green-100">অভিভাবক ড্যাশবোর্ড</p>

          {/* Child Selector */}
          <div className="flex gap-3 mt-6">
            {children.map((child) => (
              <button
                key={child.id}
                onClick={() => setSelectedChild(child)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  selectedChild.id === child.id
                    ? 'bg-white text-green-600 shadow-lg'
                    : 'bg-white/20 hover:bg-white/30'
                }`}
              >
                <span className="text-2xl">{child.avatar}</span>
                <div className="text-left">
                  <p className={selectedChild.id === child.id ? 'text-green-600' : 'text-white'}>
                    {child.name}
                  </p>
                  <p className={`text-sm ${selectedChild.id === child.id ? 'text-green-500' : 'text-white/80'}`}>
                    শ্রেণী {child.class}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">সাপ্তাহিক সময়</p>
                  <p className="text-2xl text-gray-900">{childProgress.weeklyActivity.totalTime}h</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-100 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">সম্পূর্ণ পাঠ</p>
                  <p className="text-2xl text-gray-900">{childProgress.weeklyActivity.lessonsCompleted}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">গড় স্কোর</p>
                  <p className="text-2xl text-gray-900">{childProgress.weeklyActivity.averageScore}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-orange-100 rounded-lg">
                  <Award className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">স্ট্রিক দিন</p>
                  <p className="text-2xl text-gray-900">{childProgress.weeklyActivity.streak}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Concerns/Alerts */}
        {concerns.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl mb-4 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-orange-600" />
              মনোযোগ প্রয়োজন
            </h2>
            <div className="space-y-3">
              {concerns.map((concern, index) => (
                <Card key={index} className={concern.type === 'warning' ? 'border-l-4 border-orange-500' : 'border-l-4 border-blue-500'}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-900">{concern.message}</p>
                        <p className="text-sm text-gray-600 mt-1">{concern.action}</p>
                      </div>
                      <Button variant="outline" size="sm">পদক্ষেপ নিন</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Subject Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                বিষয়ভিত্তিক অগ্রগতি
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {childProgress.subjects.map((subject, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{subject.icon}</span>
                        <span className="text-sm text-gray-700">{subject.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">{subject.progress}%</span>
                        {subject.trend === 'up' && (
                          <TrendingUp className="w-4 h-4 text-green-600" />
                        )}
                        {subject.trend === 'down' && (
                          <TrendingUp className="w-4 h-4 text-red-600 transform rotate-180" />
                        )}
                      </div>
                    </div>
                    <Progress value={subject.progress} />
                    <p className="text-xs text-gray-600 mt-1">
                      সর্বশেষ স্কোর: {subject.lastScore}%
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-green-600" />
                সাম্প্রতিক কার্যকলাপ
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${
                      activity.score >= 90 ? 'bg-green-500' :
                      activity.score >= 70 ? 'bg-blue-500' :
                      'bg-yellow-500'
                    }`}>
                      {activity.score}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.subject}</p>
                      <p className="text-sm text-gray-600">{activity.activity}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Teacher Messages */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-purple-600" />
                শিক্ষকদের বার্তা
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {teacherMessages.map((msg, index) => (
                  <div key={index} className="p-3 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm text-gray-900">{msg.teacher}</p>
                      <Badge variant="secondary">{msg.subject}</Badge>
                    </div>
                    <p className="text-sm text-gray-700 mb-1">{msg.message}</p>
                    <p className="text-xs text-gray-500">{msg.time}</p>
                  </div>
                ))}
                <Button variant="outline" className="w-full">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  শিক্ষকদের সাথে যোগাযোগ
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Attendance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                উপস্থিতি ট্র্যাকিং
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-6">
                <div className="inline-block relative">
                  <svg className="w-32 h-32">
                    <circle
                      className="text-gray-200"
                      strokeWidth="12"
                      stroke="currentColor"
                      fill="transparent"
                      r="56"
                      cx="64"
                      cy="64"
                    />
                    <circle
                      className="text-green-600"
                      strokeWidth="12"
                      strokeDasharray={2 * Math.PI * 56}
                      strokeDashoffset={2 * Math.PI * 56 * (1 - childProgress.attendance.percentage / 100)}
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                      r="56"
                      cx="64"
                      cy="64"
                      transform="rotate(-90 64 64)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl text-gray-900">{childProgress.attendance.percentage}%</span>
                  </div>
                </div>
                <p className="text-gray-600 mt-4">
                  {childProgress.attendance.present}/{childProgress.attendance.total} দিন উপস্থিত
                </p>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 25 }).map((_, index) => (
                  <div
                    key={index}
                    className={`aspect-square rounded flex items-center justify-center text-xs ${
                      index < childProgress.attendance.present
                        ? 'bg-green-500 text-white'
                        : 'bg-red-200 text-red-600'
                    }`}
                  >
                    {index + 1}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
