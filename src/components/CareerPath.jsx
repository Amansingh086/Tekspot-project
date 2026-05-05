import React from "react";
import "./CareerPath.css";

export default function CareerPath() {
  return (
    <section className="career-section">
      <h2 className="career-title">Career Path After the Course</h2>
      <p className="career-subtitle">
        Prepare for leading roles at the intersection of AI, data, and cloud.
      </p>

      <div className="marquee-wrapper">
        <div className="marquee">
          <span className="pill">AI-Powered SEO Engineer</span>
          <span className="pill">GTM (Go-To-Market) Engineer</span>
          <span className="pill">Marketing Automation Specialist</span>
          <span className="pill">AI Content Strategist</span>

          {/* duplicate for smooth infinite loop */}
          <span className="pill">AI-Powered SEO Engineer</span>
          <span className="pill">GTM (Go-To-Market) Engineer</span>
          <span className="pill">Marketing Automation Specialist</span>
          <span className="pill">AI Content Strategist</span>
        </div>
      </div>
    </section>
  );
}
