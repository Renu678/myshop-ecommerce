import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

function Checkout({ cartItems, clearCart }) {
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
  });

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.address || !formData.phone) {
      toast.error("Please fill all fields");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login to place your order");
      navigate("/login");
      return;
    }

    try {
      setPlacing(true);
      await axios.post(
        "http://localhost:5000/api/orders",
        { items: cartItems, shippingInfo: formData },
        { headers: { Authorization: "Bearer " + token } }
      );
      clearCart();
      toast.success("Order placed successfully!");
      navigate("/order-success");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not place order");
      setPlacing(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <p className="empty-msg">Your cart is empty. Add items before checkout.</p>
    );
  }

  return (
    <div className="checkout">
      <h2>Checkout</h2>

      <div className="checkout-container">
        <form onSubmit={handleSubmit} className="checkout-form">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />

          <label>Address</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter your address"
          />

          <label>Phone Number</label>
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
          />

          <button type="submit" disabled={placing}>
            {placing ? "Placing Order..." : "Place Order"}
          </button>
        </form>

        <div className="order-summary">
          <h3>Order Summary</h3>
          {cartItems.map((item) => (
            <div className="summary-item" key={item._id}>
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
          <hr />
          <div className="summary-total">
            <strong>Total</strong>
            <strong>₹{total}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
