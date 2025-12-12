import React from "react";
import "./ProgramCards.css";
import solar1 from "./Assest/solar1.jpg"; 
import solar2 from "./Assest/solar2.jpg";
import solar3 from "./Assest/solar3.jpg";

const programData = [
  {
    title: "Solar Panel Installation",
    desc: "Professional rooftop solar installation with high efficiency panels.",
    img: solar1,
  },
  {
    title: "Battery Backup Systems",
    desc: "Energy storage solutions for uninterrupted home and office power.",
    img: solar2,
  },
  {
    title: "Solar Water Heater",
    desc: "Eco-friendly hot water systems powered by solar energy.",
    img: solar3,
  },
];

const ProgramCards = () => {
  return (
    <div className="programs-container">
      <h2 className="section-title">Our Programs</h2>

      <div className="program-grid">
        {programData.map((item, index) => (
          <div className="program-card" key={index}>
            <div className="image-wrapper">
              <img src={item.img} className="program-img" alt={item.title} />
            </div>

            <div className="program-content">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <button className="program-btn">Learn More →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgramCards;
