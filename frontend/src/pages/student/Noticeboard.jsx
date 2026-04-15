const Noticeboard = () => {
  const notices = [
    { id: 1, title: 'Exam Schedule Announced', date: 'Oct 15, 2024', type: 'General' },
    { id: 2, title: 'Maths Assignment Due', date: 'Oct 18, 2024', type: 'Homework' },
    { id: 3, title: 'Annual Sports Day', date: 'Oct 25, 2024', type: 'Event' }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Noticeboard</h2>
      <div className="space-y-4">
        {notices.map(notice => (
          <div key={notice.id} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center hover:shadow-md transition-shadow">
            <div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full mb-2 inline-block ${
                notice.type === 'Homework' ? 'bg-red-100 text-red-700' : 
                notice.type === 'Event' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
              }`}>
                {notice.type}
              </span>
              <h3 className="text-lg font-medium text-gray-800">{notice.title}</h3>
            </div>
            <div className="text-sm text-gray-400 font-medium">
              {notice.date}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Noticeboard;
