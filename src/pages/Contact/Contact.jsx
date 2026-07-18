import "./Contact.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaClock } from "react-icons/fa";

export default function ContactPage(){
return(
<main className="contact-page">

<section className="contact-hero">
<div className="container">
<span>CONTACT LEGALTECH REALTY</span>
<h1>Let's Find Your Perfect Property</h1>
<p>We're here to help you buy, sell and invest with confidence.</p>
</div>
</section>

<section className="contact-section">
<div className="container contact-grid">

<div className="contact-info">

<h2>Get In Touch</h2>
<p>Reach out to us for property consultation, legal verification or investment guidance.</p>

<div className="info-card">
<FaPhoneAlt/>
<div>
<h4>Phone</h4>
<p>+91 8269865282</p>
<p>+91 8953959803</p>
</div>
</div>

<div className="info-card">
<FaEnvelope/>
<div>
<h4>Email</h4>
<p>info@legaltechrealty.in</p>
</div>
</div>

<div className="info-card">
<FaMapMarkerAlt/>
<div>
<h4>Office</h4>
<p>Lucknow & Gorakhpur, Uttar Pradesh</p>
</div>
</div>

<div className="info-card">
<FaClock/>
<div>
<h4>Working Hours</h4>
<p>Mon - Sat : 9:00 AM - 7:00 PM</p>
</div>
</div>

<a href="#" className="whatsapp-btn">
<FaWhatsapp/> Chat on WhatsApp
</a>

<div className="map-box">
<h3>Google Maps</h3>
<p>Embed your office map here.</p>
</div>

</div>

<div className="contact-form">

<h2>Book Free Consultation</h2>

<form>

<div className="row">
<input type="text" placeholder="Full Name"/>
<input type="tel" placeholder="Phone Number"/>
</div>

<div className="row">
<input type="email" placeholder="Email Address"/>
<input type="text" placeholder="City"/>
</div>

<select>
<option>Select Service</option>
<option>Buy Property</option>
<option>Sell Property</option>
<option>Property Verification</option>
<option>Investment Consultation</option>
</select>

<textarea rows="6" placeholder="Tell us about your property requirement"></textarea>

<button type="submit">Send Inquiry</button>

</form>

</div>

</div>
</section>

</main>
)}
