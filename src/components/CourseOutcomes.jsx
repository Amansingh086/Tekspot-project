import React from "react";
import "./CourseOutcomes.css";

export default function CourseOutcomes() {
  return (
    <section className="outcomes-section">
      <div className="outcomes-container">

        {/* LEFT CONTENT */}
        <div className="outcomes-left">
          <span className="outcomes-badge">✨ Course Outcomes</span>

          <h2 className="outcomes-title">
            What You'll Achieve
          </h2>

          <p className="outcomes-subtitle">
            By the end of this course, you will be able to:
          </p>
        </div>

        {/* RIGHT LIST */}
        <div className="outcomes-right">
          <ul>
            <li>
              <span className="check">✔</span>
              Design and execute AI-driven marketing strategies for real
              business cases.
            </li>

            <li>
              <span className="check">✔</span>
              Integrate machine learning tools with digital platforms for
              smarter targeting and engagement.
            </li>

            <li>
              <span className="check">✔</span>
              Use AI analytics dashboards to track, predict, and enhance
              marketing ROI.
            </li>

            <li>
              <span className="check">✔</span>
              Confidently use tools like ChatGPT, Google Bard, Jasper, HubSpot
              AI, and SEMrush AI.
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
}
