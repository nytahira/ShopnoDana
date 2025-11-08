import { Card } from './ui/card';
import { ArrowDown, ArrowRight } from 'lucide-react';

export function UIFlow() {
  const flows = [
    {
      role: 'Student',
      color: 'from-green-500 to-emerald-500',
      steps: [
        { name: 'Login / Register', desc: 'Simple authentication with mobile number' },
        { name: 'Home Dashboard', desc: 'View courses, progress, and notifications' },
        { name: 'Select Course', desc: 'Browse available subjects (Biology, Chemistry, Physics, etc.)' },
        { name: 'Choose Lesson', desc: 'Access lesson content, videos, and materials' },
        { name: 'Learn & Practice', desc: 'Watch videos, complete exercises, take quizzes' },
        { name: 'Track Progress', desc: 'View daily progress, achievements, and completion status' },
        { name: 'Messages', desc: 'Communicate with teachers, receive notifications' },
      ],
    },
    {
      role: 'Parent',
      color: 'from-blue-500 to-cyan-500',
      steps: [
        { name: 'Login / Register', desc: 'Link to student account' },
        { name: 'Dashboard', desc: 'Overview of child\'s learning activity' },
        { name: 'Progress Reports', desc: 'View detailed progress and performance metrics' },
        { name: 'Notifications', desc: 'Receive updates on achievements and milestones' },
        { name: 'Messages', desc: 'Communicate with teachers and administration' },
      ],
    },
    {
      role: 'Teacher',
      color: 'from-purple-500 to-pink-500',
      steps: [
        { name: 'Login', desc: 'Access teacher dashboard' },
        { name: 'My Classes', desc: 'View assigned classes and students' },
        { name: 'Student Management', desc: 'Monitor individual and class performance' },
        { name: 'Content Management', desc: 'Upload lessons, assignments, and materials' },
        { name: 'Communication', desc: 'Send messages to students and parents' },
        { name: 'Reports', desc: 'Generate performance reports and analytics' },
      ],
    },
  ];

  const commonFlow = [
    'Login / Register',
    'Home',
    'Course',
    'Lesson',
    'Progress',
    'Messages',
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-gray-900">UI Flow</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Navigation flow and information architecture for different user roles
        </p>
      </div>

      {/* Main Flow Diagram */}
      <Card className="p-8 bg-gradient-to-br from-blue-50 to-purple-50">
        <h2 className="text-center text-gray-900 mb-8">Core Navigation Flow</h2>
        <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-6 max-w-5xl mx-auto">
          {commonFlow.map((step, index) => (
            <div key={index} className="flex items-center gap-4 lg:gap-6">
              <div className="flex flex-col items-center">
                <div className="w-32 h-24 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center text-white shadow-lg hover:scale-105 transition-transform">
                  <span className="text-center px-2">{step}</span>
                </div>
                <div className="text-xs text-gray-600 mt-2">Step {index + 1}</div>
              </div>
              {index < commonFlow.length - 1 && (
                <div className="hidden lg:block">
                  <ArrowRight className="w-6 h-6 text-blue-600" />
                </div>
              )}
              {index < commonFlow.length - 1 && (
                <div className="lg:hidden">
                  <ArrowDown className="w-6 h-6 text-blue-600" />
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Role-based Flows */}
      <div className="space-y-6">
        <h2 className="text-center text-gray-900">Role-Based User Flows</h2>
        {flows.map((flow, flowIndex) => (
          <Card key={flowIndex} className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-12 h-12 bg-gradient-to-br ${flow.color} rounded-lg flex items-center justify-center text-white shrink-0`}>
                {flow.role === 'Student' && '👨‍🎓'}
                {flow.role === 'Parent' && '👨‍👩‍👧'}
                {flow.role === 'Teacher' && '👨‍🏫'}
              </div>
              <h3 className="text-gray-900">{flow.role} Flow</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {flow.steps.map((step, stepIndex) => (
                <div key={stepIndex} className="relative">
                  <Card className="p-4 bg-gradient-to-br from-gray-50 to-white hover:shadow-md transition-shadow h-full">
                    <div className="flex items-start gap-2 mb-2">
                      <div className={`w-6 h-6 bg-gradient-to-br ${flow.color} rounded-full flex items-center justify-center text-white text-xs shrink-0`}>
                        {stepIndex + 1}
                      </div>
                      <h4 className="text-gray-900 text-sm">{step.name}</h4>
                    </div>
                    <p className="text-xs text-gray-600 ml-8">{step.desc}</p>
                  </Card>
                  {stepIndex < flow.steps.length - 1 && (
                    <div className="hidden xl:block absolute top-1/2 -right-2 transform translate-x-full -translate-y-1/2 z-10">
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Manager & Admin Flows */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6 bg-orange-50 border-orange-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center text-white">
              💼
            </div>
            <h3 className="text-orange-900">Manager Flow</h3>
          </div>
          <ul className="space-y-3">
            {[
              'Login',
              'Dashboard Overview',
              'Teacher Management',
              'Class & Course Oversight',
              'Performance Analytics',
              'Content Approval',
              'Reports & Insights',
            ].map((step, index) => (
              <li key={index} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-orange-200">
                <span className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs shrink-0">
                  {index + 1}
                </span>
                <span className="text-orange-900">{step}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-6 bg-red-50 border-red-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg flex items-center justify-center text-white">
              🛡️
            </div>
            <h3 className="text-red-900">Admin Flow</h3>
          </div>
          <ul className="space-y-3">
            {[
              'Login',
              'System Dashboard',
              'User Management',
              'Role & Permission Control',
              'System Settings',
              'Data Management',
              'Security & Backups',
            ].map((step, index) => (
              <li key={index} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-red-200">
                <span className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs shrink-0">
                  {index + 1}
                </span>
                <span className="text-red-900">{step}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Key Features in Flow */}
      <Card className="p-8 bg-gradient-to-br from-green-50 to-teal-50 border-green-200">
        <h2 className="text-green-900 mb-6">Key Navigation Principles</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-green-900 mb-3">⚡ Simple & Fast</h3>
            <p className="text-green-800">Maximum 3 clicks to reach any feature. Clear navigation paths with minimal cognitive load.</p>
          </div>
          <div>
            <h3 className="text-green-900 mb-3">📱 Offline-First</h3>
            <p className="text-green-800">Critical features accessible offline. Downloads managed intelligently to save data.</p>
          </div>
          <div>
            <h3 className="text-green-900 mb-3">🎯 Context-Aware</h3>
            <p className="text-green-800">Role-based navigation showing only relevant options. Personalized based on user type.</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
