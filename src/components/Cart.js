import React, { useEffect, useState } from 'react';
import './Cart.css';

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(stored);
  }, []);

  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items yet!</p>
      ) : (
        <>
          {cart.map((item, i) => (
            <div key={i} className="cart-item">
              <img src={item.img} alt={item.name} />
              <div>
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>
              </div>
              <button onClick={() => removeItem(i)}>Remove</button>
            </div>
          ))}
          <h3>Total: ₹{total}</h3>
          <button
            className="checkout-btn"
            onClick={() => (window.location.href = '/payment')}
          >
            Proceed to Payment
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
