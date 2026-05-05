import "./WhyChooseTekspot.css";

export default function WhyChooseTekspot() {
  const features = [
    {
      title: "Expert Mentors",
      desc: "Learn from industry veterans working in top tech companies.",
      icon: "https://img.icons8.com/fluency/48/graduation-cap.png"
    },
    {
      title: "Project-Based",
      desc: "Build 10+ real-world projects to showcase in your portfolio.",
      icon: "https://img.icons8.com/color/48/rocket.png"
    },
    {
      title: "Placement Support",
      desc: "Dedicated team to help you land your dream job.",
      icon: "https://img.icons8.com/fluency/48/briefcase.png"
    },
    {
      title: "Modern Tools",
      desc: "Master 25+ AI tools including ChatGPT, Claude, & Midjourney.",
      icon: "https://img.icons8.com/color/48/artificial-intelligence.png"
    },
    {
      title: "Prime Location",
      desc: "Located in Marathahalli, the heart of Bangalore's tech hub.",
      icon: "https://img.icons8.com/color/48/marker.png"
    },
    {
      title: "Hybrid Learning",
      desc: "Flexible offline and online batches for your convenience.",
      icon: "https://img.icons8.com/fluency/48/calendar.png"
    }
  ];

  return (
    <section className="why-section">

      <h2 className="why-title">Why Choose TekSpotEdu?</h2>
      <p className="why-subtitle">
        We don't just teach AI; we prepare you for the future of work with practical, hands-on experience.
      </p>

      <div className="why-grid">
        {features.map((item, index) => (
          <div className="why-card" key={index}>
            <img src={item.icon} alt={item.title} className="why-icon" />
            <h3 className="why-card-title">{item.title}</h3>
            <p className="why-card-desc">{item.desc}</p>
          </div>
        ))}
      </div>

    </section>
  );
}
