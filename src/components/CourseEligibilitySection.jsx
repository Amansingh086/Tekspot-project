import React from "react";
import "./CourseEligibilitySection.css";

export default function CourseEligibilitySection() {
  return (
    <section className="eligibility-wrapper">
      <div className="eligibility-layout">

        {/* LEFT CONTENT */}
        <div className="eligibility-content">
          <h2 className="eligibility-title">
            Who Is This Course For?
          </h2>

          <div className="eligibility-grid">

            <div className="eligibility-box">
              <div className="eligibility-icon">👥</div>
              <h4>BPO & KPO Professionals</h4>
              <ul>
                <li>Experience in process-driven environments</li>
                <li>Familiarity with data handling and reporting</li>
                <li>Strong communication skills for presenting insights</li>
              </ul>
            </div>

            <div className="eligibility-box">
              <div className="eligibility-icon">👤</div>
              <h4>Fresh Talent from Any Stream</h4>
              <ul>
                <li>Demonstrated analytical and logical thinking abilities</li>
                <li>Eager to learn and adapt to data technologies</li>
                <li>Problem-solving mindset with attention to detail</li>
              </ul>
            </div>

            <div className="eligibility-box">
              <div className="eligibility-icon">👥</div>
              <h4>Finance & Accounting Professionals</h4>
              <ul>
                <li>Comfortable working with numbers and financial data</li>
                <li>Experience in data accuracy and compliance</li>
                <li>Natural transition to broader analytical roles</li>
              </ul>
            </div>

            <div className="eligibility-box">
              <div className="eligibility-icon">👤</div>
              <h4>Management Professionals</h4>
              <ul>
                <li>Strategic thinking and decision-making experience</li>
                <li>Understanding of business metrics and KPIs</li>
                <li>Ready to enhance leadership with data-driven insights</li>
              </ul>
            </div>

          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="eligibility-formCard">
          <h3>
            Get a <span>Free Consultation</span> to Know if This Course Is Right for You
          </h3>

          <form>
            <input type="text" placeholder="Name" />
            <input type="tel" placeholder="Phone No" />
            <input type="email" placeholder="Email ID" />

            <label className="eligibility-consent">
              <input type="checkbox" />
              <span>
                By submitting this form, you consent to our
                <strong> Terms of Use </strong> & <strong> Privacy Policy </strong>
                and to be contacted via Email / Call / WhatsApp / SMS.
              </span>
            </label>

            <button type="submit">
              Book a Free Consultation
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
