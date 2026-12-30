
// import React from 'react';
// import { Link } from 'react-router-dom';
// import ContactImage from '../../assets/Images/bk.jpg';
// import Cb from '../../assets/Images/sav.jpg'


// function Contact() {
//   return (
//     <>
//       {/* HERO SECTION */}

//       <section
//         className="maaz-contact-hero"
//         style={{ backgroundImage: `url(${ContactImage})` }}
//       >
//         <div className="maaz-contact-hero-overlay"></div>

//         <div className="container">
//           <div className="maaz-contact-hero-content">

//             <span>GET IN TOUCH</span>

//             <h1>
//               Let's Start A
//               <br />
//               Conversation.
//             </h1>

//             <p>
//               Connect with Maaz Enterprise for dependable LPG
//               distribution and business supply requirements.
//             </p>

//             <a href="#contact" className="contact-hero-btn">
//               Contact Our Team
//             </a>

//           </div>
//         </div>
//       </section>


//       {/* CONTACT SECTION */}

//       <section id="contact" className="maaz-contact">

//         <div className="container">

//           <div className="contact-heading">

//             <span className="contact-label">GET IN TOUCH</span>

//             <h2>Contact Us</h2>

//             <p>
//               Get in touch with Maaz Enterprise for your LPG
//               supply requirements.
//             </p>

//           </div>


//           <div className="row g-4 align-items-stretch">

//             {/* CONTACT INFORMATION */}

//             <div className="col-lg-5">

//               <div className="contact-info">

//                 <span className="contact-small-label">
//                   CONTACT INFORMATION
//                 </span>

//                 <h3>Let's Connect</h3>

//                 <p className="contact-info-intro">
//                   Contact us for business and industrial LPG
//                   supply inquiries. Our team is ready to assist you.
//                 </p>


//                 <div className="contact-detail">

//                   <div className="contact-detail-icon">
//                     <i className="bi bi-telephone"></i>
//                   </div>

//                   <div>
//                     <h5>Phone</h5>
//                     <p>Add your official phone number</p>
//                   </div>

//                 </div>


//                 <div className="contact-detail">

//                   <div className="contact-detail-icon">
//                     <i className="bi bi-envelope"></i>
//                   </div>

//                   <div>
//                     <h5>Email</h5>
//                     <p>Add your official email address</p>
//                   </div>

//                 </div>


//                 <div className="contact-detail">

//                   <div className="contact-detail-icon">
//                     <i className="bi bi-geo-alt"></i>
//                   </div>

//                   <div>
//                     <h5>Address</h5>
//                     <p>Add your business address</p>
//                   </div>

//                 </div>


//                 <div className="contact-info-bottom">
//                   <i className="bi bi-shield-check"></i>
//                   <span>Quality LPG Distribution | Reliable Supply | Safety First</span>
//                 </div>

//               </div>

//             </div>


//             {/* CONTACT FORM */}

//             <div className="col-lg-7">

//               <div className="contact-form">

//                 <span className="contact-form-label">
//                   SEND US A MESSAGE
//                 </span>

//                 <h3>Send Us an Inquiry</h3>

//                 <p>
//                   Fill out the form below and share your business
//                   or LPG supply requirements with us.
//                 </p>


//                 <form onSubmit={(e) => e.preventDefault()}>

//                   <div className="row">

//                     <div className="col-md-6 mb-4">
//                       <label>Your Name</label>

//                       <input
//                         type="text"
//                         className="form-control"
//                         placeholder="Enter your name"
//                         required
//                       />
//                     </div>


//                     <div className="col-md-6 mb-4">
//                       <label>Email Address</label>

//                       <input
//                         type="email"
//                         className="form-control"
//                         placeholder="Enter your email"
//                         required
//                       />
//                     </div>


//                     <div className="col-md-6 mb-4">
//                       <label>Phone Number</label>

//                       <input
//                         type="tel"
//                         className="form-control"
//                         placeholder="Enter your phone"
//                         required
//                       />
//                     </div>


//                     <div className="col-md-6 mb-4">
//                       <label>Subject</label>

//                       <input
//                         type="text"
//                         className="form-control"
//                         placeholder="Enter subject"
//                         required
//                       />
//                     </div>


//                     <div className="col-12 mb-4">
//                       <label>Your Message</label>

//                       <textarea
//                         className="form-control"
//                         rows="5"
//                         placeholder="Write your message"
//                         required
//                       ></textarea>
//                     </div>


//                     <div className="col-12">

//                       <button type="submit" className="contact-submit">
//                         Send Inquiry
//                         <i className="bi bi-arrow-right"></i>
//                       </button>

//                     </div>

//                   </div>

//                 </form>

//               </div>

//             </div>

//           </div>

//         </div>

//       </section>


//       {/* CONTACT BANNER */}

//       <section
//         className="maaz-contact-banner"
//         style={{ backgroundImage: `url(${Cb})` }}
//       >

//         <div className="maaz-contact-banner-overlay"></div>

//         <div className="container">

//           <div className="contact-banner-content">

//             <span>YOUR TRUSTED LPG DISTRIBUTION PARTNER</span>

//             <h2>
//               Reliable Energy Solutions.
//               <br />
//               Strong Business Relationships.
//             </h2>

//             <p>
//               We look forward to understanding your requirements
//               and supporting your business with LPG supply solutions.
//             </p>

//             <Link to="/about" className="contact-banner-btn">
//               About Maaz Enterprise
//             </Link>

//           </div>

//         </div>

//       </section>


//       {/* FINAL CTA */}

//       <section className="maaz-contact-cta">

//         <div className="container">

//           <div className="contact-cta-content">

//             <span>WE ARE HERE TO HELP</span>

//             <h2>Have An LPG Supply Requirement?</h2>

//             <p>
//               Reach out to Maaz Enterprise and let's discuss
//               how we can support your business.
//             </p>

//             <a href="#contact" className="contact-cta-btn">
//               Send An Inquiry
//             </a>

//           </div>

//         </div>

//       </section>

//     </>
//   );
// }

// export default Contact;



import { useState } from "react";
import { Link } from "react-router-dom";


function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your inquiry has been received.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <>
      {/* HERO */}
      <section className="contact-hero">
        <div className="container">
          <span className="contact-label">GET IN TOUCH</span>
          <h1>Let's Talk Business.</h1>
          <p>
            Have an LPG supply inquiry or need more information?
            Our team is ready to hear from you.
          </p>
        </div>
      </section>

      {/* CONTACT INTRO */}
      <section className="contact-intro">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5">
              <span className="contact-label">CONTACT MAAZ ENTERPRISE</span>
              <h2>We're Here to Help You.</h2>
              <p>
                Whether you have a question about our products,
                distribution or business requirements, get in touch
                with Maaz Enterprise.
              </p>

              <div className="contact-info-item">
                <div className="contact-info-icon">01</div>
                <div>
                  <h4>Phone</h4>
                  <p>Add your official phone number</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">02</div>
                <div>
                  <h4>Email</h4>
                  <p>Add your official email address</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">03</div>
                <div>
                  <h4>Business Location</h4>
                  <p>Add your office or business address</p>
                </div>
              </div>
            </div>

            {/* FORM */}
            <div className="col-lg-7">
              <div className="contact-form-box">
                <span className="contact-label">SEND AN INQUIRY</span>
                <h3>How Can We Help?</h3>

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label>Your Name</label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label>Email Address</label>
                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label>Subject</label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select inquiry type</option>
                        <option value="LPG Supply">LPG Supply</option>
                        <option value="Product Information">Product Information</option>
                        <option value="Business Partnership">Business Partnership</option>
                        <option value="General Inquiry">General Inquiry</option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label>Your Message</label>
                      <textarea
                        name="message"
                        rows="5"
                        placeholder="Write your message..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>

                    <div className="col-12">
                      <button type="submit" className="contact-submit">
                        Submit Inquiry
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="contact-location">
        <div className="container">
          <div className="text-center">
            <span className="contact-label">OUR LOCATION</span>
            <h2>Find Maaz Enterprise</h2>
            <p>
              Visit our business location or contact our team
              for further information.
            </p>
          </div>

          <div className="location-placeholder">
            <div>
              <h3>Business Location</h3>
              <p>Add your Google Maps location here.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="contact-cta">
        <div className="container text-center">
          <h2>Let's Build a Reliable Business Connection.</h2>
          <p>We look forward to hearing from you.</p>
          <Link to="/products" className="contact-cta-btn">
            Explore Our Products
          </Link>
        </div>
      </section>
    </>
  );
}

export default Contact;
