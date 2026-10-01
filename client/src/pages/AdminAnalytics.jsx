import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function AdminAnalytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/analytics", {
          headers: { Authorization: "Bearer " + token },
        });
        setData(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  if (loading) return <p className="empty-msg">Loading analytics...</p>;
  if (!data) return <p className="empty-msg">Could not load analytics.</p>;

  const revenueChartData = Object.keys(data.revenueByDate).map((date) => ({
    date,
    revenue: data.revenueByDate[date],
  }));

  const bestSellersData = data.bestSellers.map((p) => ({
    name: p.name,
    quantity: p.quantity,
  }));

  return (
    <div className="analytics-page">
      <h2>Admin Analytics Dashboard</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <p className="stat-label">Total Revenue</p>
          <h3>₹{data.totalRevenue.toLocaleString("en-IN")}</h3>
        </div>
        <div className="stat-card">
          <p className="stat-label">Total Orders</p>
          <h3>{data.totalOrders}</h3>
        </div>
        <div className="stat-card">
          <p className="stat-label">Total Products</p>
          <h3>{data.totalProducts}</h3>
        </div>
        <div className="stat-card">
          <p className="stat-label">Total Users</p>
          <h3>{data.totalUsers}</h3>
        </div>
      </div>

      <div className="chart-box">
        <h3>Revenue Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={revenueChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-box">
        <h3>Best Selling Products</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={bestSellersData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="quantity" fill="#16a34a" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-box">
        <h3>Orders By Status</h3>
        <div className="status-breakdown">
          {Object.keys(data.statusCounts).map((status) => (
            <div className="status-pill" key={status}>
              <span>{status}</span>
              <strong>{data.statusCounts[status]}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminAnalytics;
