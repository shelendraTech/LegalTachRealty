import "./LoanAssistance.css";
import {
  FaUniversity,
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
} from "react-icons/fa";

const experts = [
  {
    name: "Amit Sharma",
    bank: "LIC Housing Finance",
    role: "Senior Loan Advisor",
    exp: "8+ Years",
    img: "/src/assets/images/teammale.jpg",
  },
  {
    name: "Neha Verma",
    bank: "LIC Housing Finance",
    role: "Home Loan Specialist",
    exp: "6+ Years",
    img: "/src/assets/images/teamfemale.jpg",
  },
  {
    name: "Rohit Singh",
    bank: "ICICI Home Loans",
    role: "Relationship Manager",
    exp: "7+ Years",
    img: "/src/assets/images/teammale.jpg",
  },
  {
    name: "Priya Gupta",
    bank: "ICICI Home Loans",
    role: "Loan Consultant",
    exp: "5+ Years",
    img: "/src/assets/images/teamfemale.jpg",
  },
  {
    name: "Ankit Mishra",
    bank: "State Bank of India",
    role: "Loan Advisor",
    exp: "9+ Years",
    img: "/src/assets/images/teammale.jpg",
  },
  {
    name: "Deepak Yadav",
    bank: "HDFC Home Loans",
    role: "Mortgage Specialist",
    exp: "6+ Years",
    img: "/src/assets/images/teammale.jpg",
  },
];

export default function LoanAssistance() {
  return (
    <main className="loan-page">
      <section className="loan-hero">
        <div className="container">
          <span>LOAN ASSISTANCE</span>
          <h1>Trusted Home Loan Experts</h1>
          <p>
            Get guidance from experienced loan professionals to choose the right
            home loan with confidence.
          </p>
        </div>
      </section>

      <section className="loan-intro">
        <div className="container">
          <div className="section-heading">
            <span>OUR PARTNERS</span>
            <h2>Meet Our Loan Experts</h2>
            <p>
              We work with trusted financial institutions to help customers
              through the home loan process.
            </p>
          </div>

          <div className="loan-grid">
            {experts.map((e, i) => (
              <div className="loan-card" key={i}>
                <img src={e.img} alt={e.name} />
                <div className="bank">
                  <FaUniversity /> {e.bank}
                </div>
                <div className="content">
                  <h3>{e.name}</h3>
                  <h4>{e.role}</h4>
                  <p>Experience: {e.exp}</p>
                  {/* <div className="actions">
                    <a href="#">
                      <FaPhoneAlt />
                    </a>
                    <a href="#">
                      <FaWhatsapp />
                    </a>
                    <a href="#">
                      <FaEnvelope />
                    </a>
                  </div> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="benefits">
        <div className="container benefit-box">
          <div>
            <h2>Why Choose Our Loan Assistance?</h2>
            <ul>
              <li>✔ Multiple Bank Options</li>
              <li>✔ Faster Documentation Support</li>
              <li>✔ Competitive Interest Rates</li>
              <li>✔ End-to-End Loan Guidance</li>
            </ul>
          </div>
          <a href="/contact" className="apply-btn">
            Apply for Home Loan
          </a>
        </div>
      </section>
    </main>
  );
}
