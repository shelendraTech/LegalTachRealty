import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";
import "./FAQ.css";

const faqs=[
{
question:"Are all properties legally verified?",
answer:"Yes. We perform an initial verification of the available ownership and property documents before listing a property."
},
{
question:"Do you help with Agreement to Sell and Registry?",
answer:"Yes. We assist with documentation, Agreement to Sell, registry coordination and legal guidance."
},
{
question:"Can I sell my property through LegalTech Realty?",
answer:"Absolutely. We help property owners market their properties, connect with buyers and complete transparent transactions."
},
{
question:"Do you provide investment consultation?",
answer:"Yes. We guide buyers and investors in selecting suitable residential, commercial and land investment opportunities."
},
{
question:"Do you charge consultation fees?",
answer:"Our initial consultation is free. Service charges depend on the type of transaction and services required."
}
];

export default function FAQ(){

const [active,setActive]=useState(0);

const toggle=(index)=>{
setActive(active===index?null:index);
}

return(
<section className="faq" id="faq">

<div className="container">

<div className="section-heading">
<span>FREQUENTLY ASKED QUESTIONS</span>
<h2>Have Questions? We've Got Answers.</h2>
<p>Everything you need to know before buying, selling or investing in property.</p>
</div>

<div className="faq-wrapper">

{faqs.map((item,index)=>(
<div className={active===index?"faq-item active":"faq-item"} key={index}>

<button className="faq-question" onClick={()=>toggle(index)}>

<span>{item.question}</span>

{active===index?<FaMinus/>:<FaPlus/>}

</button>

<div className="faq-answer">
<p>{item.answer}</p>
</div>

</div>
))}

</div>

</div>

</section>
);
}
