import { CheckCircle, Book, Calendar } from 'lucide-react';

const StudentDashboard = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Student Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl shadow-sm p-6 text-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium">Overall Attendance</h3>
            <CheckCircle className="h-6 w-6 opacity-80" />
          </div>
          <p className="text-4xl font-bold">85%</p>
          <p className="text-sm mt-2 opacity-80">Present for 170/200 days</p>
        </div>

        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl shadow-sm p-6 text-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium">Overall Marks</h3>
            <Book className="h-6 w-6 opacity-80" />
          </div>
          <p className="text-4xl font-bold">78%</p>
          <p className="text-sm mt-2 opacity-80">Grade: B+</p>
        </div>

        <div className="bg-gradient-to-r from-orange-400 to-red-500 rounded-xl shadow-sm p-6 text-white">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium">Upcoming Fees</h3>
            <Calendar className="h-6 w-6 opacity-80" />
          </div>
          <p className="text-4xl font-bold">$250</p>
          <p className="text-sm mt-2 opacity-80">Due in 15 days</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Marks</h3>
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-100 text-gray-500">
              <th className="py-3 font-medium">Subject</th>
              <th className="py-3 font-medium">Score</th>
              <th className="py-3 font-medium">Out Of</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="py-3 text-gray-800">Mathematics</td>
              <td className="py-3 font-semibold text-green-600">88</td>
              <td className="py-3 text-gray-500">100</td>
            </tr>
            <tr className="border-t border-gray-50">
              <td className="py-3 text-gray-800">Science</td>
              <td className="py-3 font-semibold text-green-600">76</td>
              <td className="py-3 text-gray-500">100</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentDashboard;
