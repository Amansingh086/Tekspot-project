import React from "react";
import "./DevOpsCareerCTA.css";

export default function DevOpsCareerCTA() {
  return (
    <section className="careerCta-wrapper">
      <div className="careerCta-container">

        {/* LEFT CONTENT */}
        <div className="careerCta-text">
          <h2>
            Connect with our career experts and step confidently into a
            high-demand DevOps field.
          </h2>
          <p>
            We've guided 1,000+ learners toward clarity—now it's your turn.
          </p>
        </div>

        {/* RIGHT CTA */}
        <div className="careerCta-action">
          <a href="tel:+918374546816" className="careerCta-button">
            <span className="careerCta-icon">📞</span>
            +91 837 4546 816
          </a>
        </div>

      </div>
    </section>
  );
}
