import { UserRole } from '../App';
import { User, Users, GraduationCap, ShieldCheck } from 'lucide-react';

interface RoleSelectorProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export function RoleSelector({ currentRole, onRoleChange }: RoleSelectorProps) {
  const roles: { value: UserRole; label: string; icon: any; color: string }[] = [
    { value: 'student', label: 'শিক্ষার্থী', icon: User, color: 'bg-blue-500' },
    { value: 'parent', label: 'অভিভাবক', icon: Users, color: 'bg-green-500' },
    { value: 'teacher', label: 'শিক্ষক', icon: GraduationCap, color: 'bg-purple-500' },
    { value: 'admin', label: 'অ্যাডমিন', icon: ShieldCheck, color: 'bg-orange-500' },
  ];

  return (
    <div className="fixed top-20 left-4 z-40 bg-white rounded-lg shadow-xl p-4 border-2 border-gray-200">
      <p className="text-sm text-gray-600 mb-3">ভূমিকা পরিবর্তন করুন:</p>
      <div className="flex flex-col gap-2">
        {roles.map((role) => {
          const Icon = role.icon;
          return (
            <button
              key={role.value}
              onClick={() => onRoleChange(role.value)}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${
                currentRole === role.value
                  ? `${role.color} text-white shadow-lg scale-105`
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{role.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
