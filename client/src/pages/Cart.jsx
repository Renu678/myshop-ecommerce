import React from "react";
import { Link } from "react-router-dom";

function Cart({ cartItems, removeFromCart, increaseQty, decreaseQty }) {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cart-item" key={item._id}>
              <span className="cart-item-name">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                {item.name}
              </span>
              <span>₹{item.price}</span>

              <div className="qty-controls">
                <button onClick={() => decreaseQty(item._id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQty(item._id)}>+</button>
              </div>

              <span>₹{item.price * item.quantity}</span>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item._id)}
              >
                Remove
              </button>
            </div>
          ))}
          <h3>Total: ₹{total}</h3>
          <Link to="/checkout" className="checkout-btn">
            Proceed to Checkout
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;
