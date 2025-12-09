import React from "react";
import "../index.css";   // << Important: use a separate file for styling

function About({ choose, reviews }) {
  return (
    <div className="about-container container-fluid px-3 px-md-5">

      {/* ========================== HERO ========================== */}
      <section className="about-hero row align-items-center py-5">
        <div className="about-hero-text col-12 col-md-6 mb-4 mb-md-0">
          <h1 className="section-title">About Velora Jewel</h1>
          <p className="section-text"> Velora Jewel was born from a simple belief — jewellery should not just be worn, it should be felt. In a world full of fast fashion, we wanted to create something more meaningful, more personal, and more lasting. Every piece at Velora is designed to celebrate individuality, to make everyday moments feel beautiful, and to bring a touch of luxury into your life. What started as a passion for timeless elegance slowly blossomed into a modern jewellery brand that values craftsmanship, comfort and conscious styling. Our goal is to offer designs that you can wear daily, cherish forever, and gift with pride. </p>
        </div>

        <div className="about-hero-img col-12 col-md-6 text-center">
          <img src="/assets/h3.jpg" alt="Velora Jewel" className="img-fluid rounded shadow-sm" />
        </div>
      </section>

      {/* ========================== BRAND STORY ========================== */}
      <section className="brand-story text-center py-5">
        <h2 className="section-heading">Our Story</h2>
        <p className="section-subtext col-lg-8 mx-auto">
          Velora Jewel was created with a vision to offer premium and affordable jewellery
          for every woman — designs that are modern, timeless, and comfortable.
        </p>
        <p className="section-subtext col-lg-8 mx-auto">
          Each piece is crafted with love and attention, blending tradition with trend.
        </p>
      </section>

      {/* ========================== VIDEO BANNER ========================== */}
      <section className="video-banner position-relative my-5">
        <video autoPlay loop muted className="banner-video w-100 rounded">
          <source src="/assets/luxury-video.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay text-center">
          <h2>Elegance in Motion</h2>
          <p>Experience the luxury of handcrafted jewellery.</p>
        </div>
      </section>

      {/* ========================== WHY CHOOSE US ========================== */}
      <section className="home-section text-center py-5">
        <h2 className="section-heading">Why Choose Us</h2>
        <p className="section-subtext">Small details that make Velora Jewel special.</p>

        <div className="row g-4 mt-4 justify-content-center">
          {choose.map((item, i) => (
            <div className="col-12 col-sm-6 col-md-4" key={i}>
              <div className="info-card p-4 shadow-sm h-100">
                <h3 className="info-title">{item.title}</h3>
                <p className="info-text">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================== TEAM SECTION ========================== */}
      <section className="team-section text-center py-0">
        <h2 className="section-heading">Meet the Creators</h2>
        <p className="section-subtext">The passionate minds behind Velora Jewel</p>

        <div className="row g-4 mt-4 justify-content-center">
          {["t1", "t2", "t3"].map((img, index) => (
            <div className="team-card col-6 col-sm-4 col-md-3" key={index}>
              <img src={`/assets/${img}.jpg`} className="team-img img-fluid rounded shadow-sm" />
              <h3 className="team-name mt-2">{index === 0 ? "Vhom Das" : index === 1 ? "Riya Sharma" : "Ananya Patel"}</h3>
              <p className="team-role">
                {index === 0 ? "Founder & Creative Head" : index === 1 ? "Design Specialist" : "Brand Stylist"}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================== TIMELINE ========================== */}
      <section className="timeline-section text-center py-5">
        <h2 className="section-heading">Our Journey</h2>

        <div className="row g-4 mt-4 justify-content-center">
          {[
            { year: "2023", text: "Velora Jewel was born to redefine modern jewellery." },
            { year: "2024", text: "Launched our first premium collection of rings." },
            { year: "2025", text: "Expanded into earrings & bracelets with global-quality designs." }
          ].map((t, i) => (
            <div className="timeline-box col-12 col-sm-6 col-md-4 p-4 shadow-sm rounded" key={i}>
              <span className="timeline-year">{t.year}</span>
              <p className="timeline-text">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ========================== CUSTOMER LOVE ========================== */}
      <section className="customer-love text-center py-5">
        <h2 className="section-heading">Customer Love</h2>
        <p className="section-subtext">What our happy customers say</p>

        <div className="row g-4 mt-4 justify-content-center">
          {reviews.map((item, i) => (
            <div className="col-6 col-sm-4 col-md-3" key={i}>
              <div className="review-card p-3 shadow-sm rounded h-100">
                <p className="review-rating">{item.rating}</p>
                <p className="review-text">"{item.text}"</p>
                <p className="review-user">— {item.username}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default About;
