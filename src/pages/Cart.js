import React from 'react';
import { Link } from 'react-router-dom';

function Cart({ cart, increaseQty, decreaseQty, removeFromCart }) {

  const totalPrice = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your Cart is Empty 😔</h2>
        <p>Go back and add some products!</p>
        <Link to="/" className="continue-btn">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Your Cart 🛒</h2>
      <div className="cart-items">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} className="cart-item-image" />
            <div className="cart-item-details">
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
            </div>
            <div className="cart-item-controls">
              <button onClick={() => decreaseQty(item.id)}>➖</button>
              <span>{item.quantity}</span>
              <button onClick={() => increaseQty(item.id)}>➕</button>
            </div>
            <p className="cart-item-total">₹{item.price * item.quantity}</p>
            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.id)}
            >
              ❌ Remove
            </button>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <h3>Total: ₹{totalPrice}</h3>
        <Link to="/checkout" className="checkout-btn">
          Proceed to Checkout ➡️
        </Link>
      </div>
    </div>
  );
}

export default Cart;