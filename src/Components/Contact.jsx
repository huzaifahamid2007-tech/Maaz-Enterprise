import React from 'react';

function Contact() {
  return (
    <section id="contact" className="maaz-contact">
      <div className="container">

        <div className="text-center mb-5">
          <span className="contact-label">GET IN TOUCH</span>
          <h2>Contact Us</h2>
          <p>
            Get in touch with Maaz Enterprise for your LPG supply requirements.
          </p>
        </div>

        <div className="row g-4">

          {/* CONTACT INFORMATION */}
          <div className="col-lg-5">
            <div className="contact-info">

              <h3>Let's Connect</h3>
              <p>
                Contact us for business and industrial LPG supply inquiries.
              </p>

              <div className="contact-detail">
                <i className="bi bi-telephone"></i>
                <div>
                  <h5>Phone</h5>
                  <p>Add your official phone number</p>
                </div>
              </div>

              <div className="contact-detail">
                <i className="bi bi-envelope"></i>
                <div>
                  <h5>Email</h5>
                  <p>Add your official email address</p>
                </div>
              </div>

              <div className="contact-detail">
                <i className="bi bi-geo-alt"></i>
                <div>
                  <h5>Address</h5>
                  <p>Add your business address</p>
                </div>
              </div>

            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="col-lg-7">
            <div className="contact-form">

              <h3>Send Us an Inquiry</h3>

              <form onSubmit={(e) => e.preventDefault()}>

                <div className="row">

                  <div className="col-md-6 mb-3">
                    <label>Your Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Enter your phone"
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Subject</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter subject"
                    />
                  </div>

                  <div className="col-12 mb-3">
                    <label>Your Message</label>
                    <textarea
                      className="form-control"
                      rows="5"
                      placeholder="Write your message"
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <button type="submit" className="contact-submit">
                      Send Inquiry
                      <i className="bi bi-arrow-right"></i>
                    </button>
                  </div>

                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;