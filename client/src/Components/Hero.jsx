import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-subtitle">THE ART OF INDIAN HANDLOOMS</p>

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
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1000"
          alt="Traditional Indian fashion"
        />
      </div>
    </section>
  );
}

export default Hero;