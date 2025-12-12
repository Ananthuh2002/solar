import React, { useState, useEffect } from "react";
import "./Slider.css";

// Import existing images
import img1 from "./Assest/solar1.jpg";
import img2 from "./Assest/solar2.jpg";
import img3 from "./Assest/solar3.jpg";

// Add new high-quality images here
// To add new images:
// 1. Place your high-quality image files (1920x1080 or higher) in src/assets/
// 2. Import them above (e.g., import img5 from "../assets/solar4.jpg";)
// 3. Add them to the slides array below

const slides = [
  {
    img: img1,
    title: "High Efficiency Solar Panels",
    desc: "Generate more power with premium rooftop solar installations.",
    alt: "Modern solar panel installation on rooftop with blue sky background"
  },
  {
    img: img2,
    title: "Solar Water Heating",
    desc: "Enjoy hot water all year using renewable solar energy.",
    alt: "Solar water heating system with solar collectors on roof"
  },
  {
    img: img3,
    title: "Battery Backup Systems",
    desc: "Store solar power for use during night & power cuts.",
    alt: "Advanced solar battery storage system for home energy independence"
  },
  // Add more slides here by uncommenting and adding your images:
  // {
  //   img: img5, // Import your image above first
  //   title: "Your Slide Title",
  //   desc: "Your slide description here.",
  //   alt: "Descriptive alt text for accessibility"
  // },
];

const Slider = () => {
  const [index, setIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Preload images for better quality
  useEffect(() => {
    const imagePromises = slides.map((slide) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = slide.img;
        img.onload = resolve;
        img.onerror = reject;
      });
    });

    Promise.all(imagePromises)
      .then(() => setIsLoading(false))
      .catch(() => setIsLoading(false));
  }, []);

  // Auto-slide every 5 seconds (5000 ms)
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setIndex(index === 0 ? slides.length - 1 : index - 1);
  };

  const nextSlide = () => {
    setIndex((index + 1) % slides.length);
  };

  return (
    <div className="slider-container">
      <picture className="slide-picture">
        <img 
          src={slides[index].img} 
          alt={slides[index].alt}
          className="slide-img"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </picture>

      {!isLoading && (
        <div className="slide-content">
          <h2>{slides[index].title}</h2>
          <p>{slides[index].desc}</p>
        </div>
      )}

      <button className="arrow left" onClick={prevSlide} aria-label="Previous slide">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <button className="arrow right" onClick={nextSlide} aria-label="Next slide">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Slide indicators */}
      <div className="slide-indicators">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`indicator ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Slider;
