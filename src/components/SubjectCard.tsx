import { Download, CheckCircle, PlayCircle } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

interface Subject {
  id: string;
  name: string;
  nameEn: string;
  color: string;
  icon: string;
  progress: number;
}

interface SubjectCardProps {
  subject: Subject;
  onClick: () => void;
  isOnline: boolean;
  detailed?: boolean;
}

export function SubjectCard({ subject, onClick, isOnline, detailed }: SubjectCardProps) {
  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-all hover:scale-105 overflow-hidden"
      onClick={onClick}
    >
      <div className={`${subject.color} h-2`}></div>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="text-4xl">{subject.icon}</div>
            <div>
              <h3 className="text-lg text-gray-900">{subject.name}</h3>
              <p className="text-sm text-gray-600">{subject.nameEn}</p>
            </div>
          </div>
          {!isOnline && (
            <Download className="w-5 h-5 text-green-600" />
          )}
        </div>

        {/* Progress Bar */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm text-gray-600">অগ্রগতি</span>
            <span className="text-sm text-gray-900">{subject.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`${subject.color} h-2 rounded-full transition-all`}
              style={{ width: `${subject.progress}%` }}
            ></div>
          </div>
        </div>

        {detailed && (
          <div className="space-y-2 mt-4 pt-4 border-t">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">সম্পূর্ণ পাঠ</span>
              <span className="text-gray-900">12/18</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">চলমান টপিক</span>
              <Badge variant="secondary">অধ্যায় 5</Badge>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 mt-4">
          <PlayCircle className="w-4 h-4 text-blue-600" />
          <span className="text-sm text-blue-600">শুরু করুন</span>
        </div>
      </CardContent>
    </Card>
  );
}
