import React from 'react';

function Footer() {
  return (
    <footer className="maaz-footer">
      <div className="container">

        <div className="row g-4">

          {/* COMPANY INFO */}
          <div className="col-lg-4 col-md-6">
            <div className="footer-brand">
              <h3>MAAZ ENTERPRISE<span>.</span></h3>
              <small>LPG DISTRIBUTORS</small>
            </div>

            <p className="footer-description">
              Powering Businesses. Delivering Confidence.
              Quality LPG Distribution | Reliable Supply | Safety First.
            </p>

          </div>

          {/* QUICK LINKS */}
          <div className="col-lg-2 col-md-6">
            <h4>Quick Links</h4>

            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#industry">Industry Focus</a></li>
            </ul>
          </div>

          {/* OUR SERVICES */}
          <div className="col-lg-3 col-md-6">
            <h4>Our Services</h4>

            <ul className="footer-links">
              <li><a href="#services">LPG Distribution</a></li>
              <li><a href="#services">Fast LPG Refilling</a></li>
              <li><a href="#services">Quality LPG Supply</a></li>
              <li><a href="#services">B2B Energy Solutions</a></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-lg-3 col-md-6">
            <h4>Contact Information</h4>

            <ul className="footer-contact">
              <li>
                <i className="bi bi-telephone"></i>
                Add Phone Number
              </li>

              <li>
                <i className="bi bi-envelope"></i>
                Add Email Address
              </li>

              <li>
                <i className="bi bi-geo-alt"></i>
                Add Business Address
              </li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Maaz Enterprise. All Rights Reserved.
          </p>

          <a href="#home">
            Back to Top <i className="bi bi-arrow-up"></i>
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;