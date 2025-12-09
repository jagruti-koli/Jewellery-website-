import React from "react";
import "../index.css";

const Contact = ({ contactData = [] }) => {
  return (
    <section className="contact-section container-fluid">
      <div className="row">

        {/* LEFT SIDE IMAGE SECTION */}
        <div
          className="col-lg-6 col-md-6 col-12 contact-left d-flex align-items-center justify-content-center"
          style={{ backgroundImage: "url('./assets/contact-left.jpg')" }}
        >
          <div className="contact-left-overlay text-center text-white px-3 px-md-4">
            <h2>Let's Connect</h2>
            <p>
              Have a question about orders, products, or collaborations? Send us a
              message.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE FORM + DETAILS */}
        <div className="col-lg-6 col-md-6 col-12 contact-right p-4 p-md-5">
          <h1 className="mb-2">Contact Us</h1>
          <p className="contact-sub mb-4">
            We're here to assist you with orders, products, or any support you need.
          </p>

          {/* CONTACT CARDS */}
          <div className="contact-cards row g-3 mb-4">
            {contactData.map((c, i) => (
              <div className="col-12 col-md-6" key={i}>
                <div className="contact-card d-flex align-items-start p-3">
                  <div className="contact-icon me-3">{c.icon}</div>
                  <div>
                    <h4>{c.title}</h4>
                    <p>{c.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* FORM */}
          <form className="contact-form">
            <div className="row mb-3">
              <div className="col-md-6 col-12 mb-3 mb-md-0">
                <input type="text" placeholder="Your name" required />
              </div>
              <div className="col-md-6 col-12">
                <input type="email" placeholder="Your email" required />
              </div>
            </div>

            <input type="text" placeholder="Subject" className="mb-3" />

            <textarea placeholder="Your message" rows="6" className="mb-3"></textarea>

            <button className="btn-main w-100">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
