import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

function Stars({ rating, onSelect }) {
  return (
    <span className="stars-picker">
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          onClick={() => onSelect && onSelect(n)}
          style={{
            color: n <= Math.round(rating) ? "#f59e0b" : "#d1d5db",
            cursor: onSelect ? "pointer" : "default",
            fontSize: "22px",
          }}
        >
          ★
        </span>
      ))}
    </span>
  );
}

function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  const fetchProduct = async () => {
    const res = await axios.get(`http://localhost:5000/api/products/${id}`);
    setProduct(res.data);

    const allRes = await axios.get("http://localhost:5000/api/products");
    const related = allRes.data.filter(
      (p) => p.category === res.data.category && p._id !== res.data._id
    );
    setRelatedProducts(related.slice(0, 4));
  };

  useEffect(() => {
    fetchProduct();
    setRating(0);
    setComment("");
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      toast.error("Please login to write a review");
      return;
    }
    if (rating === 0) {
      toast.error("Please select a star rating");
      return;
    }
    try {
      await axios.post(
        `http://localhost:5000/api/products/${id}/reviews`,
        { rating, comment, name: user?.name || "Anonymous" },
        { headers: { Authorization: "Bearer " + token } }
      );
      toast.success("Review submitted!");
      setRating(0);
      setComment("");
      fetchProduct();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not submit review");
    }
  };

  if (!product) return <p className="empty-msg">Loading product...</p>;

  return (
    <div className="product-detail">
      <div className="product-detail-main">
        <img src={product.image} alt={product.name} />
        <div className="product-detail-info">
          <h2>{product.name}</h2>
          <Stars rating={product.averageRating} />
          <span className="review-count">({product.numReviews} reviews)</span>
          <p className="price">₹{product.price}</p>
          <p>{product.description}</p>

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
      </div>

      <div className="review-section">
        <h3>Write a Review</h3>
        <form onSubmit={handleReviewSubmit} className="review-form">
          <Stars rating={rating} onSelect={setRating} />
          <textarea
            placeholder="Share your thoughts about this product..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          ></textarea>
          <button type="submit">Submit Review</button>
        </form>

        <h3>Customer Reviews</h3>
        {product.reviews.length === 0 ? (
          <p className="empty-msg">No reviews yet. Be the first!</p>
        ) : (
          product.reviews.map((r, i) => (
            <div className="review-item" key={i}>
              <div className="review-header">
                <strong>{r.name}</strong>
                <Stars rating={r.rating} />
              </div>
              <p>{r.comment}</p>
            </div>
          ))
        )}
      </div>

      {relatedProducts.length > 0 && (
        <div className="related-section">
          <h3>You May Also Like</h3>
          <div className="related-grid">
            {relatedProducts.map((p) => (
              <Link to={`/product/${p._id}`} className="related-card" key={p._id}>
                <div className="related-img-wrapper">
                  <img src={p.image} alt={p.name} />
                </div>
                <p className="related-name">{p.name}</p>
                <p className="related-price">₹{p.price}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductDetail;
