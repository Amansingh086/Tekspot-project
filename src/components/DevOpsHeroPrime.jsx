import React from "react";
import "./DevOpsHeroPrime.css";

export default function DevOpsHeroPrime() {
  return (
    <section className="devopsPrime-wrapper">
      <div className="devopsPrime-container">

        {/* LEFT CONTENT */}
        <div className="devopsPrime-left">

          <div className="devopsPrime-badges">
            <span className="devopsPrime-badge">⏱ 12 Weeks</span>
            <span className="devopsPrime-badge">
              Hands-on Labs & Real-World Projects
            </span>
          </div>

          <h1 className="devopsPrime-title">
            Master DevOps with{" "}
            <span className="aws">aws</span>{" "}
            <span className="azure">Azure</span>
          </h1>

          <ul className="devopsPrime-points">
            <li>
              Build essential DevOps skills, including automation and cloud deployment.
            </li>
            <li>
              Learn the DevOps practices top companies trust, from automation to scalable cloud delivery.
            </li>
            <li>
              Get industry-ready with practical DevOps skills in automation and cloud operations.
            </li>
          </ul>

          <div className="devopsPrime-actions">
            <button className="devopsPrime-cta">
              Start your journey today
            </button>

            <div className="devopsPrime-stats">
              <div>
                <h3>1000+</h3>
                <p>Learners Enrolled</p>
              </div>
              <div>
                <h3>20 LPA</h3>
                <p>Average CTC Secured</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="devopsPrime-right">
          <img
            src="https://images.unsplash.com/photo-1603575448878-868a20723f5d"
            alt="DevOps Engineer"
          />
        </div>

      </div>
    </section>
  );
}
