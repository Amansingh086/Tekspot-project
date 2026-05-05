import React from "react";
import "./DevOpsCareerMarquee.css";

export default function DevOpsCareerMarquee() {
  const roles = [
    "Platform Engineer",
    "CI/CD Specialist",
    "DevOps Engineer",
    "Cloud Infrastructure Engineer",
    "Site Reliability Engineer",
  ];

  return (
    <section className="careerMarquee-wrapper">
      <div className="careerMarquee-container">

        <h2>Career Path After the Course</h2>
        <p>
          Open doors to exciting roles in automation, cloud infrastructure,
          and software reliability engineering.
        </p>

        {/* MARQUEE */}
        <div className="careerMarquee-track">
          <div className="careerMarquee-move">
            {[...roles, ...roles].map((role, index) => (
              <div key={index} className="careerMarquee-pill">
                {role}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
