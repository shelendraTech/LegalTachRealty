
import "./Testimonials.css";
import { FaStar } from "react-icons/fa";

const reviews=[
{name:"Amit Sharma",role:"Property Buyer",city:"Lucknow",image:"/src/assets/images/client-1.jpg",text:"LegalTech Realty made my property purchase simple and transparent. Every document was verified before the deal."},
{name:"Priya Verma",role:"Investor",city:"Gorakhpur",image:"/src/assets/images/client-2.jpg",text:"Professional team with excellent legal guidance. I felt confident throughout the investment process."},
{name:"Rahul Singh",role:"Land Seller",city:"Lucknow",image:"/src/assets/images/client-3.jpg",text:"They found the right buyer quickly and handled the paperwork professionally. Highly recommended."}
];

export default function Testimonials(){
return(
<section className="testimonials" id="testimonials">
<div className="container">
<div className="section-heading">
<span>CLIENT TESTIMONIALS</span>
<h2>What Our Clients Say</h2>
<p>Real experiences from buyers, sellers and investors who trusted LegalTech Realty.</p>
</div>

<div className="testimonial-grid">
{reviews.map((r,i)=>(
<div className="testimonial-card" key={i}>
<div className="stars">{[1,2,3,4,5].map(n=><FaStar key={n}/>)}</div>
<p className="review">"{r.text}"</p>
<div className="client">
<img src={r.image} alt={r.name}/>
<div>
<h4>{r.name}</h4>
<span>{r.role} • {r.city}</span>
</div>
</div>
</div>
))}
</div>
</div>
</section>
)}
