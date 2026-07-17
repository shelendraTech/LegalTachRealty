import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { Outlet } from "react-router-dom";
import EnquiryWidget from "../components/EnquiryWidget/EnquiryWidget";
import WhatsAppButton from "../components/WhatsApp/WhatsAppButton";

function Layout() {
  return (
    <>
      <Navbar />

      <Outlet />

      <Footer />

      <WhatsAppButton />

      
      <EnquiryWidget />

      

    </>
  );
}

export default Layout;