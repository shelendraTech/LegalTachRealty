import "./CTA.css";
import { FaArrowRight } from "react-icons/fa";

export default function CTA() {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-box">
          <div className="cta-content">
            <span>LET'S GET STARTED</span>
            <h2>Looking for Your Dream Property?</h2>
            <p>
              Whether you're buying, selling or investing, our team is ready to
              help you with verified properties and transparent legal guidance.
            </p>
          </div>

          <div className="cta-actions">
            <a href="#properties" className="primary-btn">
              Explore Properties
            </a>

            <a href="#contact" className="secondary-btn">
              Book Consultation <FaArrowRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
