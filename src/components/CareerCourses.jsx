import React, { useEffect, useRef } from "react";
import "./CareerCourses.css";

export default function CareerCourses() {

  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {

          /* RESET + RESTART ANIMATION CLASSES */
          const heading = section.querySelector(".ccPrime-heading");
          const subheading = section.querySelector(".ccPrime-subheading");
          const cards = section.querySelectorAll(".ccPrime-card");

          heading.classList.remove("ccPrime-animate-heading");
          subheading.classList.remove("ccPrime-animate-subheading");
          cards.forEach(c => c.classList.remove("ccPrime-animate-card"));

          // Force reflow to restart animation
          void heading.offsetWidth;
          void subheading.offsetWidth;
          cards.forEach(c => void c.offsetWidth);

          heading.classList.add("ccPrime-animate-heading");
          subheading.classList.add("ccPrime-animate-subheading");
          cards.forEach(c => c.classList.add("ccPrime-animate-card"));
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const courses = [
    {
      title: "Generative AI",
      subtitle: "Learn to Create AI-Driven Applications",
      companies: [
        "https://upload.wikimedia.org/wikipedia/commons/2/27/Salesforce_logo.svg",
        "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg",
        "https://upload.wikimedia.org/wikipedia/commons/4/4f/Microsoft_logo.svg",
        "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      ],
      duration: "05 Months",
      batch: "02/01/2026",
      bg: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=1200"
    },

    {
      title: "AI Digital Marketing",
      subtitle: "Automating Campaigns Using AI Tools",
      companies: [
        "https://upload.wikimedia.org/wikipedia/commons/5/54/Uber_logo_2018.svg",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Airbnb_Logo_Bélo.svg/2560px-Airbnb_Logo_Bélo.svg.png",
        "https://upload.wikimedia.org/wikipedia/commons/1/1d/Redington_logo.png",
      ],
      duration: "04 Months",
      batch: "05/12/2025",
      bg: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200"
    },

    {
      title: "Master DevOps",
      subtitle: "Building Agile and Scalable Systems",
      companies: [
        "https://upload.wikimedia.org/wikipedia/commons/2/20/Deloitte_logo.png",
        "https://upload.wikimedia.org/wikipedia/commons/1/19/CGI_logo.svg",
        "https://upload.wikimedia.org/wikipedia/commons/1/1b/Genpact_logo.svg",
        "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
      ],
      duration: "05 Months",
      batch: "12/12/2025",
      bg: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200"
    },
  ];

  return (
    <section className="ccPrime-section" ref={sectionRef}>

      <h1 className="ccPrime-heading ccPrime-animate-heading">
        Upgrade Your Career
      </h1>

      <p className="ccPrime-subheading ccPrime-animate-subheading">
        With Industry-Ready Courses
      </p>

      <div className="ccPrime-cards">
        {courses.map((course, index) => (
          <div className="ccPrime-card ccPrime-animate-card" key={index}>

            <div
              className="ccPrime-cardTop"
              style={{ backgroundImage: `url(${course.bg})` }}
            >
              <p className="ccPrime-subtitle">{course.subtitle}</p>
              <h2 className="ccPrime-title">{course.title}</h2>

              <p className="ccPrime-companiesTitle">
                Top hiring companies
              </p>

              <div className="ccPrime-companies">
                {course.companies.map((logo, i) => (
                  <img key={i} src={logo} alt="company" />
                ))}
              </div>
            </div>

            <div className="ccPrime-cardBottom">
              <p className="ccPrime-info">
                <span>⏱ Duration:</span> {course.duration}
              </p>
              <p className="ccPrime-info">
                <span>📅 Batch Start:</span> {course.batch}
              </p>

              <button className="ccPrime-detailsBtn">
                View details
              </button>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}


