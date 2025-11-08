import { Card } from './ui/card';
import { Lightbulb, Wifi, DollarSign, Users, Navigation, BarChart, Bell, BookOpen } from 'lucide-react';

export function HMWQuestions() {
  const hmwCategories = [
    {
      category: 'Connectivity & Data',
      icon: <Wifi className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500',
      questions: [
        'How might we enable offline learning to reduce data dependency?',
        'How might we minimize data consumption during online sessions?',
        'How might we optimize content for slow internet connections?',
        'How might we allow students to download entire courses for offline use?',
      ],
    },
    {
      category: 'Affordability',
      icon: <DollarSign className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-500',
      questions: [
        'How might we make quality education affordable for low-income families?',
        'How might we offer flexible payment options?',
        'How might we provide free trial periods to demonstrate value?',
        'How might we create scholarship programs for deserving students?',
      ],
    },
    {
      category: 'Usability & Navigation',
      icon: <Navigation className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500',
      questions: [
        'How might we create an intuitive interface for users with limited ICT skills?',
        'How might we provide guided onboarding for new users?',
        'How might we simplify navigation to key features?',
        'How might we use visual cues to help students find content easily?',
      ],
    },
    {
      category: 'Guided Learning',
      icon: <BookOpen className="w-6 h-6" />,
      color: 'from-orange-500 to-red-500',
      questions: [
        'How might we provide step-by-step guidance through the syllabus?',
        'How might we compensate for lack of expert teachers?',
        'How might we create personalized learning paths?',
        'How might we offer interactive doubt-clearing mechanisms?',
      ],
    },
    {
      category: 'Progress Tracking',
      icon: <BarChart className="w-6 h-6" />,
      color: 'from-indigo-500 to-blue-500',
      questions: [
        'How might we show daily progress in an engaging way?',
        'How might we help students visualize their learning journey?',
        'How might we track completion of the entire syllabus?',
        'How might we identify areas where students need more help?',
      ],
    },
    {
      category: 'Communication',
      icon: <Bell className="w-6 h-6" />,
      color: 'from-yellow-500 to-orange-500',
      questions: [
        'How might we keep parents informed of their child\'s progress?',
        'How might we send notifications that motivate students?',
        'How might we enable easy teacher-student communication?',
        'How might we notify both students and parents of important updates?',
      ],
    },
    {
      category: 'Role Management',
      icon: <Users className="w-6 h-6" />,
      color: 'from-teal-500 to-green-500',
      questions: [
        'How might we create distinct experiences for different user roles?',
        'How might we empower teachers to manage their classes effectively?',
        'How might we give parents appropriate visibility without overwhelming them?',
        'How might we enable managers and admins to oversee the platform efficiently?',
      ],
    },
    {
      category: 'Content Delivery',
      icon: <Lightbulb className="w-6 h-6" />,
      color: 'from-pink-500 to-rose-500',
      questions: [
        'How might we present the complete syllabus in a digestible format?',
        'How might we make video lessons engaging and easy to understand?',
        'How might we provide practice exercises that reinforce learning?',
        'How might we adapt content for different learning speeds?',
      ],
    },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-gray-900">How Might We Questions</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Reframing challenges as opportunities for innovative solutions in the Smart Education platform
        </p>
      </div>

      {/* Introduction */}
      <Card className="p-8 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center text-white shrink-0">
            <Lightbulb className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <h2 className="text-purple-900 mb-3">About HMW Questions</h2>
            <p className="text-purple-800 mb-4">
              "How Might We" questions transform problems into opportunities. They're optimistic, open-ended, and invite creative solutions without prescribing specific answers.
            </p>
            <p className="text-purple-800">
              Below are HMW questions organized by key challenge areas identified through user research with students, parents, and teachers in Bangladesh.
            </p>
          </div>
        </div>
      </Card>

      {/* HMW Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {hmwCategories.map((category, index) => (
          <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center text-white shrink-0`}>
                {category.icon}
              </div>
              <h3 className="text-gray-900">{category.category}</h3>
            </div>
            
            <div className="space-y-3">
              {category.questions.map((question, i) => (
                <div key={i} className="p-4 bg-gradient-to-r from-gray-50 to-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
                  <p className="text-gray-800">{question}</p>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Priority Matrix */}
      <Card className="p-8 bg-gray-50">
        <h2 className="text-gray-900 mb-6">Priority HMW Questions</h2>
        <p className="text-gray-700 mb-6">
          Based on impact and feasibility analysis, these are the most critical questions to address:
        </p>
        
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 bg-gradient-to-br from-red-50 to-orange-50 border-red-200">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🔥</span>
              <h3 className="text-red-900">High Priority</h3>
            </div>
            <ul className="space-y-3">
              <li className="text-red-800">
                <span className="inline-block w-2 h-2 bg-red-600 rounded-full mr-2"></span>
                Enable offline learning
              </li>
              <li className="text-red-800">
                <span className="inline-block w-2 h-2 bg-red-600 rounded-full mr-2"></span>
                Simplify navigation & usability
              </li>
              <li className="text-red-800">
                <span className="inline-block w-2 h-2 bg-red-600 rounded-full mr-2"></span>
                Minimize data consumption
              </li>
              <li className="text-red-800">
                <span className="inline-block w-2 h-2 bg-red-600 rounded-full mr-2"></span>
                Daily progress tracking
              </li>
            </ul>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">⚡</span>
              <h3 className="text-yellow-900">Medium Priority</h3>
            </div>
            <ul className="space-y-3">
              <li className="text-yellow-800">
                <span className="inline-block w-2 h-2 bg-yellow-600 rounded-full mr-2"></span>
                Affordable pricing
              </li>
              <li className="text-yellow-800">
                <span className="inline-block w-2 h-2 bg-yellow-600 rounded-full mr-2"></span>
                Parent notifications
              </li>
              <li className="text-yellow-800">
                <span className="inline-block w-2 h-2 bg-yellow-600 rounded-full mr-2"></span>
                Complete syllabus view
              </li>
              <li className="text-yellow-800">
                <span className="inline-block w-2 h-2 bg-yellow-600 rounded-full mr-2"></span>
                Guided learning paths
              </li>
            </ul>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">💡</span>
              <h3 className="text-blue-900">Future Scope</h3>
            </div>
            <ul className="space-y-3">
              <li className="text-blue-800">
                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                AI-powered recommendations
              </li>
              <li className="text-blue-800">
                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                Live doubt-clearing sessions
              </li>
              <li className="text-blue-800">
                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                Peer learning communities
              </li>
              <li className="text-blue-800">
                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                Gamification elements
              </li>
            </ul>
          </Card>
        </div>
      </Card>
    </div>
  );
}
