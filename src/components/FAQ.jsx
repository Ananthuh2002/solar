import React, { useState } from "react";
import "./FAQ.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How much does a solar panel system cost?",
      answer: "The cost depends on system size and requirements. Typically, a 3kW system costs around ₹1.5-2 lakhs after subsidies. We offer flexible financing options and can provide a detailed quote based on your specific needs."
    },
    {
      question: "How long does installation take?",
      answer: "Most residential installations take 2-5 days depending on system size. Commercial installations may take 1-2 weeks. We ensure minimal disruption to your daily routine during installation."
    },
    {
      question: "Do solar panels work during cloudy days?",
      answer: "Yes, solar panels generate electricity even on cloudy days, though at reduced efficiency (about 10-25% of peak output). Modern panels are designed to work in various weather conditions."
    },
    {
      question: "What maintenance do solar panels require?",
      answer: "Solar panels require minimal maintenance. Regular cleaning (2-3 times a year) and annual inspection are usually sufficient. Most systems come with monitoring apps to track performance."
    },
    {
      question: "What is the warranty period?",
      answer: "Solar panels typically come with 25-year performance warranty. Inverters have 5-10 year warranty. We also provide comprehensive installation warranty and after-sales support."
    },
    {
      question: "Can I get a subsidy for solar installation?",
      answer: "Yes, the government offers up to 30% subsidy for residential solar installations. We help you with all subsidy applications and documentation to ensure you get the maximum benefit."
    },
    {
      question: "What happens during power cuts?",
      answer: "Standard grid-tied systems shut down during power cuts for safety. However, with battery backup systems, you can continue using solar power even during outages. We can design a system based on your backup requirements."
    },
    {
      question: "How much can I save on electricity bills?",
      answer: "Most customers save 80-90% on their electricity bills. The exact savings depend on your current consumption, system size, and local electricity rates. Use our solar calculator to estimate your savings."
    },
    {
      question: "Is my roof suitable for solar panels?",
      answer: "Most roofs are suitable if they have adequate space, good sun exposure, and are structurally sound. Our team conducts a free site assessment to determine if your roof is ideal for solar installation."
    },
    {
      question: "What happens to excess electricity generated?",
      answer: "Excess electricity is fed back to the grid through net metering. You receive credits for this excess power, which can be used when your system generates less (like at night). This further reduces your electricity costs."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="container">
        <div className="faq-header">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Get answers to common questions about solar energy</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              className={`faq-item ${openIndex === index ? 'active' : ''}`} 
              key={index}
            >
              <button 
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
              >
                <span>{faq.question}</span>
                <FontAwesomeIcon 
                  icon={openIndex === index ? faChevronUp : faChevronDown} 
                  className="faq-icon"
                />
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

