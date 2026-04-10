import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simple demo login (replace with real authentication later)
    if (email === 'admin@ghanart.com' && password === 'admin123') {
      localStorage.setItem('adminToken', 'demo-token');
      toast.success('Login successful!');
      navigate('/admin/dashboard');
    } else {
      toast.error('Invalid credentials. Use: admin@ghanart.com / admin123');
    }
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #006B3F 0%, #CE1126 100%)'
    }}>
      <style>{`
        .login-container { background: white; padding: 40px; border-radius: 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.1); width: 400px; }
        .login-container h1 { color: #006B3F; margin-bottom: 10px; }
        .login-container input { width: 100%; padding: 12px; margin: 10px 0; border: 1px solid #ddd; border-radius: 8px; font-size: 16px; box-sizing: border-box; }
        .login-container button { width: 100%; padding: 12px; background: #FFD700; border: none; border-radius: 8px; font-size: 16px; font-weight: bold; cursor: pointer; margin-top: 20px; }
        .login-container button:hover { background: #e6c200; }
        .demo-info { margin-top: 20px; padding: 15px; background: #f0f0f0; border-radius: 8px; font-size: 14px; }
      `}</style>

      <div className="login-container">
        <h1>🇬🇭 Admin Login</h1>
        <p>Ghana Art Market Management System</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="demo-info">
          <strong>Demo Credentials:</strong><br />
          Email: admin@ghanart.com<br />
          Password: admin123
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
