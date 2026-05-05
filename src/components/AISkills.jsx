import React from "react";
import "./AISkills.css";

export default function AISkills() {
  const programmingSkills = [
    {
      icon: "</>",
      text:
        "Python for Analytics: Pandas, NumPy, Matplotlib, Seaborn",
    },
    {
      icon: "ƒ",
      text:
        "R Fundamentals: dplyr, ggplot2, Data Manipulation",
    },
    {
      icon: "⚙️",
      text: "Machine Learning Algorithms",
    },
    {
      icon: "🧠",
      text: "NLP and AI Concepts",
    },
  ];

  const statsSkills = [
    {
      icon: "∑",
      text: "Descriptive and Inferential Statistics",
    },
    {
      icon: "📈",
      text: "Probability and Distributions",
    },
    {
      icon: "∑",
      text: "Hypothesis Testing, ANOVA, Chi-Square",
    },
    {
      icon: "📉",
      text: "Correlation and Regression Analysis",
    },
  ];

  return (
    <section className="ai-skills-section">
      <div className="ai-container">

        <h2 className="section-heading">Programming & AI Skills</h2>

        <div className="skills-grid">
          {programmingSkills.map((item, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">{item.icon}</div>
              <p className="skill-text">{item.text}</p>
            </div>
          ))}
        </div>

        <h2 className="section-heading second-heading">
          Statistical Foundation
        </h2>

        <div className="skills-grid">
          {statsSkills.map((item, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">{item.icon}</div>
              <p className="skill-text">{item.text}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
