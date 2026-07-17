import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import About from "../../components/About/About";
import Services from "../../components/Services/Services";
import FeaturedProperties from "../../components/FeatureProduct/FeaturedProperties";
import WhyChoose from "../../components/WhyChoose/WhyChooseUs";
import WorkProcess from "../../components/WorkProcess/WorkProcess";
import Testimonials from "../../components/Testimonials/Testimonials";
import FAQ from "../../components/FAQ/FAQ";
import Contact from "../../components/Contact/Contact";
import Footer from "../../components/Footer/Footer";
import CTA from "../../components/CTA/CTA";
import Leadership from "../../components/Leadership/Leadership";

function Home() {
  return (
    <>
      
      <Hero />
      <About />
      <Leadership />
      <Services/>
      <FeaturedProperties/>
      <WhyChoose />
      <WorkProcess />
      <Testimonials />
      <FAQ />
      <Contact />
      {/* <CTA /> */}
    </>

  );
}

export default Home;