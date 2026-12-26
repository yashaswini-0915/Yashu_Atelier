import "./WhyChooseUs.css";

const features = [
  {
    icon: "✦",
    title: "Authentic Handlooms",
    description: "Celebrating the beauty of Ilkal and Karnataka's traditional handloom fabrics.",
  },
  {
    icon: "♡",
    title: "Made With Love",
    description: "Every design is thoughtfully created with care, creativity and attention to detail.",
  },
  {
    icon: "✧",
    title: "Modern Designs",
    description: "Traditional craftsmanship meets contemporary fashion for today's generation.",
  },
  {
    icon: "❀",
    title: "Custom Creations",
    description: "Personalized outfits designed to reflect your unique style and personality.",
  },
];

function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="why-heading">
        <span>THE YASHU EXPERIENCE</span>
        <h2>Why Choose Yashu Atelier?</h2>
        <p>More than fashion, it's a celebration of heritage and individuality.</p>
      </div>

      <div className="why-grid">
        {features.map((feature, index) => (
          <div className="why-card" key={index}>
            <div className="why-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;