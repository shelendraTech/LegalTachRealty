import "./Contact.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">

        <div className="section-heading">
          <span>CONTACT US</span>
          <h2>Let's Discuss Your Next Property</h2>
          <p>
            Have a question or looking for the right property? Get in touch with
            our team and we'll help you make a confident decision.
          </p>
        </div>

        <div className="contact-grid">

          <div className="contact-info">

            <div className="info-card">
              <FaPhoneAlt />
              <div>
                <h4>Call Us</h4>
                <p>+91 8269865282</p>
                <p>+91 8953959803</p>
              </div>
            </div>

            <div className="info-card">
              <FaEnvelope />
              <div>
                <h4>Email</h4>
                <p>info@legaltechrealty.in</p>
              </div>
            </div>

            <div className="info-card">
              <FaMapMarkerAlt />
              <div>
                <h4>Office</h4>
                <p> Gorakhpur & Deoria & Lucknow, Uttar Pradesh</p>
              </div>
            </div>

            <a href="#" className="whatsapp-btn">
              <FaWhatsapp />
              Chat on WhatsApp
            </a>

            <div className="map-placeholder">
              <h4>Google Map</h4>
              <p>Embed your office location here.</p>
            </div>

          </div>

          <form className="contact-form">

            <h3>Book a Free Consultation</h3>

            <div className="form-row">
              <input type="text" placeholder="Full Name" />
              <input type="tel" placeholder="Phone Number" />
            </div>

            <input type="email" placeholder="Email Address" />

            <input type="text" placeholder="Property Location" />

            <textarea rows="5" placeholder="Tell us about your requirement"></textarea>

            <button type="submit">Send Inquiry</button>

          </form>

        </div>

      </div>
    </section>
  );
}
