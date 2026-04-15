const MarkAttendance = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Mark Attendance</h2>
      <div className="bg-white rounded-xl shadow-sm p-8 text-center text-gray-500">
        <p className="mb-4">Select a class and subject to begin marking attendance.</p>
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
          Load Class List
        </button>
      </div>
    </div>
  );
};

export default MarkAttendance;
