
import { Link } from "react-router-dom";


function Safety() {
  return (
    <>
      {/* SAFETY HERO */}
      <section className="safety-hero">
        <div className="container">
          <span className="safety-label">OUR PRIORITY</span>
          <h1>Safety Comes First.</h1>
          <p>
            Responsible LPG handling starts with awareness,
            proper practices and a commitment to safety.
          </p>
          <Link to="/contact" className="safety-btn">
            Contact Us
          </Link>
        </div>
      </section>

      {/* INTRO */}
      <section className="safety-intro">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="safety-label">SAFETY AWARENESS</span>
              <h2>Making LPG Handling Safer</h2>
            </div>

            <div className="col-lg-6">
              <p>
                LPG is a useful energy source for homes and businesses.
                However, it must always be handled, stored and used
                responsibly. Understanding basic safety practices
                helps reduce risks and supports safer environments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SAFETY CARDS */}
      <section className="safety-practices">
        <div className="container">
          <div className="text-center safety-heading">
            <span className="safety-label">IMPORTANT PRACTICES</span>
            <h2>Essential LPG Safety Guidelines</h2>
            <p>Simple precautions that make a meaningful difference.</p>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <div className="safety-card">
                <div className="safety-icon">01</div>
                <h3>Proper Cylinder Storage</h3>
                <p>
                  Keep LPG cylinders upright, in a well-ventilated
                  location and away from heat sources.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="safety-card">
                <div className="safety-icon">02</div>
                <h3>Safe Handling</h3>
                <p>
                  Handle cylinders carefully. Avoid dropping,
                  rolling or exposing them to physical damage.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="safety-card">
                <div className="safety-icon">03</div>
                <h3>Regular Inspection</h3>
                <p>
                  Check for visible damage and ensure connections,
                  regulators and hoses are suitable and secure.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="safety-card">
                <div className="safety-icon">04</div>
                <h3>Ventilation</h3>
                <p>
                  Always use LPG appliances in properly ventilated
                  spaces. Never block ventilation openings.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="safety-card">
                <div className="safety-icon">05</div>
                <h3>Leakage Awareness</h3>
                <p>
                  Never use a flame to check for gas leaks.
                  If you suspect leakage, avoid operating electrical
                  switches and leave the area.
                </p>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="safety-card">
                <div className="safety-icon">06</div>
                <h3>Responsible Usage</h3>
                <p>
                  Follow appliance instructions and use appropriate
                  LPG equipment for your requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EMERGENCY */}
      <section className="safety-emergency">
        <div className="container">
          <div className="safety-emergency-content">
            <span className="safety-label">IMPORTANT INFORMATION</span>
            <h2>What To Do If You Suspect a Gas Leak</h2>

            <ul>
              <li>Do not light matches, cigarettes or any flame.</li>
              <li>Do not operate electrical switches or equipment.</li>
              <li>If safe, turn off the cylinder valve.</li>
              <li>Move people away from the affected area.</li>
              <li>Contact emergency services and a qualified LPG professional.</li>
            </ul>

            <p>
              Do not re-enter the area until it has been declared safe
              by qualified personnel.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="safety-cta">
        <div className="container text-center">
          <h2>Safety Is a Shared Responsibility.</h2>
          <p>
            Choose responsible LPG practices and stay informed.
          </p>
          <Link to="/contact" className="safety-btn">
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}

export default Safety;
