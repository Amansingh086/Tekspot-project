import "./CourseAudience.css";

function CourseAudience() {
  return (
    <section className="course-audience">
      <div className="audience-container">

        {/* LEFT CONTENT */}
        <div className="audience-left">
          <h2 className="audience-title">Who Is This Course For?</h2>

          <div className="audience-grid">

            {/* ITEM 1 */}
            <div className="audience-item">
              <div className="audience-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M6 20v-2a6 6 0 0 1 12 0v2" />
                </svg>
              </div>
              <h4>Students & Graduates</h4>
              <p>Seeking a career in AI-enhanced marketing roles</p>
            </div>

            {/* ITEM 2 */}
            <div className="audience-item">
              <div className="audience-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="9" cy="7" r="4" />
                  <circle cx="17" cy="7" r="4" />
                  <path d="M2 21v-2a5 5 0 0 1 5-5" />
                  <path d="M22 21v-2a5 5 0 0 0-5-5" />
                </svg>
              </div>
              <h4>Tech & Data Professionals</h4>
              <p>Exploring marketing automation and AI tools</p>
            </div>

            {/* ITEM 3 */}
            <div className="audience-item">
              <div className="audience-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 1v22" />
                  <path d="M5 8h14" />
                  <path d="M5 16h14" />
                </svg>
              </div>
              <h4>Entrepreneurs</h4>
              <p>Aiming to scale their business with smart digital automation</p>
            </div>

            {/* ITEM 4 */}
            <div className="audience-item">
              <div className="audience-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 3v18h18" />
                  <path d="M7 14l4-4 4 3 4-6" />
                </svg>
              </div>
              <h4>Marketing Professionals</h4>
              <p>Looking to upgrade their skills with AI-driven strategies</p>
            </div>

          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="audience-right">
          <h3>
            Get a <span>Free Consultation</span><br />
            Know if This Course Is Right<br/>
            for You
          </h3>

          <form className="audience-form">
            <input type="text" placeholder="Name" />
            <input type="text" placeholder="Phone No" />
            <input type="email" placeholder="Email ID" />

           <label className="audience-checkbox">
  <input
    type="checkbox"
    className="audience-checkbox-input"
  />

  <span className="audience-checkbox-text">
    By submitting this form, you consent to our
    <a href="#" className="audience-checkbox-link"> Terms of Use</a> & 
    <a href="#" className="audience-checkbox-link"> Privacy Policy</a>
    and to be contacted via Email / Call / WhatsApp / SMS.
  </span>
</label>

            <button type="submit">Book a Free Consultation</button>
          </form>
        </div>

      </div>
    </section>
  );
}

export default CourseAudience;

