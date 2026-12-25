import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Login nahi hai to /login par bhej do
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <p className="center-msg">Loading...</p>;
  return user ? children : <Navigate to="/login" replace />;
}