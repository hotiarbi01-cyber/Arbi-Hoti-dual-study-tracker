import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import CoordinatorDashboard from './pages/CoordinatorDashboard';
import StudentView from './pages/StudentView';
import InstructorView from './pages/InstructorView';
import RoleProtectedRoute from './routes/RoleProtectedRoute';

function Home() {
  const { profile, signOutUser } = useAuth();

  return (
    <div className="container">
      <h1>Dual Study Tracker</h1>
      <p>Logged in role: <strong>{profile?.role || 'guest'}</strong></p>
      <div className="nav-links">
        <Link to="/coordinator">Coordinator Dashboard</Link>
        <Link to="/instructor">Instructor View</Link>
        <Link to="/student">Student View</Link>
      </div>
      <button onClick={signOutUser}>Sign Out</button>
    </div>
  );
}

export default function App() {
  const { loading } = useAuth();

  if (loading) return <div className="container">Loading user...</div>;

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/coordinator"
        element={
          <RoleProtectedRoute allowedRoles={['coordinator']}>
            <CoordinatorDashboard />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/instructor"
        element={
          <RoleProtectedRoute allowedRoles={['instructor']}>
            <InstructorView />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/student"
        element={
          <RoleProtectedRoute allowedRoles={['student']}>
            <StudentView />
          </RoleProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
