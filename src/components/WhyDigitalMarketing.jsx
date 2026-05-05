import React, { useState } from "react";
import "./WhyDigitalMarketing.css";

/* 🔹 TOAST IMPORTS (ADDED) */
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function WhyDigitalMarketing() {

  // 🔹 STATES
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  // 🔹 SUBMIT HANDLER
  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://127.0.0.1:5000/book-consultation", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name,
        phone: phone,
        email: email,
      }),
    });

    const result = await response.json();

    /* 🔹 ALERT REMOVED → TOAST ADDED */
    toast.success(result.message);

    // optional: clear form
    setName("");
    setPhone("");
    setEmail("");
  };

  return (
    <section className="wdm-section">
      <div className="wdm-container">

        {/* LEFT CONTENT */}
        <div className="wdm-left">
          <h2 className="wdm-title">
            Why Digital Marketing is-on demand
          </h2>

          <div className="wdm-cards">
            <div className="wdm-card">
              <div className="wdm-icon">⚙</div>
              <h3>AI-Driven Decision Making</h3>
              <p>
                AI transforms raw data into actionable insights, helping marketers make faster
                and smarter decisions.
              </p>
            </div>

            <div className="wdm-card">
              <div className="wdm-icon">⚙</div>
              <h3>Hyper-Personalized Customer Experiences</h3>
              <p>
                Modern marketing thrives on personalization using AI-Data Analytics.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="wdm-form-box">
          <h3>
            Get a <span>Free Consultation</span> to<br />
            Know if This Course Is Right for You
          </h3>

          {/* 🔹 FORM */}
          <form className="wdm-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="tel"
              placeholder="Phone No"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email ID"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
<label className="wdm-checkbox">
  <input
    type="checkbox"
    required
    className="wdm-checkbox-input"
  />

  <span className="wdm-checkbox-text">
    By submitting this form, you consent and agree to be contacted by us via
    Email / Call / WhatsApp / SMS.
    <a href="#" className="wdm-link"> Terms of Use</a> &
    <a href="#" className="wdm-link"> Privacy Policy</a>
  </span>
</label>

            

            <button type="submit">
              Book a Free Consultation
            </button>
          </form>
        </div>

      </div>

      {/* 🔹 TOAST CONTAINER (ADDED) */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        closeOnClick
        pauseOnHover
      />
    </section>
  );
}


