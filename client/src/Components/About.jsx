import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-image">
        <img
          src="https://cdn.shopaccino.com/nirguna/products/tri3dnirgun16silkset290sowmyasriside2023-5-16-10-5-121600x2400-523762_m.jpg?v=433"
          alt="Indian traditional handloom fashion"
        />
      </div>

      <div className="about-content">
        <span>OUR STORY</span>

        <h2>
          Where Tradition
          <br />
          Meets Tomorrow
        </h2>

        <p>
          At Yashu Atelier, we celebrate the beauty of
          Karnataka's rich handloom heritage.
        </p>

        <p>
          From timeless Ilkal-inspired designs to modern
          silhouettes, every creation brings together
          tradition, creativity and individuality.
        </p>

        <h3>Tradition, Tailored for Tomorrow.</h3>
      </div>
    </section>
  );
}

export default About;