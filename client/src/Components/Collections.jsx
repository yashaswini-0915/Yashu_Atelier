import "./Collections.css";

const collections = [
  {
    id: 1,
    name: "Ilkal Inspired",
    category: "Traditional Elegance",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800",
  },
  {
    id: 2,
    name: "Co-ord Sets",
    category: "Modern Comfort",
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=800",
  },
  {
    id: 3,
    name: "Fusion Gowns",
    category: "Tradition Meets Modern",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
  },
  {
    id: 4,
    name: "A-Line Kurtas",
    category: "Everyday Grace",
    image: "https://tse4.mm.bing.net/th/id/OIP.7t7v4XmXRrDeQYltpd4okgAAAA?r=0&pid=Api&h=220&P=0",
  },
  {
    id: 5,
    name: "Jacket & Palazzo",
    category: "Statement Style",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800",
  },
  {
    id: 6,
    name: "Custom Designs",
    category: "Made Just For You",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800",
  },
];

function Collections() {
  return (
    <section className="collections-section" id="collections">
      <div className="collections-heading">
        <span>CURATED WITH LOVE</span>
        <h2>Explore Our Collections</h2>
        <p>
          Discover the beauty of Karnataka's handloom heritage
          reimagined for modern living.
        </p>
      </div>

      <div className="collections-grid">
        {collections.map((item) => (
          <div className="collection-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="collection-overlay">
              <span>{item.category}</span>
              <h3>{item.name}</h3>
              <button>Explore Collection ↗</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Collections;