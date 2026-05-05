import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [openCourses, setOpenCourses] = useState(false);
  const [openEnroll, setOpenEnroll] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* LOGO */}
        <div className="logo-wrapper">
          <div className="logo-row">
            <span className="logo-dark">tekspot</span>
            <span className="logo-green">EDU</span>
          </div>
          <p className="logo-subtitle">Master the skills that matter</p>
        </div>

        {/* DESKTOP NAV */}
        <nav className="nav-menu">
          <a className="active" onClick={() => navigate("/")}>Home</a>

          <div
            className="dropdown"
            onMouseEnter={() => setOpenCourses(true)}
            onMouseLeave={() => setOpenCourses(false)}
          >
            <span className="nav-text dropdown-toggle">Our Courses ▾</span>
            {openCourses && (
              <div className="dropdown-menu">
                <a onClick={() => navigate("/courses/digital-marketing-ai")}>
                  Digital Marketing with AI
                </a>

                <a onClick={() => navigate("/courses/generative-ai")}>
                  Master Generative AI Online
                </a>

                <a onClick={() => navigate("/courses/data-analytics")}>
                  AI Data Analytics
                </a>

                <a onClick={() => navigate("/courses/devops")}>
                  Master DevOps Online
                </a>
              </div>
            )}
          </div>

          <div
            className="dropdown"
            onMouseEnter={() => setOpenEnroll(true)}
            onMouseLeave={() => setOpenEnroll(false)}
          >
            <span className="nav-text dropdown-toggle">Enroll Now ▾</span>
            {openEnroll && (
              <div className="dropdown-menu phone-menu">
                <p className="city">Hyderabad:</p>
                <p className="phone">📞 +91-8374546816</p>
                <p className="city">Bangalore:</p>
                <p className="phone">📞 +91-8374546014</p>
              </div>
            )}
          </div>

          <a className="nav-text">Instructor</a>
        </nav>

        {/* DESKTOP BUTTONS */}
        <div className="right-buttons">
          <button className="btn-green" onClick={() => navigate("/ai-institute")}>
            AI Institute
          </button>
          <button className="btn-green1" onClick={() => navigate("/Contact")}>
            Contact
          </button>
        </div>

        {/* HAMBURGER */}
        <div className="hamburger" onClick={() => setMobileMenu(true)}>
          ☰
        </div>

        {/* MOBILE MENU */}
        {mobileMenu && (
          <div className="mobile-menu">
            <span className="close" onClick={() => setMobileMenu(false)}>×</span>

            <a onClick={() => { navigate("/"); setMobileMenu(false); }}>
              Home
            </a>

            <div className="mobile-section">
              <p className="mobile-title">Our Courses</p>

              <a onClick={() => navigate("/courses/digital-marketing-ai")}>
                Digital Marketing with AI
              </a>

              <a onClick={() => navigate("/courses/generative-ai")}>
                Master Generative AI Online
              </a>

              <a onClick={() => navigate("/courses/data-analytics")}>
                AI Data Analytics
              </a>

              <a onClick={() => navigate("/courses/devops")}>
                Master DevOps Online
              </a>
            </div>

            <div className="mobile-section">
              <p className="mobile-title">Enroll Now</p>
              <p className="city">Hyderabad:</p>
              <p className="phone">📞 +91-8374546816</p>
              <p className="city">Bangalore:</p>
              <p className="phone">📞 +91-8374546014</p>
            </div>
          </div>
        )}

      </div>
    </header>
  );
}




