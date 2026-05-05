import React, { useEffect, useRef } from "react";
import "./HeroMain.css";

export default function HeroMain() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const left = section.querySelector(".banner-left");
          const right = section.querySelector(".banner-right");

          left.classList.remove("slide-left");
          right.classList.remove("slide-right");

          void left.offsetWidth;
          void right.offsetWidth;

          left.classList.add("slide-left");
          right.classList.add("slide-right");
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero-banner" ref={sectionRef}>
      
      {/* LEFT CONTENT */}
      <div className="banner-left slide-left">
        <h2 className="banner-subtitle">Become an Industry-Ready</h2>
        <h1 className="banner-title">AI & IT Professional</h1>

        <p className="banner-text">
          Get job-focused training in AI, Cloud, Data Science, DevOps, and IT
          from real industry experts...
        </p>

        <div className="banner-actions">
          <button className="banner-btn">Start Your Training Today</button>

          <div className="banner-rating">
            <div className="banner-stars">⭐⭐⭐⭐⭐</div>
            <p className="banner-trusted">Trusted by 3000+ learners</p>
          </div>
        </div>

        <div className="banner-features">
          <div className="feature-item">
            <span className="feature-icon">👥</span>
            <p>1000+ learners enrolled</p>
          </div>

          <div className="feature-item">
            <span className="feature-icon">₹</span>
            <p>Average package upto 20 LPA</p>
          </div>
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="banner-right slide-right">
        <img
          className="banner-image"
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900"

          alt="Professional learning with laptop"
        />
      </div>

    </section>
  );
}
