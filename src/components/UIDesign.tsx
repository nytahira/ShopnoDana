import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { 
  Home, BookOpen, BarChart, MessageSquare, Menu, X, Bell, Download,
  Play, CheckCircle, Clock, Users, Settings, ChevronRight, Search,
  Wifi, WifiOff, User, GraduationCap
} from 'lucide-react';

export function UIDesign() {
  const [userRole, setUserRole] = useState<'student' | 'parent' | 'teacher' | 'admin'>('student');
  const [currentView, setCurrentView] = useState<'home' | 'course' | 'lesson' | 'progress' | 'messages'>('home');
  const [isOffline, setIsOffline] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-gray-900">UI Design - Interactive Prototype</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Explore the Smart Education platform interface with role-based views and offline capabilities
        </p>
      </div>

      {/* Controls */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex-1 min-w-64">
            <label className="text-sm text-gray-700 mb-2 block">Select User Role:</label>
            <div className="flex flex-wrap gap-2">
              {(['student', 'parent', 'teacher', 'admin'] as const).map((role) => (
                <Button
                  key={role}
                  onClick={() => setUserRole(role)}
                  variant={userRole === role ? 'default' : 'outline'}
                  className="capitalize"
                >
                  {role}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={() => setIsOffline(!isOffline)}
              variant={isOffline ? 'destructive' : 'outline'}
              size="sm"
              className="gap-2"
            >
              {isOffline ? <WifiOff className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
              {isOffline ? 'Offline Mode' : 'Online Mode'}
            </Button>
          </div>
        </div>
      </Card>

      {/* Mobile Prototype */}
      <div className="max-w-md mx-auto">
        <div className="bg-gray-900 rounded-3xl p-3 shadow-2xl">
          {/* Phone Frame */}
          <div className="bg-white rounded-2xl overflow-hidden">
            {/* Status Bar */}
            <div className="bg-blue-600 text-white px-6 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  📚
                </div>
                <span>Smart Education</span>
              </div>
              <div className="flex items-center gap-3">
                {isOffline && <WifiOff className="w-4 h-4" />}
                <Bell className="w-5 h-5" />
                <button onClick={() => setMenuOpen(!menuOpen)}>
                  {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="min-h-[600px] bg-gray-50">
              {menuOpen ? (
                <MobileMenu 
                  userRole={userRole} 
                  onClose={() => setMenuOpen(false)} 
                  onNavigate={(view) => {
                    setCurrentView(view);
                    setMenuOpen(false);
                  }}
                />
              ) : (
                <>
                  {userRole === 'student' && (
                    <StudentView currentView={currentView} isOffline={isOffline} />
                  )}
                  {userRole === 'parent' && <ParentView />}
                  {userRole === 'teacher' && <TeacherView />}
                  {userRole === 'admin' && <AdminView />}
                </>
              )}
            </div>

            {/* Bottom Navigation (Student only) */}
            {userRole === 'student' && !menuOpen && (
              <div className="bg-white border-t border-gray-200 px-4 py-3">
                <div className="flex justify-around">
                  {[
                    { id: 'home', icon: Home, label: 'Home' },
                    { id: 'course', icon: BookOpen, label: 'Courses' },
                    { id: 'progress', icon: BarChart, label: 'Progress' },
                    { id: 'messages', icon: MessageSquare, label: 'Messages' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setCurrentView(item.id as any)}
                      className={`flex flex-col items-center gap-1 ${
                        currentView === item.id ? 'text-blue-600' : 'text-gray-500'
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="text-xs">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Design System */}
      <Card className="p-8 bg-gray-50">
        <h2 className="text-gray-900 mb-6">Design System</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-gray-900 mb-3">Color Palette</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-600 rounded-lg shadow"></div>
                <div>
                  <p className="text-gray-900">Primary Blue</p>
                  <p className="text-xs text-gray-600">#2563eb</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-500 rounded-lg shadow"></div>
                <div>
                  <p className="text-gray-900">Success Green</p>
                  <p className="text-xs text-gray-600">#22c55e</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-500 rounded-lg shadow"></div>
                <div>
                  <p className="text-gray-900">Accent Purple</p>
                  <p className="text-xs text-gray-600">#a855f7</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-gray-900 mb-3">Key Features</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Offline-first design</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Simple navigation</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Clear visual hierarchy</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Touch-friendly interface</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-gray-900 mb-3">Typography</h3>
            <div className="space-y-2">
              <p className="text-2xl text-gray-900">Heading Large</p>
              <p className="text-xl text-gray-900">Heading Medium</p>
              <p className="text-gray-700">Body Text Regular</p>
              <p className="text-sm text-gray-600">Caption Small</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function MobileMenu({ userRole, onClose, onNavigate }: any) {
  const menuItems = {
    student: [
      { id: 'home', label: 'Home', icon: Home },
      { id: 'course', label: 'My Courses', icon: BookOpen },
      { id: 'progress', label: 'Progress', icon: BarChart },
      { id: 'messages', label: 'Messages', icon: MessageSquare },
    ],
    parent: [
      { label: 'Dashboard', icon: Home },
      { label: 'Child Progress', icon: BarChart },
      { label: 'Messages', icon: MessageSquare },
      { label: 'Settings', icon: Settings },
    ],
    teacher: [
      { label: 'Dashboard', icon: Home },
      { label: 'My Classes', icon: Users },
      { label: 'Students', icon: GraduationCap },
      { label: 'Messages', icon: MessageSquare },
    ],
    admin: [
      { label: 'Dashboard', icon: Home },
      { label: 'User Management', icon: Users },
      { label: 'System Settings', icon: Settings },
      { label: 'Reports', icon: BarChart },
    ],
  };

  return (
    <div className="p-6 space-y-4 bg-white min-h-[600px]">
      <div className="flex items-center gap-3 pb-4 border-b">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white">
          <User className="w-6 h-6" />
        </div>
        <div>
          <p className="text-gray-900">Rahima Khan</p>
          <p className="text-sm text-gray-600 capitalize">{userRole}</p>
        </div>
      </div>
      <nav className="space-y-2">
        {menuItems[userRole].map((item, index) => (
          <button
            key={index}
            onClick={() => item.id && onNavigate(item.id)}
            className="w-full flex items-center gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <item.icon className="w-5 h-5 text-gray-600" />
            <span className="text-gray-900 flex-1 text-left">{item.label}</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        ))}
      </nav>
    </div>
  );
}

function StudentView({ currentView, isOffline }: any) {
  if (currentView === 'home') {
    return <StudentHome isOffline={isOffline} />;
  }
  if (currentView === 'course') {
    return <CoursesView isOffline={isOffline} />;
  }
  if (currentView === 'progress') {
    return <ProgressView />;
  }
  if (currentView === 'messages') {
    return <MessagesView />;
  }
  return <StudentHome isOffline={isOffline} />;
}

function StudentHome({ isOffline }: any) {
  const courses = [
    { name: 'Biology', color: 'from-green-400 to-green-500', progress: 65, lessons: 24 },
    { name: 'Chemistry', color: 'from-blue-400 to-blue-500', progress: 48, lessons: 28 },
    { name: 'Physics', color: 'from-purple-400 to-purple-500', progress: 72, lessons: 32 },
    { name: 'Math', color: 'from-orange-400 to-orange-500', progress: 55, lessons: 36 },
    { name: 'ICT', color: 'from-teal-400 to-cyan-500', progress: 38, lessons: 20 },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-gray-900 mb-1">Welcome back, Rahima!</h2>
        <p className="text-sm text-gray-600">Continue your learning journey</p>
      </div>

      {isOffline && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex items-center gap-2 text-yellow-800">
          <WifiOff className="w-4 h-4" />
          <span className="text-sm">You're offline. Downloaded content available.</span>
        </div>
      )}

      <div>
        <h3 className="text-gray-900 mb-3">My Courses</h3>
        <div className="grid grid-cols-2 gap-3">
          {courses.map((course, index) => (
            <div key={index} className={`bg-gradient-to-br ${course.color} rounded-xl p-4 text-white`}>
              <h4 className="mb-2">{course.name}</h4>
              <p className="text-sm opacity-90 mb-2">{course.lessons} Lessons</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-white/30 rounded-full h-1.5">
                  <div 
                    className="bg-white rounded-full h-1.5" 
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
                <span className="text-xs">{course.progress}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-gray-900 mb-3">Continue Learning</h3>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start gap-3">
            <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
              <Play className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <h4 className="text-gray-900">Cell Biology</h4>
              <p className="text-sm text-gray-600 mb-2">Chapter 3, Lesson 5</p>
              <Badge variant="secondary" className="text-xs">8 min left</Badge>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-gray-900 mb-3">Today's Progress</h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-lg border border-gray-200 p-3 text-center">
            <p className="text-2xl text-blue-600">3</p>
            <p className="text-xs text-gray-600">Lessons</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 text-center">
            <p className="text-2xl text-green-600">45m</p>
            <p className="text-xs text-gray-600">Time</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3 text-center">
            <p className="text-2xl text-purple-600">89%</p>
            <p className="text-xs text-gray-600">Score</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CoursesView({ isOffline }: any) {
  const courses = [
    { name: 'Biology', icon: '🧬', lessons: 24, completed: 16, downloaded: true },
    { name: 'Chemistry', icon: '⚗️', lessons: 28, completed: 13, downloaded: true },
    { name: 'Physics', icon: '⚛️', lessons: 32, completed: 23, downloaded: false },
    { name: 'Mathematics', icon: '📐', lessons: 36, completed: 20, downloaded: true },
    { name: 'ICT', icon: '💻', lessons: 20, completed: 8, downloaded: true },
    { name: 'English', icon: '📚', lessons: 30, completed: 18, downloaded: false },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search courses..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200"
          />
        </div>
      </div>

      <div>
        <h3 className="text-gray-900 mb-4">All Courses</h3>
        <div className="space-y-3">
          {courses.map((course, index) => (
            <div key={index} className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center shrink-0 text-2xl">
                  {course.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-gray-900">{course.name}</h4>
                    {course.downloaded && !isOffline && (
                      <Badge variant="secondary" className="text-xs gap-1">
                        <Download className="w-3 h-3" />
                        Downloaded
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    {course.completed} of {course.lessons} lessons completed
                  </p>
                  <Progress value={(course.completed / course.lessons) * 100} className="h-1.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProgressView() {
  return (
    <div className="p-6 space-y-6">
      <h2 className="text-gray-900">My Progress</h2>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white">
          <p className="text-sm opacity-90 mb-1">Total Lessons</p>
          <p className="text-3xl">72</p>
          <p className="text-xs opacity-75 mt-2">Completed</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white">
          <p className="text-sm opacity-90 mb-1">Study Time</p>
          <p className="text-3xl">48h</p>
          <p className="text-xs opacity-75 mt-2">This month</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-gray-900 mb-4">Weekly Activity</h3>
        <div className="flex items-end justify-between gap-2 h-32">
          {[40, 65, 45, 80, 55, 70, 85].map((height, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <div
                className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t"
                style={{ height: `${height}%` }}
              ></div>
              <span className="text-xs text-gray-600">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-gray-900 mb-4">Course Progress</h3>
        <div className="space-y-4">
          {[
            { name: 'Physics', progress: 72, color: 'bg-purple-500' },
            { name: 'Biology', progress: 65, color: 'bg-green-500' },
            { name: 'Math', progress: 55, color: 'bg-orange-500' },
            { name: 'Chemistry', progress: 48, color: 'bg-blue-500' },
            { name: 'ICT', progress: 38, color: 'bg-teal-500' },
          ].map((course, index) => (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-700">{course.name}</span>
                <span className="text-sm text-gray-600">{course.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`${course.color} h-2 rounded-full transition-all`}
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MessagesView() {
  const messages = [
    {
      from: 'Mr. Rahman',
      role: 'Biology Teacher',
      message: 'Great work on your recent quiz! Keep it up.',
      time: '2h ago',
      unread: true,
    },
    {
      from: 'System',
      role: 'Notification',
      message: 'New physics lesson available for download',
      time: '5h ago',
      unread: true,
    },
    {
      from: 'Ms. Sultana',
      role: 'Chemistry Teacher',
      message: 'Don\'t forget to complete Chapter 4 exercises',
      time: '1d ago',
      unread: false,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-gray-900">Messages</h2>

      <div className="space-y-3">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`bg-white rounded-lg border p-4 ${
              msg.unread ? 'border-blue-300 bg-blue-50/50' : 'border-gray-200'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white shrink-0">
                {msg.from[0]}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <p className="text-gray-900">{msg.from}</p>
                    <p className="text-xs text-gray-600">{msg.role}</p>
                  </div>
                  <span className="text-xs text-gray-500">{msg.time}</span>
                </div>
                <p className="text-sm text-gray-700 mt-2">{msg.message}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ParentView() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-gray-900 mb-1">Parent Dashboard</h2>
        <p className="text-sm text-gray-600">Monitoring Rahima's progress</p>
      </div>

      <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 text-white">
        <p className="text-sm opacity-90 mb-2">Overall Performance</p>
        <p className="text-4xl mb-1">89%</p>
        <p className="text-sm opacity-75">Above class average</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-sm text-gray-600 mb-1">Study Time</p>
          <p className="text-2xl text-gray-900">6.5h</p>
          <p className="text-xs text-gray-500">This week</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <p className="text-sm text-gray-600 mb-1">Lessons Done</p>
          <p className="text-2xl text-gray-900">12</p>
          <p className="text-xs text-gray-500">This week</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { subject: 'Biology', activity: 'Completed Quiz', score: '95%', time: '2h ago' },
            { subject: 'Physics', activity: 'Watched Lesson', score: '—', time: '4h ago' },
            { subject: 'Math', activity: 'Completed Exercise', score: '88%', time: '1d ago' },
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-900">{item.subject}</p>
                <p className="text-xs text-gray-600">{item.activity}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-900">{item.score}</p>
                <p className="text-xs text-gray-500">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TeacherView() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-gray-900 mb-1">Teacher Dashboard</h2>
        <p className="text-sm text-gray-600">Managing your classes</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-lg border border-gray-200 p-3 text-center">
          <p className="text-2xl text-blue-600">4</p>
          <p className="text-xs text-gray-600">Classes</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-3 text-center">
          <p className="text-2xl text-green-600">128</p>
          <p className="text-xs text-gray-600">Students</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-3 text-center">
          <p className="text-2xl text-purple-600">12</p>
          <p className="text-xs text-gray-600">Pending</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-gray-900 mb-4">My Classes</h3>
        <div className="space-y-3">
          {[
            { name: 'Class 10 - Biology A', students: 35, progress: 68 },
            { name: 'Class 9 - Biology B', students: 32, progress: 72 },
            { name: 'Class 10 - Biology C', students: 28, progress: 65 },
          ].map((cls, index) => (
            <div key={index} className="p-3 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-gray-900">{cls.name}</h4>
                <Badge variant="secondary">{cls.students} students</Badge>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-gray-200 rounded-full h-1.5">
                  <div
                    className="bg-green-500 h-1.5 rounded-full"
                    style={{ width: `${cls.progress}%` }}
                  ></div>
                </div>
                <span className="text-xs text-gray-600">{cls.progress}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-gray-900 mb-4">Recent Submissions</h3>
        <div className="space-y-2">
          {[
            { student: 'Rahima Khan', assignment: 'Chapter 3 Quiz', status: 'pending' },
            { student: 'Amir Hossain', assignment: 'Lab Report', status: 'pending' },
            { student: 'Fatima Ahmed', assignment: 'Exercise 4.2', status: 'pending' },
          ].map((submission, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-900">{submission.student}</p>
                <p className="text-xs text-gray-600">{submission.assignment}</p>
              </div>
              <Button size="sm" variant="outline">Review</Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AdminView() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-gray-900 mb-1">Admin Dashboard</h2>
        <p className="text-sm text-gray-600">System management and oversight</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white">
          <p className="text-sm opacity-90 mb-1">Total Users</p>
          <p className="text-3xl">1,247</p>
          <p className="text-xs opacity-75 mt-2">+89 this week</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white">
          <p className="text-sm opacity-90 mb-1">Active Sessions</p>
          <p className="text-3xl">342</p>
          <p className="text-xs opacity-75 mt-2">Right now</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <div className="bg-white rounded-lg border border-gray-200 p-3 text-center">
          <p className="text-xl text-blue-600">956</p>
          <p className="text-xs text-gray-600">Students</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-3 text-center">
          <p className="text-xl text-purple-600">42</p>
          <p className="text-xs text-gray-600">Teachers</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-3 text-center">
          <p className="text-xl text-green-600">245</p>
          <p className="text-xs text-gray-600">Parents</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-3 text-center">
          <p className="text-xl text-orange-600">4</p>
          <p className="text-xs text-gray-600">Managers</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="justify-start gap-2">
            <Users className="w-4 h-4" />
            User Management
          </Button>
          <Button variant="outline" className="justify-start gap-2">
            <Settings className="w-4 h-4" />
            System Settings
          </Button>
          <Button variant="outline" className="justify-start gap-2">
            <BookOpen className="w-4 h-4" />
            Content Approval
          </Button>
          <Button variant="outline" className="justify-start gap-2">
            <BarChart className="w-4 h-4" />
            Analytics
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { action: 'New teacher registered', user: 'Mr. Karim', time: '10 min ago', type: 'user' },
            { action: 'Course content updated', user: 'Admin', time: '1h ago', type: 'content' },
            { action: 'System backup completed', user: 'System', time: '3h ago', type: 'system' },
            { action: '25 new students enrolled', user: 'Manager', time: '5h ago', type: 'user' },
          ].map((activity, index) => (
            <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                activity.type === 'user' ? 'bg-blue-100 text-blue-600' :
                activity.type === 'content' ? 'bg-green-100 text-green-600' :
                'bg-purple-100 text-purple-600'
              }`}>
                {activity.type === 'user' && <Users className="w-4 h-4" />}
                {activity.type === 'content' && <BookOpen className="w-4 h-4" />}
                {activity.type === 'system' && <Settings className="w-4 h-4" />}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">{activity.action}</p>
                <p className="text-xs text-gray-600">{activity.user} • {activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-gray-900 mb-4">System Health</h3>
        <div className="space-y-3">
          {[
            { metric: 'Server Status', value: 'Operational', status: 'good' },
            { metric: 'Database', value: '98.2% Available', status: 'good' },
            { metric: 'Storage Used', value: '68% of 1TB', status: 'warning' },
            { metric: 'API Response', value: '142ms avg', status: 'good' },
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between p-2">
              <span className="text-sm text-gray-700">{item.metric}</span>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-900">{item.value}</span>
                <div className={`w-2 h-2 rounded-full ${
                  item.status === 'good' ? 'bg-green-500' : 'bg-yellow-500'
                }`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
