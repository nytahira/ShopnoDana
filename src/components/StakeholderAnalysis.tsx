import { Card } from './ui/card';
import { Users, GraduationCap, Heart, Briefcase, Shield } from 'lucide-react';

export function StakeholderAnalysis() {
  const stakeholders = [
    {
      name: 'Students',
      icon: <GraduationCap className="w-8 h-8" />,
      color: 'from-green-400 to-green-500',
      interests: [
        'Easy to understand content',
        'Offline access to lessons',
        'Low data consumption',
        'Track their own progress',
        'Affordable learning solution',
      ],
      influence: 'High',
      engagement: 'Daily',
    },
    {
      name: 'Parents',
      icon: <Heart className="w-8 h-8" />,
      color: 'from-blue-400 to-blue-500',
      interests: [
        'Monitor child\'s progress',
        'Receive regular updates',
        'Affordable tuition fees',
        'Quality education for children',
        'Easy communication with teachers',
      ],
      influence: 'High',
      engagement: 'Weekly',
    },
    {
      name: 'Teachers',
      icon: <Users className="w-8 h-8" />,
      color: 'from-purple-400 to-purple-500',
      interests: [
        'Manage multiple classes easily',
        'Track student performance',
        'Share learning materials',
        'Communicate with parents',
        'Provide personalized guidance',
      ],
      influence: 'High',
      engagement: 'Daily',
    },
    {
      name: 'Manager',
      icon: <Briefcase className="w-8 h-8" />,
      color: 'from-orange-400 to-orange-500',
      interests: [
        'Oversee multiple teachers',
        'Monitor overall performance',
        'Manage course curriculum',
        'Ensure quality standards',
        'Generate reports and analytics',
      ],
      influence: 'Medium',
      engagement: 'Weekly',
    },
    {
      name: 'Admin',
      icon: <Shield className="w-8 h-8" />,
      color: 'from-red-400 to-red-500',
      interests: [
        'System management and security',
        'User role management',
        'Platform maintenance',
        'Data backup and recovery',
        'Technical support coordination',
      ],
      influence: 'Medium',
      engagement: 'As needed',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-gray-900">Stakeholder Analysis</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Identifying all parties involved in the Smart Education platform and understanding their needs, interests, and influence
        </p>
      </div>

      {/* Venn Diagram Visual */}
      <Card className="p-12 bg-gradient-to-br from-blue-50 to-purple-50">
        <h2 className="text-center text-gray-900 mb-12">Key Stakeholder Relationships</h2>
        <div className="relative max-w-2xl mx-auto h-96">
          {/* Students Circle */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-green-400/40 flex items-center justify-center border-4 border-green-500">
            <div className="text-center">
              <GraduationCap className="w-12 h-12 mx-auto mb-2 text-green-700" />
              <p className="text-green-900">Students</p>
              <p className="text-sm text-green-800">Primary Users</p>
            </div>
          </div>
          
          {/* Parents Circle */}
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-blue-400/40 flex items-center justify-center border-4 border-blue-500">
            <div className="text-center">
              <Heart className="w-12 h-12 mx-auto mb-2 text-blue-700" />
              <p className="text-blue-900">Parents</p>
              <p className="text-sm text-blue-800">Monitors</p>
            </div>
          </div>
          
          {/* Teachers/Admin Circle */}
          <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-purple-400/40 flex items-center justify-center border-4 border-purple-500">
            <div className="text-center">
              <Users className="w-12 h-12 mx-auto mb-2 text-purple-700" />
              <p className="text-purple-900">Teachers & Admin</p>
              <p className="text-sm text-purple-800">Facilitators</p>
            </div>
          </div>

          {/* Center overlap */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center bg-white/90 p-4 rounded-lg shadow-lg">
            <p className="text-gray-900">Shared Goal</p>
            <p className="text-sm text-gray-700">Quality Education</p>
          </div>
        </div>
      </Card>

      {/* Detailed Stakeholder Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {stakeholders.map((stakeholder, index) => (
          <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4 mb-6">
              <div className={`w-16 h-16 bg-gradient-to-br ${stakeholder.color} rounded-xl flex items-center justify-center text-white shrink-0`}>
                {stakeholder.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-gray-900 mb-1">{stakeholder.name}</h3>
                <div className="flex gap-4 text-sm">
                  <span className="text-gray-600">Influence: <span className="text-gray-900">{stakeholder.influence}</span></span>
                  <span className="text-gray-600">Engagement: <span className="text-gray-900">{stakeholder.engagement}</span></span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-gray-900 mb-3">Key Interests & Needs</h4>
              <ul className="space-y-2">
                {stakeholder.interests.map((interest, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-700">
                    <span className="text-blue-600 shrink-0">•</span>
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>

      {/* Stakeholder Matrix */}
      <Card className="p-8 bg-gray-50">
        <h2 className="text-gray-900 mb-6">Power-Interest Matrix</h2>
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-6 bg-red-50 border-red-200">
            <h3 className="text-red-900 mb-3">High Power, High Interest</h3>
            <p className="text-red-800 mb-2">Manage Closely</p>
            <ul className="space-y-1 text-red-700">
              <li>• Students</li>
              <li>• Parents</li>
              <li>• Teachers</li>
            </ul>
          </Card>
          
          <Card className="p-6 bg-yellow-50 border-yellow-200">
            <h3 className="text-yellow-900 mb-3">High Power, Low Interest</h3>
            <p className="text-yellow-800 mb-2">Keep Satisfied</p>
            <ul className="space-y-1 text-yellow-700">
              <li>• Manager</li>
              <li>• Admin</li>
            </ul>
          </Card>
          
          <Card className="p-6 bg-blue-50 border-blue-200">
            <h3 className="text-blue-900 mb-3">Low Power, High Interest</h3>
            <p className="text-blue-800 mb-2">Keep Informed</p>
            <ul className="space-y-1 text-blue-700">
              <li>• Content Creators</li>
              <li>• Support Staff</li>
            </ul>
          </Card>
          
          <Card className="p-6 bg-gray-100 border-gray-300">
            <h3 className="text-gray-900 mb-3">Low Power, Low Interest</h3>
            <p className="text-gray-800 mb-2">Monitor</p>
            <ul className="space-y-1 text-gray-700">
              <li>• General Public</li>
              <li>• External Observers</li>
            </ul>
          </Card>
        </div>
      </Card>
    </div>
  );
}
