import React from "react";
import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div className="order-success">
      <div className="success-icon">✅</div>
      <h2>Order Placed Successfully!</h2>
      <p>Thank you for shopping with us. Your order will be delivered soon.</p>
      <Link to="/" className="back-home-btn">
        Continue Shopping
      </Link>
    </div>
  );
}

export default OrderSuccess;