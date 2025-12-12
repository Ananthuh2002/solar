import React from "react";
import "./Benefits.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faDollarSign, 
  faChartLine, 
  faRecycle, 
  faHome, 
  faBolt, 
  faSun 
} from '@fortawesome/free-solid-svg-icons';

const Benefits = () => {
  const benefits = [
    {
      icon: faDollarSign,
      title: "Save on Electricity Bills",
      desc: "Reduce your monthly electricity bills by up to 90% with solar power. Generate your own clean energy and become energy independent."
    },
    {
      icon: faChartLine,
      title: "High ROI Investment",
      desc: "Solar panels typically pay for themselves within 5-7 years. Enjoy free electricity for the next 20+ years after that."
    },
    {
      icon: faRecycle,
      title: "Environmentally Friendly",
      desc: "Reduce your carbon footprint significantly. One solar installation can offset tons of CO2 emissions over its lifetime."
    },
    {
      icon: faHome,
      title: "Increase Property Value",
      desc: "Solar installations can increase your property value by 3-4%. Homes with solar panels sell faster and at higher prices."
    },
    {
      icon: faBolt,
      title: "Energy Independence",
      desc: "Protect yourself from rising electricity costs and power outages. Generate your own reliable power source."
    },
    {
      icon: faSun,
      title: "Low Maintenance",
      desc: "Solar panels require minimal maintenance. Just occasional cleaning and annual inspection to ensure optimal performance."
    }
  ];

  return (
    <section className="benefits-section">
      <div className="container">
        <div className="benefits-header">
          <h2 className="section-title">Benefits of Solar Energy</h2>
          <p className="section-subtitle">Discover why thousands of homeowners and businesses choose solar power</p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div className="benefit-card" key={index}>
              <div className="benefit-icon-wrapper">
                <FontAwesomeIcon 
                  icon={benefit.icon} 
                  className="benefit-icon"
                />
              </div>
              <h3>{benefit.title}</h3>
              <p>{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;

