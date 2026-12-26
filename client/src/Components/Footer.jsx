import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="contact">

      <div className="footer-container">

        {/* Brand Information */}
        <div className="footer-brand">
          <h2>YASHU ATELIER</h2>

          <span>Tradition, Tailored for Tomorrow.</span>

          <p>
            Celebrating Karnataka's rich handloom heritage
            through contemporary fashion and timeless elegance.
            Every outfit tells a story of tradition and creativity.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Explore</h3>

          <a href="#home">Home</a>
          <a href="#collections">Collections</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Collections */}
        <div className="footer-links">
          <h3>Our Collections</h3>

          <a href="#collections">Ilkal Inspired</a>
          <a href="#collections">Co-ord Sets</a>
          <a href="#collections">Fusion Gowns</a>
          <a href="#collections">A-Line Kurtas</a>
          <a href="#collections">Custom Designs</a>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Get In Touch</h3>

          <p>
            Have a design in mind?
            Let's create something beautiful together.
          </p>

          <a href="mailto:hello@yashuatelier.com">
            hello@yashuatelier.com
          </a>

          <div className="footer-social">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram ↗
            </a>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          © 2026 Yashu Atelier. All Rights Reserved.
        </p>

        <p>
          Made with ♡ and creativity.
        </p>
      </div>

    </footer>
  );
}

export default Footer;