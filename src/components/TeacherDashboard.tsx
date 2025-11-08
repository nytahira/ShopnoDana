import { useState } from 'react';
import { User } from '../App';
import { Users, BookOpen, TrendingUp, MessageSquare, Calendar, CheckCircle, Clock, FileText, PlusCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';

interface TeacherDashboardProps {
  user: User;
  isOnline: boolean;
}

const myClasses = [
  { id: '1', name: 'শ্রেণী ১০ক', subject: 'গণিত', students: 42, icon: '📐' },
  { id: '2', name: 'শ্রেণী ৯খ', subject: 'গণিত', students: 38, icon: '📐' },
  { id: '3', name: 'শ্রেণী ১০গ', subject: 'গণিত', students: 40, icon: '📐' },
];

const students = [
  { id: '1', name: 'আয়েশা রহমান', class: 'শ্রেণী ১০ক', progress: 85, lastActive: '2 ঘণ্টা আগে', status: 'excellent' },
  { id: '2', name: 'রাফিন আহমেদ', class: 'শ্রেণী ১০ক', progress: 72, lastActive: '5 ঘণ্টা আগে', status: 'good' },
  { id: '3', name: 'সাবিনা খাতুন', class: 'শ্রেণী ১০ক', progress: 45, lastActive: '2 দিন আগে', status: 'needs-attention' },
  { id: '4', name: 'তানভীর ইসলাম', class: 'শ্রেণী ১০ক', progress: 92, lastActive: '1 ঘণ্টা আগে', status: 'excellent' },
  { id: '5', name: 'মারিয়া আক্তার', class: 'শ্রেণী ১০ক', progress: 68, lastActive: '১ দিন আগে', status: 'good' },
];

export function TeacherDashboard({ user, isOnline }: TeacherDashboardProps) {
  const [selectedClass, setSelectedClass] = useState(myClasses[0]);
  const [activeTab, setActiveTab] = useState<'overview' | 'students' | 'assignments' | 'messages'>('overview');

  const stats = {
    totalStudents: 120,
    activeToday: 85,
    avgProgress: 73,
    pendingReviews: 12,
  };

  const recentSubmissions = [
    { student: 'আয়েশা রহমান', assignment: 'দ্বিঘাত সমীকরণ', score: 85, status: 'reviewed', time: '১ ঘণ্টা আগে' },
    { student: 'তানভীর ইসলাম', assignment: 'ত্রিকোণমিতি', score: 92, status: 'reviewed', time: '২ ঘণ্টা আগে' },
    { student: 'রাফিন আহমেদ', assignment: 'জ্যামিতি', score: null, status: 'pending', time: '৫ ঘণ্টা আগে' },
  ];

  const upcomingLessons = [
    { class: 'শ্রেণী ১০ক', topic: 'সমীকরণ সমাধান', time: 'আজ, ১০:০০ এএম', prepared: true },
    { class: 'শ্রেণী ৯খ', topic: 'বহুপদী', time: 'আজ, ২:০০ পিএম', prepared: true },
    { class: 'শ্রেণী ১০গ', topic: 'সেট তত্ত্ব', time: 'আগামীকাল, ১০:০০ এএম', prepared: false },
  ];

  const assignments = [
    { id: '1', title: 'দ্বিঘাত সমীকরণ অনুশীলন', class: 'শ্রেণী ১০ক', dueDate: 'আগামীকাল', submitted: 35, total: 42 },
    { id: '2', title: 'ত্রিকোণমিতি প্রজেক্ট', class: 'শ্রেণী ৯খ', dueDate: '৩ দিন', submitted: 20, total: 38 },
    { id: '3', title: 'সংখ্যা তত্ত্ব কুইজ', class: 'শ্রেণী ১০গ', dueDate: '১ সপ্তাহ', submitted: 12, total: 40 },
  ];

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl mb-1">স্বাগতম, {user.name}!</h1>
          <p className="text-purple-100">শিক্ষক ড্যাশবোর্ড • গণিত বিভাগ</p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-5 h-5" />
                <span className="text-sm">মোট শিক্ষার্থী</span>
              </div>
              <p className="text-2xl">{stats.totalStudents}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm">আজ সক্রিয়</span>
              </div>
              <p className="text-2xl">{stats.activeToday}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5" />
                <span className="text-sm">গড় অগ্রগতি</span>
              </div>
              <p className="text-2xl">{stats.avgProgress}%</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-5 h-5" />
                <span className="text-sm">পর্যালোচনা বাকি</span>
              </div>
              <p className="text-2xl">{stats.pendingReviews}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-6">
            {[
              { id: 'overview', label: 'সারসংক্ষেপ', icon: BookOpen },
              { id: 'students', label: 'শিক্ষার্থী', icon: Users },
              { id: 'assignments', label: 'অ্যাসাইনমেন্ট', icon: FileText },
              { id: 'messages', label: 'বার্তা', icon: MessageSquare },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 py-4 px-2 border-b-2 transition-all ${
                    activeTab === tab.id
                      ? 'border-purple-600 text-purple-600'
                      : 'border-transparent text-gray-600 hover:text-purple-600'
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
            {/* My Classes */}
            <div>
              <h2 className="text-xl mb-4">আমার ক্লাস</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {myClasses.map((cls) => (
                  <Card
                    key={cls.id}
                    className={`cursor-pointer transition-all hover:shadow-lg ${
                      selectedClass.id === cls.id ? 'ring-2 ring-purple-600' : ''
                    }`}
                    onClick={() => setSelectedClass(cls)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-4xl">{cls.icon}</span>
                        <Badge>{cls.students} শিক্ষার্থী</Badge>
                      </div>
                      <h3 className="text-lg text-gray-900">{cls.name}</h3>
                      <p className="text-sm text-gray-600">{cls.subject}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Upcoming Lessons */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-blue-600" />
                      আসন্ন পাঠ
                    </span>
                    <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                      <PlusCircle className="w-4 h-4 mr-2" />
                      নতুন পাঠ
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {upcomingLessons.map((lesson, index) => (
                      <div
                        key={index}
                        className={`p-4 rounded-lg border-2 ${
                          lesson.prepared
                            ? 'bg-green-50 border-green-200'
                            : 'bg-yellow-50 border-yellow-200'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-gray-900">{lesson.class}</p>
                          <Badge variant={lesson.prepared ? "default" : "secondary"}>
                            {lesson.prepared ? 'প্রস্তুত' : 'প্রস্তুতি প্রয়োজন'}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-700">{lesson.topic}</p>
                        <p className="text-xs text-gray-600 mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {lesson.time}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Submissions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-green-600" />
                    সাম্প্রতিক জমা
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentSubmissions.map((submission, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-sm text-gray-900">{submission.student}</p>
                          {submission.status === 'reviewed' ? (
                            <div className={`px-3 py-1 rounded-full text-sm text-white ${
                              submission.score! >= 80 ? 'bg-green-500' :
                              submission.score! >= 60 ? 'bg-blue-500' :
                              'bg-yellow-500'
                            }`}>
                              {submission.score}%
                            </div>
                          ) : (
                            <Badge variant="secondary">পর্যালোচনা বাকি</Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{submission.assignment}</p>
                        <p className="text-xs text-gray-500 mt-1">{submission.time}</p>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full">সব জমা দেখুন</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'students' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl">শিক্ষার্থী তালিকা - {selectedClass.name}</h2>
              <Button className="bg-purple-600 hover:bg-purple-700">
                রিপোর্ট তৈরি করুন
              </Button>
            </div>

            <div className="grid gap-4">
              {students.map((student) => (
                <Card key={student.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-xl ${
                          student.status === 'excellent' ? 'bg-green-500' :
                          student.status === 'good' ? 'bg-blue-500' :
                          'bg-yellow-500'
                        }`}>
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-lg text-gray-900">{student.name}</p>
                          <p className="text-sm text-gray-600">{student.class}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div>
                          <p className="text-sm text-gray-600 text-right mb-1">অগ্রগতি</p>
                          <div className="flex items-center gap-2">
                            <Progress value={student.progress} className="w-32" />
                            <span className="text-sm text-gray-900">{student.progress}%</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">সর্বশেষ সক্রিয়</p>
                          <p className="text-sm text-gray-900">{student.lastActive}</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          বার্তা
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'assignments' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl">অ্যাসাইনমেন্ট পরিচালনা</h2>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <PlusCircle className="w-4 h-4 mr-2" />
                নতুন অ্যাসাইনমেন্ট
              </Button>
            </div>

            <div className="grid gap-4">
              {assignments.map((assignment) => (
                <Card key={assignment.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg text-gray-900 mb-1">{assignment.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>{assignment.class}</span>
                          <span>•</span>
                          <span>মেয়াদ শেষ: {assignment.dueDate}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div>
                          <p className="text-sm text-gray-600 text-center mb-2">জমা অবস্থা</p>
                          <div className="text-center">
                            <p className="text-2xl text-gray-900">
                              {assignment.submitted}/{assignment.total}
                            </p>
                            <Progress
                              value={(assignment.submitted / assignment.total) * 100}
                              className="w-32 mt-2"
                            />
                          </div>
                        </div>
                        <Button variant="outline">বিস্তারিত দেখুন</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'messages' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-purple-600" />
                বার্তা কেন্দ্র
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-gray-500">
                <MessageSquare className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>কোনো নতুন বার্তা নেই</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
