import React from "react";
import HeroBanner from "../components/HeroBanner.jsx";
import "../index.css";


const Home = ({ categories, featured, newArrivals, choose, reviews }) => {
  return (
    <>
      {/* 1) Hero Banner */}
      <HeroBanner />

      {/* 2) Shop by Category */}
      <section className="home-section">
        <h2 className="home-section-title">Shop by Category</h2>
        <p className="home-section-subtitle">
          Discover rings, necklaces, bracelets and earrings curated for every occasion.
        </p>

        <div className="home-grid">
          {categories.map((cat) => (
            <div key={cat.key} className="home-card">
              <div className="home-card-image-wrapper">
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="home-card-image"
                />
              </div>
              <div className="home-card-body">
                <h3 className="home-card-title">{cat.title}</h3>
                <p className="home-card-text">
                  Explore our {cat.title.toLowerCase()} collection.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3) Featured Collection / Bestsellers */}
      <section className="home-section">
        <h2 className="home-section-title">Velora Favourites</h2>
        <p className="home-section-subtitle">
          Handpicked pieces that our customers love the most.
        </p>

        <div className="home-grid">
          {featured.map((item) => (
            <div key={item.id} className="home-card">
              <div className="home-card-image-wrapper home-card-image-tall">
                <img
                  src={item.image}
                  alt={item.name}
                  className="home-card-image"
                />
              </div>
              <div className="home-card-body center">
                <h3 className="home-card-title small">{item.name}</h3>
                <p className="home-card-price">₹{item.price}</p>
                <div className="home-card-buttons">
                  <button className="btn-soft">View</button>
                  <button className="btn-main">Add to cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4) New Arrivals / Trending Now */}
      <section className="home-section">
        <h2 className="home-section-title">New Arrivals</h2>
        <p className="home-section-subtitle">
          Fresh designs just added to the Velora collection.
        </p>

        <div className="home-grid">
          {newArrivals.map((item) => (
            <div key={item.id} className="home-card">
              <div className="home-card-image-wrapper home-card-image-tall">
                <img
                  src={item.image}
                  alt={item.name}
                  className="home-card-image"
                />
              </div>
              <div className="home-card-body center">
                <h3 className="home-card-title small">{item.name}</h3>
                <p className="home-card-price">₹{item.price}</p>
                {item.tagline && (
                  <p className="home-card-tagline">{item.tagline}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5) Brand Story / About Preview */}
      <section className="home-section">
        <h2 className="home-section-title">About Velora Jewel</h2>
        <p className="home-section-subtitle">
          Elegant, everyday-friendly jewellery crafted to make you feel special.
        </p>

        <div
          style={{
            maxWidth: 800,
            margin: "0 auto",
            textAlign: "center",
            lineHeight: 1.7,
          }}
        >
          <p>
            Velora Jewel is born from the love of delicate details and timeless
            designs. Our pieces are thoughtfully created for everyday wear, festive
            moments and heartfelt gifting.
          </p>
          <p>
            From minimal rings to statement earrings, each style is curated to match
            your unique personality and mood.
          </p>

          <button
            className="btn-main"
            onClick={() => (window.location.href = "/about")}
            style={{ marginTop: 14 }}
          >
            Know More
          </button>
        </div>
      </section>

      {/* 6) Why Choose Us */}

      <section className="home-section">
        <h2 className="home-section-title">Why Choose Us</h2>
        <p className="home-section-subtitle">
          Little details that make Velora Jewel special.
        </p>

        <div className="home-grid">
          {choose.map((choose) => (
            <div className="home-card">
            <div className="home-card-body center">
              <h3 className="home-card-title">{choose.title}</h3>
              <p className="home-card-text">{choose.subtitle}</p>
            </div>
          </div>
          ))}
        </div>
      </section>


      {/* 7) Testimonials / Customer Love */}
      <section className="home-section">
        <h2 className="home-section-title">Customer Love</h2>
        <p className="home-section-subtitle">
          What our happy customers say about Velora Jewel.
        </p>

        <div className="home-grid">
          {reviews.map((reviews) => (
            <div className="home-card">
              <div className="home-card-body center">
                <p className="home-card-text">{reviews.rating}</p>
                <p className="home-card-text">"{reviews.text}"</p>
                <p className="home-card-tagline">-{reviews.username}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8) Instagram / Social Section */}
      <section className="home-section">
        <h2 className="home-section-title">Follow Us on Instagram</h2>
        <p className="home-section-subtitle">
          See how our customers style their favourite Velora pieces. @velorajewel
        </p>

        <div className="home-grid">
          <div className="home-card">
            <div className="home-card-image-wrapper home-card-image-tall">
              <img
                src="/assets/ring1.webp"
                alt="Instagram 1"
                className="home-card-image"
              />
            </div>
          </div>

          <div className="home-card">
            <div className="home-card-image-wrapper home-card-image-tall">
              <img
                src="/assets/neckless1.jpg"
                alt="Instagram 2"
                className="home-card-image"
              />
            </div>
          </div>

          <div className="home-card">
            <div className="home-card-image-wrapper home-card-image-tall">
              <img
                src="/assets/bracelet1.jpg"
                alt="Instagram 3"
                className="home-card-image"
              />
            </div>
          </div>

          <div className="home-card">
            <div className="home-card-image-wrapper home-card-image-tall">
              <img
                src="/assets/earring1.jpg"
                alt="Instagram 4"
                className="home-card-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 9) Offer / Banner Strip */}
      <section
        className="home-section"
        style={{ paddingTop: 20, paddingBottom: 20 }}
      >
        <div className="offer-strip">
          <span>🚚 Free Shipping above ₹999</span>
          <span>✨ Festival Sale – Flat 20% off on Rings</span>
          <span>🌙 Limited Edition pieces now live</span>
        </div>
      </section>
    </>
  );
};

export default Home;
