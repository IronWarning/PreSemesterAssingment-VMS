import { Link } from 'react-router-dom';
import { useState } from 'react';
import { resetDemoData } from '../data/store.js';

export default function DashboardPage() {
  const [message, setMessage] = useState('');

  function reset() {
    if (!window.confirm('Reset all volunteers, opportunities, and matches to the original demo data?')) return;
    resetDemoData();
    setMessage('Demo data reset successfully.');
  }

  return (
    <main>
      <h1>Volunteer Management System</h1>
      <h2>Administrator Dashboard</h2>
      <div className="actions">
        <Link className="action-card" to="/volunteers">Manage Volunteers<span>Search, filter, add, edit, and view matches</span></Link>
        <Link className="action-card" to="/opportunities">Manage Opportunities<span>Search, filter, add, edit, delete, and view matches</span></Link>
      </div>
      <section className="demo-tools">
        <h3>Demo Tools</h3>
        <p>Restore the original sample records if you want to start the demonstration again.</p>
        <button className="secondary" onClick={reset}>Reset Demo Data</button>
        {message && <p className="success" role="status">{message}</p>}
      </section>
    </main>
  );
}
