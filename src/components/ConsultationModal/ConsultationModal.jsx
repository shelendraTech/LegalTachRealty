import React, { useEffect, useState } from "react";
import "./ConsultationModal.css";

const ConsultationModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    propertyType: "Residential",
    budget: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const validate = () => {
    let temp = {};

    if (!formData.name.trim())
      temp.name = "Name is required";

    if (!formData.email.trim())
      temp.email = "Email is required";
    else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
        formData.email
      )
    )
      temp.email = "Invalid email";

    if (!formData.phone.trim())
      temp.phone = "Phone number is required";
    else if (!/^[0-9]{10}$/.test(formData.phone))
      temp.phone = "Enter valid 10 digit number";

    if (!formData.location.trim())
      temp.location = "Location is required";

    if (!formData.budget.trim())
      temp.budget = "Budget is required";

    setErrors(temp);

    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    setTimeout(() => {
      console.log(formData);

      setLoading(false);
      setSuccess(true);

      setTimeout(() => {
        setSuccess(false);
        onClose();

        setFormData({
          name: "",
          email: "",
          phone: "",
          location: "",
          propertyType: "Residential",
          budget: "",
          message: "",
        });
      }, 2000);
    }, 1500);
  };

  return (
    <div className="consult-overlay" onClick={onClose}>
      <div
        className="consult-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="consult-close" onClick={onClose}>
          ×
        </button>

        <h2>Book Free Consultation</h2>

        <p className="consult-subtitle">
          Get expert legal & property guidance.
        </p>

        {success ? (
          <div className="success-box">
            ✅ Thank You!
            <br />
            Our expert will contact you shortly.
          </div>
        ) : (
          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Full Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
              />

              <span>{errors.name}</span>
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />

              <span>{errors.email}</span>
            </div>

            <div className="form-group">
              <label>Contact Number</label>

              <input
                type="text"
                name="phone"
                placeholder="9876543210"
                value={formData.phone}
                onChange={handleChange}
              />

              <span>{errors.phone}</span>
            </div>

            <div className="form-group">
              <label>Location</label>

              <input
                type="text"
                name="location"
                placeholder="City"
                value={formData.location}
                onChange={handleChange}
              />

              <span>{errors.location}</span>
            </div>

            <div className="form-group">
              <label>Property Type</label>

              <select
                name="propertyType"
                value={formData.propertyType}
                onChange={handleChange}
              >
                <option>Residential</option>
                <option>Commercial</option>
                <option>Plot</option>
                <option>Agricultural Land</option>
              </select>
            </div>

            <div className="form-group">
              <label>Budget</label>

              <input
                type="text"
                name="budget"
                placeholder="₹50 Lakh"
                value={formData.budget}
                onChange={handleChange}
              />

              <span>{errors.budget}</span>
            </div>

            <div className="form-group">
              <label>Message</label>

              <textarea
                rows="4"
                name="message"
                placeholder="Write your requirements..."
                value={formData.message}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="consult-btn"
            >
              {loading ? "Submitting..." : "Book Consultation"}
            </button>

          </form>
        )}
      </div>
    </div>
  );
};

export default ConsultationModal;