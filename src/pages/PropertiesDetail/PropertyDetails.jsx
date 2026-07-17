import "./PropertyDetails.css";
import { useParams, Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaRulerCombined,
  FaCompass,
  FaPhoneAlt,
  FaWhatsapp,
  FaCheckCircle,
} from "react-icons/fa";

const properties = [
  {
    id: 1,
    title: "Luxury Residential Plot",
    type: "Residential Plot",
    price: "₹55 Lakh",
    city: "Lucknow",
    location: "Gomti Nagar",
    image: "/src/assets/images/property-1.jpg",
    area: "2000 Sq.ft",
    dimensions: "40 x 50 ft",
    facing: "East",
    road: "30 Feet",
    ownership: "Freehold",
    loan: "Available",
    status: "Ready for Registry",
    description:
      "A premium legally verified residential plot located in Gomti Nagar. Close to schools, hospitals, shopping centres and excellent road connectivity.",
    amenities: [
      "Water Supply",
      "Electricity",
      "Wide Roads",
      "Park",
      "School Nearby",
      "Hospital Nearby",
      "Market",
      "Bank Loan Available",
    ],
  },
  {
    id: 2,
    title: "Premium Villa",
    type: "Villa",
    price: "₹1.45 Cr",
    city: "Lucknow",
    location: "Shaheed Path",
    image: "/src/assets/images/property-2.jpg",
    area: "3200 Sq.ft",
    dimensions: "50 x 64 ft",
    facing: "North",
    road: "40 Feet",
    ownership: "Freehold",
    loan: "Available",
    status: "Ready to Move",
    description:
      "Luxury villa with premium construction quality in a gated township.",
    amenities: [
      "Club House",
      "Power Backup",
      "Garden",
      "Security",
      "Gym",
      "School Nearby",
      "Hospital",
      "Loan Available",
    ],
  },
];

export default function PropertyDetails() {
  const { id } = useParams();

  const property =
    properties.find((x) => x.id === Number(id)) || properties[0];

  return (
    <main className="property-details">
      <section className="pd-hero">
        <div className="pd-container pd-hero-grid">
          <div className="pd-gallery">
            <img src={property.image} alt={property.title} />
          </div>

          <div className="pd-summary">
            <span className="pd-tag">{property.type}</span>

            <h1>{property.title}</h1>

            <p className="pd-location">
              <FaMapMarkerAlt /> {property.location}, {property.city}
            </p>

            <h2>{property.price}</h2>

            <div className="pd-spec-grid">
              <div>
                <strong>Area</strong>
                <span>{property.area}</span>
              </div>

              <div>
                <strong>Facing</strong>
                <span>{property.facing}</span>
              </div>

              <div>
                <strong>Dimensions</strong>
                <span>{property.dimensions}</span>
              </div>

              <div>
                <strong>Road Width</strong>
                <span>{property.road}</span>
              </div>

              <div>
                <strong>Ownership</strong>
                <span>{property.ownership}</span>
              </div>

              <div>
                <strong>Loan</strong>
                <span>{property.loan}</span>
              </div>

              <div>
                <strong>Status</strong>
                <span>{property.status}</span>
              </div>

              <div>
                <strong>Property Type</strong>
                <span>{property.type}</span>
              </div>
            </div>

            <div className="pd-action-btns">
              <a href="tel:+919999999999">
                <FaPhoneAlt /> Call Now
              </a>

              <a
                href="https://wa.me/919999999999"
                className="pd-wa"
              >
                <FaWhatsapp /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="pd-container pd-content">
        <div className="pd-left">
          <h2>Property Description</h2>

          <p>{property.description}</p>

          <h2>Property Highlights</h2>

          <div className="pd-highlights">
            <div>
              <FaRulerCombined /> {property.area}
            </div>

            <div>
              <FaCompass /> {property.facing} Facing
            </div>

            <div>Road Width : {property.road}</div>

            <div>Ownership : {property.ownership}</div>
          </div>

          <h2>Amenities</h2>

          <div className="pd-amenities">
            {property.amenities.map((item, index) => (
              <div key={index}>
                <FaCheckCircle /> {item}
              </div>
            ))}
          </div>

          <h2>Home Loan Assistance</h2>

          <div className="pd-loan-box">
            <h3>Need Home Loan?</h3>

            <p>
              We provide assistance through LIC Housing Finance,
              ICICI Home Loans, SBI Home Loans and HDFC Home Loans.
            </p>

            <Link
              to="/loan-assistance"
              className="pd-loan-btn"
            >
              Apply for Home Loan
            </Link>
          </div>

          <h2>Location</h2>

          <iframe
            className="pd-map"
            title="map"
            src="https://maps.google.com/maps?q=Lucknow&t=&z=13&ie=UTF8&iwloc=&output=embed"
          />
        </div>

        <aside className="pd-right">
          <div className="pd-contact-card">
            <h3>Interested in this Property?</h3>

            <p>Talk with our Property Expert.</p>

            <input placeholder="Your Name" />

            <input placeholder="Phone Number" />

            <textarea
              rows="4"
              placeholder="Message"
            ></textarea>

            <button>Book Site Visit</button>
          </div>
        </aside>
      </section>

      <section className="pd-similar">
        <div className="pd-container">
          <h2>Similar Properties</h2>

          <div className="pd-cards">
            {properties.map((item) => (
              <div className="pd-card" key={item.id}>
                <img
                  src={item.image}
                  alt={item.title}
                />

                <h3>{item.title}</h3>

                <p>{item.price}</p>

                <Link to={`/properties/${item.id}`}>
                  View Details
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}