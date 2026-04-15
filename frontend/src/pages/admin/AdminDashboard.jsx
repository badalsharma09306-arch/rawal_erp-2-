import { Users, GraduationCap, PersonStanding, CreditCard } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white rounded-xl shadow-sm p-6 flex items-center">
    <div className={`p-4 rounded-full ${color} text-white mr-4`}>
      <Icon className="h-6 w-6" />
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
    </div>
  </div>
);

const AdminDashboard = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Admin Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Students" value="3,241" icon={GraduationCap} color="bg-blue-500" />
        <StatCard title="Total Teachers" value="124" icon={PersonStanding} color="bg-indigo-500" />
        <StatCard title="Active Staff" value="45" icon={Users} color="bg-green-500" />
        <StatCard title="Fees Collection" value="$124,500" icon={CreditCard} color="bg-purple-500" />
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
        <p className="text-gray-500 text-sm">No recent activity to display.</p>
      </div>
    </div>
  );
};

export default AdminDashboard;
