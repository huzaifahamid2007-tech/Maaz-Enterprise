
import React from 'react';
import { Link } from 'react-router-dom';

import HeroImage from '../assets/images/bk.jpg';

function Home() {
  return (
    <>
      <section
        className="maaz-hero"
        style={{ backgroundImage: `url(${HeroImage})` }}
      >

        <div className="maaz-hero-overlay"></div>

        <div className="container">
          <div className="maaz-hero-content">

            <span className="hero-tag">
              QUALITY LPG DISTRIBUTION
            </span>

            <h1>
              Powering Businesses.
              <br />
              <span>Delivering Confidence.</span>
            </h1>

            <p className="hero-subtitle">
              Quality LPG Distribution | Reliable Supply | Safety First
            </p>

            <p className="hero-description">
              Maaz Enterprise is a professional LPG distribution
              company committed to providing reliable, efficient,
              and quality LPG supply solutions.
            </p>

            <div className="hero-buttons">

              <a href="#services" className="hero-btn-primary">
                Explore Our Services
              </a>

              <a href="#contact" className="hero-btn-secondary">
                Contact Us
              </a>

            </div>

          </div>
        </div>

      </section>


       <section className="maaz-features">
           <div className="container">

        <div className="row g-4">

   
      <div className="col-lg-4 col-md-6">
        <div className="feature-card">

          <div className="feature-icon">
            <i className="bi bi-award"></i>
          </div>

          <h3>Quality LPG</h3>

          <p>
            We focus on supplying quality LPG sourced
            through reputed energy providers.
          </p>

        </div>
      </div>

     

      <div className="col-lg-4 col-md-6">
        <div className="feature-card">

          <div className="feature-icon">
            <i className="bi bi-shield-check"></i>
          </div>

          <h3>Safety First</h3>

          <p>
            We emphasize cylinder safety, responsible
            handling, and customer well-being.
          </p>

        </div>
      </div>

    

      <div className="col-lg-4 col-md-6">
        <div className="feature-card">

          <div className="feature-icon">
            <i className="bi bi-truck"></i>
          </div>

          <h3>Reliable Supply</h3>

          <p>
            We aim to deliver dependable energy
            solutions businesses can rely on.
          </p>

        </div>
      </div>

       </div>
       </div>
      </section>

    </>
  );
}

export default Home;
