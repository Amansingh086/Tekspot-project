import React from "react";
import "./DevOpsCertificateSection.css";

export default function DevOpsCertificateSection() {
  return (
    <section className="devCert-wrapper">
      <div className="devCert-container">

        {/* LEFT CONTENT */}
        <div className="devCert-content">
          <h2>
            Become the DevOps <br />
            Engine Behind Innovation.
          </h2>

          <p className="devCert-subtitle">
            Earn a recognized “DevOps Engineering” Certificate upon successful
            completion.
          </p>

          <p className="devCert-description">
            This credential demonstrates your ability to design, automate, and
            manage modern CI/CD pipelines, cloud infrastructures, monitoring
            systems, and end-to-end DevOps workflows — helping you stand out in
            a rapidly evolving tech landscape.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="devCert-image">
          <img
            src="https://images.unsplash.com/photo-1603575448878-868a20723f5d?auto=format&fit=crop&w=900&q=80"
            alt="DevOps Certificate Sample"
          />
        </div>

      </div>
    </section>
  );
}
