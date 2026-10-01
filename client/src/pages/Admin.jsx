import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

function Admin() {
  const [activeTab, setActiveTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
    stock: "",
  });
  const [stockEdits, setStockEdits] = useState({});

  const token = localStorage.getItem("token");

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/products");
    setProducts(res.data);
  };

  const fetchOrders = async () => {
    const res = await axios.get("http://localhost:5000/api/orders/all", {
      headers: { Authorization: "Bearer " + token },
    });
    setOrders(res.data);
  };

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:5000/api/products",
        {
          ...formData,
          price: Number(formData.price),
          stock: formData.stock ? Number(formData.stock) : 10,
        },
        { headers: { Authorization: "Bearer " + token } }
      );
      toast.success("Product added!");
      setFormData({ name: "", price: "", category: "", image: "", description: "", stock: "" });
      fetchProducts();
    } catch (err) {
      toast.error("Could not add product");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: "Bearer " + token },
      });
      toast.success("Product deleted");
      fetchProducts();
    } catch (err) {
      toast.error("Could not delete product");
    }
  };

  const handleStockInputChange = (id, value) => {
    setStockEdits({ ...stockEdits, [id]: value });
  };

  const handleUpdateStock = async (id) => {
    const newStock = stockEdits[id];
    if (newStock === undefined || newStock === "") {
      toast.error("Enter a stock number first");
      return;
    }
    try {
      await axios.put(
        `http://localhost:5000/api/products/${id}/stock`,
        { stock: Number(newStock) },
        { headers: { Authorization: "Bearer " + token } }
      );
      toast.success("Stock updated!");
      fetchProducts();
    } catch (err) {
      toast.error("Could not update stock");
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/orders/${id}/status`,
        { status },
        { headers: { Authorization: "Bearer " + token } }
      );
      toast.success("Order status updated");
      fetchOrders();
    } catch (err) {
      toast.error("Could not update status");
    }
  };

  return (
    <div className="admin-page">
      <h2>Admin Dashboard</h2>

      <div className="admin-tabs">
        <button
          className={activeTab === "products" ? "active-tab" : ""}
          onClick={() => setActiveTab("products")}
        >
          Products
        </button>
        <button
          className={activeTab === "orders" ? "active-tab" : ""}
          onClick={() => setActiveTab("orders")}
        >
          Orders
        </button>
      </div>

      {activeTab === "products" && (
        <div className="admin-products">
          <form onSubmit={handleAddProduct} className="add-product-form">
            <h3>Add New Product</h3>
            <input name="name" placeholder="Product name" value={formData.name} onChange={handleChange} required />
            <input name="price" type="number" placeholder="Price" value={formData.price} onChange={handleChange} required />
            <input name="category" placeholder="Category" value={formData.category} onChange={handleChange} />
            <input name="image" placeholder="Image URL" value={formData.image} onChange={handleChange} />
            <input name="stock" type="number" placeholder="Stock quantity (default 10)" value={formData.stock} onChange={handleChange} />
            <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange}></textarea>
            <button type="submit">Add Product</button>
          </form>

          <h3>All Products ({products.length})</h3>
          <div className="admin-product-list">
            {products.map((p) => (
              <div className="admin-product-item" key={p._id}>
                <img src={p.image} alt={p.name} />
                <div className="admin-product-info">
                  <strong>{p.name}</strong>
                  <span>₹{p.price} · {p.category}</span>
                  <span className={p.stock > 0 ? "stock-ok" : "stock-zero"}>
                    {p.stock > 0 ? `${p.stock} in stock` : "Out of stock"}
                  </span>
                </div>
                <div className="admin-stock-edit">
                  <input
                    type="number"
                    placeholder="New stock"
                    value={stockEdits[p._id] || ""}
                    onChange={(e) => handleStockInputChange(p._id, e.target.value)}
                  />
                  <button onClick={() => handleUpdateStock(p._id)} className="update-stock-btn">
                    Update
                  </button>
                </div>
                <button onClick={() => handleDelete(p._id)} className="delete-btn">
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "orders" && (
        <div className="admin-orders">
          <h3>All Orders ({orders.length})</h3>
          {orders.map((order) => (
            <div className="admin-order-card" key={order._id}>
              <div className="admin-order-header">
                <div>
                  <p className="order-label">CUSTOMER</p>
                  <strong>{order.user?.name}</strong>
                </div>
                <div>
                  <p className="order-label">TOTAL</p>
                  <strong>₹{order.totalAmount}</strong>
                </div>
                <div>
                  <p className="order-label">ORDER ID</p>
                  <strong>#{order._id.slice(-6).toUpperCase()}</strong>
                </div>
                <select
                  value={order.status}
                  onChange={(e) => handleStatusChange(order._id, e.target.value)}
                >
                  <option value="Placed">Placed</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              {order.items.map((item, i) => (
                <div className="admin-order-item" key={i}>
                  <img src={item.image} alt={item.name} />
                  <span>{item.name}</span>
                  <span>Qty: {item.quantity}</span>
                  <span>₹{item.price}</span>
                </div>
              ))}
              <p className="order-delivery">
                Delivering to: {order.shippingInfo?.name}, {order.shippingInfo?.address}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Admin;
