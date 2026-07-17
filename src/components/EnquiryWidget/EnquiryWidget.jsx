import { useState } from "react";
import { FaComments, FaTimes } from "react-icons/fa";
import "./EnquiryWidget.css";

export default function EnquiryWidget() {
  const [open, setOpen] = useState(false);

  const handleSubmit=(e)=>{
    e.preventDefault();
    alert("Thank you! We will contact you shortly.");
    setOpen(false);
  }

  return (
    <>
      <button
        className="chat-fab"
        onClick={() => setOpen(!open)}
      >
        {open ? <FaTimes /> : <FaComments />}
      </button>

      <div className={open ? "chat-popup active" : "chat-popup"}>
        <div className="popup-header">
          <h3>Property Inquiry</h3>
          <p>Fill your details and we'll contact you.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Full Name" required />
          <input type="tel" placeholder="Mobile Number" required />
          <input type="text" placeholder="City / Location" required />

          <button type="submit" className="submit-btn">
            Request Callback
          </button>
        </form>
      </div>
    </>
  );
}
