import React from "react";
import { NavLink } from "react-router-dom";
import "../index.css";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-transparent sticky">
      <div className="container-fluid nav-inner">
        <NavLink to="/" className="nav-logo navbar-brand">
          <i className="fa-solid fa-gem"></i> VELORA JEWEL
        </NavLink>

        {/* ----- TOGGLER BUTTON FOR MOBILE ----- */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* ----- LINKS ----- */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto nav-links">
            <li className="nav-item">
              <NavLink to="/" className="nav-link">HOME</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/shop" className="nav-link">SHOP</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about" className="nav-link">ABOUT</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contact" className="nav-link">CONTACT</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
