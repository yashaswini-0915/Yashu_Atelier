import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        YASHU <span>ATELIER</span>
      </div>

      {/* Navigation Links */}
      <ul className="nav-links">
        <li>
          <a href="#home">Home</a>
        </li>

        <li>
          <a href="#collections">Collections</a>
        </li>

        <li>
          <a href="#about">Our Story</a>
        </li>

        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

      {/* Navbar Actions */}
      <div className="nav-actions">
        <button type="button" aria-label="Wishlist">
          ♡
        </button>

        <button type="button" aria-label="Shopping bag">
          Bag (0)
        </button>
      </div>

    </nav>
  );
}

export default Navbar;