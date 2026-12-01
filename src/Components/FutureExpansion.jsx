import React from 'react';

function FutureExpansion() {
  return (
    <section id="expansion" className="maaz-expansion">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-lg-6">
            <span className="expansion-label">LOOKING AHEAD</span>

            <h2>Our Future Expansion</h2>

            <p>
              Maaz Enterprise currently focuses on B2B LPG supply
              solutions, serving business and industrial requirements.
            </p>

            <p>
              Expanding into domestic LPG supply is one of our
              future goals.
            </p>
          </div>

          <div className="col-lg-6 mt-4 mt-lg-0">
            <div className="expansion-card">
              <div className="expansion-item">
                <i className="bi bi-buildings"></i>
                <div>
                  <h4>Current Focus</h4>
                  <p>B2B LPG Supply Solutions</p>
                </div>
              </div>

              <div className="expansion-divider"></div>

              <div className="expansion-item">
                <i className="bi bi-house"></i>
                <div>
                  <h4>Future Goal</h4>
                  <p>Domestic LPG Supply</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default FutureExpansion;