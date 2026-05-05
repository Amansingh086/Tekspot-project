import React from "react";
import "./AIDATACurriculumPath.css";

export default function AIDATACurriculumPath() {
  return (
    <section className="aidata-path-wrapper">
      <div className="aidata-path-container">

        {/* HEADER */}
        <div className="aidata-path-header">
          <h1>The Journey of AI–Data Analytics</h1>
          <p>A step-by-step path from foundations to advanced tools</p>
        </div>

        {/* CONTENT */}
        <div className="aidata-path-content">

          {/* LEFT MODULE LIST */}
          <div className="aidata-module-list">
            {Array.from({ length: 9 }).map((_, index) => (
              <div
                key={index}
                className={`aidata-module-item ${
                  index === 0 ? "active" : ""
                }`}
              >
                Module {index + 1}
              </div>
            ))}
          </div>

          {/* CENTER ROADMAP */}
          <div className="aidata-roadmap">
            <h2>Roadmap of AI–Data Analytics</h2>

            <div className="aidata-dropdown">
              <span>AI–Data Analytics Roadmap</span>
              <span className="aidata-arrow">⌄</span>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="aidata-cta-card">
            <h3>
              Talk to an Expert and Discover Why AI Data Analytics Skills Will Be
              in <span>High Demand by 2026</span>
            </h3>

            <button>Chat With us</button>
          </div>

        </div>
      </div>
    </section>
  );
}
