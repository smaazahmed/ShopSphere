import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Store, LogOut } from "lucide-react";

export function Header({ isLoggedIn, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    onLogout();
    navigate("/login");
  };

  return (
    <header className="site-header">
      <div className="container header-container">
        <Link to="/" className="logo">ShopSphere</Link>
        <nav className="nav" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link to="/">Home</Link>
          {isLoggedIn && (
            <Link to="/vendor" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Store size={18} /> Vendor Dashboard
            </Link>
          )}
          <Link to="/cart" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingCart size={18} /> Cart
          </Link>
          {isLoggedIn ? (
            <a href="#" onClick={handleLogout} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <LogOut size={18} /> Logout
            </a>
          ) : (
            <Link to="/login" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <User size={18} /> Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
