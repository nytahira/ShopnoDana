import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle, AlertCircle, Info, TrendingUp, Users, Target } from 'lucide-react';

export function UsabilityFeedback() {
  const testingResults = [
    {
      category: 'Navigation & Usability',
      icon: <Target className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500',
      findings: [
        {
          type: 'positive',
          feedback: 'Users found the bottom navigation intuitive and easy to reach with one hand',
          impact: 'high',
        },
        {
          type: 'positive',
          feedback: '90% of users could complete basic tasks without guidance after the first use',
          impact: 'high',
        },
        {
          type: 'issue',
          feedback: 'Some users wanted a quick way to return to home from any screen',
          impact: 'medium',
          recommendation: 'Add persistent home button in top navigation bar',
        },
      ],
    },
    {
      category: 'Offline Functionality',
      icon: <CheckCircle className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-500',
      findings: [
        {
          type: 'positive',
          feedback: 'Users loved the ability to download lessons for offline viewing',
          impact: 'high',
        },
        {
          type: 'positive',
          feedback: 'Offline mode indicator was clear and helpful',
          impact: 'medium',
        },
        {
          type: 'suggestion',
          feedback: 'Users want to see how much storage space downloaded content uses',
          impact: 'medium',
          recommendation: 'Add storage usage indicator in settings',
        },
      ],
    },
    {
      category: 'Visual Design',
      icon: <Info className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500',
      findings: [
        {
          type: 'positive',
          feedback: 'Color-coded courses help users quickly identify subjects',
          impact: 'medium',
        },
        {
          type: 'issue',
          feedback: 'Some text was too small for users with poor eyesight',
          impact: 'medium',
          recommendation: 'Increase minimum font size to 14px, add text size controls',
        },
        {
          type: 'positive',
          feedback: 'Progress visualizations motivated users to continue learning',
          impact: 'high',
        },
      ],
    },
    {
      category: 'Content Access',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'from-orange-500 to-red-500',
      findings: [
        {
          type: 'positive',
          feedback: 'Video lessons were clear and engaging',
          impact: 'high',
        },
        {
          type: 'issue',
          feedback: 'Users wanted to see the complete syllabus at a glance',
          impact: 'high',
          recommendation: 'Add syllabus overview page with chapter breakdown',
        },
        {
          type: 'suggestion',
          feedback: 'Request for ability to bookmark important lessons',
          impact: 'low',
          recommendation: 'Implement favorites/bookmarks feature',
        },
      ],
    },
  ];

  const participants = {
    total: 15,
    students: 8,
    parents: 4,
    teachers: 3,
    ageRange: '13-45',
    location: 'Sylhet & Chittagong districts',
  };

  const metrics = [
    { label: 'Task Success Rate', value: '92%', trend: 'up', color: 'text-green-600' },
    { label: 'Average Time on Task', value: '2.3 min', trend: 'down', color: 'text-green-600' },
    { label: 'User Satisfaction', value: '4.6/5', trend: 'up', color: 'text-blue-600' },
    { label: 'Error Rate', value: '8%', trend: 'down', color: 'text-orange-600' },
  ];

  const improvements = [
    {
      priority: 'High',
      color: 'bg-red-100 text-red-800 border-red-200',
      items: [
        'Add complete syllabus overview page',
        'Increase base font size to 14px minimum',
        'Add quick home button in header',
      ],
    },
    {
      priority: 'Medium',
      color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      items: [
        'Show storage usage for downloaded content',
        'Add text size adjustment controls',
        'Implement lesson bookmarking feature',
      ],
    },
    {
      priority: 'Low',
      color: 'bg-blue-100 text-blue-800 border-blue-200',
      items: [
        'Add dark mode option',
        'Enhance search functionality',
        'Add course completion certificates',
      ],
    },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-gray-900">Usability Testing Feedback</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Insights and recommendations from user testing sessions with students, parents, and teachers
        </p>
      </div>

      {/* Testing Overview */}
      <Card className="p-8 bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
        <h2 className="text-blue-900 mb-6">Testing Overview</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-blue-600" />
              <div>
                <p className="text-blue-900">Total Participants</p>
                <p className="text-2xl text-blue-900">{participants.total}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="bg-white rounded-lg p-3 border border-blue-200">
                <p className="text-sm text-gray-600">Students</p>
                <p className="text-xl text-gray-900">{participants.students}</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-blue-200">
                <p className="text-sm text-gray-600">Parents</p>
                <p className="text-xl text-gray-900">{participants.parents}</p>
              </div>
              <div className="bg-white rounded-lg p-3 border border-blue-200">
                <p className="text-sm text-gray-600">Teachers</p>
                <p className="text-xl text-gray-900">{participants.teachers}</p>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div>
              <h3 className="text-blue-900 mb-2">Testing Details</h3>
              <ul className="space-y-2 text-blue-800">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 shrink-0">•</span>
                  <span>Age Range: {participants.ageRange} years</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 shrink-0">•</span>
                  <span>Location: {participants.location}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 shrink-0">•</span>
                  <span>Duration: 2 weeks of testing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 shrink-0">•</span>
                  <span>Method: In-person and remote testing</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Card>

      {/* Key Metrics */}
      <div>
        <h2 className="text-gray-900 mb-6">Key Usability Metrics</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric, index) => (
            <Card key={index} className="p-6 text-center">
              <p className="text-sm text-gray-600 mb-2">{metric.label}</p>
              <p className={`text-3xl mb-2 ${metric.color}`}>{metric.value}</p>
              <div className="flex items-center justify-center gap-1 text-sm text-gray-600">
                {metric.trend === 'up' ? (
                  <TrendingUp className="w-4 h-4 text-green-600" />
                ) : (
                  <TrendingUp className="w-4 h-4 text-green-600 rotate-180" />
                )}
                <span className="text-xs">
                  {metric.trend === 'up' ? 'Improved' : 'Reduced'}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Detailed Findings */}
      <div>
        <h2 className="text-gray-900 mb-6">Detailed Findings by Category</h2>
        <div className="space-y-6">
          {testingResults.map((result, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-12 h-12 bg-gradient-to-br ${result.color} rounded-lg flex items-center justify-center text-white`}>
                  {result.icon}
                </div>
                <h3 className="text-gray-900">{result.category}</h3>
              </div>

              <div className="space-y-4">
                {result.findings.map((finding, fIndex) => (
                  <div
                    key={fIndex}
                    className={`p-4 rounded-lg border ${
                      finding.type === 'positive'
                        ? 'bg-green-50 border-green-200'
                        : finding.type === 'issue'
                        ? 'bg-red-50 border-red-200'
                        : 'bg-blue-50 border-blue-200'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 mt-0.5">
                        {finding.type === 'positive' && (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        )}
                        {finding.type === 'issue' && (
                          <AlertCircle className="w-5 h-5 text-red-600" />
                        )}
                        {finding.type === 'suggestion' && (
                          <Info className="w-5 h-5 text-blue-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <p
                            className={`${
                              finding.type === 'positive'
                                ? 'text-green-900'
                                : finding.type === 'issue'
                                ? 'text-red-900'
                                : 'text-blue-900'
                            }`}
                          >
                            {finding.feedback}
                          </p>
                          <Badge
                            variant="secondary"
                            className={`shrink-0 ${
                              finding.impact === 'high'
                                ? 'bg-red-100 text-red-800'
                                : finding.impact === 'medium'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {finding.impact} impact
                          </Badge>
                        </div>
                        {finding.recommendation && (
                          <div className="mt-2 pt-2 border-t border-current/20">
                            <p className="text-sm text-gray-700">
                              <span>💡 Recommendation: </span>
                              {finding.recommendation}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* User Quotes */}
      <Card className="p-8 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
        <h2 className="text-purple-900 mb-6">What Users Said</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-4 border border-purple-200">
            <p className="text-gray-700 italic mb-3">
              "I can finally learn science properly even though we don't have good teachers in our area. The offline feature is a lifesaver!"
            </p>
            <p className="text-sm text-gray-600">— Rahima, Class 10 Student, Sylhet</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-purple-200">
            <p className="text-gray-700 italic mb-3">
              "I love that I can see my daughter's progress every day. The notifications keep me informed without being overwhelming."
            </p>
            <p className="text-sm text-gray-600">— Mrs. Begum, Parent</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-purple-200">
            <p className="text-gray-700 italic mb-3">
              "Managing multiple classes is so much easier now. I can quickly see which students need extra help."
            </p>
            <p className="text-sm text-gray-600">— Mr. Rahman, Biology Teacher</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-purple-200">
            <p className="text-gray-700 italic mb-3">
              "The interface is simple enough for my older child to use independently, which was important for us."
            </p>
            <p className="text-sm text-gray-600">— Mr. Hossain, Parent</p>
          </div>
        </div>
      </Card>

      {/* Priority Improvements */}
      <div>
        <h2 className="text-gray-900 mb-6">Recommended Improvements</h2>
        <div className="space-y-4">
          {improvements.map((category, index) => (
            <Card key={index} className={`p-6 border-2 ${category.color}`}>
              <div className="flex items-center gap-2 mb-4">
                <Badge className={category.color}>{category.priority} Priority</Badge>
              </div>
              <ul className="space-y-2">
                {category.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-3">
                    <span className="shrink-0 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>

      {/* Next Steps */}
      <Card className="p-8 bg-gradient-to-br from-green-50 to-teal-50 border-green-200">
        <h2 className="text-green-900 mb-4">Next Steps</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center shrink-0">
              1
            </div>
            <div>
              <h3 className="text-green-900">Implement High Priority Changes</h3>
              <p className="text-green-800">Focus on adding syllabus overview and improving font sizes</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center shrink-0">
              2
            </div>
            <div>
              <h3 className="text-green-900">Conduct Follow-up Testing</h3>
              <p className="text-green-800">Test improved features with same user group</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center shrink-0">
              3
            </div>
            <div>
              <h3 className="text-green-900">Expand Testing Scope</h3>
              <p className="text-green-800">Include users from more districts and age groups</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center shrink-0">
              4
            </div>
            <div>
              <h3 className="text-green-900">Continuous Monitoring</h3>
              <p className="text-green-800">Set up analytics to track user behavior and identify issues</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
