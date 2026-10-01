import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ cartCount, user, setUser, darkMode, toggleDarkMode }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">MyShop</Link>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
        <Link to="/wishlist">Wishlist</Link>
        <Link to="/orders">My Orders</Link>
        {user && user.isAdmin && <Link to="/admin">Admin</Link>}
        {user && user.isAdmin && <Link to="/admin-analytics">Analytics</Link>}
        <button onClick={toggleDarkMode} className="theme-toggle-btn">
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
        {user ? (
          <>
            <span className="navbar-hi">Hi, {user.name}</span>
            <button onClick={handleLogout} className="navbar-logout">Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
