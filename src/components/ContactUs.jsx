import React, { useState } from "react";
import "./ContactUs.css";

export default function ContactUs() {

  // 🔹 STATES (sirf data ke liye)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  // 🔹 SUBMIT HANDLER
  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://127.0.0.1:5000/contact-us", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        phone,
        subject,
        message,
      }),
    });

    const result = await response.json();
    alert(result.message);

    // optional: clear form
    setName("");
    setEmail("");
    setPhone("");
    setSubject("");
    setMessage("");
  };

  return (
    <section className="contact-section">
      <div className="contact-container">

        {/* LEFT INFO */}
        <div className="contact-info">
          <h2>Get In Touch.</h2>

          <div className="location">
            <h4>India - Hyderabad:</h4>
            <p>
              📍 5th Floor, Modern Profound Tech Park, White Field Rd,
              Whitefields, HITEC City, Kondapur, Hyderabad, Telangana 500081
            </p>
            <p>📞 +91-8374546816</p>
          </div>

          <hr />

          <div className="location">
            <h4>India - Bangalore:</h4>
            <p>
              📍 4th Floor, Chourasia Shreyas Building, No 51, 3rd Cross Rd,
              Aswath Nagar, Marathahalli, Bengaluru, Karnataka 560037
            </p>
            <p>📞 +91-8374546014</p>
            <p>✉️ info@tekspotedu.com</p>
          </div>

          <div className="socials">
            <span>f</span>
            <span>in</span>
            <span>📸</span>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <div className="two-inputs">
              <input
                type="email"
                placeholder="Enter Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            >
              <option value="">Select Subject</option>
              <option>Course Inquiry</option>
              <option>Admission</option>
              <option>Support</option>
            </select>

            <textarea
              placeholder="Write Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            ></textarea>

            <button type="submit">Submit</button>
          </form>
        </div>

      </div>
    </section>
  );
}


