import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./ShoppingBag.css";

function ShoppingBag() {
  const [bag, setBag] = useState([]);

  // LOAD BAG ITEMS
  useEffect(() => {
    const savedBag = JSON.parse(
      localStorage.getItem("yashuBag") || "[]"
    );

    setBag(savedBag);
  }, []);

  // UPDATE LOCAL STORAGE
  const updateBag = (updatedBag) => {
    setBag(updatedBag);

    localStorage.setItem(
      "yashuBag",
      JSON.stringify(updatedBag)
    );
  };

  // INCREASE QUANTITY
  const increaseQuantity = (id, size) => {
    const updatedBag = bag.map((item) =>
      item.id === id && item.size === size
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    updateBag(updatedBag);
  };

  // DECREASE QUANTITY
  const decreaseQuantity = (id, size) => {
    const updatedBag = bag.map((item) =>
      item.id === id && item.size === size
        ? {
            ...item,
            quantity: Math.max(1, item.quantity - 1),
          }
        : item
    );

    updateBag(updatedBag);
  };

  // REMOVE PRODUCT
  const removeItem = (id, size) => {
    const updatedBag = bag.filter(
      (item) => !(item.id === id && item.size === size)
    );

    updateBag(updatedBag);
  };

  // TOTAL PRICE
  const totalPrice = bag.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  // EMPTY BAG
  if (bag.length === 0) {
    return (
      <section className="shopping-bag-section">

        <div className="empty-bag">

          <span className="bag-icon">♡</span>

          <h1>Your Shopping Bag Is Empty</h1>

          <p>
            Discover timeless elegance with Yashu Atelier.
          </p>

          <Link to="/shop" className="continue-shopping-btn">
            EXPLORE COLLECTION
          </Link>

        </div>

      </section>
    );
  }

  return (
    <section className="shopping-bag-section">

      <div className="bag-container">

        <div className="bag-heading">

          <span>YASHU ATELIER</span>

          <h1>Your Shopping Bag</h1>

          <p>
            Your selected pieces of timeless elegance.
          </p>

        </div>

        <div className="bag-content">

          {/* BAG PRODUCTS */}

          <div className="bag-items">

            {bag.map((item) => (

              <div
                className="bag-item"
                key={`${item.id}-${item.size}`}
              >

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="bag-item-info">

                  <h3>{item.name}</h3>

                  <p>{item.fabric}</p>

                  <p>Size: {item.size}</p>

                  <h4>
                    ₹{item.price.toLocaleString("en-IN")}
                  </h4>

                  <div className="bag-quantity">

                    <button
                      onClick={() =>
                        decreaseQuantity(item.id, item.size)
                      }
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        increaseQuantity(item.id, item.size)
                      }
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="remove-item-btn"
                    onClick={() =>
                      removeItem(item.id, item.size)
                    }
                  >
                    REMOVE
                  </button>

                </div>

                <div className="bag-item-total">

                  ₹
                  {(item.price * item.quantity).toLocaleString(
                    "en-IN"
                  )}

                </div>

              </div>

            ))}

          </div>

          {/* ORDER SUMMARY */}

          <div className="bag-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">

              <span>Subtotal</span>

              <span>
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>

            </div>

            <div className="summary-row">

              <span>Shipping</span>

              <span>Calculated at checkout</span>

            </div>

            <div className="summary-total">

              <span>Total</span>

              <strong>
                ₹{totalPrice.toLocaleString("en-IN")}
              </strong>

            </div>

            <Link
              to="/checkout"
              className="checkout-btn"
            >
              PROCEED TO CHECKOUT
            </Link>

            <Link to="/shop" className="continue-shopping">
              ← Continue Shopping
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default ShoppingBag;