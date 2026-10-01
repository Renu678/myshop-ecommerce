import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    axios
      .get("http://localhost:5000/api/orders/my", {
        headers: { Authorization: "Bearer " + token },
      })
      .then((res) => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("loggedInUser");
          navigate("/login");
        }
        setLoading(false);
      });
  }, [navigate]);

  if (loading) {
    return <p className="empty-msg">Loading your orders...</p>;
  }

  return (
    <div className="orders-page">
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <div className="no-orders">
          <p>You have not placed any orders yet.</p>
          <Link to="/" className="back-home-btn">Start Shopping</Link>
        </div>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order._id}>
            <div className="order-head">
              <div>
                <span className="order-label">Order placed</span>
                <p>
                  {new Date(order.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div>
                <span className="order-label">Total</span>
                <p>₹{order.totalAmount}</p>
              </div>
              <div>
                <span className="order-label">Order ID</span>
                <p>#{order._id.slice(-6).toUpperCase()}</p>
              </div>
              <span className="order-status">{order.status}</span>
            </div>

            {order.items.map((item, index) => (
              <div className="order-item" key={index}>
                <img src={item.image} alt={item.name} />
                <div className="order-item-info">
                  <h4>{item.name}</h4>
                  <p>Qty: {item.quantity}</p>
                </div>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}

            <p className="order-ship">
              Delivering to: {order.shippingInfo.name}, {order.shippingInfo.address}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
