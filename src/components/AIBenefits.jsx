import React from "react";
import "./AIBenefits.css";

export default function AIBenefits() {
  return (
    <section className="ai-benefits">
      <div className="ai-container">
        {/* HEADER */}
        <h2 className="ai-title">
          Benefits of Learning AI in Digital Marketing
        </h2>
        <p className="ai-subtitle">
          Master AI tools and strategies reshaping the digital marketing industry.
        </p>

        {/* CARDS */}
        <div className="ai-grid">
          <div className="ai-card">
            <div className="ai-icon">🧠</div>
            <h3>AI-Driven Decision Making</h3>
            <p>
              Understand how AI transforms marketing decisions — from predictive
              analytics to personalization.
            </p>
          </div>

          {/* ACTIVE / CENTER CARD */}
          <div className="ai-card ai-card-active">
            <div className="ai-icon white">⚡</div>
            <h3>Marketing Automation</h3>
            <p>
              Learn to automate marketing workflows using leading AI tools.
            </p>
          </div>

          <div className="ai-card">
            <div className="ai-icon">🎯</div>
            <h3>Campaign Optimization</h3>
            <p>
              Gain hands-on experience in campaign optimization, ad targeting,
              and content generation.
            </p>
          </div>

          <div className="ai-card">
            <div className="ai-icon">📊</div>
            <h3>Data Analytics</h3>
            <p>
              Build confidence to analyze consumer data and extract actionable
              insights.
            </p>
          </div>

          <div className="ai-card">
            <div className="ai-icon">💼</div>
            <h3>Career Acceleration</h3>
            <p>
              Strengthen your career opportunities in the fast-evolving AI-driven
              marketing landscape.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
