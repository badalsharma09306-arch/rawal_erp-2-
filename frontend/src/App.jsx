import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import Layout from './components/Layout';
import Login from './pages/Login';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';

// Teacher Pages
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import MarkAttendance from './pages/teacher/MarkAttendance';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import Noticeboard from './pages/student/Noticeboard';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuthStore();
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />; // Or to a 'unauthorized' page
  return children;
};

function App() {
  const { user } = useAuthStore();

  return (
    <Router>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
        
        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          {/* Index Route redirecting based on role */}
          <Route index element={
            user?.role === 'Admin' ? <Navigate to="/admin" replace /> :
            user?.role === 'Teacher' ? <Navigate to="/teacher" replace /> :
            <Navigate to="/student" replace />
          } />

          {/* Admin Routes */}
          <Route path="admin" element={<ProtectedRoute allowedRoles={['Admin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="admin/users" element={<ProtectedRoute allowedRoles={['Admin']}><ManageUsers /></ProtectedRoute>} />

          {/* Teacher Routes */}
          <Route path="teacher" element={<ProtectedRoute allowedRoles={['Teacher']}><TeacherDashboard /></ProtectedRoute>} />
          <Route path="teacher/attendance" element={<ProtectedRoute allowedRoles={['Teacher']}><MarkAttendance /></ProtectedRoute>} />

          {/* Student Routes */}
          <Route path="student" element={<ProtectedRoute allowedRoles={['Student']}><StudentDashboard /></ProtectedRoute>} />
          <Route path="student/notices" element={<ProtectedRoute allowedRoles={['Student']}><Noticeboard /></ProtectedRoute>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
