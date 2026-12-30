
import { Link } from "react-router-dom";


function About() {
  return (
    <>
      {/* ABOUT INTRO */}
      <section className="about-intro">
        <div className="container">
          <span className="about-eyebrow">ABOUT US</span>

          <h1>Built on what we believe.</h1>

          <div className="about-who">
            <h2>Who We Are</h2>

            <p>
              Maaz Enterprise is an LPG distribution business serving
              households, businesses and industries with dependable
              cylinder supply. Since April 2024, we have been working
              as an official distributor of Fauji Foundation's FonGas.
              We supply LPG cylinders in different sizes to meet the
              everyday requirements of domestic, commercial and
              industrial customers.
            </p>

            <p>
              We believe that a good distribution business is built
              on consistent service, responsible handling and honest
              dealings. Our focus is simple: understand our customers'
              requirements, deliver what we promise and build lasting
              business relationships.
            </p>
          </div>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="about-direction">
        <div className="container">
          <div className="row">
            <div className="col-md-6 direction-column">
              <span className="about-eyebrow">01 / OUR DIRECTION</span>
              <h2>Our Vision</h2>
              <p>
                To make quality LPG accessible to every household
                and build a name that people trust.
              </p>
            </div>

            <div className="col-md-6 direction-column">
              <span className="about-eyebrow">02 / OUR APPROACH</span>
              <h2>Our Mission</h2>
              <p>
                To deliver quality LPG on time, without compromising
                safety, discipline or the systems we work by.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values">
        <div className="container">
          <span className="about-eyebrow">WHAT GUIDES US</span>
          <h2 className="about-section-title">Our Values</h2>
          <p className="about-section-description">
            What guides the way we work and build relationships.
          </p>

          <div className="row values-grid">
            <div className="col-lg-3 col-sm-6 value-column">
              <span className="value-number">01</span>
              <h3>Integrity</h3>
              <p>
                Being honest in our dealings and keeping our word.
              </p>
            </div>

            <div className="col-lg-3 col-sm-6 value-column">
              <span className="value-number">02</span>
              <h3>Responsibility</h3>
              <p>
                Taking ownership of what we do and how we do it.
              </p>
            </div>

            <div className="col-lg-3 col-sm-6 value-column">
              <span className="value-number">03</span>
              <h3>Discipline</h3>
              <p>
                Maintaining order, consistency and professional standards.
              </p>
            </div>

            <div className="col-lg-3 col-sm-6 value-column">
              <span className="value-number">04</span>
              <h3>Respect</h3>
              <p>
                Treating people and business relationships with fairness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR COMMITMENT */}
      <section className="about-commitment">
        <div className="container">
          <span className="about-eyebrow">OUR COMMITMENT</span>
          <h2 className="about-section-title">
            What You Can Expect From Us
          </h2>
          <p className="about-section-description">
            We aim to make LPG distribution dependable through
            a consistent and customer-focused approach.
          </p>

          <div className="row g-4 commitment-grid">
            <div className="col-md-4">
              <div className="commitment-card">
                <span>01</span>
                <h3>Quality Focus</h3>
                <p>
                  We focus on supplying quality LPG products
                  that meet customer requirements.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="commitment-card">
                <span>02</span>
                <h3>Reliable Service</h3>
                <p>
                  We value consistency, clear communication
                  and dependable customer service.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="commitment-card">
                <span>03</span>
                <h3>Responsible Handling</h3>
                <p>
                  We recognise the importance of responsible
                  LPG handling and safety awareness.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="about-approach">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <span className="about-eyebrow">HOW WE WORK</span>
              <h2>Built Around Your Energy Requirements.</h2>
              <p>
                Every customer has different energy requirements.
                We aim to understand those needs and provide
                suitable LPG supply solutions for homes,
                businesses and industries.
              </p>
            </div>

            <div className="col-lg-7">
              <div className="approach-steps">
                <div className="approach-step">
                  <span>01</span>
                  <div>
                    <h3>Understand</h3>
                    <p>We understand your LPG requirements.</p>
                  </div>
                </div>

                <div className="approach-step">
                  <span>02</span>
                  <div>
                    <h3>Coordinate</h3>
                    <p>We coordinate suitable supply arrangements.</p>
                  </div>
                </div>

                <div className="approach-step">
                  <span>03</span>
                  <div>
                    <h3>Deliver</h3>
                    <p>We focus on dependable service and communication.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="about-contact">
        <div className="container">
          <div>
            <span className="about-eyebrow">LET'S CONNECT</span>
            <h2>Looking for a dependable LPG partner?</h2>
            <p>
              Talk to Maaz Enterprise about your LPG supply requirements.
            </p>
          </div>

          <Link to="/contact" className="about-contact-btn">
            Contact Us →
          </Link>
        </div>
      </section>
    </>
  );
}

export default About;
