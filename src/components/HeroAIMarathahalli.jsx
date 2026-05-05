import "./HeroAIMarathahalli.css";

export default function HeroAIMarathahalli() {
  return (
    <section className="ai-hero-section">

      {/* LEFT SECTION */}
      <div className="ai-left">

        {/* Badge */}
        <div className="ai-badge">
          🚀 New Batches Starting Soon
        </div>

        {/* Heading */}
        <h1 className="ai-title">
          Best AI Institute in <br />
          <span>Marathahalli</span>
        </h1>

        {/* Subtitle */}
        <p className="ai-subtext">
          Master Gen AI, LLMs & Automation. Advance your career with hands-on 
          training from industry experts.
        </p>

        {/* CTA Button */}
        <button className="ai-enroll-btn">
          Enroll Now →
        </button>

        {/* Features */}
        <div className="ai-features">
          <p>✔ 100% Placement Support</p>
          <p>✔ Industry Experts</p>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="ai-right">
        <div className="ai-image-card">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80"


            alt="AI Student"
            className="ai-main-image"
          />
        </div>

        <p className="ai-students">
          👥 500+ Students Trained
        </p>
      </div>
    </section>
  );
}
