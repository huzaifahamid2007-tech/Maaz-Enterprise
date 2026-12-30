
import { Link } from "react-router-dom";
import CylinderImage from "../../assets/Images/WhatsApp Image 2026-12-29 at 3.39.42 Am.jpeg";


const products = [
  {
    size: "6 KG",
    name: "FonGas 6 kg Cylinder",
    description: "Compact LPG cylinder for everyday energy requirements.",
  },
  {
    size: "11.8 KG",
    name: "FonGas 11.8 kg Cylinder",
    description: "A practical solution for regular household LPG needs.",
  },
  {
    size: "20 KG",
    name: "FonGas 20 kg Cylinder",
    description: "Reliable LPG supply for larger energy requirements.",
  },
  {
    size: "45.4 KG",
    name: "FonGas 45.4 kg Cylinder",
    description: "A larger capacity solution for commercial applications.",
  },
];

function Products() {
  return (
    <>
      <section className="products-hero">
        <div className="container">
          <span className="maaz-label">OUR PRODUCTS</span>
          <h1>Quality LPG Cylinder Range</h1>
          <p>
            Reliable LPG products designed to meet residential,
            commercial and industrial energy requirements.
          </p>
        </div>
      </section>

      <section className="products-main">
        <div className="container">
          <div className="products-heading">
            <span className="maaz-label">FONGAS CYLINDERS</span>
            <h2>Choose the Right Cylinder for Your Needs</h2>
            <p>
              Explore our available LPG cylinder sizes.
            </p>
          </div>

          <div className="row g-4">
            {products.map((product) => (
              <div className="col-lg-3 col-md-6" key={product.size}>
                <div className="product-card">
                  <div className="product-card-image">
                    <img
                      src={CylinderImage}
                      alt={product.name}
                    />
                    <span className="product-size">{product.size}</span>
                  </div>

                  <div className="product-card-content">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <Link to="/contact">
                      Enquire Now →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="products-cta">
        <div className="container">
          <div>
            <span className="maaz-label">NEED LPG SUPPLY?</span>
            <h2>Let's Find the Right Solution for You.</h2>
            <p>
              Contact Maaz Enterprise for product and supply enquiries.
            </p>
          </div>

          <Link to="/contact" className="maaz-btn-primary">
            Contact Us →
          </Link>
        </div>
      </section>
    </>
  );
}

export default Products;
