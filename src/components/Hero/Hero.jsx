// import "./Hero.css";

// function Hero() {
//   return (
//     <section className="hero">

//       <div className="hero-overlay"></div>

//       <div className="container hero-wrapper">

//         {/* Left Content */}

//         <div className="hero-left">

//           <div className="hero-badge">

//             Trusted Real Estate Consultancy

//           </div>

//           <h1>

//             Build Your Future With

//             <span> LegalTech Realty</span>

//           </h1>

//           <h3>

//             Every Property Verified.

//             <br />

//             Every Deal Trusted.

//           </h3>

//           <p>

//             We help buyers, sellers and investors with
//             legally verified properties, transparent
//             documentation and technology-driven
//             real estate solutions.

//           </p>

//           <div className="hero-buttons">

//             <button className="primary-btn">

//               Explore Properties

//             </button>

//             <button className="secondary-btn">

//               Contact Expert

//             </button>

//           </div>

//           <div className="hero-stats">

//             <div>

//               <h2>500+</h2>

//               <span>Properties</span>

//             </div>

//             <div>

//               <h2>1000+</h2>

//               <span>Happy Clients</span>

//             </div>

//             <div>

//               <h2>100%</h2>

//               <span>Verified</span>

//             </div>

//           </div>

//         </div>

//         {/* Right Side */}

//         <div className="hero-right">

//           <div className="search-card">

//             <h3>

//               Find Your Dream Property

//             </h3>

//             <input
//               type="text"
//               placeholder="Enter Location"
//             />

//             <select>

//               <option>

//                 Property Type

//               </option>

//               <option>

//                 Residential

//               </option>

//               <option>

//                 Commercial

//               </option>

//               <option>

//                 Plot

//               </option>

//             </select>

//             <select>

//               <option>

//                 Budget

//               </option>

//               <option>

//                 ₹10 Lakh

//               </option>

//               <option>

//                 ₹25 Lakh

//               </option>

//               <option>

//                 ₹50 Lakh

//               </option>

//             </select>

//             <button>

//               Search Property

//             </button>

//           </div>

//         </div>

//       </div>

//     </section>
//   );
// }

// export default Hero;

import "./Hero.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  const [searchData, setSearchData] = useState({
    location: "",
    propertyType: "",
    budget: "",
  });

  const handleChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = () => {
    navigate("/properties", {
      state: searchData,
    });
  };

  return (
    <section className="hero">
      <div className="hero-overlay"></div>

      <div className="container hero-wrapper">
        {/* Left Content */}
        <div className="hero-left">
          <span className="hero-badge">
            🏡 Trusted Real Estate Consultancy
          </span>

          <h1>
            Build Your Future With
            <span> LegalTech Realty</span>
          </h1>

          <h3>
            Every Property Verified.
            <br />
            Every Deal Trusted.
          </h3>

          <p className="hero-description">
            Buy, Sell and Invest in legally verified properties with complete
            transparency. We combine legal expertise and technology to help you
            make safe real estate decisions.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-btn"
              onClick={() => navigate("/properties")}
            >
              Explore Properties
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/contact")}
            >
              Book Free Consultation
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-box">
              <h2>500+</h2>
              <p>Verified Properties</p>
            </div>

            <div className="stat-box">
              <h2>1000+</h2>
              <p>Happy Clients</p>
            </div>

            <div className="stat-box">
              <h2>100%</h2>
              <p>Legal Verification</p>
            </div>
          </div>
        </div>

        {/* Right Search Card */}
        <div className="hero-right">
          <div className="search-card">
            <h2>Find Your Dream Property</h2>

            <input
              type="text"
              name="location"
              placeholder="Enter City (Lucknow, Gorakhpur...)"
              value={searchData.location}
              onChange={handleChange}
            />

            <select
              name="propertyType"
              value={searchData.propertyType}
              onChange={handleChange}
            >
              <option value="">Property Type</option>
              <option value="Residential Plot">Residential Plot</option>
              <option value="Commercial">Commercial</option>
              <option value="Agricultural Land">Agricultural Land</option>
              <option value="Villa">Villa</option>
            </select>

            <select
              name="budget"
              value={searchData.budget}
              onChange={handleChange}
            >
              <option value="">Budget</option>
              <option value="10-25">₹10 - ₹25 Lakh</option>
              <option value="25-50">₹25 - ₹50 Lakh</option>
              <option value="50-100">₹50 Lakh - ₹1 Crore</option>
              <option value="100+">Above ₹1 Crore</option>
            </select>

            <button className="search-btn" onClick={handleSearch}>
              🔍 Search Property
            </button>

            {/* <p className="search-note">
              Find verified properties with complete legal assistance.
            </p> */}
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <span></span>
        <p>Scroll Down</p>
      </div>
    </section>
  );
}

export default Hero;