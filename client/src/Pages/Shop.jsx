import { Link } from "react-router-dom";
import "./Shop.css";

const products = [
  {
    id: 1,
    name: "Black & Gold Ilkal Saree",
    category: "Ilkal Collection",
    fabric: "Authentic Ilkal Handloom",
    price: 4999,
    image: "/images/Ilkal.png",
  },
  {
    id: 2,
    name: "Elegant Co-ord Set",
    category: "Co-ord Sets",
    fabric: "Premium Silk Blend",
    price: 2899,
    image: "/images/Co-ord Set.png",
  },
  {
    id: 3,
    name: "Plum Designer Anarkali",
    category: "Anarkali",
    fabric: "Premium Silk Blend",
    price: 3999,
    image: "/images/Purple Zari Anarkali.png",
  },
  {
    id: 4,
    name: "Maroon Banarasi Jacket & Palazzo",
    category: "Fusion Wear",
    fabric: "Banarasi Silk",
    price: 4299,
    image: "/images/Jacket-palazzo.jpg",
  },
  {
    id: 5,
    name: "Emerald Mysore Silk Wrap Dress",
    category: "Fusion Dresses",
    fabric: "Mysore Silk",
    price: 3799,
    image: "/images/Wrap-dress.jpg",
  },
  {
    id: 6,
    name: "Royal Purple Chanderi Kurti & Skirt",
    category: "Traditional Wear",
    fabric: "Chanderi",
    price: 3599,
    image: "/images/Kurthi-skirt.jpg",
  },
  {
    id: 7,
    name: "Emerald Peplum & Dhoti",
    category: "Fusion Wear",
    fabric: "Premium Silk Blend",
    price: 3299,
    image: "/images/peplum-dothi.png",
  },
  {
    id: 8,
    name: "Yashu Atelier Signature Bridal Saree",
    category: "Bridal Collection",
    fabric: "Premium Handloom Silk",
    price: 9999,
    image: "/images/yashu_bridal_collection.png",
  },
  {
    id: 9,
    name: "Designer A-Line Kurta",
    category: "A-Line Kurtas",
    fabric: "Designer Collection",
    price: 1999,
    image: "/images/A-line kurtha.png",
  },
  {
    id: 10,
    name: "Emerald Mysore Silk Anarkali",
    category: "Anarkali",
    fabric: "Mysore Silk",
    price: 4599,
    image: "/images/Anarkali.png",
  },
  {
    id: 11,
    name: "Royal Kanjivaram Bridal Saree",
    category: "Bridal Collection",
    fabric: "Kanjivaram Silk",
    price: 8999,
    image: "/images/bridal-saree.png",
  },
];

function Shop() {
  return (
    <section className="shop-section">

      <div className="shop-heading">
        <p>THE YASHU ATELIER COLLECTION</p>

        <h1>Discover Our Designs</h1>

        <span>
          Timeless elegance, handcrafted with love.
        </span>
      </div>

      <div className="products-grid">

        {products.map((product) => (

          <div className="product-card" key={product.id}>

            <div className="product-image">
              <img
                src={product.image}
                alt={product.name}
              />
            </div>

            <div className="product-info">

              <p className="product-category">
                {product.category}
              </p>

              <h3>{product.name}</h3>

              <p className="product-fabric">
                {product.fabric}
              </p>

              <h4 className="product-price">
                ₹{product.price.toLocaleString("en-IN")}
              </h4>

              <Link
                to={`/product/${product.id}`}
                className="view-details-btn"
              >
                View Details ↗
              </Link>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Shop;