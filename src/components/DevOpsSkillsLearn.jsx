import React from "react";
import "./DevOpsSkillsLearn.css";

const Icon = ({ type }) => {
  switch (type) {
    case "pipeline":
      return (
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="7" height="7" rx="2" />
          <rect x="14" y="14" width="7" height="7" rx="2" />
          <path d="M10 7h4v10h-4" />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none">
          <circle cx="6" cy="6" r="3" />
          <circle cx="18" cy="6" r="3" />
          <circle cx="12" cy="18" r="3" />
          <path d="M6 9v3l6 6 6-6V9" />
        </svg>
      );

    case "cloud":
      return (
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M6 18h11a4 4 0 0 0 0-8 6 6 0 0 0-11-2A4 4 0 0 0 6 18z" />
        </svg>
      );

    case "docker":
      return (
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="3" y="10" width="4" height="4" />
          <rect x="8" y="10" width="4" height="4" />
          <rect x="13" y="10" width="4" height="4" />
          <path d="M4 14c0 4 3 6 8 6s8-2 8-6" />
        </svg>
      );

    case "k8s":
      return (
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="5" y="5" width="14" height="14" rx="3" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );

    case "iac":
      return (
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M4 7h16M4 12h16M4 17h16" />
          <circle cx="8" cy="7" r="1" />
          <circle cx="14" cy="12" r="1" />
          <circle cx="10" cy="17" r="1" />
        </svg>
      );

    case "monitor":
      return (
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M7 20h10" />
        </svg>
      );

    case "script":
      return (
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M8 9l-4 3 4 3M16 9l4 3-4 3" />
        </svg>
      );

    default:
      return null;
  }
};

export default function DevOpsSkillsLearn() {
  const skills = [
    { title: "CI/CD Pipeline Creation", icon: "pipeline" },
    { title: "Version Control with Git & GitHub", icon: "git" },
    { title: "Cloud Deployment (AWS, Azure, or GCP)", icon: "cloud" },
    { title: "Containerization with Docker", icon: "docker" },
    { title: "Kubernetes Orchestration", icon: "k8s" },
    { title: "Infrastructure as Code (Terraform, Ansible)", icon: "iac" },
    { title: "Monitoring & Logging (Prometheus, Grafana)", icon: "monitor" },
    { title: "Scripting (Bash / Python for Automation)", icon: "script" },
  ];

  return (
    <section className="devopsSkills-wrapper">
      <div className="devopsSkills-container">

        <div className="devopsSkills-header">
          <h2>Skills You Will Learn</h2>
          <p>
            Comprehensive training in the most in-demand AI and data skills.
          </p>
        </div>

        <div className="devopsSkills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="devopsSkills-card">
              <div className="devopsSkills-icon">
                <Icon type={skill.icon} />
              </div>
              <h3>{skill.title}</h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
