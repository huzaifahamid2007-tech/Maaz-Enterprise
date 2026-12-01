
import React from 'react';
import { NavLink } from 'react-router-dom';
import Emblem from '../assets/Images/emblem.png'

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg maaz-navbar sticky-top">
      <div className="container">

      <NavLink to="/" className="navbar-brand maaz-brand">

        <img
        src={Emblem}
        alt="Maaz Emblem"
        className="maaz-emblem"
        />

        <div className="maaz-brand-text">
          <h3>MAAZ ENTERPRISE</h3>
          <span>LPG DISTRIBUTORS</span>
        </div>

      </NavLink>



        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#maazMenu"
          aria-controls="maazMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="maazMenu">

          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
             <a className="nav-link" href="#home">Home</a>
            </li>

            <li className="nav-item">
             <a className="nav-link" href="#about">About Us</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#services">Services</a>
            </li>

            <li className="nav-item">
             <a className="nav-link" href="#industry-focus">Industry Focus</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#safety">Safety</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#partners">Partners</a>
            </li>

            <li className="nav-item ms-lg-3">
              <a className="btn maaz-contact-btn" href="#contact">
                Contact Us
              </a>
            </li>

          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
