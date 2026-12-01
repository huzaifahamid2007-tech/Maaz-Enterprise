import React from 'react';
import { NavLink } from 'react-router-dom';

function About() {
  return (
    <>
 
      <section className="about-hero">
        <div className="container">
          <span>ABOUT MAAZ ENTERPRISE</span>

          <h1>Powering Businesses.<br />
            Delivering Confidence.
          </h1>

          <p>
            Quality LPG Distribution | Reliable Supply | Safety First
          </p>
        </div>
      </section>

    
      <section className="about-intro">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-7">
              <span className="about-label">WHO WE ARE</span>

              <h2>About Maaz Enterprise</h2>

              <p>
                Maaz Enterprise is a professional LPG distribution
                company providing reliable, efficient, and quality
                LPG supply solutions.
              </p>

              <p>
                We specialize in fast refilling and distribution
                to businesses, with a focus on gas quality, supply
                efficiency, cylinder safety, and customer well-being.
              </p>

              <a href='#services' className="about-btn">
                Explore Our Services
              </a>
            </div>

            <div className="col-lg-5 mt-4 mt-lg-0">
              <div className="about-highlight">
                <i className="bi bi-building"></i>
                <h3>MAAZ ENTERPRISE</h3>
                <p>LPG DISTRIBUTORS</p>
              </div>
            </div>

          </div>
        </div>
      </section>


      <section className="vision-mission">
        <div className="container">
          <div className="row g-4">

            <div className="col-md-6">
              <div className="vm-card">
                <i className="bi bi-eye"></i>
                <h3>Our Vision</h3>
                <p>
                  To become a trusted name in LPG distribution
                  by delivering reliable supply solutions and
                  maintaining a strong focus on quality and safety.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="vm-card">
                <i className="bi bi-bullseye"></i>
                <h3>Our Mission</h3>
                <p>
                  To provide efficient LPG supply solutions to
                  businesses while focusing on gas quality,
                  cylinder safety, and customer well-being.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default About;