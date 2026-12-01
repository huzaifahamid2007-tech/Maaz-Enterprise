import React from 'react';

function Services() {
  return (
    <section id="services" className="maaz-services">
      <div className="container">

        <div className="text-center mb-5">
          <span>WHAT WE OFFER</span>
          <h2>Our Services</h2>
          <p>Reliable LPG solutions for business requirements.</p>
        </div>

        <div className="row g-4">

          <div className="col-lg-4 col-md-6">
            <div className="service-card">
              <i className="bi bi-truck"></i>
              <h4>LPG Distribution</h4>
              <p>Reliable LPG distribution solutions for businesses.</p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="service-card">
              <i className="bi bi-speedometer2"></i>
              <h4>Fast LPG Refilling</h4>
              <p>Fast LPG refilling services for business requirements.</p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="service-card">
              <i className="bi bi-award"></i>
              <h4>Quality LPG Supply</h4>
              <p>Focus on quality LPG supply and efficiency.</p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="service-card">
              <i className="bi bi-gear"></i>
              <h4>High-Pressure LPG Solutions</h4>
              <p>High-pressure LPG solutions for relevant applications.</p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="service-card">
              <i className="bi bi-shield-check"></i>
              <h4>Cylinder Supply & Safety</h4>
              <p>Cylinder supply with a focus on safety.</p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="service-card">
              <i className="bi bi-buildings"></i>
              <h4>B2B Energy Supply Solutions</h4>
              <p>LPG energy supply solutions for businesses.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Services;