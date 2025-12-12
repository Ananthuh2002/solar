import React from "react";
import "./InstallationProcess.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faClipboardCheck, 
  faRulerCombined, 
  faTools, 
  faCheckCircle,
  faPlug,
  faSun
} from '@fortawesome/free-solid-svg-icons';

const InstallationProcess = () => {
  const steps = [
    {
      icon: faClipboardCheck,
      title: "Site Assessment",
      desc: "Our expert team visits your location to assess roof condition, shading, and energy requirements.",
      number: "01"
    },
    {
      icon: faRulerCombined,
      title: "Custom Design",
      desc: "We create a tailored solar system design optimized for your specific needs and roof space.",
      number: "02"
    },
    {
      icon: faTools,
      title: "Installation",
      desc: "Certified installers mount panels, inverters, and wiring with precision and care.",
      number: "03"
    },
    {
      icon: faPlug,
      title: "Grid Connection",
      desc: "We handle all permits and connect your system to the grid with proper approvals.",
      number: "04"
    },
    {
      icon: faCheckCircle,
      title: "Quality Check",
      desc: "Comprehensive testing and inspection to ensure everything works perfectly.",
      number: "05"
    },
    {
      icon: faSun,
      title: "Go Live",
      desc: "Your solar system starts generating clean energy and saving you money immediately.",
      number: "06"
    }
  ];

  return (
    <section className="installation-section">
      <div className="container">
        <div className="installation-header">
          <h2 className="section-title">Installation Process</h2>
          <p className="section-subtitle">From consultation to activation, we make solar installation simple and stress-free</p>
        </div>

        <div className="process-timeline">
          {steps.map((step, index) => (
            <div className="process-step" key={index}>
              <div className="step-number">{step.number}</div>
              <div className="step-content">
                <div className="step-icon">
                  <FontAwesomeIcon icon={step.icon} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
              {index < steps.length - 1 && <div className="step-connector"></div>}
            </div>
          ))}
        </div>

        <div className="process-note">
          <p>
            <strong>Typical Installation Time:</strong> 2-5 days depending on system size. 
            We ensure minimal disruption to your daily routine.
          </p>
        </div>
      </div>
    </section>
  );
};

export default InstallationProcess;

