import React from "react";
import "../index.css";
import { products } from "../data/productData.js";

function Shop() {
  return (
    <div className="container py-5">
      {/* Section Title */}
      <h2 className="home-section-title text-center mb-2">Shop All</h2>
      <p className="home-section-subtitle text-center mb-4">
        Explore our complete collection.
      </p>

      {/* Product Grid */}
      <div className="row g-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center"
          >
            <div className="product-card">
              <div className="img-box">
                <img src={product.image} alt={product.name} />
              </div>

              <h3 className="product-name mt-2">{product.name}</h3>
              <p className="product-price">₹{product.price}</p>

              {/* ❤️ Wishlist Icon Button */}
              <button className="wishlist-btn me-2 mb-2">
                <i className="fa-regular fa-heart"></i>
              </button>

              {/* 🛍 Add to Bag Icon Button */}
              <button className="view-btn mb-2">
                <i className="fa-solid fa-bag-shopping me-1"></i> ADD TO BAG
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shop;
