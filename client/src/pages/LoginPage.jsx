import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { isAdminAuthenticated, login } from '../data/store.js';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  if (isAdminAuthenticated()) return <Navigate to="/dashboard" replace />;

  function submit(event) {
    event.preventDefault();
    setError('');
    if (!login(username, password)) return setError('Invalid username or password. Please try again.');
    navigate('/dashboard');
  }

  return (
    <main className="login">
      <form className="card" onSubmit={submit}>
        <h1>VMS Administrator Login</h1>
        <p className="demo-login">Demo login: <strong>admin</strong> / <strong>admin123</strong></p>
        <label>Username<input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" required /></label>
        <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit">Login</button>
      </form>
    </main>
  );
}
