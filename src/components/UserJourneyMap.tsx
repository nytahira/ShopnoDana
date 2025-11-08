import { Card } from './ui/card';
import { Smile, Meh, Frown, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export function UserJourneyMap() {
  const journeyStages = [
    {
      stage: 'Awareness',
      phase: 'Discovery',
      actions: [
        'Hears about the platform from school or friends',
        'Sees promotional materials in community',
        'Parents discuss affordable learning options',
      ],
      thoughts: [
        'Can this really help me study better?',
        'Will it work with my slow internet?',
        'Is it affordable for my family?',
      ],
      emotions: 'curious',
      painPoints: [
        'Skeptical about online learning',
        'Worried about data costs',
      ],
      opportunities: [
        'Emphasize offline capabilities',
        'Showcase success stories from similar students',
      ],
    },
    {
      stage: 'Registration',
      phase: 'Onboarding',
      actions: [
        'Downloads the app on mobile device',
        'Creates account with basic information',
        'Parents receive notification of registration',
        'Completes simple profile setup',
      ],
      thoughts: [
        'Is this process too complicated?',
        'Will my parents get notified?',
        'How much data will this use?',
      ],
      emotions: 'neutral',
      painPoints: [
        'Limited ICT skills',
        'Concerned about data usage during setup',
      ],
      opportunities: [
        'Simplified one-page registration',
        'Clear indication of data usage',
        'Bengali language support',
      ],
    },
    {
      stage: 'Exploration',
      phase: 'First Use',
      actions: [
        'Views available courses and subjects',
        'Browses through syllabus overview',
        'Downloads first lesson for offline viewing',
        'Explores simple, guided interface',
      ],
      thoughts: [
        'This seems easy to navigate!',
        'I can download lessons for later!',
        'The whole syllabus is here',
      ],
      emotions: 'happy',
      painPoints: [
        'Not sure where to start',
        'Overwhelming amount of content',
      ],
      opportunities: [
        'Guided tour for first-time users',
        'Recommended starting points',
        'Progress tracking from day one',
      ],
    },
    {
      stage: 'Learning',
      phase: 'Regular Use',
      actions: [
        'Watches video lessons offline',
        'Completes exercises and quizzes',
        'Tracks daily progress',
        'Receives encouraging notifications',
        'Downloads next lessons during WiFi availability',
      ],
      thoughts: [
        'I\'m understanding topics better',
        'My progress is being tracked',
        'Parents can see my improvements',
      ],
      emotions: 'happy',
      painPoints: [
        'Occasional confusion on difficult topics',
        'Need more practice exercises',
      ],
      opportunities: [
        'Personalized learning paths',
        'Additional practice resources',
        'Peer discussion forums',
      ],
    },
    {
      stage: 'Progress Tracking',
      phase: 'Engagement',
      actions: [
        'Reviews daily progress reports',
        'Receives parent notifications on achievements',
        'Completes milestone assessments',
        'Gets teacher feedback',
      ],
      thoughts: [
        'I\'m making real progress!',
        'My parents are proud of me',
        'I can complete the syllabus on time',
      ],
      emotions: 'happy',
      painPoints: [
        'Some topics still challenging',
        'Want more interaction with teachers',
      ],
      opportunities: [
        'Enhanced teacher-student messaging',
        'Virtual doubt-clearing sessions',
        'Achievement badges and rewards',
      ],
    },
    {
      stage: 'Mastery & Advocacy',
      phase: 'Retention',
      actions: [
        'Completes full course syllabus',
        'Performs well in school exams',
        'Recommends platform to peers',
        'Parents become advocates',
      ],
      thoughts: [
        'This platform really helped me!',
        'My grades have improved',
        'I want my friends to use this too',
      ],
      emotions: 'happy',
      painPoints: [
        'Wants advanced content',
        'Preparing for competitive exams',
      ],
      opportunities: [
        'Advanced course offerings',
        'Referral program',
        'Alumni mentorship',
      ],
    },
  ];

  const getEmotionIcon = (emotion: string) => {
    switch (emotion) {
      case 'happy':
        return <Smile className="w-6 h-6 text-green-600" />;
      case 'neutral':
        return <Meh className="w-6 h-6 text-yellow-600" />;
      case 'curious':
        return <Meh className="w-6 h-6 text-blue-600" />;
      default:
        return <Frown className="w-6 h-6 text-red-600" />;
    }
  };

  const getEmotionTrend = (emotion: string) => {
    if (emotion === 'happy') return <TrendingUp className="w-5 h-5 text-green-600" />;
    if (emotion === 'sad') return <TrendingDown className="w-5 h-5 text-red-600" />;
    return <Minus className="w-5 h-5 text-yellow-600" />;
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-3">
        <h1 className="text-gray-900">User Journey Map</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Mapping the student's experience from awareness to becoming a platform advocate
        </p>
      </div>

      {/* Persona Context */}
      <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white shrink-0">
            <span className="text-2xl">👨‍🎓</span>
          </div>
          <div>
            <h3 className="text-gray-900">Rahima's Journey - Class 10 Student</h3>
            <p className="text-gray-700">From discovering the platform to becoming a successful learner and advocate</p>
          </div>
        </div>
      </Card>

      {/* Journey Stages */}
      <div className="relative">
        {/* Timeline connector */}
        <div className="hidden lg:block absolute top-32 left-0 w-full h-1 bg-gradient-to-r from-blue-200 via-purple-200 to-green-200"></div>
        
        <div className="space-y-8 lg:space-y-12">
          {journeyStages.map((item, index) => (
            <div key={index} className="relative">
              {/* Stage Number */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white shrink-0 shadow-lg relative z-10">
                  {index + 1}
                </div>
                <div>
                  <h2 className="text-gray-900">{item.stage}</h2>
                  <p className="text-sm text-gray-600">{item.phase}</p>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  {getEmotionIcon(item.emotions)}
                  {getEmotionTrend(item.emotions)}
                </div>
              </div>

              <div className="grid lg:grid-cols-4 gap-4">
                {/* Actions */}
                <Card className="p-4 bg-blue-50 border-blue-200">
                  <h3 className="text-blue-900 mb-3">Actions</h3>
                  <ul className="space-y-2">
                    {item.actions.map((action, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-blue-800">
                        <span className="text-blue-600 shrink-0">→</span>
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                {/* Thoughts */}
                <Card className="p-4 bg-purple-50 border-purple-200">
                  <h3 className="text-purple-900 mb-3">Thoughts</h3>
                  <ul className="space-y-2">
                    {item.thoughts.map((thought, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-purple-800">
                        <span className="text-purple-600 shrink-0">💭</span>
                        <span className="italic">{thought}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                {/* Pain Points */}
                <Card className="p-4 bg-red-50 border-red-200">
                  <h3 className="text-red-900 mb-3">Pain Points</h3>
                  <ul className="space-y-2">
                    {item.painPoints.map((pain, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-red-800">
                        <span className="text-red-600 shrink-0">⚠</span>
                        <span>{pain}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                {/* Opportunities */}
                <Card className="p-4 bg-green-50 border-green-200">
                  <h3 className="text-green-900 mb-3">Opportunities</h3>
                  <ul className="space-y-2">
                    {item.opportunities.map((opportunity, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-green-800">
                        <span className="text-green-600 shrink-0">✓</span>
                        <span>{opportunity}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key Insights */}
      <Card className="p-8 bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
        <h2 className="text-yellow-900 mb-6">Key Insights</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-yellow-900 mb-3">Critical Moment</h3>
            <p className="text-yellow-800">The exploration phase is crucial - users need immediate value demonstration through easy navigation and quick offline downloads.</p>
          </div>
          <div>
            <h3 className="text-yellow-900 mb-3">Emotional Peak</h3>
            <p className="text-yellow-800">Highest satisfaction occurs during progress tracking when students see tangible improvements and receive parent recognition.</p>
          </div>
          <div>
            <h3 className="text-yellow-900 mb-3">Retention Driver</h3>
            <p className="text-yellow-800">Continuous progress tracking, parent engagement, and offline accessibility are key to long-term platform usage.</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
