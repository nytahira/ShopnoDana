import { X, Bell, MessageSquare, Award, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface NotificationPanelProps {
  onClose: () => void;
}

export function NotificationPanel({ onClose }: NotificationPanelProps) {
  const notifications = [
    {
      id: 1,
      type: 'message',
      icon: MessageSquare,
      title: 'নতুন বার্তা',
      description: 'শিক্ষক ফাতিমা খাতুন গণিতের নতুন অ্যাসাইনমেন্ট দিয়েছেন',
      time: '৫ মিনিট আগে',
      unread: true,
      color: 'text-blue-600',
    },
    {
      id: 2,
      type: 'achievement',
      icon: Award,
      title: 'নতুন অর্জন!',
      description: 'আপনি "৭ দিন স্ট্রিক" ব্যাজ অর্জন করেছেন',
      time: '১ ঘণ্টা আগে',
      unread: true,
      color: 'text-yellow-600',
    },
    {
      id: 3,
      type: 'reminder',
      icon: Calendar,
      title: 'পরীক্ষার অনুস্মারক',
      description: 'আগামীকাল রসায়ন পরীক্ষা - অধ্যায় ১-৩',
      time: '২ ঘণ্টা আগে',
      unread: true,
      color: 'text-red-600',
    },
    {
      id: 4,
      type: 'message',
      icon: Bell,
      title: 'অভিভাবক বার্তা',
      description: 'আপনার অভিভাবক সাপ্তাহিক রিপোর্ট দেখেছেন',
      time: 'গতকাল',
      unread: false,
      color: 'text-green-600',
    },
  ];

  return (
    <Card className="w-full shadow-2xl">
      <CardHeader className="bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-t-lg">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            বিজ্ঞপ্তি
          </CardTitle>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </CardHeader>
      <CardContent className="p-0 max-h-96 overflow-y-auto">
        {notifications.map((notification, index) => {
          const Icon = notification.icon;
          return (
            <div
              key={notification.id}
              className={`p-4 border-b hover:bg-gray-50 cursor-pointer transition-all ${
                notification.unread ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex gap-3">
                <div className={`flex-shrink-0 ${notification.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="text-sm text-gray-900 truncate">
                      {notification.title}
                    </p>
                    {notification.unread && (
                      <Badge variant="default" className="bg-blue-600 text-xs px-2">
                        নতুন
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-1">
                    {notification.description}
                  </p>
                  <p className="text-xs text-gray-500">{notification.time}</p>
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
      <div className="p-3 border-t bg-gray-50 text-center">
        <button className="text-sm text-blue-600 hover:text-blue-700">
          সব বিজ্ঞপ্তি দেখুন
        </button>
      </div>
    </Card>
  );
}
