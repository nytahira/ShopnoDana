import { useState } from 'react';
import { User } from '../App';
import { Users, GraduationCap, BookOpen, TrendingUp, Activity, Server, Database, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface AdminDashboardProps {
  user: User;
  isOnline: boolean;
}

export function AdminDashboard({ user, isOnline }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'analytics' | 'system'>('overview');

  const systemStats = {
    totalUsers: 1247,
    activeUsers: 892,
    totalTeachers: 45,
    totalStudents: 1180,
    totalParents: 845,
    lessonsCompleted: 15420,
    avgCompletion: 68,
    systemHealth: 98,
  };

  const userGrowth = [
    { month: 'জানুয়ারি', students: 800, teachers: 35 },
    { month: 'ফেব্রুয়ারি', students: 920, teachers: 38 },
    { month: 'মার্চ', students: 1050, teachers: 42 },
    { month: 'এপ্রিল', students: 1180, teachers: 45 },
  ];

  const subjectPerformance = [
    { subject: 'গণিত', icon: '📐', students: 1180, avgScore: 72, completion: 65 },
    { subject: 'পদার্থবিজ্ঞান', icon: '⚛️', students: 980, avgScore: 68, completion: 58 },
    { subject: 'রসায়ন', icon: '⚗️', students: 950, avgScore: 75, completion: 62 },
    { subject: 'জীববিজ্ঞান', icon: '🧬', students: 920, avgScore: 78, completion: 70 },
    { subject: 'ইংরেজি', icon: '📚', students: 1180, avgScore: 81, completion: 75 },
    { subject: 'আইসিটি', icon: '💻', students: 1100, avgScore: 70, completion: 68 },
  ];

  const systemHealth = [
    { component: 'ওয়েব সার্ভার', status: 'healthy', uptime: 99.9, icon: Server },
    { component: 'ডেটাবেস', status: 'healthy', uptime: 99.8, icon: Database },
    { component: 'API', status: 'healthy', uptime: 99.7, icon: Activity },
    { component: 'স্টোরেজ', status: 'warning', uptime: 95.2, icon: Database },
  ];

  const recentActivities = [
    { type: 'user', message: '25 নতুন শিক্ষার্থী নিবন্ধিত হয়েছে', time: '১ ঘণ্টা আগে' },
    { type: 'content', message: 'গণিত বিষয়ে 3টি নতুন পাঠ যোগ করা হয়েছে', time: '৩ ঘণ্টা আগে' },
    { type: 'system', message: 'সিস্টেম ব্যাকআপ সফলভাবে সম্পন্ন হয়েছে', time: '৫ ঘণ্টা আগে' },
    { type: 'alert', message: 'সার্ভার লোড স্বাভাবিক সীমায় ফিরে এসেছে', time: 'গতকাল' },
  ];

  const topPerformers = [
    { name: 'আয়েশা রহমান', class: 'শ্রেণী ১০', score: 95, lessons: 85 },
    { name: 'তানভীর ইসলাম', class: 'শ্রেণী ৯', score: 93, lessons: 82 },
    { name: 'সাবিনা খাতুন', class: 'শ্রেণী ১০', score: 92, lessons: 80 },
    { name: 'রাফিন আহমেদ', class: 'শ্রেণী ৮', score: 90, lessons: 78 },
  ];

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white p-6 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl mb-1">স্বাগতম, {user.name}!</h1>
          <p className="text-orange-100">অ্যাডমিন ড্যাশবোর্ড • সিস্টেম নিয়ন্ত্রণ</p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5" />
                <span className="text-sm">মোট ব্যবহারকারী</span>
              </div>
              <p className="text-2xl">{systemStats.totalUsers}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5" />
                <span className="text-sm">সক্রিয় ব্যবহারকারী</span>
              </div>
              <p className="text-2xl">{systemStats.activeUsers}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-5 h-5" />
                <span className="text-sm">সম্পূর্ণ পাঠ</span>
              </div>
              <p className="text-2xl">{systemStats.lessonsCompleted.toLocaleString()}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5" />
                <span className="text-sm">সিস্টেম স্বাস্থ্য</span>
              </div>
              <p className="text-2xl">{systemStats.systemHealth}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-6">
            {[
              { id: 'overview', label: 'সারসংক্ষেপ', icon: Activity },
              { id: 'users', label: 'ব্যবহারকারী', icon: Users },
              { id: 'analytics', label: 'বিশ্লেষণ', icon: TrendingUp },
              { id: 'system', label: 'সিস্টেম', icon: Server },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 py-4 px-2 border-b-2 transition-all ${
                    activeTab === tab.id
                      ? 'border-orange-600 text-orange-600'
                      : 'border-transparent text-gray-600 hover:text-orange-600'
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

      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* User Distribution */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Users className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">শিক্ষার্থী</p>
                      <p className="text-3xl text-gray-900">{systemStats.totalStudents}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <GraduationCap className="w-8 h-8 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">শিক্ষক</p>
                      <p className="text-3xl text-gray-900">{systemStats.totalTeachers}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-green-100 rounded-lg">
                      <Users className="w-8 h-8 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">অভিভাবক</p>
                      <p className="text-3xl text-gray-900">{systemStats.totalParents}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* User Growth */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                    ব্যবহারকারী বৃদ্ধি
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {userGrowth.map((month, index) => (
                      <div key={index}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-700">{month.month}</span>
                          <div className="flex items-center gap-4 text-sm">
                            <span className="text-blue-600">{month.students} শিক্ষার্থী</span>
                            <span className="text-purple-600">{month.teachers} শিক্ষক</span>
                          </div>
                        </div>
                        <Progress value={(month.students / 1500) * 100} />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-600" />
                    সাম্প্রতিক কার্যকলাপ
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          activity.type === 'user' ? 'bg-blue-500' :
                          activity.type === 'content' ? 'bg-green-500' :
                          activity.type === 'system' ? 'bg-purple-500' :
                          'bg-orange-500'
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm text-gray-900">{activity.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>শীর্ষ পারফর্মার</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topPerformers.map((performer, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center justify-center text-lg">
                          {index + 1}
                        </div>
                        <div>
                          <p className="text-gray-900">{performer.name}</p>
                          <p className="text-sm text-gray-600">{performer.class}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-center">
                          <p className="text-sm text-gray-600">স্কোর</p>
                          <p className="text-lg text-green-600">{performer.score}%</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-gray-600">পাঠ</p>
                          <p className="text-lg text-blue-600">{performer.lessons}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-orange-600" />
                  বিষয়ভিত্তিক পারফরম্যান্স
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {subjectPerformance.map((subject, index) => (
                    <div key={index} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{subject.icon}</span>
                          <div>
                            <p className="text-gray-900">{subject.subject}</p>
                            <p className="text-sm text-gray-600">{subject.students} শিক্ষার্থী</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <p className="text-sm text-gray-600">গড় স্কোর</p>
                            <p className="text-lg text-gray-900">{subject.avgScore}%</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-600">সম্পূর্ণ</p>
                            <p className="text-lg text-gray-900">{subject.completion}%</p>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-gray-600 mb-1">স্কোর অগ্রগতি</p>
                          <Progress value={subject.avgScore} />
                        </div>
                        <div>
                          <p className="text-xs text-gray-600 mb-1">সম্পূর্ণতা হার</p>
                          <Progress value={subject.completion} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'system' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Server className="w-5 h-5 text-blue-600" />
                  সিস্টেম স্বাস্থ্য মনিটরিং
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {systemHealth.map((component, index) => {
                    const Icon = component.icon;
                    return (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-4">
                          <Icon className="w-6 h-6 text-gray-600" />
                          <div>
                            <p className="text-gray-900">{component.component}</p>
                            <p className="text-sm text-gray-600">Uptime: {component.uptime}%</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {component.status === 'healthy' ? (
                            <>
                              <CheckCircle className="w-5 h-5 text-green-600" />
                              <Badge className="bg-green-600">স্বাভাবিক</Badge>
                            </>
                          ) : component.status === 'warning' ? (
                            <>
                              <AlertTriangle className="w-5 h-5 text-yellow-600" />
                              <Badge className="bg-yellow-600">সতর্কতা</Badge>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-5 h-5 text-red-600" />
                              <Badge className="bg-red-600">সমস্যা</Badge>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Storage & Resources */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">স্টোরেজ ব্যবহার</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">ভিডিও কন্টেন্ট</span>
                        <span className="text-sm text-gray-900">450 GB / 1 TB</span>
                      </div>
                      <Progress value={45} />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">ডেটাবেস</span>
                        <span className="text-sm text-gray-900">120 GB / 500 GB</span>
                      </div>
                      <Progress value={24} />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">ব্যাকআপ</span>
                        <span className="text-sm text-gray-900">280 GB / 500 GB</span>
                      </div>
                      <Progress value={56} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">সার্ভার রিসোর্স</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">CPU ব্যবহার</span>
                        <span className="text-sm text-gray-900">35%</span>
                      </div>
                      <Progress value={35} />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">মেমরি ব্যবহার</span>
                        <span className="text-sm text-gray-900">62%</span>
                      </div>
                      <Progress value={62} />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">নেটওয়ার্ক লোড</span>
                        <span className="text-sm text-gray-900">48%</span>
                      </div>
                      <Progress value={48} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
