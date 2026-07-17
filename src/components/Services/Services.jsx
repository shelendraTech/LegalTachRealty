


import "./Services.css";
import { FaShieldAlt, FaFileSignature, FaSearchLocation, FaHandshake } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Services() {
  const navigate = useNavigate();
  const services = [
    {
      icon: <FaShieldAlt />,
      title: "Verified Properties",
      desc: "Every property goes through basic document verification before listing."
    },
    {
      icon: <FaFileSignature />,
      title: "Legal Documentation",
      desc: "Agreement to Sell, registry assistance and legal guidance."
    },
    {
      icon: <FaSearchLocation />,
      title: "Property Consultation",
      desc: "Find the right residential, commercial or investment property."
    },
    {
      icon: <FaHandshake />,
      title: "Transparent Deals",
      desc: "Professional negotiations with complete transparency."
    }
  ];

  return (
    <section className="services" id="services">
      <div className="container">

        <div className="section-heading">
          <span>OUR SERVICES</span>
          <h2>Complete Real Estate Solutions</h2>
          <p>
            LegalTech Realty combines technology and legal expertise to make
            property buying and selling safer, faster and more transparent.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <Link to="/services" className="service-link">
                Learn More →
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;
