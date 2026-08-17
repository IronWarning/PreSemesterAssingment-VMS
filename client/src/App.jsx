import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import VolunteersPage from './pages/VolunteersPage.jsx';
import OpportunitiesPage from './pages/OpportunitiesPage.jsx';
import { initializeDemoData } from './data/store.js';

function Layout() {
  return <ProtectedRoute><NavBar /><Outlet /></ProtectedRoute>;
}

export default function App() {
  initializeDemoData();
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/volunteers" element={<VolunteersPage />} />
        <Route path="/opportunities" element={<OpportunitiesPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
