import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./ProductDetails.css";

const products = [
  {
    id: 1,
    name: "Black & Gold Ilkal Saree",
    category: "Ilkal Collection",
    fabric: "Authentic Ilkal Handloom",
    price: 4999,
    image: "/images/Ilkal.png",
    description: "Celebrate Karnataka's rich handloom heritage with this elegant Ilkal-inspired design.",
  },
  {
    id: 2,
    name: "Elegant Co-ord Set",
    category: "Co-ord Sets",
    fabric: "Premium Silk Blend",
    price: 2899,
    image: "/images/Co-ord Set.png",
    description: "A contemporary outfit designed for effortless elegance.",
  },
  {
    id: 3,
    name: "Plum Designer Anarkali",
    category: "Anarkali",
    fabric: "Premium Silk Blend",
    price: 3999,
    image: "/images/Purple Zari Anarkali.png",
    description: "A graceful Anarkali featuring traditional-inspired detailing.",
  },
  {
    id: 4,
    name: "Maroon Banarasi Jacket & Palazzo",
    category: "Fusion Wear",
    fabric: "Banarasi Silk",
    price: 4299,
    image: "/images/Jacket-palazzo.jpg",
    description: "Traditional Banarasi elegance meets contemporary fusion fashion.",
  },
  {
    id: 5,
    name: "Emerald Mysore Silk Wrap Dress",
    category: "Fusion Dresses",
    fabric: "Mysore Silk",
    price: 3799,
    image: "/images/Wrap-dress.jpg",
    description: "A sophisticated wrap dress inspired by Karnataka's silk heritage.",
  },
  {
    id: 6,
    name: "Royal Purple Chanderi Kurti & Skirt",
    category: "Traditional Wear",
    fabric: "Chanderi",
    price: 3599,
    image: "/images/Kurthi-skirt.jpg",
    description: "A beautiful combination of traditional elegance and modern styling.",
  },
  {
    id: 7,
    name: "Emerald Peplum & Dhoti",
    category: "Fusion Wear",
    fabric: "Premium Silk Blend",
    price: 3299,
    image: "/images/peplum-dothi.png",
    description: "A statement fusion outfit for special occasions.",
  },
  {
    id: 8,
    name: "Yashu Atelier Signature Bridal Saree",
    category: "Bridal Collection",
    fabric: "Premium Handloom Silk",
    price: 9999,
    image: "/images/yashu_bridal_collection.png",
    description: "Our signature bridal design celebrating timeless Indian craftsmanship.",
  },
  {
    id: 9,
    name: "Designer A-Line Kurta",
    category: "A-Line Kurtas",
    fabric: "Designer Collection",
    price: 1999,
    image: "/images/A-line kurtha.png",
    description: "A versatile A-line silhouette with a graceful traditional touch.",
  },
  {
    id: 10,
    name: "Emerald Mysore Silk Anarkali",
    category: "Anarkali",
    fabric: "Mysore Silk",
    price: 4599,
    image: "/images/Anarkali.png",
    description: "An elegant Anarkali inspired by the beauty of Mysore silk.",
  },
  {
    id: 11,
    name: "Royal Kanjivaram Bridal Saree",
    category: "Bridal Collection",
    fabric: "Kanjivaram Silk",
    price: 8999,
    image: "/images/bridal-saree.png",
    description: "A luxurious bridal-inspired saree celebrating traditional craftsmanship.",
  },
];

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <Link to="/shop">Back to Shop</Link>
      </div>
    );
  }

  // ADD PRODUCT TO BAG

  const addToBag = () => {
    const existingBag = JSON.parse(
      localStorage.getItem("yashuBag") || "[]"
    );

    const existingItem = existingBag.find(
      (item) =>
        item.id === product.id &&
        item.size === selectedSize
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      existingBag.push({
        ...product,
        size: selectedSize,
        quantity,
      });
    }

    // SAVE BAG
    localStorage.setItem(
      "yashuBag",
      JSON.stringify(existingBag)
    );

    // UPDATE NAVBAR BAG COUNT
    window.dispatchEvent(
      new Event("yashuBagUpdated")
    );

    alert(`${product.name} added to your bag!`);
  };

  return (
    <section className="product-details-section">

      <div className="product-details-container">

        {/* PRODUCT IMAGE */}

        <div className="product-details-image">
          <img
            src={product.image}
            alt={product.name}
          />
        </div>

        {/* PRODUCT INFORMATION */}

        <div className="product-details-info">

          <span className="product-category">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          {/* PRICE */}

          <h2 className="product-price">
            ₹{product.price.toLocaleString("en-IN")}
          </h2>

          {/* DESCRIPTION */}

          <p className="product-description">
            {product.description}
          </p>

          {/* FABRIC */}

          <div className="product-fabric-details">
            <strong>Fabric:</strong> {product.fabric}
          </div>

          {/* SIZE */}

          <div className="size-selection">

            <h3>Select Size</h3>

            <div className="size-options">

              {["XS", "S", "M", "L", "XL", "XXL"].map(
                (size) => (
                  <button
                    key={size}
                    type="button"
                    className={
                      selectedSize === size
                        ? "active-size"
                        : ""
                    }
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                )
              )}

            </div>

          </div>

          {/* QUANTITY */}

          <div className="quantity-selection">

            <h3>Quantity</h3>

            <div className="quantity-controls">

              <button
                type="button"
                onClick={() =>
                  setQuantity(Math.max(1, quantity - 1))
                }
              >
                -
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={() =>
                  setQuantity(quantity + 1)
                }
              >
                +
              </button>

            </div>

          </div>

          {/* ADD TO BAG */}

          <button
            type="button"
            className="add-to-bag-btn"
            onClick={addToBag}
          >
            ADD TO BAG
          </button>

          {/* CONTINUE SHOPPING */}

          <Link
            to="/shop"
            className="back-to-shop"
          >
            ← Continue Shopping
          </Link>

        </div>

      </div>

    </section>
  );
}

export default ProductDetails;