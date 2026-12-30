
import { Link } from "react-router-dom";


function Solutions() {
  return (
    <>
      {/* HERO */}
      <section className="solutions-hero">
        <div className="container">
          <span className="solutions-label">OUR SOLUTIONS</span>
          <h1>Energy Solutions<br />That Move Business Forward.</h1>
          <p>
            Dependable LPG distribution solutions designed
            around different residential, commercial and
            industrial energy requirements.
          </p>
          <Link to="/contact" className="solutions-btn">
            Discuss Your Requirements →
          </Link>
        </div>
      </section>

      {/* INTRO */}
      <section className="solutions-intro">
        <div className="container">
          <span className="solutions-label">WHAT WE PROVIDE</span>
          <h2>Reliable LPG Supply Solutions</h2>
          <p>
            Every customer has different energy needs. Our focus
            is to understand those requirements and coordinate
            suitable LPG distribution arrangements.
          </p>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="solutions-grid">
        <div className="container">
          <div className="row g-4">

            <div className="col-lg-4 col-md-6">
              <div className="solution-card">
                <span className="solution-number">01</span>
                <div className="solution-symbol">⌂</div>
                <h3>Residential LPG Supply</h3>
                <p>
                  LPG cylinder supply solutions for households
                  and everyday domestic energy requirements.
                </p>
                <Link to="/contact">Learn More →</Link>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="solution-card">
                <span className="solution-number">02</span>
                <div className="solution-symbol">▤</div>
                <h3>Commercial LPG Supply</h3>
                <p>
                  LPG supply coordination for restaurants,
                  hotels, retail outlets and other businesses.
                </p>
                <Link to="/contact">Learn More →</Link>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="solution-card">
                <span className="solution-number">03</span>
                <div className="solution-symbol">⚙</div>
                <h3>Industrial LPG Supply</h3>
                <p>
                  LPG distribution solutions for industrial
                  operations and energy-intensive requirements.
                </p>
                <Link to="/contact">Learn More →</Link>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="solution-card">
                <span className="solution-number">04</span>
                <div className="solution-symbol">▣</div>
                <h3>Cylinder Distribution</h3>
                <p>
                  Different LPG cylinder sizes to support
                  varying customer requirements.
                </p>
                <Link to="/products">View Products →</Link>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="solution-card">
                <span className="solution-number">05</span>
                <div className="solution-symbol">◇</div>
                <h3>Supply Coordination</h3>
                <p>
                  Coordination and communication to understand
                  customer supply requirements.
                </p>
                <Link to="/contact">Learn More →</Link>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="solution-card">
                <span className="solution-number">06</span>
                <div className="solution-symbol">✓</div>
                <h3>Customer Support</h3>
                <p>
                  Customer-focused assistance for product
                  enquiries and LPG supply information.
                </p>
                <Link to="/contact">Contact Us →</Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="solutions-process">
        <div className="container">
          <span className="solutions-label">HOW WE WORK</span>
          <h2>A Simple Approach to LPG Supply</h2>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="process-card">
                <span>01</span>
                <h3>Understand</h3>
                <p>We understand your energy and cylinder requirements.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="process-card">
                <span>02</span>
                <h3>Coordinate</h3>
                <p>We discuss suitable products and supply arrangements.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="process-card">
                <span>03</span>
                <h3>Support</h3>
                <p>We focus on communication and dependable service.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="solutions-cta">
        <div className="container">
          <div>
            <span className="solutions-label">YOUR ENERGY PARTNER</span>
            <h2>Let's Discuss Your LPG Requirements.</h2>
            <p>
              Connect with Maaz Enterprise for LPG supply enquiries.
            </p>
          </div>

          <Link to="/contact" className="solutions-btn solutions-btn-light">
            Get In Touch →
          </Link>
        </div>
      </section>
    </>
  );
}

export default Solutions;
