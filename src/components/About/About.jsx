import "./About.css";
import {useNavigate} from "react-router-dom";

function About() {

  const navigate = useNavigate();
  return (
    <section className="about" id="about">
      <div className="container about-container">
        <div className="about-image">
          <img src="/src/assets/images/hero.jpg" alt="LegalTech Realty" />
          <div className="experience-card">
            <h2>3+</h2>
            <p>Years of Professional Experience</p>
          </div>
        </div>

        <div className="about-content">
          <span className="section-tag">ABOUT LEGALTECH REALTY</span>

          <h2>
            Building Trust Through
            <span> Technology & Legal Expertise</span>
          </h2>

          <p>
            LegalTech Realty is a technology-driven real estate consultancy
            dedicated to helping buyers, sellers and investors make secure
            property decisions. We combine modern technology with professional
            legal guidance to ensure every property is verified before every
            transaction.
          </p>

          <div className="feature-grid">
            <div className="feature-item">✔ Verified Properties</div>
            <div className="feature-item">✔ Legal Documentation Support</div>
            <div className="feature-item">✔ Investment Consultation</div>
            <div className="feature-item">✔ Transparent Deals</div>
          </div>

          <button className="about-btn" onClick={() => navigate("/about")}>
            Learn More
          </button>

          <div className="about-stats">
            <div>
              <h3>500+</h3>
              <span>Properties</span>
            </div>
            <div>
              <h3>1000+</h3>
              <span>Clients</span>
            </div>
            <div>
              <h3>100%</h3>
              <span>Verified</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
