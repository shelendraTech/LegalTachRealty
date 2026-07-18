import "./WhyChoose.css";
import {
  FaShieldAlt,
  FaBalanceScale,
  FaLaptopCode,
  FaHandshake,
  FaChartLine,
  FaHeadset,
} from "react-icons/fa";
import ConsultationModal from "../ConsultationModal/ConsultationModal";
import { useState } from "react";

const items = [
  {
    icon: <FaShieldAlt />,
    title: "100% Verified Properties",
    desc: "Every property is verified before being listed.",
  },
  {
    icon: <FaBalanceScale />,
    title: "Legal Assistance",
    desc: "Professional legal guidance throughout the deal.",
  },
  {
    icon: <FaLaptopCode />,
    title: "Technology Driven",
    desc: "Modern tools for transparent property management.",
  },
  {
    icon: <FaHandshake />,
    title: "Transparent Transactions",
    desc: "No hidden process, complete clarity in every deal.",
  },
  {
    icon: <FaChartLine />,
    title: "Investment Advice",
    desc: "Property recommendations based on long-term value.",
  },
  {
    icon: <FaHeadset />,
    title: "Dedicated Support",
    desc: "Our team stays with you until the deal is completed.",
  },
];

export default function WhyChoose() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
    <section className="why-choose" id="why-choose">
      <div className="container">
        <div className="why-header">
          <span>WHY CHOOSE US</span>
          <h2>Why Clients Trust LegalTech Realty</h2>
          <p>
            We combine legal expertise with modern technology to deliver secure,
            transparent and professional real estate services.
          </p>
        </div>

        <div className="why-grid">
          {items.map((item, i) => (
            <div className="why-card" key={i}>
              <div className="why-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="why-banner">
          <div>
            <h3>Ready to Buy, Sell or Invest?</h3>
            <p>
              Let's make your next property decision secure and stress-free.
            </p>
          </div>
          <button onClick={() => setIsModalOpen(true)}>Book Free Consultation</button>
        </div>
      </div>
    </section>
    <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

    </>
  );
}
