import "./WhatsAppButton.css";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  // Replace with your own WhatsApp number
  const phone = "8269865282";

  return (
    <a
      href={`https://wa.me/${phone}?text=Hi%20LegalTech%20Realty,%20I%20need%20property%20consultation.`}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp />
      <span>Chat With Us</span>
    </a>
  );
}
