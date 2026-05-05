import React, { useState } from "react";
import "./Testimonials.css";

const testimonials = [
  {
    text: "I recommend Tekspotedu 100%! The institute provides top-notch infrastructure, modern labs, and hands-on projects across the latest technologies.",
    name: "Raghavendra Deeraj",
    role: "Full Stack Java",
    rating: 5
  },
  {
    text: "This course exceeded my expectations! The hands-on projects were incredibly engaging and helped me easily understand complex DevOps concepts.",
    name: "Prudvi",
    role: "Gen AI",
    rating: 5
  },
  {
    text: "This course is best for young aspirants looking to enhance their careers in cloud technologies. I got placed in Tech M after completing an 8-month course.",
    name: "Shiva",
    role: "Master DevOps",
    rating: 5
  },
  {
    text: "Amazing mentors and industry-level projects. I gained real-world experience and improved my confidence in IT roles.",
    name: "Sneha",
    role: "AI Data Analyst",
    rating: 5
  },
  {
    text: "The institute helped me switch my career successfully. The support team and trainers are extremely knowledgeable.",
    name: "Rohit",
    role: "DevOps Engineer",
    rating: 5
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonial-section">
      <h2 className="heading">Hear From Our Learners</h2>

      <div className="card-wrapper">
        {Array(3)
          .fill(0)
          .map((_, i) => {
            const t = testimonials[(index + i) % testimonials.length];
            return (
              <div className="testimonial-card" key={i}>
                <p className="testimonial-text">{t.text}</p>

                <div className="rating">
                  {Array(t.rating)
                    .fill(0)
                    .map((_, i) => (
                      <span key={i}>⭐</span>
                    ))}
                  <span className="rating-value">{t.rating}</span>
                </div>

                <div className="person">
                  <h3>{t.name}</h3>
                  <p>{t.role}</p>
                </div>
              </div>
            );
          })}
      </div>

      {/* Navigation Buttons */}
      <div className="nav-buttons">
        <button className="btn prev" onClick={prev}>❮</button>
        <button className="btn next" onClick={next}>❯</button>
      </div>
    </section>
  );
}
