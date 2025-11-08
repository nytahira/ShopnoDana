import { TrendingUp, Award, Target, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';

interface Subject {
  id: string;
  name: string;
  nameEn: string;
  color: string;
  icon: string;
  progress: number;
}

interface ProgressTrackerProps {
  subjects: Subject[];
}

export function ProgressTracker({ subjects }: ProgressTrackerProps) {
  const overallProgress = Math.round(
    subjects.reduce((acc, subject) => acc + subject.progress, 0) / subjects.length
  );

  const weeklyActivity = [
    { day: 'সোম', hours: 2.5, completed: 3 },
    { day: 'মঙ্গল', hours: 3.0, completed: 4 },
    { day: 'বুধ', hours: 1.5, completed: 2 },
    { day: 'বৃহ', hours: 2.0, completed: 3 },
    { day: 'শুক্র', hours: 3.5, completed: 5 },
    { day: 'শনি', hours: 4.0, completed: 6 },
    { day: 'রবি', hours: 2.5, completed: 4 },
  ];

  const achievements = [
    { title: '৭ দিন স্ট্রিক', description: 'টানা ৭ দিন শিখেছেন', icon: '🔥', earned: true },
    { title: 'দ্রুত শিক্ষার্থী', description: '১০টি পাঠ এক সপ্তাহে', icon: '⚡', earned: true },
    { title: 'পরীক্ষার মাস্টার', description: '১০টি কুইজে ৯০%+', icon: '🏆', earned: false },
    { title: 'অধ্যবসায়ী', description: '১০০ ঘণ্টা শিক্ষা', icon: '💪', earned: false },
  ];

  const maxHours = Math.max(...weeklyActivity.map(d => d.hours));

  return (
    <div className="space-y-6">
      {/* Overall Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-6 h-6 text-blue-600" />
            সামগ্রিক অগ্রগতি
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
                  className="text-blue-600"
                  strokeWidth="12"
                  strokeDasharray={2 * Math.PI * 56}
                  strokeDashoffset={2 * Math.PI * 56 * (1 - overallProgress / 100)}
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
                <span className="text-3xl text-gray-900">{overallProgress}%</span>
              </div>
            </div>
            <p className="text-gray-600 mt-4">সম্পূর্ণ সিলেবাসের</p>
          </div>

          {/* Subject-wise Progress */}
          <div className="space-y-4">
            {subjects.map((subject) => (
              <div key={subject.id}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{subject.icon}</span>
                    <span className="text-sm text-gray-700">{subject.name}</span>
                  </div>
                  <span className="text-sm text-gray-900">{subject.progress}%</span>
                </div>
                <Progress value={subject.progress} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-green-600" />
            সাপ্তাহিক কার্যকলাপ
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between gap-2 h-48">
            {weeklyActivity.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div className="text-xs text-gray-600">{day.completed}</div>
                <div
                  className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                  style={{ height: `${(day.hours / maxHours) * 100}%` }}
                  title={`${day.hours} ঘণ্টা`}
                />
                <div className="text-sm text-gray-700">{day.day}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">মোট সময়</p>
              <p className="text-2xl text-blue-600">
                {weeklyActivity.reduce((acc, d) => acc + d.hours, 0).toFixed(1)} ঘণ্টা
              </p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">সম্পূর্ণ পাঠ</p>
              <p className="text-2xl text-green-600">
                {weeklyActivity.reduce((acc, d) => acc + d.completed, 0)} টি
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-6 h-6 text-yellow-600" />
            অর্জন
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-2 transition-all ${
                  achievement.earned
                    ? 'bg-yellow-50 border-yellow-300 shadow-md'
                    : 'bg-gray-50 border-gray-200 opacity-60'
                }`}
              >
                <div className="text-4xl mb-2">{achievement.icon}</div>
                <p className="text-sm text-gray-900 mb-1">{achievement.title}</p>
                <p className="text-xs text-gray-600">{achievement.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Milestones */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-purple-600" />
            আসন্ন মাইলস্টোন
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { title: 'গণিত অধ্যায় ৫ সম্পূর্ণ', progress: 85, target: 100 },
              { title: 'পদার্থবিজ্ঞান ৮০% সম্পূর্ণ', progress: 72, target: 80 },
              { title: '৫০ পাঠ সম্পূর্ণ', progress: 42, target: 50 },
            ].map((milestone, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">{milestone.title}</span>
                  <span className="text-sm text-gray-600">
                    {milestone.progress}/{milestone.target}
                  </span>
                </div>
                <Progress value={(milestone.progress / milestone.target) * 100} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
