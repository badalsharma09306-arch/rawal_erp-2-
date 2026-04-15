import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { LayoutDashboard, Users, UserCheck, BookOpen, GraduationCap, Calendar, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuthStore();
  const location = useLocation();

  const navLinks = {
    Admin: [
      { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
      { name: 'Manage Users', path: '/admin/users', icon: Users },
    ],
    Teacher: [
      { name: 'Dashboard', path: '/teacher', icon: LayoutDashboard },
      { name: 'Mark Attendance', path: '/teacher/attendance', icon: UserCheck },
    ],
    Student: [
      { name: 'Dashboard', path: '/student', icon: LayoutDashboard },
      { name: 'Noticeboard', path: '/student/notices', icon: BookOpen },
    ]
  };

  const links = navLinks[user?.role] || [];

  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-center py-6 border-b border-gray-800">
          <GraduationCap className="h-8 w-8 text-indigo-400 mr-2" />
          <h1 className="text-xl font-bold tracking-wider uppercase text-white">Student ERP</h1>
        </div>
        <nav className="mt-6 px-4 space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.path} 
                to={link.path}
                className={`flex items-center px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
              >
                <Icon className="h-5 w-5 mr-3" />
                <span className="font-medium">{link.name}</span>
              </Link>
            )
          })}
        </nav>
      </div>
      <div className="p-4 border-t border-gray-800">
        <button onClick={logout} className="flex items-center w-full px-4 py-3 text-red-400 hover:bg-gray-800 hover:text-red-300 rounded-lg transition-colors">
          <LogOut className="h-5 w-5 mr-3" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
