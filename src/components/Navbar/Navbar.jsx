import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";
import { Link } from "react-router-dom";
import ConsultationModal from "../ConsultationModal/ConsultationModal";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container navbar-container">
          <Link to="/" className="logo">
            <div className="logo-placeholder">
              <img src="/images/logo.png" alt="LegalTech Realty Logo" />
            </div>

            <div className="logo-text">
              <h2>
                LegalTech <span>Realty</span>
              </h2>
              <p>Every Property Verified. Every Deal Trusted.</p>
            </div>
          </Link>

          <nav className={menuOpen ? "nav-links active" : "nav-links"}>
            <Link to="/" onClick={closeMenu}>
              Home
            </Link>
            <Link to="/about" onClick={closeMenu}>
              About
            </Link>
            <Link to="/services" onClick={closeMenu}>
              Services
            </Link>
            <Link to="/properties" onClick={closeMenu}>
              Properties
            </Link>
            <Link to="/team" onClick={closeMenu}>
              Team
            </Link>
            <Link to="/loan-assistance" onClick={closeMenu}>
              Loan 
            </Link>
            <Link to="/contact" onClick={closeMenu}>
              Contact
            </Link>

            <button
              className="consult-btn mobile-btn"
              onClick={() => {
                setIsModalOpen(true);
                closeMenu();
              }}
            >
              Book Free Consultation
            </button>
          </nav>

          <button
            className="consult-btn desktop-btn"
            onClick={() => setIsModalOpen(true)}
          >
            Book Free Consultation
          </button>

          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </header>
      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
