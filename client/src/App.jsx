import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Collections from "./Components/Collections";
import About from "./Components/About";
import WhyChooseUs from "./Components/WhyChooseUs";
import Testimonials from "./Components/Testimonials";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

import Shop from "./Pages/Shop";
import ProductDetails from "./Pages/ProductDetails";

function Home() {
  return (
    <>
      <Hero />
      <Collections />
      <About />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/shop" element={<Shop />} />

        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;