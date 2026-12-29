
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bagCount, setBagCount] = useState(0);

  // GET BAG COUNT
  const updateBagCount = () => {
    const savedBag = JSON.parse(
      localStorage.getItem("yashuBag") || "[]"
    );

    const count = savedBag.reduce(
      (total, item) => total + item.quantity,
      0
    );

    setBagCount(count);
  };

  // LISTEN FOR BAG UPDATES
  useEffect(() => {
    updateBagCount();

    window.addEventListener(
      "yashuBagUpdated",
      updateBagCount
    );

    window.addEventListener("storage", updateBagCount);

    return () => {
      window.removeEventListener(
        "yashuBagUpdated",
        updateBagCount
      );

      window.removeEventListener("storage", updateBagCount);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      {/* LOGO */}
      <Link to="/" className="logo" onClick={closeMenu}>
        YASHU <span>ATELIER</span>
      </Link>

      {/* HAMBURGER */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* NAVIGATION LINKS */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

        <li>
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>
        </li>

        <li>
          <Link to="/shop" onClick={closeMenu}>
            Collections
          </Link>
        </li>

        <li>
          <Link to="/#about" onClick={closeMenu}>
            Our Story
          </Link>
        </li>

        <li>
          <Link to="/#contact" onClick={closeMenu}>
            Contact
          </Link>
        </li>

      </ul>

      {/* NAVBAR ACTIONS */}
      <div className="nav-actions">

        <button type="button" aria-label="Wishlist">
          ♡
        </button>

        <Link
          to="/bag"
          className="bag-link"
          onClick={closeMenu}
        >
          Bag ({bagCount})
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;