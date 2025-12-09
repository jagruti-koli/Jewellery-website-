import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import "@fortawesome/fontawesome-free/css/all.min.css";


import { products, choose, reviews, contactData,categories, featured, newArrivals } from "./data/productData";


const App = () => {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                categories={categories}
                featured={featured}
                newArrivals={newArrivals}
                choose={choose}
                reviews={reviews}
              />
            }
          />
          <Route path="/shop" element={<Shop products={products} />} />
          <Route path="/about" element={<About choose={choose} reviews={reviews} />} />
          <Route path="/contact" element={<Contact contactData={contactData} />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
};

export default App;
