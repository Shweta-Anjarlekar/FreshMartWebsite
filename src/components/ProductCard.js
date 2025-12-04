import React from 'react';
import './ProductCard.css';

function ProductCard({ name, price, img }) {
  const addToCart = () => {
    const loggedIn = JSON.parse(localStorage.getItem('loggedIn')); // Check login

    if (!loggedIn) {
      alert('Please log in to add items to the cart!');
      window.location.href = '/login'; // Redirect to login page
      return;
    } else {
      // Logged-in user → add item to cart
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      cart.push({ name, price, img });
      localStorage.setItem('cart', JSON.stringify(cart));
      alert(`${name} added to cart!`);
    }
  };

  return (
    <div className="product-card">
      <img src={img} alt={name} />
      <h3>{name}</h3>
      <p>₹{price}</p>
      <button onClick={addToCart}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
