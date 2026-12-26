import React, { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        YASHU <span>ATELIER</span>
      </div>

      {/* Hamburger Button */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Navigation Links */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li>
          <a href="#home" onClick={closeMenu}>Home</a>
        </li>

        <li>
          <a href="#collections" onClick={closeMenu}>Collections</a>
        </li>

        <li>
          <a href="#about" onClick={closeMenu}>Our Story</a>
        </li>

        <li>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </li>
      </ul>

      {/* Navbar Actions */}
      <div className="nav-actions">
        <button type="button" aria-label="Wishlist">♡</button>
        <button type="button" aria-label="Shopping bag">
          Bag (0)
        </button>
      </div>

    </nav>
  );
}

export default Navbar;