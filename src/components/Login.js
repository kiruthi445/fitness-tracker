import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiLogin, fetchWorkouts } from '../api';

function Login({ setWorkouts }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { setError('Please enter email and password.'); return; }

    setLoading(true);
    setError('');
    try {
      const data = await apiLogin(email, password);
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify({ id: data.user.id, name: data.user.name, email: data.user.email }));
        // Pre-load workouts into App state right after login
        try {
          const wData = await fetchWorkouts();
          if (Array.isArray(wData) && setWorkouts) setWorkouts(wData);
        } catch {}
        navigate('/dashboard');
      } else {
        setError(data.message || 'Login failed.');
      }
    } catch {
      setError('Could not connect to server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleSubmit}>
        <h2>Login</h2>
        {error && <p className="error">{error}</p>}
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button type="submit" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
        <p>Don't have an account?{' '}<span className="link" onClick={() => navigate('/signup')}>Sign Up</span></p>
      </form>
    </div>
  );
}

export default Login;
