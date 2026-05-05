import React from "react";
import "./SkillsSection.css";

export default function SkillsSection() {
  const skills = [
    {
      text: "AI-Powered Campaign Optimization",
      icon: (
        <>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
        </>
      ),
    },
    {
      text: "Generative AI for Content & Copywriting",
      icon: (
        <path d="M21 15a4 4 0 0 1-4 4H7l-4 4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
      ),
    },
    {
      text: "SEO Automation & Predictive Analytics",
      icon: (
        <>
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </>
      ),
    },
    {
      text: "Social Media AI Tools & Sentiment Analysis",
      icon: (
        <>
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.6" y1="13.5" x2="15.4" y2="17.5" />
          <line x1="15.4" y1="6.5" x2="8.6" y2="10.5" />
        </>
      ),
    },
    {
      text: "Customer Journey Mapping with AI Insights",
      icon: (
        <>
          <circle cx="9" cy="7" r="4" />
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        </>
      ),
    },
    {
      text: "Marketing Data Visualization",
      icon: (
        <>
          <line x1="4" y1="20" x2="4" y2="10" />
          <line x1="10" y1="20" x2="10" y2="4" />
          <line x1="16" y1="20" x2="16" y2="14" />
        </>
      ),
    },
    {
      text: "AI-Driven A/B Testing and Ad Tracking",
      icon: <polyline points="4 14 8 10 12 14 20 6" />,
    },
  ];

  return (
    <section className="skills-section">
      <h2 className="skills-title">Skills You Will Learn</h2>
      <p className="skills-subtitle">
        Build expertise in AI-powered marketing, analytics, and automation.
      </p>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="icon">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {skill.icon}
              </svg>
            </div>
            <p>{skill.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

