import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '../../store/authStore';
import { BookOpen, User } from 'lucide-react';

const TeacherDashboard = () => {
  const [subjects, setSubjects] = useState([]);
  const { user } = useAuthStore();

  useEffect(() => {
    // For demo purposes and since I didn't seed subjects yet, we use dummy static text 
    // In real app we fetch subjects
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Teacher Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">My Assigned Classes</h3>
            <BookOpen className="text-indigo-500 h-6 w-6" />
          </div>
          <p className="text-gray-500 text-sm">No classes assigned yet.</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Pending Approvals</h3>
            <User className="text-green-500 h-6 w-6" />
          </div>
          <p className="text-gray-500 text-sm">All caught up!</p>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
