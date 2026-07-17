import "./Team.css";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const team = [
  {
    name: "Shelendra Singh",
    role: "Founder & CEO",
    dept: "Technology & Digital Strategy",
    city: "Lucknow",
    exp: "3+ Years",
    image: "/src/assets/images/founder.jpeg",
  },
  {
    name: "Aditya Singh",
    role: "Co-Founder & Legal Advisor",
    dept: "Legal Affairs & Documentation",
    city: "Lucknow",
    exp: "5+ Years",
    image: "/src/assets/images/cofounder.jpg",
  },
  {
    name: "Rahul Verma",
    role: "Senior Property Consultant",
    dept: "Residential & Commercial",
    city: "Lucknow",
    exp: "6+ Years",
    image: "/src/assets/images/teammale.jpg",
  },
  {
    name: "Ankit Singh",
    role: "Property Consultant",
    dept: "Land & Plot Specialist",
    city: "Gorakhpur",
    exp: "4+ Years",
    image: "/src/assets/images/teammale.jpg",
  },
  {
    name: "Priya Mishra",
    role: "Sales Executive",
    dept: "Customer Relationship",
    city: "Deoria",
    exp: "3+ Years",
    image: "/src/assets/images/teamfemale.jpg",
  },
  {
    name: "Amit Yadav",
    role: "Documentation Executive",
    dept: "Property Documentation",
    city: "Lucknow",
    exp: "5+ Years",
    image: "/src/assets/images/teammale.jpg",
  },
];

export default function Team() {
  return (
    <main className="team-page">
      <section className="team-hero">
        <div className="container">
          <span>OUR TEAM</span>
          <h1>Meet the Experts Behind LegalTech Realty</h1>
          <p>
            A trusted team of technology professionals, legal experts and
            property consultants dedicated to making every real estate journey
            transparent and secure.
          </p>
        </div>
      </section>

      <section className="team-section">
        <div className="container">
          <div className="section-heading">
            <span>PROFESSIONAL TEAM</span>
            <h2>People You Can Trust</h2>
            <p>
              Every member of our team is committed to providing honest advice,
              verified properties and exceptional customer service.
            </p>
          </div>

          <div className="team-grid">
            {team.map((m, index) => (
              <div className="team-card" key={index}>
                <div className="image-box">
                  <img src={m.image} alt={m.name} />
                  <span className="verified">Verified Team Member</span>
                </div>

                <div className="card-content">
                  <h3>{m.name}</h3>
                  <h4>{m.role}</h4>

                  <p className="dept">{m.dept}</p>

                  <div className="meta">
                    <p>
                      <FaMapMarkerAlt /> {m.city}
                    </p>
                    <p>Experience: {m.exp}</p>
                  </div>

                  <div className="actions">
                    <a href="#">
                      <FaPhoneAlt />
                    </a>
                    <a href="#">
                      <FaWhatsapp />
                    </a>
                    
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
