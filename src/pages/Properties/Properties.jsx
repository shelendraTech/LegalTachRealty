
import "./Properties.css";
import { FaMapMarkerAlt, FaHeart } from "react-icons/fa";

const properties=[
{id:1,title:"Luxury Residential Plot",city:"Lucknow",location:"Gomti Nagar",price:"₹55 Lakh",area:"2000 Sq.ft",type:"Residential Plot",img:"/src/assets/images/property-1.jpg"},
{id:2,title:"Premium Villa",city:"Lucknow",location:"Shaheed Path",price:"₹1.45 Cr",area:"3200 Sq.ft",type:"Villa",img:"/src/assets/images/property-2.jpg"},
{id:3,title:"Commercial Plot",city:"Lucknow",location:"Sultanpur Road",price:"₹92 Lakh",area:"2500 Sq.ft",type:"Commercial",img:"/src/assets/images/property-3.jpg"},
{id:4,title:"Farm Land",city:"Lucknow",location:"Mohanlalganj",price:"₹38 Lakh",area:"5000 Sq.ft",type:"Agricultural",img:"/src/assets/images/property-4.jpg"},
{id:5,title:"Residential Plot",city:"Gorakhpur",location:"Medical Road",price:"₹34 Lakh",area:"1800 Sq.ft",type:"Residential Plot",img:"/src/assets/images/property-5.jpg"},
{id:6,title:"Commercial Shop",city:"Gorakhpur",location:"Golghar",price:"₹72 Lakh",area:"1200 Sq.ft",type:"Commercial",img:"/src/assets/images/property-6.jpg"},
{id:7,title:"Independent House",city:"Gorakhpur",location:"Taramandal",price:"₹84 Lakh",area:"2200 Sq.ft",type:"House",img:"/src/assets/images/property-7.jpg"},
{id:8,title:"Residential Plot",city:"Deoria",location:"Civil Lines",price:"₹24 Lakh",area:"1600 Sq.ft",type:"Residential Plot",img:"/src/assets/images/property-8.jpg"},
{id:9,title:"Agricultural Land",city:"Deoria",location:"Bhatni Road",price:"₹18 Lakh",area:"7000 Sq.ft",type:"Agricultural",img:"/src/assets/images/property-9.jpg"},
{id:10,title:"Corner Plot",city:"Deoria",location:"Rudrapur Road",price:"₹29 Lakh",area:"2100 Sq.ft",type:"Residential Plot",img:"/src/assets/images/corner.webp"},
];

export default function PropertiesPage(){
return(
<main className="properties-page">
<section className="properties-hero">
<div className="container">
<span>OUR PROPERTIES</span>
<h1>Verified Properties Across Uttar Pradesh</h1>
<p>Browse our hand-picked properties from Lucknow, Gorakhpur and Deoria.</p>
</div>
</section>

<section className="properties-section">
<div className="container">
<div className="section-heading">
<span>FEATURED LISTINGS</span>
<h2>10 Premium Properties</h2>
<p>Every property is verified before listing.</p>
</div>

<div className="property-grid">
{properties.map((p)=>(
<div className="property-card" key={p.id}>
<div className="image-box">
<img src={p.img} alt={p.title}/>
<div className="badge">Featured</div>
<div className="wish"><FaHeart/></div>
</div>
<div className="content">
<span className="type">{p.type}</span>
<h3>{p.title}</h3>
<p className="loc"><FaMapMarkerAlt/> {p.location}, {p.city}</p>
<h2>{p.price}</h2>
<div className="bottom">
<span>{p.area}</span>
<button>View Details</button>
</div>
</div>
</div>
))}
</div>
</div>
</section>

<section className="property-cta">
<div className="container cta">
<div>
<h2>Looking for the Perfect Property?</h2>
<p>Connect with LegalTech Realty for verified properties and transparent deals.</p>
</div>
<a href="/contact">Book Consultation</a>
</div>
</section>
</main>
)}
