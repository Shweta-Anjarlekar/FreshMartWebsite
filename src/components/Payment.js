import React, { useState } from 'react';
import './Payment.css';

function Payment() {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const handlePay = () => {
    
    if (!cardNumber || !expiry || !cvv) {
      alert('Please fill all fields');
      return;
    }

    // If all fields are filled
    alert('Payment Successful');
    localStorage.removeItem('cart'); // Clear cart
    window.location.href = '/';       // Redirect to home
  };

  return (
    <div className="payment-container">
      <h2>Payment Page</h2>
      <p>Enter card details below:</p>
      <input
        type="text"
        placeholder="Card Number"
        value={cardNumber}
        onChange={(e) => setCardNumber(e.target.value)}
      />
      <input
        type="text"
        placeholder="Expiry Date"
        value={expiry}
        onChange={(e) => setExpiry(e.target.value)}
      />
      <input
        type="text"
        placeholder="CVV"
        value={cvv}
        onChange={(e) => setCvv(e.target.value)}
      />
      <button onClick={handlePay}>Pay Now</button>
    </div>
  );
}

export default Payment;
