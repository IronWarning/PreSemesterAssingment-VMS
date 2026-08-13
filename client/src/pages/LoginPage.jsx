import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
export default function LoginPage() {
  const [username, setUsername] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState(''); const navigate = useNavigate();
  async function submit(event) {
    event.preventDefault(); setError('');
    const response = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) });
    const data = await response.json(); if (!response.ok) return setError(data.error || 'Login failed.'); navigate('/dashboard');
  }
  return <main className="login"><form className="card" onSubmit={submit}><h1>VMS Administrator Login</h1><label>Username<input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required /></label><label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required /></label>{error && <p className="error" role="alert">{error}</p>}<button type="submit">Login</button></form></main>;
}
