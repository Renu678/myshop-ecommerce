import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

function Stars({ rating }) {
  return (
    <span className="mini-stars">
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} style={{ color: n <= Math.round(rating) ? "#f59e0b" : "#d1d5db" }}>★</span>
      ))}
    </span>
  );
}

function Home({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [wishlist, setWishlist] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get("http://localhost:5000/api/products").then((res) => setProducts(res.data));

    if (token) {
      axios
        .get("http://localhost:5000/api/wishlist", { headers: { Authorization: "Bearer " + token } })
        .then((res) => setWishlist(res.data.map((p) => p._id)));
    }
  }, []);

  const toggleWishlist = async (productId) => {
    if (!token) {
      toast.error("Please login to use wishlist");
      return;
    }
    const res = await axios.post(
      `http://localhost:5000/api/wishlist/${productId}`,
      {},
      { headers: { Authorization: "Bearer " + token } }
    );
    setWishlist(res.data.map((p) => p._id));
  };

  const categories = ["All", ...new Set(products.map((p) => p.category).filter(Boolean))];

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="hero">
        <h1>Shop the Latest Tech</h1>
        <p>Best deals on smartphones, laptops, and accessories</p>
      </div>

      <div className="products-section">
        <h2>Latest Products</h2>

        <div className="filters">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product._id}>
              <span
                className="wishlist-heart"
                onClick={() => toggleWishlist(product._id)}
                style={{ color: wishlist.includes(product._id) ? "#ef4444" : "#cbd5e1" }}
              >
                ♥
              </span>
              <Link to={`/product/${product._id}`}>
                <div className="product-img-wrapper">
                  <img src={product.image} alt={product.name} />
                </div>
                <h3>{product.name}</h3>
              </Link>
              {product.numReviews > 0 ? (
                <Stars rating={product.averageRating} />
              ) : (
                <span className="mini-stars-empty">★ New</span>
              )}
              <p className="price">₹{product.price}</p>
              {product.stock > 0 ? (
                product.stock <= 3 ? (
                  <p className="stock-low">Only {product.stock} left!</p>
                ) : (
                  <p className="stock-available">In Stock</p>
                )
              ) : (
                <p className="stock-out">Out of Stock</p>
              )}
              <button
                onClick={() => addToCart(product)}
                disabled={product.stock === 0}
                className={product.stock === 0 ? "btn-disabled" : ""}
              >
                {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
