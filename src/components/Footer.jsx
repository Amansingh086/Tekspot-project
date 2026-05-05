import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      {/* Top Section */}
      <div className="footer-top">

        {/* Left Column */}
        <div className="footer-left">
          <h2 className="footer-logo">
            tekspot<span className="edu">EDU</span>
          </h2>

          <p className="footer-text">
            Empowering learners with industry-focused,<br />
            job-ready skills to succeed in tomorrow’s career<br />
            landscape.
          </p>

          <p className="follow-title">FOLLOW US ON:</p>

          <div className="social-icons">

            {/* Facebook */}
            <a href="#" className="social-icon">
              <svg fill="#1877F2" width="28" height="28" viewBox="0 0 24 24">
                <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 5.02 3.66 9.19 8.44 9.93v-7.03H8.08v-2.9h2.36V9.41c0-2.33 1.38-3.62 3.5-3.62 1.01 0 2.07.18 2.07.18v2.28h-1.17c-1.15 0-1.51.71-1.51 1.44v1.73h2.57l-.41 2.9h-2.16V22c4.78-.74 8.44-4.91 8.44-9.93z"/>
              </svg>
            </a>

            {/* Instagram */}
            <a href="#" className="social-icon">
              <svg fill="#E4405F" width="28" height="28" viewBox="0 0 24 24">
                <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.9.2 2.4.4.6.2 1 .5 1.5 1 .5.5.8.9 1 1.5.2.5.3 1.2.4 2.4.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.9-.4 2.4-.2.6-.5 1-1 1.5-.5.5-.9.8-1.5 1-.5.2-1.2.3-2.4.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.9-.2-2.4-.4-.6-.2-1-.5-1.5-1-.5-.5-.8-.9-1-1.5-.2-.5-.3-1.2-.4-2.4C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.9.4-2.4.2-.6.5-1 1-1.5.5-.5.9-.8 1.5-1 .5-.2 1.2-.3 2.4-.4C8.4 2.2 8.8 2.2 12 2.2m0 2.2c-3.1 0-3.4 0-4.6.1-1 .1-1.6.2-2 .3-.5.2-.8.4-1.1.7-.3.3-.6.6-.7 1.1-.1.4-.2 1-.3 2-.1 1.2-.1 1.5-.1 4.6s0 3.4.1 4.6c.1 1 .2 1.6.3 2 .2.5.4.8.7 1.1.3.3.6.6 1.1.7.4.1 1 .2 2 .3 1.2.1 1.5.1 4.6.1s3.4 0 4.6-.1c1-.1 1.6-.2 2-.3.5-.2.8-.4 1.1-.7.3-.3.6-.6.7-1.1.1-.4.2-1 .3-2 .1-1.2.1-1.5.1-4.6s0-3.4-.1-4.6c-.1-1-.2-1.6-.3-2-.2-.5-.4-.8-.7-1.1-.3-.3-.6-.6-1.1-.7-.4-.1-1-.2-2-.3-1.2-.1-1.5-.1-4.6-.1zm0 3.3a4.5 4.5 0 110 9 4.5 4.5 0 010-9m0 7.3a2.8 2.8 0 100-5.6 2.8 2.8 0 000 5.6m4.7-7.8a1.1 1.1 0 110-2.2 1.1 1.1 0 010 2.2z"/>
              </svg>
            </a>

            {/* LinkedIn */}
            <a href="#" className="social-icon">
              <svg fill="#0A66C2" width="28" height="28" viewBox="0 0 24 24">
                <path d="M19 3A2.94 2.94 0 0122 6v12a2.94 2.94 0 01-3 3H6a2.94 2.94 0 01-3-3V6a2.94 2.94 0 013-3h13m-9.5 7H7v10h2.5V10m-.1-3a1.4 1.4 0 11-1.4-1.4 1.39 1.39 0 011.4 1.4M20 14.5c0-2.6-1.4-4-3.4-4a3 3 0 00-2.6 1.4V10H12v10h2.5v-5.3a2 2 0 012-2c1.3 0 1.5 1.1 1.5 2.2V20H20v-5.5z"/>
              </svg>
            </a>

            {/* YouTube */}
            <a href="#" className="social-icon">
              <svg fill="#FF0000" width="28" height="28" viewBox="0 0 24 24">
                <path d="M21.8 8s-.2-1.5-.8-2.1c-.7-.8-1.4-.8-1.8-.9C16.3 5 12 5 12 5h-.1s-4.3 0-7.2.9c-.4.1-1.1.1-1.8.9C2.2 6.5 2 8 2 8s-.2 1.7-.2 3.4v1.2C2 14.3 2 16 2 16s.2 1.5.8 2.1c.7.8 1.7.8 2.1.9 1.5.1 6.1.9 7.1.9 0 0 4.3 0 7.2-.9.4-.1 1.1-.1 1.8-.9.6-.6.8-2.1.8-2.1s.2-1.7.2-3.4v-1.2C22 9.7 21.8 8 21.8 8zM10 14.5V9.5l5 2.5-5 2.5z" />
              </svg>
            </a>

          </div>
        </div>

        {/* Middle Column */}
        <div className="footer-middle">
          <h3>Get in touch</h3>
          <p>
            <strong>Hyderabad:</strong><br />
            6th Floor, Bhaskar Empire, Plot No. 8, above Bank Of Baroda,<br />
            Whitefields, HITEC City, Kondapur,<br />
            Hyderabad, Telangana 500084.<br />
            Phone: <span className="phone">+91 8374546816</span><br />
            Email: <span className="email">info@tekspotedu.com</span>
          </p>
        </div>

        {/* Right Column */}
        <div className="footer-right">
          <h3>Bangalore:</h3>
          <p>
            4th Floor, Chourasia Shreyas Arcade, 3rd Main Cross Rd,<br />
            Aswath Nagar, Marathahalli, Bengaluru, Karnataka 560037.<br />
            Phone: <span className="phone">+91 8374546014</span>
          </p>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>© 2025 TekspotEDU. All Rights Reserved</p>

        <div className="footer-links">
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </footer>
  );
}
