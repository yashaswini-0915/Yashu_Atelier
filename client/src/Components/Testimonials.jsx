import "./Testimonials.css";

const reviews = [
  {
    name: "Ananya",
    location: "Bangalore",
    review: "Beautiful designs! I love how traditional fabrics are transformed into modern outfits.",
  },
  {
    name: "Priya",
    location: "Mysore",
    review: "The attention to detail and creativity make every design feel special.",
  },
  {
    name: "Kavya",
    location: "Hubli",
    review: "A lovely concept celebrating Karnataka's handloom heritage. Truly unique!",
  },
];

function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="testimonials-heading">
        <span>LOVE NOTES</span>
        <h2>What People Say</h2>
        <p>Every outfit deserves a beautiful story.</p>
      </div>

      <div className="testimonials-grid">
        {reviews.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <div className="stars">★★★★★</div>
            <p>"{item.review}"</p>
            <h3>{item.name}</h3>
            <span>{item.location}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;