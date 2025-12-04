import React, { useState } from 'react';
import './Auth.css';

function Login() {
  const [user, setUser] = useState({ email: '', password: '' });

  const handleChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });

  const handleLogin = () => {
    const stored = JSON.parse(localStorage.getItem('user'));
    if (stored && stored.email === user.email && stored.password === user.password) {
      alert('Login successful!');
      localStorage.setItem('loggedIn', true);
      window.location.href = '/';
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input type="password" name="password" placeholder="Password" onChange={handleChange} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
