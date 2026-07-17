import "./Leadership.css";
import { FaLinkedinIn, FaEnvelope, FaLaptopCode, FaBalanceScale } from "react-icons/fa";

const leaders = [
  {
    name: "Shelendra Singh",
    role: "Founder & CEO",
    expertise: "Technology & Digital Strategy",
    profession: "Software Developer",
    icon: <FaLaptopCode />,
    image: "/src/assets/images/founder.jpeg",
    quote:
      "Our vision is to transform the real estate experience through technology, transparency and trust. Every client deserves a secure and informed property journey."
  },
  {
    name: "Aditya Singh",
    role: "Co-Founder",
    expertise: "Legal Affairs & Documentation",
    profession: "Advocate",
    icon: <FaBalanceScale />,
    image: "/src/assets/images/cofounder.jpg",
    quote:
      "Every property transaction deserves legal clarity. We ensure every deal is verified, transparent and legally secure."
  }
];

export default function Leadership() {
  return (
    <section className="leadership" id="leadership">
      <div className="container">

        <div className="section-heading">
          <span>OUR LEADERSHIP</span>
          <h2>The Minds Behind LegalTech Realty</h2>
          <p>
            A unique combination of technology and legal expertise, working together
            to build a transparent and trustworthy real estate experience.
          </p>
        </div>

        <div className="leaders-grid">
          {leaders.map((leader, index) => (
            <div className="leader-card" key={index}>

              <div className="leader-image">
                <img src={leader.image} alt={leader.name} />
              </div>

              <h3>{leader.name}</h3>

              <span className="role">{leader.role}</span>

              <div className="expertise">
                <span className="icon">{leader.icon}</span>

                <div>
                  <h4>{leader.expertise}</h4>
                  <p>{leader.profession}</p>
                </div>
              </div>

              <blockquote>
                "{leader.quote}"
              </blockquote>

              <div className="social">
                <a href="#"><FaLinkedinIn /></a>
                <a href="#"><FaEnvelope /></a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
