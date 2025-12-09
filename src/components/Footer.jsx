import React from "react";
import { Link } from "react-router-dom";
import "../index.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner row justify-content-center text-center">

        {/* Brand */}
        <div className="col-lg-3 col-md-4 col-12 footer-brand mb-4">
          <h3>Velora Jewel</h3>
          <p>Elegant & premium jewellery for every moment.</p>
        </div>

        {/* Quick Links */}
        <div className="col-lg-3 col-md-4 col-12 footer-links mb-4">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Contact */}
        <div className="col-lg-3 col-md-4 col-12 footer-contact mb-4">
          <h4>Contact</h4>
          <p><i className="fas fa-envelope"></i> hello@velorajewel.com</p>
          <p><i className="fab fa-instagram"></i> @velorajewel</p>
        </div>

      </div>

      <div className="footer-bottom text-center">
        © {new Date().getFullYear()} Velora Jewel
      </div>
    </footer>
  );
};

export default Footer;
