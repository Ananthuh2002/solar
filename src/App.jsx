import React from "react";
import Navbar from "./components/Navbar";
import Slider from "./components/Slider";
import ProgramCards from "./components/ProgramCards";
import About from "./components/About";
import Benefits from "./components/Benefits";
import Services from "./components/Services";
import InstallationProcess from "./components/InstallationProcess";
import SolarCalculator from "./components/SolarCalculator";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Navbar />
      <div id="home">
        <Slider />
      </div>
      <ProgramCards />
      <About />
      <Benefits />
      <div id="services">
        <Services />
      </div>
      <InstallationProcess />
      <SolarCalculator />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
