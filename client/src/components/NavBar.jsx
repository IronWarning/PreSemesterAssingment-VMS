import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../data/store.js';

export default function NavBar() {
  const navigate = useNavigate();
  function handleLogout() {
    logout();
    navigate('/login');
  }
  return (
    <nav>
      <Link className="brand" to="/dashboard">VMS</Link>
      <div>
        <Link to="/volunteers">Volunteers</Link>
        <Link to="/opportunities">Opportunities</Link>
        <button className="link-button" onClick={handleLogout}>Log out</button>
      </div>
    </nav>
  );
}
