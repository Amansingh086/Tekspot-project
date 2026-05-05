import React from "react";
import "./Skills.css";

export default function Skills() {
  const skills = [
    {
      icon: "📄",
      title:
        "Excel: Functions, Lookups, Data Validation, Pivot Tables, Dashboards",
    },
    {
      icon: "∑",
      title: "Power Query, Power Pivot, VBA & Macros",
    },
    {
      icon: "🗄️",
      title:
        "MySQL: DDL, DML, Joins, Views, Triggers, Window Functions",
    },
    {
      icon: "📊",
      title:
        "Tableau: Charts, LODs, Calculations, Parameters, Dashboards",
    },
  ];

  return (
    <section className="skills-section">
      <div className="skills-container">
        <h2 className="skills-title">Skills You Will Learn</h2>
        <p className="skills-subtitle">
          Comprehensive training in the most in-demand AI and data skills.
        </p>

        <h3 className="skills-heading">Core Data Analytics Skills</h3>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">{skill.icon}</div>
              <p className="skill-text">{skill.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
