import React from "react";
import "./DevOpsRealTimeProjects.css";

export default function DevOpsRealTimeProjects() {
  const projects = [
    {
      title: "Application Management",
      desc:
        "Beginner project: Building and deploying applications using traditional scripting methods",
    },
    {
      title: "Infrastructure as Code (IAC) with Terraform",
      desc:
        "Multi-cloud IAC with Terraform on AWS, Google Cloud, and Azure Cloud",
    },
    {
      title: "CI/CD with Jenkins",
      desc:
        "Use Jenkins to easily build and deploy microservices written in Java, Python, and React",
    },
    {
      title: "Advanced AWS Cloud Services Training",
      desc:
        "Build & deploy multi-language microservices on AWS with high availability & scalability",
    },
    {
      title: "Managed Kubernetes Training",
      desc:
        "Containerized development and deployment using Kubernetes and Jenkins in your project.",
    },
  ];

  return (
    <section className="rtProjects-wrapper">
      <div className="rtProjects-container">

        {/* HEADER */}
        <div className="rtProjects-header">
          <h2>Learn By Working On 5 Real-time Projects</h2>
          <p>
            Gain practical experience in advanced courses, preparing for
            real-world challenges and boosting confidence for job interviews
          </p>
        </div>

        {/* CARDS */}
        <div className="rtProjects-grid">
          {projects.map((item, index) => (
            <div
              key={index}
              className={`rtProjects-card ${
                index >= 3 ? "rtProjects-bottom" : ""
              }`}
            >
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
