

import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import Emblem from "../assets/Images/emblem.png";


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navClass = ({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`;

  return (
    <nav className="navbar navbar-expand-lg maaz-navbar">
      <div className="container">

        <Link to="/" className="navbar-brand maaz-brand" onClick={closeMenu}>
          <img src={Emblem} alt="Maaz Enterprise" className="maaz-emblem" />

          <div className="maaz-brand-text">
            <h3>MAAZ ENTERPRISE</h3>
            <span>LPG DISTRIBUTORS</span>
          </div>
        </Link>

        <button
          className="maaz-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`maaz-nav-menu ${menuOpen ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <NavLink to="/about" className={navClass} onClick={closeMenu}>
                About Us
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/products" className={navClass} onClick={closeMenu}>
                Products
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/industries" className={navClass} onClick={closeMenu}>
                Industries
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/solutions" className={navClass} onClick={closeMenu}>
                Solutions
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/safety" className={navClass} onClick={closeMenu}>
                Safety
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/contact"
                className="nav-link maaz-nav-contact"
                onClick={closeMenu}
              >
                Contact Us
              </NavLink>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
