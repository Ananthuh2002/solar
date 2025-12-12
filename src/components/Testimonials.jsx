import React, { useState } from "react";
import "./Testimonials.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faQuoteLeft, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Kochi, Kerala",
      rating: 5,
      text: "Excellent service! Our electricity bill has reduced by 80% after installing solar panels. The installation was smooth and professional. Highly recommended!",
      role: "Homeowner"
    },
    {
      name: "Priya Menon",
      location: "Thiruvananthapuram",
      rating: 5,
      text: "ATUA Technical provided the best solar solution for our home. The team was knowledgeable, and the system has been working flawlessly for 2 years now.",
      role: "Homeowner"
    },
    {
      name: "Dr. Suresh Nair",
      location: "Kozhikode",
      rating: 5,
      text: "We installed solar panels for our clinic. The ROI has been amazing, and we're saving thousands every month. Great investment and great service!",
      role: "Business Owner"
    },
    {
      name: "Anita Das",
      location: "Kollam",
      rating: 5,
      text: "The solar water heater installation was quick and efficient. We now have hot water throughout the year without any electricity cost. Very satisfied!",
      role: "Homeowner"
    },
    {
      name: "Vikram Pillai",
      location: "Thrissur",
      rating: 5,
      text: "Professional team, quality products, and excellent after-sales support. Our solar system generates more power than expected. Worth every rupee!",
      role: "Business Owner"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="testimonials-header">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">Real feedback from satisfied customers across Kerala</p>
        </div>

        <div className="testimonials-container">
          <button className="testimonial-nav prev" onClick={prevTestimonial}>
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>

          <div className="testimonial-card">
            <div className="quote-icon">
              <FontAwesomeIcon icon={faQuoteLeft} />
            </div>
            <div className="testimonial-rating">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <FontAwesomeIcon key={i} icon={faStar} className="star" />
              ))}
            </div>
            <p className="testimonial-text">"{testimonials[currentIndex].text}"</p>
            <div className="testimonial-author">
              <h4>{testimonials[currentIndex].name}</h4>
              <p>{testimonials[currentIndex].role} • {testimonials[currentIndex].location}</p>
            </div>
          </div>

          <button className="testimonial-nav next" onClick={nextTestimonial}>
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        </div>

        <div className="testimonial-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

