import React, { useState } from "react";
import "./FAQ.css";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "Who can join TekspotEDU?",
      answer:
        "Anyone! Whether you're a student, professional, or lifelong learner, TekspotEDU offers programs tailored to different skill levels—from beginners to advanced learners."
    },
    {
      question: "What kind of courses does TekspotEDU offer?",
      answer:
        "We offer a wide range of courses including Full Stack Development, DevOps, AI, Data Science, Cloud Computing, and more."
    },
    {
      question: "How is TekspotEDU different from other e-learning platforms?",
      answer:
        "We provide real-time interactive learning, hands-on projects, expert mentors, and industry-aligned content designed to help learners succeed."
    },
    {
      question: "Can I learn at my own pace?",
      answer:
        "Yes! All courses are designed so you can learn anytime, from anywhere, at your comfort and pace."
    },
    {
      question: "Will I get a certificate after completing a course?",
      answer:
        "Yes! You receive an industry-recognized certificate after successful completion of any course."
    },
    {
      question: "How do I get support if I face issues?",
      answer:
        "You can reach out via our support portal, email, or WhatsApp. Our team is available to help you quickly."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <h2 className="faq-title">Frequently Asked Questions.</h2>

      <div className="faq-container">
        {faqData.map((faq, index) => (
          <div className="faq-item" key={index}>
            <button
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              <span>{faq.question}</span>

              <span className={`arrow ${openIndex === index ? "open" : ""}`}>
                ▼
              </span>
            </button>

            {openIndex === index && (
              <p className="faq-answer">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
