import "./Services.css";
import {
  FaShieldAlt,
  FaFileSignature,
  FaSearchLocation,
  FaHandshake,
  FaChartLine,
  FaHome,
} from "react-icons/fa";

const services = [
  {
    icon: <FaHome />,
    title: "Property Buying",
    desc: "We help you find verified residential, commercial and investment properties that match your budget.",
  },
  {
    icon: <FaHandshake />,
    title: "Property Selling",
    desc: "Professional marketing, buyer sourcing and transparent negotiations to sell your property faster.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Property Verification",
    desc: "Basic ownership and document verification to reduce risks before you invest.",
  },
  {
    icon: <FaFileSignature />,
    title: "Legal Documentation",
    desc: "Agreement to Sell, registry guidance and documentation support from experienced professionals.",
  },
  {
    icon: <FaSearchLocation />,
    title: "Property Consultation",
    desc: "Expert guidance to help you choose the right location and property type.",
  },
  {
    icon: <FaChartLine />,
    title: "Investment Advisory",
    desc: "Long-term investment planning based on growth potential and market trends.",
  },
];

export default function Services() {
  return (
    <main className="services-page">
      <section className="services-banner">
        <div className="container">
          <span>OUR SERVICES</span>
          <h1>Complete Real Estate Solutions Under One Roof</h1>
          <p>Technology Driven. Legally Verified. Client Focused.</p>
        </div>
      </section>

      <section className="services-intro">
        <div className="container intro-grid">
          <div>
            <h2>Professional Real Estate Services</h2>

            <p>
              LegalTech Realty offers end-to-end real estate services for
              buyers, sellers and investors. We combine technology with legal
              expertise to make every property transaction secure and
              transparent.
            </p>

            <ul>
              <li>✔ Verified Property Listings</li>
              <li>✔ Legal Documentation Support</li>
              <li>✔ Site Visit Assistance</li>
              <li>✔ Transparent Pricing</li>
              <li>✔ Investment Guidance</li>
            </ul>
          </div>

          <div className="intro-image">
            <img src="/src/assets/images/servicepage.png" alt="Services" />
          </div>
        </div>
      </section>

      <section className="services-list">
        <div className="container">
          <div className="section-title">
            <h2>Our Core Services</h2>
            <p>Everything you need for a secure property journey.</p>
          </div>

          <div className="service-grid">
            {services.map((item, index) => (
              <div className="service-card" key={index}>
                <div className="icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <a href="/contact">Get Consultation →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="service-cta">
        <div className="container cta-box">
          <div>
            <h2>Need Professional Property Guidance?</h2>
            <p>
              Our experts are ready to help you with verified properties and
              transparent documentation.
            </p>
          </div>

          <a href="/contact" className="cta-btn">
            Book Free Consultation
          </a>
        </div>
      </section>
    </main>
  );
}
