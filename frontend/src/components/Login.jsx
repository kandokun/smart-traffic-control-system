import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(username, password);
    if (!success) {
      setError('Invalid credentials. Try username: admin | operator | analyst');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="login-page">
      <form className="glass-panel login-form" onSubmit={handleSubmit}>
        <h1 className="login-title glow-text">SMART CITY COMMAND</h1>
        <p style={{textAlign: 'center', color: 'var(--text-muted)'}}>Authentication Required</p>
        
        {error && <div style={{color: 'var(--traffic-red)', fontSize: '14px', textAlign: 'center'}}>{error}</div>}
        
        <input 
          type="text" 
          className="input-field" 
          placeholder="Username (admin/operator/analyst)" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input 
          type="password" 
          className="input-field" 
          placeholder="Password (any)" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="btn" style={{marginTop: '10px'}}>
          ACCESS SYSTEM
        </button>
      </form>
    </div>
  );
}
