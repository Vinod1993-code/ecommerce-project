import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Checkout({ cart, clearCart }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    pincode: ''
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleOrder = () => {
    if (!form.name || !form.email || !form.address || !form.city || !form.pincode) {
      alert('Please fill all the fields!');
      return;
    }
    setOrderPlaced(true);
    clearCart();
    setTimeout(() => {
      navigate('/');
    }, 4000);
  };

  if (orderPlaced) {
    return (
      <div className="order-success">
        <div className="success-box">
          <h1>🎉 Order Placed Successfully!</h1>
          <p>Thank you <strong>{form.name}</strong>!</p>
          <p>Your order will be delivered to <strong>{form.city}</strong> soon.</p>
          <p>Redirecting to Home in 4 seconds...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h2>Checkout 📦</h2>
      <div className="checkout-container">

        <div className="checkout-form">
          <h3>Delivery Details</h3>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
          />
          <input
            type="text"
            name="address"
            placeholder="Street Address"
            value={form.address}
            onChange={handleChange}
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
          />
          <input
            type="text"
            name="pincode"
            placeholder="Pincode"
            value={form.pincode}
            onChange={handleChange}
          />
          <button className="place-order-btn" onClick={handleOrder}>
            Place Order 🎉
          </button>
        </div>

        <div className="order-summary">
          <h3>Order Summary</h3>
          {cart.map((item) => (
            <div className="summary-item" key={item.id}>
              <span>{item.name} x{item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
          <hr />
          <div className="summary-total">
            <strong>Total:</strong>
            <strong>₹{totalPrice}</strong>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Checkout;