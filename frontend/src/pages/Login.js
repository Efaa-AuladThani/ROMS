import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const USERS = [
  { username: 'admin',      password: 'admin123',    role: 'Administrator', access: 'full' },
  { username: 'operator',   password: 'operator123', role: 'Operator',      access: 'control' },
  { username: 'researcher', password: 'research123', role: 'Researcher',    access: 'data' },
  { username: 'guest',      password: 'guest123',    role: 'Guest',         access: 'view' },
];

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    const user = USERS.find(u => u.username === username && u.password === password);
    if (user) {
      localStorage.setItem('roms_user', JSON.stringify(user));
      onLogin();
      navigate('/');
    } else {
      setError('Invalid username or password.');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleLogin();
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="login-brand-name">ROMS</div>
          <div className="login-brand-sub">Solar Panel Cleaning</div>
        </div>

        <h2 className="login-title">Sign In</h2>

        {error && <div className="login-error">{error}</div>}

        <div className="login-field">
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={e => { setUsername(e.target.value); setError(''); }}
            onKeyDown={handleKeyDown}
            placeholder="Enter username"
            autoComplete="off"
          />
        </div>

        <div className="login-field">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => { setPassword(e.target.value); setError(''); }}
            onKeyDown={handleKeyDown}
            placeholder="Enter password"
            autoComplete="off"
          />
        </div>

        <button className="login-btn" onClick={handleLogin}>Sign In</button>
      </div>
    </div>
  );
}

export default Login;