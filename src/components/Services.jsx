import React from "react";
import "./Services.css";

import img1 from "./Assest/solar1.jpg";
import img2 from "./Assest/solar2.jpg";
import img3 from "./Assest/solar3.jpg";

const services = [
  {
    title: "Residential Solar Installation",
    desc: "We design and install high-efficiency rooftop solar systems tailored for homes, ensuring maximum power output and reduced electricity bills.",
    img: img1,
  },
  {
    title: "Commercial Solar Solutions",
    desc: "Custom solar power plants for businesses, industries, and institutions with guaranteed ROI, reduced operational cost, and energy independence.",
    img: img2,
  },
  {
    title: "Solar Water Heater Systems",
    desc: "Eco-friendly solar water heating solutions for homes, apartments, hospitals, and hostels with zero electricity consumption.",
    img: img3,
  },
  {
    title: "Solar Street Lighting",
    desc: "Automatic dusk-to-dawn solar street lights for campuses, offices, parks, and residential communities with zero maintenance.",
    img: img1,
  },
  {
    title: "Battery Storage & Inverter Systems",
    desc: "Advanced lithium battery storage and hybrid inverters for uninterrupted power during night, cloudy days, and power outages.",
    img: img2,
  },
  {
    title: "Solar Panel Cleaning & Maintenance",
    desc: "Annual maintenance, cleaning, inspection, and performance testing to ensure your solar system always operates at peak efficiency.",
    img: img3,
  },
];


const Services = () => {
  return (
    <div className="services-wrapper">
      <h2 className="services-title">Our Services</h2>

      {services.map((srv, index) => (
        <div
          className={`service-row ${index % 2 === 1 ? "reverse" : ""}`}
          key={index}
        >
          <div className="service-img">
            <img src={srv.img} alt={srv.title} />
          </div>

          <div className="service-content">
            <h3>{srv.title}</h3>
            <p>{srv.desc}</p>
            <button className="service-btn">Learn More →</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Services;
