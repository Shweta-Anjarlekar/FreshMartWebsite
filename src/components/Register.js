import React, { useState } from 'react';
import './Auth.css';

function Register() {
  const [user, setUser] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });

  const handleRegister = () => {
    const { name, email, password } = user;

    if (!name || !email || !password) {
      alert('Please fill in all the fields before registering!');
      return;
    }

    localStorage.setItem('user', JSON.stringify(user));
    alert('Registered successfully!');
    window.location.href = '/login';
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>
      <input
        name="name"
        placeholder="Name"
        value={user.name}
        onChange={handleChange}
      />
      <input
        name="email"
        placeholder="Email"
        value={user.email}
        onChange={handleChange}
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={user.password}
        onChange={handleChange}
      />
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;
