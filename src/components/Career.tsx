import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> education
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Computer Applications</h4>
                <h5>PDM University</h5>
              </div>
              <h3>Oct 2022 – Aug 2025</h3>
            </div>
            <p>
              Completed a Bachelor of Computer Applications, with a foundation in programming,
              data structures and software development.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Prompt Engineer (Internship)</h4>
                <h5>YAL.ai (Remote)</h5>
              </div>
              <h3>Apr – Jun 2025</h3>
            </div>
            <p>
              Designed optimized prompts for ChatGPT workflows and automated tasks with 
              Python & Google Workspace APIs. Created Custom GPTs for internal workflows 
              and gained hands-on experience with VPS for automation scripting.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Associate (Full-time)</h4>
                <h5>YAL.ai (Remote)</h5>
              </div>
              <h3>Jul 2025 – May 2026</h3>
            </div>
            <p>
              Handled, cleaned and organized data for AI systems. Automated workflows with Python,
              Selenium, PyAutoGUI and Google Sheets, Docs and Drive. Worked with VPS and RDP environments.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role"><h4>Data Team Lead</h4><h5>YAL.ai (Remote)</h5></div>
              <h3>Jun 2026 – Present</h3>
            </div>
            <p>Lead a remote team of 60–70 members in AI data operations, building on hands-on experience in data processing, prompt engineering and Python automation.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
