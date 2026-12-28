import { Routes, Route, Link, Navigate } from "react-router-dom";
import Home from "./home.jsx";
import Shop from "./shop.jsx";
import Cart from "./cart.jsx";
import Profile from "./profaile.jsx";
import Auth from "./auth.jsx";
import "./App.css";
import "./home.css";
import "./shop.css";
import "./cart.css";
import "./profaile.css";
import "./auth.css";

export default function App() {
  return (
    <div className="app-shell">
      <header className="top-nav">
        <Link to="/" className="brand">APIOS</Link>
        <nav className="nav-links">
          <Link to="/">მთავარი</Link>
          <Link to="/shop">მაღაზია</Link>
          <Link to="/cart">კალათა</Link>
          <Link to="/profile">პროფილი</Link>
          <Link to="/auth">ავტორიზაცია</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
