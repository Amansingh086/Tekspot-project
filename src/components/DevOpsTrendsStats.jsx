import React from "react";
import "./DevOpsTrendsStats.css";

export default function DevOpsTrendsStats() {
  return (
    <section className="devopsStats-wrapper">
      <div className="devopsStats-container">

        {/* HEADER */}
        <div className="devopsStats-header">
          <h2>DevOps Industry Trends</h2>
          <p>
            DevOps is expected to significantly expand in the upcoming years,
            with a projected yearly growth rate of <strong>25%</strong> from
            2024 to 2032. As per <span>N-ix</span>, Integrating AI and ML into the
            software development life cycle is the primary catalyst for this
            growth.
          </p>
        </div>

        {/* STATS CARDS */}
        <div className="devopsStats-grid">

          <div className="devopsStats-card">
            <div className="devopsStats-icon">📊</div>
            <h3>20.5% CAGR</h3>
            <p className="devopsStats-title">Predicted Market Growth</p>
            <span>Source: Market.us</span>
          </div>

          <div className="devopsStats-card">
            <div className="devopsStats-icon">💰</div>
            <h3>$138K</h3>
            <p className="devopsStats-title">
              The Average Annual Salary Of A DevOps Professional In The U.S.
            </p>
            <span>Source: Glassdoor</span>
          </div>

          <div className="devopsStats-card">
            <div className="devopsStats-icon">🏢</div>
            <h3>$57.3 Billion</h3>
            <p className="devopsStats-title">
              Forecasted DevOps Market Size By 2032
            </p>
            <span>Source: Market.us</span>
          </div>

        </div>

      </div>
    </section>
  );
}
