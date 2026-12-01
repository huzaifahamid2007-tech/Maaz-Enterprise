import React from 'react';

function IndustryFocus() {
  return (
    <section id="industry" className="maaz-industry">
      <div className="container">

        <div className="text-center mb-5">
          <span className="industry-label">OUR INDUSTRY FOCUS</span>
          <h2>Industries We Serve</h2>
          <p>
            LPG supply solutions for different business and industrial requirements.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-lg-4 col-md-6">
            <div className="industry-card">
              <i className="bi bi-shop"></i>
              <h4>Commercial Sector</h4>
              <p>
                LPG supply solutions for commercial businesses and operations.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="industry-card">
              <i className="bi bi-buildings"></i>
              <h4>Industrial Sector</h4>
              <p>
                LPG supply solutions for industrial energy requirements.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="industry-card">
              <i className="bi bi-gear-wide-connected"></i>
              <h4>Manufacturing</h4>
              <p>
                Supporting manufacturing operations with LPG supply solutions.
              </p>
            </div>
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="industry-card">
              <i className="bi bi-fire"></i>
              <h4>LPG-Powered Equipment</h4>
              <p>
                LPG supply for businesses using LPG-powered equipment.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default IndustryFocus;