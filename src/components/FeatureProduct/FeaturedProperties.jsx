import "./FeaturedProperties.css";
import {
  FaHeart,
  FaMapMarkerAlt,
  FaBed,
  FaBath,
  FaRulerCombined,
} from "react-icons/fa";

const properties = [
  {
    id: 1,
    title: "Luxury Villa",
    location: "Lucknow, Uttar Pradesh",
    price: "₹1.25 Cr",
    image: "/src/assets/images/property-1.jpg",
    beds: "4 Beds",
    baths: "3 Baths",
    area: "3200 sqft",
  },
  {
    id: 2,
    title: "Premium Residential Plot",
    location: "Gorakhpur, Uttar Pradesh",
    price: "₹38 Lakh",
    image: "/src/assets/images/corner.webp",
    beds: "Open",
    baths: "-",
    area: "2400 sqft",
  },
  {
    id: 3,
    title: "Commercial Office",
    location: "Lucknow, Uttar Pradesh",
    price: "₹2.10 Cr",
    image: "/src/assets/images/property-3.jpg",
    beds: "Office",
    baths: "2",
    area: "4100 sqft",
  },
];

function FeaturedProperties() {
  return (
    <section className="featured-properties" id="properties">
      <div className="container">
        <div className="section-heading">
          <span>FEATURED PROPERTIES</span>
          <h2>Discover Premium Properties</h2>
          <p>
            Browse our hand-picked verified properties for residential and
            commercial investment.
          </p>
        </div>

        <div className="property-grid">
          {properties.map((item) => (
            <div className="property-card" key={item.id}>
              <div className="property-image">
                <img src={item.image} alt={item.title} />
                <div className="featured-badge">Featured</div>
                <div className="wishlist">
                  <FaHeart />
                </div>
              </div>

              <div className="property-content">
                <h3>{item.title}</h3>

                <p className="location">
                  <FaMapMarkerAlt /> {item.location}
                </p>

                <h2>{item.price}</h2>

                <div className="property-info">
                  <span>
                    <FaBed /> {item.beds}
                  </span>
                  <span>
                    <FaBath /> {item.baths}
                  </span>
                  <span>
                    <FaRulerCombined /> {item.area}
                  </span>
                </div>

                <button>View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedProperties;
