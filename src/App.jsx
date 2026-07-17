import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./Layout/Layout";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Services from "./pages/Services/Services";
import Properties from "./pages/Properties/Properties";
import Contact from "./pages/Contact/Contact";
import Team from "./pages/Team/Team";
import LoanAssistance from "./components/LoanAssistance/LoanAssistance";
import PropertyDetails from "./pages/PropertiesDetail/PropertyDetails";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route element={<Layout />}>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About/>} />

          <Route path="/services" element={<Services/>} />

          <Route path="/properties" element={<Properties/>} />

          <Route path="/contact" element={<Contact/>} />

          <Route path="/team" element={<Team/>} />

          <Route path="/loan-assistance" element={<LoanAssistance/>} />

          <Route path="/properties/:id" element={<PropertyDetails />} />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;