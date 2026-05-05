import "./AIMLCourses.css";

export default function AIMLCourses() {
  const courses = [
    {
      icon: "https://img.icons8.com/color/48/artificial-intelligence.png",
      title: "Generative AI & LLM Certification",
      desc: "Master ChatGPT, Claude, Gemini, Midjourney. Fine-tune LLMs & build RAG systems. 10+ industry projects."
    },
    {
      icon: "https://img.icons8.com/color/48/combo-chart.png",
      title: "Data Analytics with AI Tools",
      desc: "Excel, Power BI, Python + AI automation. Transform data into stories with AI-driven insights.",
      highlight: true   // adds blue top border
    },
    {
      icon: "https://img.icons8.com/color/48/engineering.png",
      title: "DevOps + AI Integration",
      desc: "Kubernetes, Docker, Jenkins + AI-based automation. The future of CI/CD pipelines."
    },
    {
      icon: "https://img.icons8.com/color/48/source-code.png",
      title: "Full Stack AI Developer",
      desc: "MERN + GenAI + API integration. Build the next generation of intelligent web applications."
    }
  ];

  return (
    <section className="aiml-section">
      <div className="aiml-header">
        <span className="aiml-tag">Our Programs</span>
        <h2 className="aiml-title">AI & Machine Learning Courses</h2>
        <p className="aiml-subtitle">
          Comprehensive curriculum designed to take you from beginner to expert.
        </p>

        <button className="aiml-view-btn">View All Courses</button>
      </div>

      <div className="aiml-grid">
        {courses.map((course, idx) => (
          <div
            className={`aiml-card ${course.highlight ? "highlight" : ""}`}
            key={idx}
          >
            <img src={course.icon} alt={course.title} className="aiml-icon" />

            <h3 className="aiml-card-title">{course.title}</h3>
            <p className="aiml-card-desc">{course.desc}</p>

            <a href="#" className="aiml-learn-more">
              Learn More →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
