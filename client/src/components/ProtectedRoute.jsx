import { Navigate } from 'react-router-dom';
import { isAdminAuthenticated } from '../data/store.js';

export default function ProtectedRoute({ children }) {
  return isAdminAuthenticated() ? children : <Navigate to="/login" replace />;
}
