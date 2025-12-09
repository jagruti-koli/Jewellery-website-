import React from "react";
import "../index.css";

const HeroBanner = () => {
  return (
    <section className="hero-section">
      <div className="container hero-inner">
        <div className="row align-items-center">

          {/* ----- IMAGE ----- */}
          <div className="col-lg-6 col-md-6 col-12 text-center">
            <img src="/assets/home.png" alt="hero" className="hero-visual img-fluid" />
          </div>

          {/* ----- TEXT CONTENT ----- */}
          <div className="col-lg-6 col-md-6 col-12 hero-copy text-md-start text-center">
            <p className="hero-subtitle">Fine jewelry</p>

            <h1 className="hero-title">
              IT'S A GIFT FOR <br /> SOMEONE SPECIAL
            </h1>

            <p className="hero-text">
              Discover timeless pieces crafted with elegance for every moment.
            </p>

            <div className="hero-actions d-flex gap-3 justify-content-md-start justify-content-center">
              <button className="btn-shop">SHOP NOW</button>
              <button className="btn btn-outline">VIEW MORE</button>
            </div>
          </div>

        </div>
      </div>

      <div className="hero-sparkles" aria-hidden="true"></div>
    </section>
  );
};

export default HeroBanner;
