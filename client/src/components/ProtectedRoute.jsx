import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
export default function ProtectedRoute({ children }) {
  const [state, setState] = useState('loading');
  useEffect(() => { fetch('/api/auth/session').then((r) => r.json()).then((data) => setState(data.administrator ? 'allowed' : 'denied')).catch(() => setState('denied')); }, []);
  if (state === 'loading') return <main><p>Loading...</p></main>;
  return state === 'allowed' ? children : <Navigate to="/login" replace />;
}
