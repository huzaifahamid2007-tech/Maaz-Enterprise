
import { Link } from "react-router-dom";
import CylinderImage from "../../assets/Images/imgh.jpeg";
import Fon from "../../assets/Images/Fon.jpeg";

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="maaz-hero">
        <div className="container maaz-hero-container">
          <div className="maaz-hero-content">
            <span className="maaz-label">LPG DISTRIBUTION</span>

            <h1>
              Energy you
              <br />
              can trust.
            </h1>

            <p>
              Reliable LPG supply and distribution for
              homes, businesses and industries.
            </p>

            <div className="maaz-hero-buttons">
              <Link to="/products" className="maaz-btn-primary">
                Our Products →
              </Link>

              <Link to="/contact" className="maaz-btn-outline">
                Contact Us
              </Link>
            </div>
          </div>

          <div className="maaz-hero-image">
            <img src={CylinderImage} alt="Maaz LPG Cylinders" />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="maaz-features">
        <div className="container">
          <div className="row">
            <div className="col-md-3 feature-item">
              <span>♢</span>
              <h6>Safe & Reliable<br />Supply</h6>
            </div>

            <div className="col-md-3 feature-item">
              <span>▤</span>
              <h6>Multiple<br />Cylinder Sizes</h6>
            </div>

            <div className="col-md-3 feature-item">
              <span>♧</span>
              <h6>Timely<br />Delivery</h6>
            </div>

            <div className="col-md-3 feature-item">
              <span>♧</span>
              <h6>Dedicated<br />Support</h6>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="maaz-about">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5">
              <div className="maaz-about-image">
                <div className="about-blue-shape"></div>
                <img src={Fon} alt="LPG Gas Stove" />
              </div>
            </div>

            <div className="col-lg-7">
              <div className="maaz-about-content">
                <span className="maaz-label">ABOUT US</span>

                <h2>Your Trusted LPG Partner</h2>

                <p>
                  Maaz Enterprise is a dedicated LPG distribution
                  company, committed to providing safe, reliable
                  and efficient energy solutions for homes,
                  businesses and industries across Pakistan.
                </p>

                <Link to="/about" className="maaz-btn-primary">
                  Learn More →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="maaz-products">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5">
              <span className="maaz-label">OUR PRODUCTS</span>

              <h2>FonGas LPG Cylinder Range</h2>

              <p>
                High-quality LPG cylinders for a wide range
                of energy needs.
              </p>

              <Link to="/products" className="maaz-btn-primary">
                View All Products →
              </Link>
            </div>

            <div className="col-lg-7">
              <div className="maaz-product-image">
                <img src={CylinderImage} alt="LPG Cylinder Range" />
                <div className="cylinder-sizes">
                  <span>6 kg</span>
                  <span>11.8 kg</span>
                  <span>20 kg</span>
                  <span>45.4 kg</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="maaz-industries">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-5">
              <span className="maaz-label">INDUSTRIES</span>
              <h2>Industries We Serve</h2>
              <p>
                Reliable LPG solutions tailored to different sectors.
              </p>
            </div>

            <div className="col-lg-7">
              <div className="industry-cards">
                <div className="industry-card">
                  <span>⌂</span>
                  <h5>Residential</h5>
                  <p>Homes & Households</p>
                </div>

                <div className="industry-card">
                  <span>▣</span>
                  <h5>Commercial</h5>
                  <p>Restaurants, Hotels & Retail</p>
                </div>

                <div className="industry-card">
                  <span>⌁</span>
                  <h5>Industrial</h5>
                  <p>Manufacturing & Process Heating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTIONS & SAFETY */}
      <section className="maaz-solutions">
        <div className="container">
          <div className="row">
            <div className="col-md-6 solution-item">
              <div className="solution-icon">⚙</div>
              <div>
                <h3>Our Solutions</h3>
                <p>
                  Flexible and reliable LPG supply solutions
                  designed around your energy requirements.
                </p>
                <Link to="/solutions">Explore Solutions →</Link>
              </div>
            </div>

            <div className="col-md-6 solution-item">
              <div className="solution-icon">◇</div>
              <div>
                <h3>Safety First</h3>
                <p>
                  We follow strict safety standards to ensure
                  the secure handling, storage and use of LPG.
                </p>
                <Link to="/safety">Our Safety Approach →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
