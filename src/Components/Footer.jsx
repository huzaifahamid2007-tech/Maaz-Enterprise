
import { Link } from "react-router-dom";


function Footer() {
  return (
    <footer className="maaz-footer">

      <div className="container">
        <div className="row g-5">

          {/* BRAND */}
          <div className="col-lg-4 col-md-6">
            <div className="footer-brand">
              <h2>MAAZ ENTERPRISE</h2>
              <span>LPG DISTRIBUTORS</span>
            </div>

            <p className="footer-description">
              Committed to providing LPG distribution solutions
              with a focus on reliability, responsible handling
              and customer service.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="col-lg-2 col-md-6">
            <h4>Quick Links</h4>

            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/industries">Industries</Link></li>
            </ul>
          </div>

          {/* EXPLORE */}
          <div className="col-lg-3 col-md-6">
            <h4>Explore</h4>

            <ul className="footer-links">
              <li><Link to="/solutions">Our Solutions</Link></li>
              <li><Link to="/safety">Safety</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-lg-3 col-md-6">
            <h4>Get in Touch</h4>

            <ul className="footer-contact">
              <li>Phone: Add your official number</li>
              <li>Email: Add your official email</li>
              <li>Address: Add your business address</li>
            </ul>

            <Link to="/contact" className="footer-contact-btn">
              Contact Our Team
            </Link>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Maaz Enterprise.
            All Rights Reserved.
          </p>

          <p>Quality LPG Distribution</p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
