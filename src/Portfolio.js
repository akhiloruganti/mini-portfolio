import React from "react";
import "./Portfolio.css";

export default function Portfolio() {
  const projects = [
    {
      title: "WhisperClass – Auto Note Taker",
      desc: "AI-powered note-taking app with speaker detection built using Python and OpenAI API.",
      link: "#",
    },
    {
      title: "Ping Pong Game",
      desc: "Python based Two player Game using oops concepts and Tkinter for Gui",
      link: "#",
    },
    {
      title: "Weather App",
      desc: "Flask app displaying real-time weather data using OpenWeatherMap API.",
      link: "#",
    },
  ];

  return (
    <div className="portfolio">
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-text">
          <h1>Akhil Oruganti</h1>
          <p>Software Developer | MERN Stack | Competitive Programmer</p>
          <div className="hero-links">
            <a href="https://github.com/akhilreddy" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/akhilreddy" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <a href="#projects" className="btn">View My Work</a>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="about">
        <h2>About Me</h2>
        <p>
          I am a passionate software developer with expertise in building modern
          web applications. I enjoy solving complex problems, learning new
          technologies, and delivering clean, scalable solutions. Currently, I
          am focusing on full-stack development, AI integration, and competitive programming.
        </p>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <h2>Projects</h2>
        <div className="project-grid">
          {projects.map((proj, i) => (
            <div key={i} className="project-card">
              <h3>{proj.title}</h3>
              <p>{proj.desc}</p>
              <a href={proj.link} className="btn" target="_blank" rel="noreferrer">
                View Project
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Contact Me</h2>
        <p>Have a project idea or want to connect? Reach out!</p>
        <div className="contact-links">
          <a href="mailto:orugantiakhil2904@example.com" className="btn">Email</a>
          <a href="https://github.com/akhiloruganti" target="_blank" rel="noreferrer" className="btn">GitHub</a>
          <a href="https://www.linkedin.com/in/akhil-oruganti-bb6b97304/" target="_blank" rel="noreferrer" className="btn">LinkedIn</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Akhil Oruganti. All rights reserved.</p>
      </footer>
    </div>
  );
}
