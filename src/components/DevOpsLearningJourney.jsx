import React from "react";
import "./DevOpsLearningJourney.css";

export default function DevOpsLearningJourney() {
  const points = [
    "Why DevOps? (Business Drivers and Benefits)",
    "What is DevOps? (Core Principles and Culture)",
    "Agile and DevOps (Synergy and Differences)",
    "DevOps Lifecycle [Image of DevOps lifecycle]",
    "DevOps Market Trends and Adoption",
    "DevOps Delivery Pipeline",
    "DevOps Ecosystem & Use Cases",
    "Introduction to Virtualization",
    "Introduction to Cloud Computing",
  ];

  return (
    <section className="journeyDevOps-wrapper">
      <div className="journeyDevOps-container">

        {/* HEADER */}
        <div className="journeyDevOps-header">
          <h1>The journey of Learning DevOps</h1>
          <p>A Step-by-Step Path from Foundations to Launch</p>
        </div>

        {/* MAIN CONTENT */}
        <div className="journeyDevOps-layout">

          {/* LEFT MODULE LIST */}
          <div className="journeyDevOps-modules">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className={`journeyDevOps-module ${
                  i === 0 ? "active" : ""
                }`}
              >
                Module {i + 1}
              </div>
            ))}
          </div>

          {/* CENTER CONTENT */}
          <div className="journeyDevOps-content">
            <h2>DevOps Essentials: Why, What, and How</h2>

            <ul>
              {points.map((item, index) => (
                <li key={index}>
                  <span>✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT CTA */}
          <div className="journeyDevOps-cta">
            <h3>
              Talk to an Expert and Discover Why DevOps Skills Will Be in{" "}
              <span>High Demand by 2026</span>
            </h3>
            <button>Chat With us</button>
          </div>

        </div>
      </div>
    </section>
  );
}
