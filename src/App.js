import "./App.css";
  import myPhoto from "./muskan.png";
function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <h2>Pandit Muskan Sharma</h2>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#research">Research</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

   
<section className="hero">
  <div className="hero-left"></div>

  <div className="hero-right">
    <h1>Pandit Muskan Sharma</h1>

    <div className="badges">
      <span>🏆 IEEE Author</span>
      <span>💼 Infosys Intern</span>
    </div>

    <p>
     <p>
Recent MCA graduate, IEEE Published Researcher, and aspiring Software
Engineer passionate about developing innovative web applications,
exploring emerging technologies, and delivering solutions that make
a meaningful impact.
</p>
    </p>

    <a href="#projects" className="btn">
      View Projects
    </a>
      <a
    href="/Muskan_Resume.pdf"
    download
    className="btn resume-btn"
  >
    📄 Download Resume
  </a>
  </div>
</section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
         <p>
Recent MCA graduate and IEEE published researcher with hands-on
experience in MERN Stack Development, Java, SQL, and Machine Learning.
Passionate about creating impactful software solutions and currently
seeking opportunities as a Software Developer.
</p>
        </p>
      </section>

      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="cards">
          <div className="card">
            <h3>Frontend</h3>
            <p>React.js, JavaScript, HTML, CSS, Bootstrap</p>
          </div>

          <div className="card">
            <h3>Backend</h3>
            <p>Node.js, Express.js, MongoDB, SQL</p>
          </div>

          <div className="card">
            <h3>Programming</h3>
            <p>Java, Python, C, DSA, Python</p>
          </div>

          <div className="card">
            <h3>Tools</h3>
            <p>Git, GitHub, VS Code, Postman,Goggle Colab</p>
          </div>
        </div>
      </section>

      <section id="experience" className="section">
        <h2>Experience</h2>

        <div className="card">
          <h3>Infosys Internship</h3>
          <p>
            Worked on MERN Stack Development and developed a Job Portal for
            Internal Hiring. Applied OOP concepts, SQL and full-stack
            development practices.
          </p>
        </div>

        <div className="card">
          <h3>Wipro Java Training</h3>
          <p>
            Gained hands-on experience in Core Java, OOP concepts and software
            development practices.
          </p>
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="cards">
          <div className="card">
            <h3>Job Portal for Internal Hiring</h3>
            <p>
              MERN Stack project with Admin and Employee dashboards, application
              management and profile management.
            </p>
          </div>

          <div className="card">
            <h3>Intelligent Predictive Policing System</h3>
            <p>
              AI and Machine Learning based crime prediction system using
              predictive analytics.
            </p>
          </div>

          <div className="card">
            <h3>MATTY AI</h3>
            <p>
              Online graphic design tool for creating and editing designs with a
              user-friendly interface.
            </p>
          </div>

          <div className="card">
            <h3>QR Code Generator</h3>
            <p>
              Generates QR codes instantly and allows users to download them.
            </p>
          </div>
        </div>
      </section>

      <section id="research" className="section">
        <h2>IEEE Research Publication</h2>

        <div className="card">
          <h3>
            Intelligent Predictive Policing System Using AI for Crime Prevention
            Strategies
          </h3>

          <p>
            Published in IEEE Conference Proceedings. Developed machine
            learning-based crime prediction models and predictive analytics
            solutions.
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Certifications</h2>

        <div className="cards">
          <div className="card">Full Stack MERN Technology</div>
          <div className="card">Database Management System</div>
          <div className="card">C Programming</div>
          <div className="card">Infosys Internship</div>
          <div className="card">Wipro Java Training</div>
        </div>
      </section>

     <section id="contact" className="section">
  <h2>Contact Me</h2>

  <div className="contact-card">
    <a href="mailto:muskanpandit555@gmail.com" className="contact-link">
      📧 muskanpandit555@gmail.com
    </a>

    <a href="tel:+917452095212" className="contact-link">
      📱 +91 7452095212
    </a>

    <a
      href="https://www.linkedin.com/in/muskan-sharma-535a9a29a"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-link"
    >
      💼 LinkedIn Profile
    </a>

    <a
      href="https://github.com/YOUR_GITHUB_USERNAME"
      target="_blank"
      rel="noopener noreferrer"
      className="contact-link"
    >
      🐙 GitHub Profile
    </a>
  </div>
</section>
      <footer>
        <p>© 2026 Pandit Muskan Sharma</p>
      </footer>
    </div>
  );
}

export default App;