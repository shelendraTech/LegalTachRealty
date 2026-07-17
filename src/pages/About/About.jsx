import "./About.css";

export default function AboutPage() {
  return (
    <main className="about-page">

      <section className="about-banner">
        <div className="container">
          <span>ABOUT LEGALTECH REALTY</span>
          <h1>Building Trust Through Technology & Legal Expertise</h1>
          <p>
            Every Property Verified. Every Deal Trusted.
          </p>
        </div>
      </section>

      <section className="about-story">
        <div className="container about-grid">
          <div className="about-image">
            <img
              src="/src/assets/images/about.png"
              alt="LegalTech Realty"
            />
          </div>

          <div className="about-content">
            <h2>Who We Are</h2>

            <p>
              LegalTech Realty is a modern real estate consultancy focused on
              transparency, technology and legal compliance. Our goal is to help
              buyers, sellers and investors make safe property decisions.
            </p>

            <p>
              We combine digital marketing, property verification and legal
              documentation under one roof so every transaction becomes simple,
              secure and trustworthy.
            </p>

            <div className="about-features">
              <div className="feature-card">
                <h3>500+</h3>
                <p>Verified Properties</p>
              </div>

              <div className="feature-card">
                <h3>1000+</h3>
                <p>Happy Clients</p>
              </div>

              <div className="feature-card">
                <h3>100%</h3>
                <p>Transparent Deals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="container mission-grid">

          <div className="mission-card">
            <h2>Our Mission</h2>
            <p>
              To provide verified properties, transparent documentation and
              technology-driven real estate services across India.
            </p>
          </div>

          <div className="mission-card">
            <h2>Our Vision</h2>
            <p>
              To become India's most trusted real estate brand by combining
              legal expertise with innovative technology.
            </p>
          </div>

        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <h2>Our Core Values</h2>

          <div className="values-grid">
            <div className="value-box">Trust</div>
            <div className="value-box">Transparency</div>
            <div className="value-box">Integrity</div>
            <div className="value-box">Innovation</div>
            <div className="value-box">Customer First</div>
            <div className="value-box">Legal Compliance</div>
          </div>
        </div>
      </section>

    </main>
  );
}
