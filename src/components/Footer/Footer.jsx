import "./Footer.css";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube, FaArrowUp } from "react-icons/fa";

export default function Footer(){

const scrollTop=()=>window.scrollTo({top:0,behavior:"smooth"});

return(
<footer className="footer">

<div className="container footer-grid">

<div className="footer-col">
<h2>LegalTech <span>Realty</span></h2>
<p className="tagline">Every Property Verified.<br/>Every Deal Trusted.</p>

<p className="footer-text">
LegalTech Realty combines technology and legal expertise to deliver
safe, transparent and professional real estate services.
</p>

<div className="social-icons">
<a href="#"><FaFacebookF/></a>
<a href="#"><FaInstagram/></a>
<a href="#"><FaLinkedinIn/></a>
<a href="#"><FaYoutube/></a>
</div>
</div>

<div className="footer-col">
<h3>Quick Links</h3>
<ul>
<li><a href="#about">About Us</a></li>
<li><a href="#services">Services</a></li>
<li><a href="#properties">Properties</a></li>
<li><a href="#contact">Contact</a></li>
</ul>
</div>

<div className="footer-col">
<h3>Services</h3>
<ul>
<li>Property Buying</li>
<li>Property Selling</li>
<li>Legal Verification</li>
<li>Investment Consultation</li>
<li>Documentation</li>
</ul>
</div>

<div className="footer-col">
<h3>Newsletter</h3>

<p>Subscribe to receive the latest property updates.</p>

<div className="newsletter">
<input type="email" placeholder="Your Email"/>
<button>Subscribe</button>
</div>

<button className="top-btn" onClick={scrollTop}>
<FaArrowUp/> Back to Top
</button>

</div>

</div>

<div className="footer-bottom">
<p>© 2026 LegalTech Realty. All Rights Reserved.</p>
<p>Privacy Policy | Terms & Conditions</p>
</div>

</footer>
)
}
