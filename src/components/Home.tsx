import { ArrowRight, BookOpen, Users, Wifi, DollarSign, BarChart, Bell, Download } from 'lucide-react';
import { Card } from './ui/card';

interface HomeProps {
  onNavigate: (section: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const features = [
    { icon: <Download className="w-6 h-6" />, title: 'Offline Access', desc: 'Learn without internet' },
    { icon: <BookOpen className="w-6 h-6" />, title: 'Guided Teaching', desc: 'Step-by-step lessons' },
    { icon: <Wifi className="w-6 h-6" />, title: 'Low Data Usage', desc: 'Save mobile data' },
    { icon: <DollarSign className="w-6 h-6" />, title: 'Affordable', desc: 'Lower tuition fees' },
    { icon: <BarChart className="w-6 h-6" />, title: 'Progress Reports', desc: 'Daily tracking' },
    { icon: <Bell className="w-6 h-6" />, title: 'Notifications', desc: 'For students & parents' },
  ];

  const sections = [
    { id: 'empathy', name: 'Empathy Map', icon: '💭', color: 'from-purple-500 to-pink-500' },
    { id: 'stakeholder', name: 'Stakeholder Analysis', icon: '👥', color: 'from-blue-500 to-cyan-500' },
    { id: 'journey', name: 'User Journey Map', icon: '🗺️', color: 'from-green-500 to-teal-500' },
    { id: 'hmw', name: 'HMW Questions', icon: '❓', color: 'from-yellow-500 to-orange-500' },
    { id: 'flow', name: 'UI Flow', icon: '🔄', color: 'from-indigo-500 to-purple-500' },
    { id: 'wireframes', name: 'Wireframes', icon: '📐', color: 'from-gray-500 to-gray-700' },
    { id: 'design', name: 'UI Design', icon: '🎨', color: 'from-rose-500 to-red-500' },
    { id: 'feedback', name: 'Usability Testing', icon: '📊', color: 'from-emerald-500 to-green-500' },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <div className="inline-block">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">📚</span>
          </div>
        </div>
        <div className="space-y-3">
          <h1 className="text-gray-900">Smart Education Platform</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering students in Bangladesh (Class 8-12) with accessible, offline-friendly learning for areas with limited connectivity and resources
          </p>
        </div>
      </div>

      {/* Problem Statement */}
      <Card className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
        <div className="space-y-4">
          <h2 className="text-blue-900">The Challenge</h2>
          <p className="text-lg text-blue-800">
            Students in remote areas of Bangladesh face multiple barriers: weak ICT skills, poor internet connectivity, 
            lack of expert teachers, and high tuition costs. They need a solution that works offline, provides guided learning, 
            and keeps both students and parents informed of progress.
          </p>
        </div>
      </Card>

      {/* Key Features */}
      <div>
        <h2 className="text-center text-gray-900 mb-8">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 shrink-0">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-gray-900 mb-1">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* User Roles */}
      <div>
        <h2 className="text-center text-gray-900 mb-8">User Roles</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {['Student', 'Teacher', 'Parent', 'Manager', 'Admin'].map((role) => (
            <Card key={role} className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-gray-900">{role}</h3>
            </Card>
          ))}
        </div>
      </div>

      {/* Research & Design Sections */}
      <div>
        <h2 className="text-center text-gray-900 mb-8">Design Process & Research</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => onNavigate(section.id)}
              className="group text-left"
            >
              <Card className="p-6 hover:shadow-xl transition-all duration-300 h-full">
                <div className={`w-16 h-16 bg-gradient-to-br ${section.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <span className="text-3xl">{section.icon}</span>
                </div>
                <h3 className="text-gray-900 mb-2">{section.name}</h3>
                <div className="flex items-center text-blue-600 group-hover:gap-2 transition-all">
                  <span>View</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            </button>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center py-12">
        <button
          onClick={() => onNavigate('design')}
          className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:shadow-lg transition-all inline-flex items-center gap-2"
        >
          <span>View Live Prototype</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
