import { Link, useNavigate } from 'react-router-dom';
export default function NavBar() {
  const navigate = useNavigate();
  async function logout() { await fetch('/api/auth/logout', { method: 'POST' }); navigate('/login'); }
  return <nav><Link className="brand" to="/dashboard">VMS</Link><div><Link to="/volunteers">Volunteers</Link><Link to="/opportunities">Opportunities</Link><button className="link-button" onClick={logout}>Log out</button></div></nav>;
}
