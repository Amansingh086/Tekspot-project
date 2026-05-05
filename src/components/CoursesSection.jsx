import React, { useEffect, useRef } from "react";
import "./CoursesSection.css";

export default function CoursesSection() {

  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          
          // RESET animation classes so they restart
          const headings = section.querySelectorAll(".main-heading");
          const subtitle = section.querySelector(".sub-heading");
          const cards = section.querySelectorAll(".course-card");

          headings.forEach(h => {
            h.classList.remove("animate-heading");
            void h.offsetWidth;
            h.classList.add("animate-heading");
          });

          subtitle.classList.remove("animate-subheading");
          void subtitle.offsetWidth;
          subtitle.classList.add("animate-subheading");

          cards.forEach(c => {
            c.classList.remove("animate-card");
            void c.offsetWidth;
            c.classList.add("animate-card");
          });
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const courses = [
    { title: "Generative AI", salary: "Average salary - 20 LPA" },
    { title: "AI Digital Marketing", salary: "Average salary - 15 LPA" },
    { title: "DevOps", salary: "Average salary - 20 LPA" },
    { title: "AI Data Analytics", salary: "Average salary - 25 LPA" },
  ];

  return (
    <section className="courses-section" ref={sectionRef}>

      <h2 className="main-heading animate-heading">Your Next Promotion</h2>
      <h2 className="main-heading animate-heading">Depends On Skills You Don't Have Yet</h2>

      <p className="sub-heading animate-subheading">Top High Demand Courses</p>

      <div className="courses-container">
        {courses.map((course, index) => (
          <div className="course-card animate-card" key={index}>
            
            <div className="course-icon">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/748/748073.png"
                alt="icon"
              />
            </div>

            <h3 className="course-title">{course.title}</h3>
            <p className="course-salary">{course.salary}</p>
          </div>
        ))}
      </div>

    </section>
  );
}

