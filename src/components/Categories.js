import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import './Categories.css';

function Categories() {
  return (
    <div className="categories-container">
      <h2>Shop by Category</h2>
      <div className="category-links">
        <NavLink to="fruits"> Fruits</NavLink>
        <NavLink to="vegetables"> Vegetables</NavLink>
        <NavLink to="dryfruits"> Dry Fruits</NavLink>
      </div>
      <Outlet />
    </div>
  );
}

export default Categories;
