import React, { useState } from 'react';
import axios from 'axios';

function Login({ onLogin }) {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setCredentials(prev => ({ ...prev, [field]: value }));
    if (loginError) setLoginError(''); // Clear error on input
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError('');
    
    try {
      const { data } = await axios.post('/auth/login', credentials);
      onLogin(data.user, data.token);
    } catch (err) {
      const errorMsg = err.response?.data?.error || 'Something went wrong. Please try again.';
      setLoginError(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h2>🔑 Welcome Back</h2>
      {loginError && <div style={{color: '#dc3545', padding: '10px', background: 'rgba(220, 53, 69, 0.1)', borderRadius: '8px', marginBottom: '15px'}}>{loginError}</div>}
      <input
        type="email"
        placeholder="📧 Email (alice@company.com, bob@company.com, carol@company.com)"
        value={credentials.email}
        onChange={(e) => handleInputChange('email', e.target.value)}
        disabled={isLoading}
        required
      />
      <input
        type="password"
        placeholder="🔒 Password (demo123)"
        value={credentials.password}
        onChange={(e) => handleInputChange('password', e.target.value)}
        disabled={isLoading}
        required
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? '⏳ Signing in' : ' Login'}
      </button>
    </form>
  );
}

export default Login;