
import React, { useEffect, useRef } from "react";
import "./HeroSection.css";

export default function HeroSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Re-add animation classes every time section becomes visible
          const left = section.querySelector(".hero-left");
          const right = section.querySelector(".hero-right");

          left.classList.remove("bounce-left");
          right.classList.remove("bounce-right");

          void left.offsetWidth;   // Force reflow
          void right.offsetWidth;  // Force reflow

          left.classList.add("bounce-left");
          right.classList.add("bounce-right");
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero-section" ref={sectionRef}>
      
      {/* LEFT CONTENT */}
      <div className="hero-left bounce-left">
        <h2 className="hero-title">Become an Industry-Ready</h2>
        <h1 className="hero-heading">AI & IT Professional</h1>

        <p className="hero-text">
          Get job-focused training in AI, Cloud, Data Science, DevOps, and IT
          from real industry experts...
        </p>

        <div className="hero-btn-rating">
          <button className="hero-btn">Start Your Training Today</button>
          <div className="rating-box">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="trusted">Trusted by 3000+ learners</p>
          </div>
        </div>

        <div className="features-row">
          <div className="feature"><span className="icon">👥</span><p>1000+ learners enrolled</p></div>
          <div className="feature"><span className="icon">₹</span><p>Average package upto 20 LPA</p></div>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="hero-right bounce-right">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1513258496099-48168024aec0?w=800"
          alt="Student learning with laptop"
        />
      </div>

    </section>
  );
}


