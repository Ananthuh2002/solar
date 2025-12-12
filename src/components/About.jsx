import React from "react";
import "./About.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLeaf, faLightbulb, faShieldAlt, faAward } from '@fortawesome/free-solid-svg-icons';

const About = () => {
  const features = [
    {
      icon: faLeaf,
      title: "Eco-Friendly",
      desc: "Reduce carbon footprint and contribute to a sustainable future"
    },
    {
      icon: faLightbulb,
      title: "Energy Efficient",
      desc: "High-efficiency panels that maximize power generation"
    },
    {
      icon: faShieldAlt,
      title: "25 Year Warranty",
      desc: "Comprehensive warranty coverage on all installations"
    },
    {
      icon: faAward,
      title: "Certified Installers",
      desc: "Expert team with industry certifications and experience"
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-header">
          <h2 className="section-title">About Solar Energy</h2>
          <p className="section-subtitle">Leading the renewable energy revolution in Kerala</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>Why Choose Solar Power?</h3>
            <p>
              Solar energy is the cleanest and most abundant renewable energy source available. 
              By harnessing the power of the sun, you can significantly reduce your electricity bills, 
              increase your property value, and contribute to environmental conservation.
            </p>
            <p>
              At ATUA Technical Corporate LLP, we specialize in designing and installing high-quality 
              solar systems tailored to your specific needs. Our team of certified professionals ensures 
              every installation meets the highest standards of quality and performance.
            </p>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">1000+</div>
                <div className="stat-label">Projects Completed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">25+</div>
                <div className="stat-label">Years Warranty</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">98%</div>
                <div className="stat-label">Customer Satisfaction</div>
              </div>
            </div>
          </div>

          <div className="about-features">
            {features.map((feature, index) => (
              <div className="feature-card" key={index}>
                <div className="feature-icon">
                  <FontAwesomeIcon icon={feature.icon} />
                </div>
                <h4>{feature.title}</h4>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

