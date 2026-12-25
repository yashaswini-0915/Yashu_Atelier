import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-subtitle">
          THE ART OF INDIAN HANDLOOMS
        </p>

        <h1>
          Tradition, <br />
          Tailored for <span>Tomorrow.</span>
        </h1>

        <p className="hero-description">
          Discover timeless elegance with handcrafted designs
          inspired by Karnataka's rich textile heritage.
        </p>

        <a href="#collections" className="hero-button">
          EXPLORE COLLECTIONS →
        </a>

        <div className="hero-caption">
          <span>01 / 03</span>
          <span>TIMELESS INDIAN CRAFTSMANSHIP</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-glow"></div>

        <div className="hero-image-wrapper">
          <img
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200"
            alt="Elegant Indian traditional fashion"
          />
        </div>

        <div className="floating-label">
          <span>✦</span>
          <div>
            <small>CRAFTED WITH LOVE</small>
            <p>Tradition meets elegance</p>
          </div>
        </div>

        <div className="vertical-text">
          YASHU ATELIER · EST. 2026
        </div>
      </div>
    </section>
  );
}

export default Hero;