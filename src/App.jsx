
import './App.css';

function App() {
  return (
    <div className="website">

      <nav className="navbar">
        <h2 className="logo">DevSpace.</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Get Started
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="tag">WELCOME TO DEVSPACE</span>

          <h1>
            Build Something with CI/CD pipeline
            <span> Amazing.</span>
          </h1>

          <p>
            A modern digital space where creativity,
            technology and innovation come together.
            Explore our work and discover what's possible.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="primary-btn">
              Explore More →
            </a>
            <a href="#about" className="secondary-btn">
              Learn More
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="card-icon">✦</div>
          <h2>Innovation Starts Here</h2>
          <p>Ideas into reality, one project at a time.</p>
          <div className="card-line"></div>
          <div className="card-footer">
            <span>DESIGN</span>
            <span>DEVELOP</span>
            <span>DEPLOY</span>
          </div>
        </div>
      </section>

      <section className="about section" id="about">
        <span className="tag">WHO WE ARE</span>
        <h2>Technology Meets Creativity</h2>
        <p>
          We believe in building meaningful digital
          experiences through clean design, modern
          technologies and innovative ideas.
        </p>
      </section>

      <section className="services section" id="services">
        <span className="tag">WHAT WE DO</span>
        <h2>Our Services</h2>

        <div className="service-grid">
          <div className="service-card">
            <span>01</span>
            <h3>Web Development</h3>
            <p>Modern and responsive websites built for everyone.</p>
          </div>

          <div className="service-card">
            <span>02</span>
            <h3>UI / UX Design</h3>
            <p>Beautiful interfaces with simple user experiences.</p>
          </div>

          <div className="service-card">
            <span>03</span>
            <h3>Innovation</h3>
            <p>Creative solutions using modern technologies.</p>
          </div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <span className="tag">GET IN TOUCH</span>
        <h2>Let's Build Something Great.</h2>
        <p>Have an idea? Let's make it happen.</p>
        <a href="mailto:hello@example.com" className="primary-btn">
          Contact Us →
        </a>
      </section>

      <footer>
        <p>© 2026 DevSpace. All rights reserved.</p>
        <p>Built with React & Vite.</p>
      </footer>

    </div>
  );
}

export default App;
