import React from "react";
import "./DreamCourses.css";

export default function DreamCourses() {
  const dreamList = [
    {
      subtitle: "Advanced Program for AI and Machine Learning",
      title: "AI & Data Science",
      companies: ["IBM", "Microsoft", "Google"],
      duration: "06 Months",
      batch: "15/12/2025",
      button: "Launching soon...",
      bg: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=1200",
    },

    {
      subtitle: "End-to-End Web and API Development",
      title: "Full Stack Python",
      companies: ["Salesforce", "Flipkart", "Oracle", "Adobe"],
      duration: "06 Months",
      batch: "28/12/2025",
      button: "Launching soon...",
      bg: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200",
    },

    {
      subtitle: "From Frontend to Backend Development",
      title: "Full Stack Java",
      companies: ["Cisco", "IBM", "Microsoft", "Google"],
      duration: "06 Months",
      batch: "20/12/2025",
      button: "Launching soon...",
      bg: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200",
    },
  ];

  return (
    <section className="dream-section">
      <div className="dream-wrapper">

        {dreamList.map((c, i) => (
          <div className="dream-card" key={i}>
            
            {/* TOP SECTION */}
            <div
              className="dream-card-top"
              style={{ backgroundImage: `url(${c.bg})` }}
            >
              <p className="dream-subtitle">{c.subtitle}</p>
              <h2 className="dream-title">{c.title}</h2>

              <p className="dream-company-header">Top hiring companies</p>

              <div className="dream-company-row">
                {c.companies.map((name, idx) => (
                  <span key={idx} className="dream-company-text">
                    {name}
                  </span>
                ))}
              </div>
            </div>

            {/* BOTTOM SECTION */}
            <div className="dream-bottom">
              <p className="dream-info">
                ⏱ <span>Duration:</span> {c.duration}
              </p>

              <p className="dream-info">
                📅 <span>Batch Start:</span> {c.batch}
              </p>

              <button className="dream-btn">{c.button}</button>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}
