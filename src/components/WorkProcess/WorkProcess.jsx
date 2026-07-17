import "./WorkProcess.css";
import { FaComments, FaSearchLocation, FaFileSignature, FaKey } from "react-icons/fa";

const steps=[
{no:"01",icon:<FaComments/>,title:"Free Consultation",desc:"Understand your property requirements and investment goals."},
{no:"02",icon:<FaSearchLocation/>,title:"Property Search & Site Visit",desc:"Shortlisted verified properties with guided site visits."},
{no:"03",icon:<FaFileSignature/>,title:"Legal Verification",desc:"Document verification, agreement and legal due diligence."},
{no:"04",icon:<FaKey/>,title:"Registry & Handover",desc:"Complete registration and receive your property confidently."}
];

export default function WorkProcess(){
return(
<section className="work-process" id="work-process">
<div className="container">
<div className="section-heading">
<span>HOW WE WORK</span>
<h2>Our Simple & Transparent Process</h2>
<p>We simplify property buying and selling with a structured process that keeps every step transparent.</p>
</div>

<div className="timeline">
{steps.map((step,index)=>(
<div className="step-card" key={index}>
<div className="step-number">{step.no}</div>
<div className="step-icon">{step.icon}</div>
<h3>{step.title}</h3>
<p>{step.desc}</p>
{index<steps.length-1 && <div className="connector"></div>}
</div>
))}
</div>
</div>
</section>
)}
