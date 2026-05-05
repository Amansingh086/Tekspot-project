
import React from "react";
import "./AdvancedCourses.css";

export default function AdvancedCourses() {
  const courses = [
    {
      title: "AI Data Analytics",
      subtitle: "Where data becomes discovery",
      companies: ["Sandisk", "General Electric", "Visa", "Teradata"],
      duration: "03 Months",
      batch: "03/11/2025",
      button: "View details",
      bg: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&auto=format&fit=crop&q=80",
    },

    {
      title: "Azure Data Engineer",
      subtitle: "Key Skill for Cloud Data Integration in 2026",
      companies: ["SAP", "Oracle", "Microsoft", "Cisco"],
      duration: "03 Months",
      batch: "01/12/2025",
      button: "Launching soon...",
      bg: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop&q=80",
    },

    {
      title: "AI Data Engineer",
      subtitle: "Fueling AI with Smarter Data Pipelines",
      companies: ["IBM", "Microsoft", "Google"],
      duration: "03 Months",
      batch: "03/11/2025",
      button: "Launching soon...",
      bg: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=1200&auto=format&fit=crop&q=80",
    },
  ];

  return (
    <section className="advancedSection">
      <div className="cardsContainer">
        {courses.map((course, index) => (
          <div className="courseCard" key={index}>
            
            {/* TOP SECTION */}
            <div
              className="cardTop"
              style={{ backgroundImage: `url(${course.bg})` }}
            >
              <p className="subtitle">{course.subtitle}</p>
              <h2 className="title">{course.title}</h2>

              <p className="companyLabel">Top hiring companies</p>

              <div className="companyNames">
                {course.companies.map((name, i) => (
                  <span key={i} className="companyText">
                    {name}
                  </span>
                ))}
              </div>
            </div>

            {/* BOTTOM SECTION */}
            <div className="cardBottom">
              <p className="info">
                ⏱ <span>Duration:</span> {course.duration}
              </p>
              <p className="info">
                📅 <span>Batch Start:</span> {course.batch}
              </p>

              <button
                className={
                  course.button === "View details"
                    ? "detailsBtn"
                    : "launchBtn"
                }
              >
                {course.button}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

