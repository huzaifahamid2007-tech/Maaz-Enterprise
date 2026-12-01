import React from 'react';

function Partners() {
  return (
    <section id="partners" className="maaz-partners">
      <div className="container">

        <div className="text-center mb-5">
          <span className="partners-label">OUR BUSINESS NETWORK</span>
          <h2>Our Supply Partners</h2>
          <p>
            Working with reputed supply partners to support reliable LPG distribution.
          </p>
        </div>

        <div className="row justify-content-center g-4">

          <div className="col-lg-5 col-md-6">
            <div className="partner-card">
              <div className="partner-icon">
                <i className="bi bi-buildings"></i>
              </div>

              <h3>Fauji Foundation</h3>

              <p>
                Maaz Enterprise is an official distributor of
                Fauji Foundation.
              </p>
            </div>
          </div>

          <div className="col-lg-5 col-md-6">
            <div className="partner-card">
              <div className="partner-icon">
                <i className="bi bi-diagram-3"></i>
              </div>

              <h3>Other Reputed Partners</h3>

              <p>
                We work with other reputed supply partners to support
                our LPG distribution operations.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Partners;