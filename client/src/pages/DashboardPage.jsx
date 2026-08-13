import { Link } from 'react-router-dom';
export default function DashboardPage() { return <main><h1>Volunteer Management System</h1><h2>Administrator Dashboard</h2><div className="actions"><Link className="action-card" to="/volunteers">Manage Volunteers</Link><Link className="action-card" to="/opportunities">Manage Opportunities</Link></div></main>; }
