import React from "react";
import "./DevOpsBenefitsGrid.css";

export default function DevOpsBenefitsGrid() {
  const benefits = [
    {
      title: "Automate Software Delivery",
      desc:
        "Learn to automate and streamline software delivery from code to production.",
      icon: "🔗",
    },
    {
      title: "CI/CD Mastery",
      desc:
        "Build continuous integration and deployment pipelines using top industry tools.",
      icon: "🔁",
    },
    {
      title: "Infrastructure as Code (IaC)",
      desc:
        "Understand and implement Infrastructure as Code for consistent and scalable deployments.",
      icon: "⚙️",
    },
    {
      title: "Containerization & Orchestration",
      desc:
        "Gain practical exposure to Docker, Kubernetes, and cloud-native automation.",
      icon: "🧩",
    },
    {
      title: "Career-Ready Skills",
      desc:
        "Become job-ready for high-demand roles in DevOps, Cloud, and SRE engineering.",
      icon: "🎒",
    },
  ];

  return (
    <section className="devopsBenefits-wrap">
      <div className="devopsBenefits-container">

        <div className="devopsBenefits-header">
          <h2>Benefits of Learning DevOps</h2>
          <p>
            Master the tools and practices that enable faster, scalable, and
            reliable software delivery.
          </p>
        </div>

        <div className="devopsBenefits-grid">
          {benefits.map((item, index) => (
            <div
              key={index}
              className={`devopsBenefits-card ${
                index >= 3 ? "bottom-card" : ""
              }`}
            >
              <div className="devopsBenefits-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
