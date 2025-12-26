import React, { useState } from 'react';

function Checkout({ cart, placeOrder, onBack, onSuccess }) {
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
    address: ''
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const order = await placeOrder(formData);
      setOrderId(order.orderId);
      setOrderPlaced(true);
    } catch (error) {
      alert('Failed to place order. Please try again.');
    }
  };

  if (orderPlaced) {
    return (
      <div className="checkout-container">
        <div className="order-success">
          <h3>✅ Order Placed Successfully!</h3>
          <p className="order-id">Order ID: {orderId}</p>
          <p>Thank you for your purchase. You will receive a confirmation email shortly.</p>
          <button className="continue-shopping-btn" onClick={onSuccess}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <form className="checkout-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="customerName">Full Name *</label>
          <input
            type="text"
            id="customerName"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="address">Shipping Address *</label>
          <textarea
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            rows="4"
            required
          />
        </div>

        <div className="cart-summary">
          <p className="cart-total">Total: ${cart.total.toFixed(2)}</p>
        </div>

        <div className="checkout-buttons">
          <button type="button" className="back-btn" onClick={onBack}>
            Back to Cart
          </button>
          <button type="submit" className="submit-btn">
            Place Order
          </button>
        </div>
      </form>
    </div>
  );
}

export default Checkout;
