import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">FreshMart</h2>
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'active-link' : '')}>Home</NavLink>
        <NavLink to="/categories" className={({ isActive }) => (isActive ? 'active-link' : '')}>Categories</NavLink>
        <NavLink to="/cart" className={({ isActive }) => (isActive ? 'active-link' : '')}>Cart</NavLink>
        <NavLink to="/login" className={({ isActive }) => (isActive ? 'active-link' : '')}>Login</NavLink>
        <NavLink to="/register" className={({ isActive }) => (isActive ? 'active-link' : '')}>Register</NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? 'active-link' : '')}>About</NavLink>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active-link' : '')}>Contact</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
