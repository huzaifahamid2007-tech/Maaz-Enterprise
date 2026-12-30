
import { Link } from "react-router-dom";


const industries = [
  {
    number: "01",
    icon: "⌂",
    title: "Residential",
    description:
      "LPG supply solutions for households and everyday domestic energy requirements.",
    detail: "Homes & Households",
  },
  {
    number: "02",
    icon: "▤",
    title: "Commercial",
    description:
      "LPG supply solutions for restaurants, hotels, retail outlets and commercial operations.",
    detail: "Restaurants, Hotels & Retail",
  },
  {
    number: "03",
    icon: "⌁",
    title: "Industrial",
    description:
      "LPG supply solutions for industrial operations and process heating requirements.",
    detail: "Manufacturing & Industry",
  },
  {
    number: "04",
    icon: "◇",
    title: "Hospitality",
    description:
      "Energy supply solutions for hospitality businesses with regular LPG requirements.",
    detail: "Hotels & Hospitality",
  },
  {
    number: "05",
    icon: "▣",
    title: "Retail Businesses",
    description:
      "LPG supply support for businesses with ongoing operational energy needs.",
    detail: "Retail & Business",
  },
  {
    number: "06",
    icon: "⚙",
    title: "Business Operations",
    description:
      "Flexible supply coordination based on different business requirements.",
    detail: "Business Requirements",
  },
];

function Industries() {
  return (
    <>
      {/* HERO */}
      <section className="industries-hero">
        <div className="container">
          <span className="industry-label">INDUSTRIES WE SERVE</span>
          <h1>Energy Solutions for Every Sector.</h1>
          <p>
            Supporting residential, commercial and industrial
            customers with dependable LPG distribution solutions.
          </p>

          <Link to="/contact" className="industry-btn">
            Discuss Your Requirements →
          </Link>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="industries-intro">
        <div className="container">
          <span className="industry-label">OUR INDUSTRY FOCUS</span>
          <h2>Serving Different Energy Requirements</h2>
          <p>
            Every sector has different energy requirements.
            Maaz Enterprise aims to understand these needs and
            coordinate suitable LPG supply solutions for
            residential, commercial and industrial customers.
          </p>
        </div>
      </section>

      {/* INDUSTRY CARDS */}
      <section className="industries-grid-section">
        <div className="container">
          <div className="industry-heading">
            <span className="industry-label">OUR SECTORS</span>
            <h2>Industries We Support</h2>
            <p>
              Explore the sectors connected with our LPG
              distribution services.
            </p>
          </div>

          <div className="row g-4">
            {industries.map((industry) => (
              <div className="col-lg-4 col-md-6" key={industry.number}>
                <div className="industry-detail-card">
                  <div className="industry-card-top">
                    <span className="industry-icon">{industry.icon}</span>
                    <span className="industry-number">
                      {industry.number}
                    </span>
                  </div>

                  <h3>{industry.title}</h3>
                  <span className="industry-detail">
                    {industry.detail}
                  </span>

                  <p>{industry.description}</p>

                  <Link to="/contact">
                    Discuss Your Needs →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="industry-approach">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <span className="industry-label">OUR APPROACH</span>
              <h2>Understanding Your Energy Needs.</h2>
              <p>
                We believe that dependable distribution begins
                with understanding customer requirements,
                coordinating supply and maintaining clear
                communication.
              </p>
            </div>

            <div className="col-lg-7">
              <div className="industry-process">
                <div className="industry-process-item">
                  <span>01</span>
                  <div>
                    <h3>Understand Requirements</h3>
                    <p>Identify your business or household needs.</p>
                  </div>
                </div>

                <div className="industry-process-item">
                  <span>02</span>
                  <div>
                    <h3>Coordinate Supply</h3>
                    <p>Discuss suitable LPG supply arrangements.</p>
                  </div>
                </div>

                <div className="industry-process-item">
                  <span>03</span>
                  <div>
                    <h3>Build Relationships</h3>
                    <p>Focus on consistent service and communication.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="industries-cta">
        <div className="container">
          <div>
            <span className="industry-label">LET'S WORK TOGETHER</span>
            <h2>Looking for LPG Supply Solutions?</h2>
            <p>
              Connect with Maaz Enterprise to discuss your requirements.
            </p>
          </div>

          <Link to="/contact" className="industry-btn">
            Contact Us →
          </Link>
        </div>
      </section>
    </>
  );
}

export default Industries;
