import { Calendar, Clock, BookOpen, TrendingUp, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface Subject {
  id: string;
  name: string;
  icon: string;
}

interface DailyReportProps {
  subjects: Subject[];
  userName: string;
}

export function DailyReport({ subjects, userName }: DailyReportProps) {
  const today = new Date();
  const todayStr = today.toLocaleDateString('bn-BD', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const todayActivities = [
    { subject: 'গণিত', icon: '📐', lessonsCompleted: 2, timeSpent: 45, quizScore: 85 },
    { subject: 'পদার্থবিজ্ঞান', icon: '⚛️', lessonsCompleted: 1, timeSpent: 30, quizScore: 92 },
    { subject: 'ইংরেজি', icon: '📚', lessonsCompleted: 1, timeSpent: 25, quizScore: 78 },
  ];

  const weeklyComparison = [
    { day: 'সোমবার', lessons: 3, time: 60 },
    { day: 'মঙ্গলবার', lessons: 4, time: 75 },
    { day: 'বুধবার', lessons: 2, time: 45 },
    { day: 'বৃহস্পতিবার', lessons: 3, time: 55 },
    { day: 'শুক্রবার', lessons: 5, time: 90 },
    { day: 'শনিবার', lessons: 4, time: 100 },
    { day: 'আজ', lessons: todayActivities.reduce((acc, a) => acc + a.lessonsCompleted, 0), time: todayActivities.reduce((acc, a) => acc + a.timeSpent, 0), highlight: true },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl mb-2">দৈনিক শিক্ষা রিপোর্ট</h2>
              <p className="text-blue-100 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {todayStr}
              </p>
            </div>
            <Button variant="secondary" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              রিপোর্ট ডাউনলোড
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Today's Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">সম্পূর্ণ পাঠ</p>
                <p className="text-2xl text-gray-900">
                  {todayActivities.reduce((acc, a) => acc + a.lessonsCompleted, 0)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">মোট সময়</p>
                <p className="text-2xl text-gray-900">
                  {todayActivities.reduce((acc, a) => acc + a.timeSpent, 0)} মিনিট
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">গড় স্কোর</p>
                <p className="text-2xl text-gray-900">
                  {Math.round(todayActivities.reduce((acc, a) => acc + a.quizScore, 0) / todayActivities.length)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subject-wise Details */}
      <Card>
        <CardHeader>
          <CardTitle>আজকের বিষয়ভিত্তিক কার্যকলাপ</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {todayActivities.map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="text-3xl">{activity.icon}</div>
                  <div>
                    <p className="text-gray-900">{activity.subject}</p>
                    <p className="text-sm text-gray-600">
                      {activity.lessonsCompleted} পাঠ • {activity.timeSpent} মিনিট
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-600">কুইজ স্কোর</p>
                    <p className={`text-lg ${
                      activity.quizScore >= 80 ? 'text-green-600' :
                      activity.quizScore >= 60 ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>
                      {activity.quizScore}%
                    </p>
                  </div>
                  <Badge
                    variant={activity.quizScore >= 80 ? "default" : "secondary"}
                    className={activity.quizScore >= 80 ? "bg-green-600" : ""}
                  >
                    {activity.quizScore >= 80 ? 'চমৎকার' :
                     activity.quizScore >= 60 ? 'ভালো' : 'চেষ্টা চালিয়ে যান'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>সাপ্তাহিক তুলনা</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-sm text-gray-600">দিন</th>
                  <th className="text-center py-3 px-4 text-sm text-gray-600">পাঠ</th>
                  <th className="text-center py-3 px-4 text-sm text-gray-600">সময় (মিনিট)</th>
                  <th className="text-right py-3 px-4 text-sm text-gray-600">অবস্থা</th>
                </tr>
              </thead>
              <tbody>
                {weeklyComparison.map((day, index) => (
                  <tr
                    key={index}
                    className={`border-b hover:bg-gray-50 ${
                      day.highlight ? 'bg-blue-50' : ''
                    }`}
                  >
                    <td className="py-3 px-4">
                      <span className={day.highlight ? 'text-blue-600' : ''}>
                        {day.day}
                      </span>
                    </td>
                    <td className="text-center py-3 px-4 text-gray-900">
                      {day.lessons}
                    </td>
                    <td className="text-center py-3 px-4 text-gray-900">
                      {day.time}
                    </td>
                    <td className="text-right py-3 px-4">
                      {day.time >= 90 ? (
                        <Badge className="bg-green-600">অসাধারণ</Badge>
                      ) : day.time >= 60 ? (
                        <Badge className="bg-blue-600">ভালো</Badge>
                      ) : (
                        <Badge variant="secondary">মাঝারি</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>সুপারিশ</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
              <div className="text-xl">💡</div>
              <div>
                <p className="text-sm text-gray-900">
                  গণিতে আরো বেশি সময় দিন - আপনার স্কোর উন্নতির সম্ভাবনা রয়েছে
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
              <div className="text-xl">🎯</div>
              <div>
                <p className="text-sm text-gray-900">
                  চমৎকার কাজ! ইংরেজিতে আপনার ধারাবাহিক উন্নতি দেখা যাচ্ছে
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg">
              <div className="text-xl">⏰</div>
              <div>
                <p className="text-sm text-gray-900">
                  প্রতিদিন কমপক্ষে ৯০ মিনিট অধ্যয়ন করার চেষ্টা করুন
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
