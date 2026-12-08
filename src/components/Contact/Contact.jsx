
import React, { useState } from "react";
import "./Contact.css";
import CTA from "../Home/CTA";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "Food trailer rental",
    trailerType: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = `Website enquiry - ${formData.interest}`;

    const body = `
Hello Calvin's Tools,

I would like to make an enquiry.

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Interested in: ${formData.interest}
Trailer type: ${formData.trailerType || "Not specified"}

Message:
${formData.message}

Thank you.
    `.trim();

    const gmailUrl =
      `https://mail.google.com/mail/?view=cm&fs=1` +
      `&to=${encodeURIComponent("info@calvinstools.com")}` +
      `&su=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    window.open(gmailUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="ct-contact">
      {/* HERO */}
      <section className="ct-contact-hero">
        <div className="ct-contact-container">
          <div className="ct-contact-hero-top">
            <span className="ct-contact-eyebrow">
              <span className="ct-contact-eyebrow-line" />
              CALVIN'S TOOLS · ATLANTA, GEORGIA
            </span>

            <span className="ct-contact-hero-index">
              RENT <i /> BUY <i /> BUILD
            </span>
          </div>

          <div className="ct-contact-hero-content">
            <div className="ct-contact-hero-copy">
              <h1>
                Let's get your
                <br />
                <span>kitchen moving.</span>
              </h1>

              <p>
                Looking to rent a food trailer, buy your own, or build
                something custom? Tell us what you have in mind.
                We'll help you find the right way forward.
              </p>

              <div className="ct-contact-hero-actions">
                <a href="#contact-form" className="ct-contact-btn">
                  Start an enquiry
                  <span>↗</span>
                </a>

                <a
                  href="tel:+17707464733"
                  className="ct-contact-call-link"
                >
                  <span className="ct-contact-call-icon">↗</span>
                  Call us: +1 770-746-4733
                </a>
              </div>
            </div>

            <div className="ct-contact-hero-side">
              <div className="ct-contact-hero-number">01</div>

              <div className="ct-contact-hero-side-line" />

              <p>
                From your first idea
                <br />
                to your first service.
              </p>

              <span>LET'S MAKE IT HAPPEN.</span>
            </div>
          </div>

          <div className="ct-contact-hero-bottom">
            <span>FOOD TRAILER RENTALS & SALES</span>
            <span>ATLANTA, GEORGIA</span>
          </div>
        </div>
      </section>

      {/* QUICK CONTACT STRIP */}
      <section className="ct-contact-strip">
        <div className="ct-contact-container ct-contact-strip-inner">
          <a href="tel:+17707464733" className="ct-contact-strip-item">
            <span className="ct-contact-strip-icon">01</span>
            <span>
              <small>CALL OR TEXT</small>
              <strong>+1 770-746-4733</strong>
            </span>
            <b>↗</b>
          </a>

          <a
            href="https://wa.me/17707464733"
            target="_blank"
            rel="noreferrer"
            className="ct-contact-strip-item"
          >
            <span className="ct-contact-strip-icon">02</span>
            <span>
              <small>WHATSAPP</small>
              <strong>Chat with our team</strong>
            </span>
            <b>↗</b>
          </a>

          <a
            href="mailto:info@calvinstools.com"
            className="ct-contact-strip-item"
          >
            <span className="ct-contact-strip-icon">03</span>
            <span>
              <small>EMAIL</small>
              <strong>info@calvinstools.com</strong>
            </span>
            <b>↗</b>
          </a>
        </div>
      </section>

      {/* MAIN CONTACT SECTION */}
      <section className="ct-contact-main" id="contact-form">
        <div className="ct-contact-container ct-contact-main-grid">

          {/* LEFT INFORMATION */}
          <div className="ct-contact-information">
            <span className="ct-contact-section-label">
              GET IN TOUCH
            </span>

            <h2>
              Good businesses
              <br />
              start with a
              <br />
              <span>good conversation.</span>
            </h2>

            <p className="ct-contact-description">
              Whether you know exactly what you need or are still
              figuring things out, we're here to help you take
              the next step.
            </p>

            <div className="ct-contact-info-list">
              <a
                href="tel:+17707464733"
                className="ct-contact-info-card"
              >
                <div className="ct-contact-info-icon">01</div>

                <div>
                  <small>CALL OR TEXT</small>
                  <strong>+1 770-746-4733</strong>
                  <p>Speak with our team about your plans.</p>
                </div>

                <span>↗</span>
              </a>

              <a
                href="mailto:info@calvinstools.com"
                className="ct-contact-info-card"
              >
                <div className="ct-contact-info-icon">02</div>

                <div>
                  <small>EMAIL US</small>
                  <strong>info@calvinstools.com</strong>
                  <p>Send us your questions and requirements.</p>
                </div>

                <span>↗</span>
              </a>

              <a
                href="https://wa.me/17707464733"
                target="_blank"
                rel="noreferrer"
                className="ct-contact-info-card"
              >
                <div className="ct-contact-info-icon">03</div>

                <div>
                  <small>WHATSAPP</small>
                  <strong>Message Calvin's Tools</strong>
                  <p>Connect with us directly on WhatsApp.</p>
                </div>

                <span>↗</span>
              </a>
            </div>

            {/* LOCATION */}
            <div className="ct-contact-location">
              <div className="ct-contact-location-heading">
                <span className="ct-contact-section-label">
                  OUR LOCATION
                </span>
                <span className="ct-contact-location-mark">ATL</span>
              </div>

              <h3>Atlanta, Georgia</h3>

              <p>
                2066 Joseph E. Boone Blvd NW,
                <br />
                Atlanta, GA 30314, United States
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=2066+Joseph+E+Boone+Blvd+NW+Atlanta+GA+30314"
                target="_blank"
                rel="noreferrer"
                className="ct-contact-map-link"
              >
                GET DIRECTIONS <span>↗</span>
              </a>

              <div className="ct-contact-appointment">
                <span className="ct-contact-appointment-dot" />
                <div>
                  <strong>Trailer viewings & pickup</strong>
                  <p>
                    Our trailers are located in Mableton, GA.
                    Viewings and pickup are available by appointment.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT ENQUIRY FORM */}
          <div className="ct-contact-form-panel">
            <div className="ct-contact-form-header">
              <div>
                <span className="ct-contact-section-label">
                  SEND AN ENQUIRY
                </span>

                <h2>Tell us what you need.</h2>

                <p>
                  Share a few details and we'll have the information
                  we need to start the conversation.
                </p>
              </div>

              <div className="ct-contact-form-count">01 / 01</div>
            </div>

            <form className="ct-contact-form" onSubmit={handleSubmit}>
              <div className="ct-contact-form-row">
                <div className="ct-contact-field">
                  <label htmlFor="contact-name">YOUR NAME *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="ct-contact-field">
                  <label htmlFor="contact-phone">PHONE NUMBER *</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="+1"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="ct-contact-field">
                <label htmlFor="contact-email">EMAIL ADDRESS *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="ct-contact-field">
                <label htmlFor="contact-interest">
                  WHAT ARE YOU INTERESTED IN? *
                </label>

                <select
                  id="contact-interest"
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  required
                >
                  <option value="Food trailer rental">
                    Food trailer rental
                  </option>
                  <option value="Food trailer purchase">
                    Food trailer purchase
                  </option>
                  <option value="Custom trailer build">
                    Custom trailer build
                  </option>
                  <option value="Rent-to-own">
                    Rent-to-own
                  </option>
                  <option value="General enquiry">
                    General enquiry
                  </option>
                </select>
              </div>

              <div className="ct-contact-field">
                <label htmlFor="contact-trailer-type">
                  TRAILER TYPE
                </label>

                <select
                  id="contact-trailer-type"
                  name="trailerType"
                  value={formData.trailerType}
                  onChange={handleChange}
                >
                  <option value="">Select if known</option>
                  <option value="14 ft Fry & Burger">
                    14 ft Fry & Burger
                  </option>
                  <option value="16 ft Premium">
                    16 ft Premium
                  </option>
                  <option value="16 ft Classic">
                    16 ft Classic
                  </option>
                  <option value="Custom trailer">
                    Custom trailer
                  </option>
                  <option value="Not sure yet">
                    Not sure yet
                  </option>
                </select>
              </div>

              <div className="ct-contact-field">
                <label htmlFor="contact-message">
                  TELL US ABOUT YOUR PLANS *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell us about your business, menu, preferred dates, or what you're looking for..."
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  required
                />
              </div>

              <button type="submit" className="ct-contact-submit">
                <span>Send your enquiry</span>
                <span className="ct-contact-submit-arrow">↗</span>
              </button>

              <p className="ct-contact-form-disclaimer">
                Your enquiry will open in Gmail with your details
                pre-filled. Review and send the email to reach our team.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* BOTTOM BRAND SECTION */}
      <section className="ct-contact-bottom">
        <div className="ct-contact-container ct-contact-bottom-inner">
          <div>
            <span>CALVIN'S TOOLS</span>
            <h2>
              Your next kitchen
              <br />
              starts here.
            </h2>
          </div>

          <div className="ct-contact-bottom-right">
            <p>
              Rent. Launch. Grow.
              <br />
              Need help in Spanish? Hablamos español.
            </p>

            <a href="tel:+17707464733">
              TALK TO OUR TEAM <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
};

export default Contact;
