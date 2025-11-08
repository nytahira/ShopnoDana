import { useState } from 'react';
import { StudentDashboard } from './components/StudentDashboard';
import { ParentDashboard } from './components/ParentDashboard';
import { TeacherDashboard } from './components/TeacherDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { RoleSelector } from './components/RoleSelector';
import { Wifi, WifiOff } from 'lucide-react';

export type UserRole = 'student' | 'parent' | 'teacher' | 'admin';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  class?: number;
  avatar?: string;
}

function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>('student');
  const [isOnline, setIsOnline] = useState(true);

  const currentUser: User = {
    id: '1',
    name: currentRole === 'student' ? 'আয়েশা রহমান' : 
          currentRole === 'parent' ? 'মোহাম্মদ রহমান' :
          currentRole === 'teacher' ? 'ফাতিমা খাতুন' :
          'আব্দুল করিম',
    role: currentRole,
    class: currentRole === 'student' ? 10 : undefined,
  };

  const renderDashboard = () => {
    switch (currentRole) {
      case 'student':
        return <StudentDashboard user={currentUser} isOnline={isOnline} />;
      case 'parent':
        return <ParentDashboard user={currentUser} isOnline={isOnline} />;
      case 'teacher':
        return <TeacherDashboard user={currentUser} isOnline={isOnline} />;
      case 'admin':
        return <AdminDashboard user={currentUser} isOnline={isOnline} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Role Selector */}
      <RoleSelector currentRole={currentRole} onRoleChange={setCurrentRole} />
      
      {/* Online/Offline Toggle */}
      <button
        onClick={() => setIsOnline(!isOnline)}
        className={`fixed top-4 right-4 z-50 px-4 py-2 rounded-full shadow-lg transition-all ${
          isOnline 
            ? 'bg-green-500 hover:bg-green-600 text-white' 
            : 'bg-red-500 hover:bg-red-600 text-white'
        }`}
      >
        <div className="flex items-center gap-2">
          {isOnline ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
          <span className="text-sm">{isOnline ? 'অনলাইন' : 'অফলাইন'}</span>
        </div>
      </button>

      {/* Dashboard */}
      {renderDashboard()}
    </div>
  );
}

export default App;
