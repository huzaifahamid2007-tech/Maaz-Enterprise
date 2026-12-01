import React from 'react';

function Safety() {
  return (
    <section id="safety" className="maaz-safety">
      <div className="container">

        <div className="row align-items-center">

          <div className="col-lg-6 mb-4 mb-lg-0">
            <span className="safety-label">OUR PRIORITY</span>

            <h2>Health & Safety</h2>

            <p className="safety-intro">
              We focus on gas quality, supply efficiency, cylinder safety,
              and customer well-being.
            </p>

            <div className="safety-point">
              <i className="bi bi-shield-check"></i>
              <div>
                <h5>Cylinder Safety</h5>
                <p>Focus on cylinder safety and customer well-being.</p>
              </div>
            </div>

            <div className="safety-point">
              <i className="bi bi-check-circle"></i>
              <div>
                <h5>Gas Quality</h5>
                <p>Maintaining focus on quality LPG supply.</p>
              </div>
            </div>

            <div className="safety-point">
              <i className="bi bi-truck"></i>
              <div>
                <h5>Supply Efficiency</h5>
                <p>Reliable and efficient LPG distribution solutions.</p>
              </div>
            </div>

          </div>

          <div className="col-lg-6">
            <div className="safety-image-box">
              <i className="bi bi-shield-fill-check"></i>
              <h3>Safety First</h3>
              <p>Quality LPG Distribution | Reliable Supply | Safety First</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Safety;