import { useAuthStore } from '../store/authStore';
import { Bell, UserCircle } from 'lucide-react';

const Navbar = () => {
  const { user } = useAuthStore();

  return (
    <header className="bg-white shadow-sm flex items-center justify-between px-6 py-4">
      <div className="text-xl font-semibold text-gray-800">
        Welcome back, {user?.name}
      </div>
      <div className="flex items-center space-x-4">
        <button className="text-gray-500 hover:text-indigo-600 focus:outline-none relative">
          <Bell className="h-6 w-6" />
          <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-700 bg-gray-100 px-3 py-1 rounded-full">{user?.role}</span>
          <UserCircle className="h-8 w-8 text-gray-600" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
