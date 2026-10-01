import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Wishlist({ addToCart }) {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadWishlist = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    axios
      .get("http://localhost:5000/api/wishlist", {
        headers: { Authorization: "Bearer " + token },
      })
      .then((res) => {
        setItems(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    loadWishlist();
  }, []);

  const handleRemove = async (productId) => {
    const token = localStorage.getItem("token");
    await axios.post(
      `http://localhost:5000/api/wishlist/${productId}`,
      {},
      { headers: { Authorization: "Bearer " + token } }
    );
    setItems(items.filter((p) => p._id !== productId));
  };

  if (loading) {
    return <p className="empty-msg">Loading your wishlist...</p>;
  }

  return (
    <div className="home">
      <h2>My Wishlist</h2>

      {items.length === 0 ? (
        <div className="no-orders">
          <p>Your wishlist is empty.</p>
          <Link to="/" className="back-home-btn">Browse Products</Link>
        </div>
      ) : (
        <div className="product-grid">
          {items.map((product) => (
            <div className="product-card" key={product._id}>
              <span
                className="wishlist-heart active"
                onClick={() => handleRemove(product._id)}
              >
                ♥
              </span>
              <Link to={`/product/${product._id}`} className="product-link">
                <div className="product-img-wrapper">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-img"
                  />
                </div>
                <h3>{product.name}</h3>
                <p className="price">₹{product.price}</p>
              </Link>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
